<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ChatbotConversation;
use App\Models\ChatbotFeedback;
use App\Models\ChatbotRequest;
use App\Models\ChatbotUnanswered;
use App\Services\AI\AIGateway;
use App\Services\AI\LocalIntelligenceEngine;
use App\Services\AI\Support\AIResponse;
use App\Services\AI\Support\MessageNormalizer;
use App\Services\AI\Support\RateLimitManager;
use App\Services\AI\Support\ResponseNormalizer;
use App\Services\AI\SystemPromptBuilder;
use App\Services\ConversationManager;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

/**
 * Public chatbot API. The ONLY bridge between the browser and the AI Gateway.
 * Never exposes credentials, provider internals, or technical errors.
 */
final class ChatController extends Controller
{
    public function __construct(
        private readonly AIGateway $gateway,
        private readonly ConversationManager $conversations,
        private readonly LocalIntelligenceEngine $localEngine,
        private readonly RateLimitManager $limits,
        private readonly SystemPromptBuilder $promptBuilder,
    ) {}

    /** GET /api/chatbot/bootstrap — public info the widget needs on load. */
    public function bootstrap(Request $request): JsonResponse
    {
        $language = $this->language($request);
        $whatsapp = (string) config('chatbot.business.whatsapp');

        return response()->json([
            'brand'       => config('chatbot.business.name'),
            'language'    => $language,
            'languages'   => config('app.supported_locales'),
            'greeting'    => $language === 'en'
                ? 'Hello and welcome to Royal Flavor by AFA! 👋 How can I help you plan your event?'
                : 'Bonjour et bienvenue chez Royal Flavor by AFA ! 👋 Comment puis-je vous aider à organiser votre événement ?',
            'suggestions' => $this->suggestions($language),
            'phones'      => config('chatbot.business.phones'),
            'whatsapp'    => $whatsapp,
            // Ready-to-use deep link so the widget can hand the visitor to the
            // business WhatsApp number with a pre-filled message in one tap.
            'whatsapp_url' => $this->whatsappUrl(
                $whatsapp,
                $language === 'en'
                    ? 'Hello Royal Flavor by AFA 👋 I would like information about your catering services.'
                    : 'Bonjour Royal Flavor by AFA 👋 Je souhaite des informations sur vos services de traiteur.'
            ),
        ]);
    }

    /** GET /api/chatbot/suggestions */
    public function suggestions(Request $request): JsonResponse
    {
        $language = $this->language($request);

        $fr = [
            'Je veux organiser un mariage',
            'Combien pour 100 personnes ?',
            'Quels plats proposez-vous ?',
            'J\'ai besoin d\'un buffet',
            'Traiteur pour une entreprise',
            'Comment demander un devis ?',
        ];

        $en = [
            'I need catering for my wedding',
            'How much for 100 guests?',
            'What dishes do you offer?',
            'I want a buffet',
            'Corporate catering',
            'How do I request a quote?',
        ];

        return response()->json(['suggestions' => $language === 'en' ? $en : $fr]);
    }

    /**
     * POST /api/chatbot/message
     * body: { uuid?, message, language? }
     */
    public function message(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'uuid'     => ['nullable', 'uuid'],
            'message'  => ['required', 'string', 'max:'.(int) config('chatbot.rate_limit.max_message_length')],
            'language' => ['nullable', 'in:fr,en'],
        ]);

        $language = $validated['language'] ?? $this->language($request);
        $ip       = $request->ip();

        // ---------------------------------------------------------------
        // IP-level throttle (in addition to persistent provider limits)
        // ---------------------------------------------------------------
        if (! $this->limits->allows('global', null, $ip)) {
            return response()->json([
                'reply'     => ResponseNormalizer::unavailableNotice($language),
                'provider'  => 'local',
                'throttled' => true,
            ], 429);
        }

        // ---------------------------------------------------------------
        // Sanitise the visitor message
        // ---------------------------------------------------------------
        $clean = MessageNormalizer::fromUserInput($validated['message'], (int) config('chatbot.rate_limit.max_message_length'));

        if (trim($clean) === '') {
            return response()->json(['error' => 'empty_message'], 400);
        }

        // ---------------------------------------------------------------
        // Conversation lifecycle
        // ---------------------------------------------------------------
        $conversation = $this->conversations->create(
            $validated['uuid'] ?? null,
            $language,
            $ip,
            (string) $request->userAgent(),
        );

        // Slot extraction BEFORE answering, so the system prompt already
        // contains what we know and the assistant never re-asks.
        $slots = $this->conversations->extractSlots($clean, $conversation->slots());

        $flagged = $this->requiresHuman($clean);

        $this->conversations->addUserMessage($conversation, $clean, $flagged);

        // ---------------------------------------------------------------
        // Build the bounded context (system prompt + summary + history)
        // ---------------------------------------------------------------
        $systemPrompt = $this->promptBuilder->build($language, ['slots' => $slots]);
        $history      = $this->conversations->history($conversation);
        $summary      = $conversation->rolling_summary;

        $retriever = new \App\Services\AI\Support\KnowledgeRetriever();

        // ------------------------------------------------------------------
        // Call the gateway (failover chain: local → groq → gemini → knowledge)
        // ------------------------------------------------------------------
        $response = $this->gateway->handle(
            messages: array_merge(
                [['role' => 'system', 'content' => $systemPrompt]],
                $history,
                [['role' => 'user', 'content' => $clean]],
            ),
            language: $language,
            context: [
                'conversation_id' => $conversation->id,
                'ip'              => $ip,
                'slots'           => $slots,
            ],
            retriever: $retriever,
            localEngine: $this->localEngine,
        );

        // ---------------------------------------------------------------
        // Persist the assistant turn
        // ---------------------------------------------------------------
        $message = $this->conversations->addAssistantMessage(
            $conversation,
            $response->content,
            $response->source,
            $response->model,
            $response->inputTokens,
            $response->outputTokens,
            $response->latencyMs,
        );

        if ($flagged) {
            $message->update(['is_flagged' => true]);
        }

        // Compress older turns so long chats stay within budget
        $this->conversations->refreshSummary($conversation);

        return response()->json([
            'uuid'           => $conversation->uuid,
            'reply'          => $response->content,
            'provider'       => $response->source,
            'slots'          => $slots,
            'requires_human' => $flagged,
            'next_action'    => $this->nextAction($slots, $language),
        ]);
    }

    /** GET /api/chatbot/conversation/{uuid} — replay a conversation */
    public function conversation(string $uuid): JsonResponse
    {
        $conversation = ChatbotConversation::where('uuid', $uuid)->first();

        if (! $conversation) {
            return response()->json(['error' => 'not_found'], 404);
        }

        return response()->json([
            'uuid'      => $conversation->uuid,
            'language'  => $conversation->language,
            'slots'     => $conversation->slots(),
            'messages'  => $conversation->messages()
                ->whereIn('role', ['user', 'assistant'])
                ->orderBy('id')
                ->get(['role', 'content', 'created_at'])
                ->map(fn ($m) => [
                    'role'    => $m->role,
                    'content' => $m->content,
                    'at'      => $m->created_at?->toIso8601String(),
                ]),
        ]);
    }

    /** POST /api/chatbot/conversation/{uuid}/clear */
    public function clear(string $uuid): JsonResponse
    {
        $conversation = ChatbotConversation::where('uuid', $uuid)->first();

        if (! $conversation) {
            return response()->json(['error' => 'not_found'], 404);
        }

        $conversation->messages()->delete();
        $conversation->memory()->delete();
        $conversation->update([
            'rolling_summary' => null,
            'context'         => null,
            'message_count'   => 0,
            'input_tokens'    => 0,
            'output_tokens'   => 0,
        ]);

        return response()->json(['cleared' => true]);
    }

    /** POST /api/chatbot/conversation/{uuid}/feedback */
    public function feedback(Request $request, string $uuid): JsonResponse
    {
        $validated = $request->validate([
            'helpful' => ['required', 'boolean'],
            'comment' => ['nullable', 'string', 'max:1000'],
        ]);

        $conversation = ChatbotConversation::where('uuid', $uuid)->first();
        if (! $conversation) {
            return response()->json(['error' => 'not_found'], 404);
        }

        ChatbotFeedback::create([
            'conversation_id' => $conversation->id,
            'message_id'      => null,
            'helpful'         => $validated['helpful'],
            'comment'         => MessageNormalizer::fromUserInput((string) ($validated['comment'] ?? ''), 1000),
        ]);

        return response()->json(['received' => true]);
    }

    /**
     * POST /api/chatbot/conversation/{uuid}/handover
     * Marks the conversation for staff follow-up, notifies the team, and
     * returns a ready-to-use WhatsApp deep link carrying the collected
     * details — so the client reaches the business number without repeating
     * anything.
     */
    public function handover(Request $request, string $uuid): JsonResponse
    {
        $conversation = ChatbotConversation::where('uuid', $uuid)->first();

        if (! $conversation) {
            return response()->json(['error' => 'not_found'], 404);
        }

        $conversation->update(['status' => 'handed_over']);

        $summary  = $this->buildHandoverSummary($conversation);
        $language = $this->language($request);

        Log::info('CHATBOT HANDOVER', ['conversation' => $uuid, 'summary' => $summary]);

        // Notify staff via the existing mail infrastructure. Outbound WhatsApp
        // messaging stays disabled until an approved integration is configured
        // (config('chatbot.notifications.whatsapp_enabled')).
        $recipient = config('chatbot.notifications.email');
        if (filled($recipient)) {
            try {
                \Illuminate\Support\Facades\Mail::raw(
                    "Nouvelle demande d'assistance humaine — Royal Flavor by AFA\n\n{$summary}\n\nRéf. conversation : {$uuid}",
                    function ($mail) use ($recipient) {
                        $mail->to($recipient)->subject('[Chatbot] Demande d\'assistance humaine');
                    }
                );
            } catch (\Throwable $e) {
                Log::error('Handover notification failed', ['error' => $e->getMessage()]);
            }
        }

        // Build the WhatsApp deep link with everything the visitor already
        // gave us, so they never have to repeat it.
        $slots = $conversation->slots();
        $recap = [];

        $recap[] = $language === 'en'
            ? 'Hello Royal Flavor by AFA 👋 I was chatting with your virtual assistant and would like to speak with a member of your team.'
            : 'Bonjour Royal Flavor by AFA 👋 Je discutais avec votre assistant virtuel et souhaite parler à un membre de votre équipe.';

        $slotLabels = [
            'event_type'     => ['Type', 'Type'],
            'guests'         => ['Invités', 'Guests'],
            'date'           => ['Date', 'Date'],
            'city'           => ['Ville', 'City'],
            'catering_style' => ['Style', 'Style'],
            'dietary'        => ['Régime', 'Diet'],
        ];

        foreach ($slotLabels as $slot => [$fr, $en]) {
            if (! empty($slots[$slot])) {
                $label = $language === 'en' ? $en : $fr;
                $recap[] = "• {$label} : {$slots[$slot]}";
            }
        }

        $recap[] = "• Réf. : {$uuid}";

        $whatsappUrl = $this->whatsappUrl(
            (string) config('chatbot.business.whatsapp'),
            implode("\n", $recap)
        );

        return response()->json([
            'handed_over'  => true,
            'whatsapp_url' => $whatsappUrl,
            'whatsapp'     => config('chatbot.business.whatsapp'),
            'message'      => $language === 'en'
                ? 'A member of our team will contact you shortly. Your details have been passed on — you can also continue directly on WhatsApp.'
                : 'Un membre de notre équipe vous contactera rapidement. Vos informations ont été transmises — vous pouvez aussi poursuivre directement sur WhatsApp.',
        ]);
    }

    /**
     * Build a wa.me deep link with a URL-encoded pre-filled message.
     * Uses the business number from config only — never a hardcoded number.
     */
    private function whatsappUrl(string $digits, string $message): string
    {
        $digits = preg_replace('/\D/', '', $digits);

        return "https://wa.me/{$digits}?text=".urlencode($message);
    }

    /**
     * POST /api/chatbot/conversation/{uuid}/quote
     * Creates the structured enquiry. NEVER approves a quotation and
     * NEVER confirms a booking — staff do that in the admin panel.
     */
    public function submitQuote(Request $request, string $uuid): JsonResponse
    {
        $validated = $request->validate([
            'full_name'           => ['required', 'string', 'max:120'],
            'phone'               => ['required', 'string', 'max:32'],
            'email'               => ['nullable', 'email', 'max:180'],
            'event_type'          => ['nullable', 'in:prive,pro,asso'],
            'event_subtype'       => ['nullable', 'string', 'max:120'],
            'event_date'          => ['nullable', 'date'],
            'date_flexible'       => ['nullable', 'boolean'],
            'city'                => ['nullable', 'string', 'max:120'],
            'venue'               => ['nullable', 'string', 'max:180'],
            'guest_count'         => ['nullable', 'integer', 'min:1', 'max:5000'],
            'catering_style'      => ['nullable', 'string', 'max:120'],
            'menu_preferences'    => ['nullable', 'array'],
            'services'            => ['nullable', 'array'],
            'dietary_requirements'=> ['nullable', 'string', 'max:1000'],
            'budget_range'        => ['nullable', 'string', 'max:120'],
            'special_instructions'=> ['nullable', 'string', 'max:2000'],
            'language'            => ['nullable', 'in:fr,en'],
            'confirm'             => ['required', 'accepted'],   // explicit visitor confirmation
        ]);

        $conversation = ChatbotConversation::where('uuid', $uuid)->first();
        if (! $conversation) {
            return response()->json(['error' => 'not_found'], 404);
        }

        $language = $validated['language'] ?? $this->language($request);

        // Idempotency: one enquiry per conversation
        $existing = ChatbotRequest::where('conversation_id', $conversation->id)->first();
        if ($existing) {
            return response()->json(['reference' => $existing->reference, 'duplicate' => true], 200);
        }

        $customer  = $this->conversations->upsertCustomer(
            $validated['full_name'],
            $validated['phone'],
            $validated['email'] ?? null,
            $language,
        );

        $reference = $this->conversations->generateReference();

        $request_row = ChatbotRequest::create([
            'uuid'                 => (string) Str::uuid(),
            'reference'            => $reference,
            'conversation_id'      => $conversation->id,
            'customer_id'          => $customer->id,
            'full_name'            => $validated['full_name'],
            'phone'                => $validated['phone'],
            'email'                => $validated['email'] ?? null,
            'event_type'           => $validated['event_type'] ?? null,
            'event_subtype'        => $validated['event_subtype'] ?? null,
            'event_date'           => $validated['event_date'] ?? null,
            'date_flexible'        => (bool) ($validated['date_flexible'] ?? false),
            'city'                 => $validated['city'] ?? null,
            'venue'                => $validated['venue'] ?? null,
            'guest_count'          => $validated['guest_count'] ?? null,
            'catering_style'       => $validated['catering_style'] ?? null,
            'menu_preferences'     => $validated['menu_preferences'] ?? null,
            'services'             => $validated['services'] ?? null,
            'dietary_requirements' => $validated['dietary_requirements'] ?? null,
            'budget_range'         => $validated['budget_range'] ?? null,
            'special_instructions' => $validated['special_instructions'] ?? null,
            'language'             => $language,
            'status'               => 'new',
            'requires_human_review'=> true,
        ]);

        $conversation->update(['customer_id' => $customer->id]);

        // Lead pipeline entry
        $score = $this->scoreLead($request_row);
        $lead  = \App\Models\ChatbotLead::create([
            'reference'      => 'LD-'.$reference,
            'customer_id'    => $customer->id,
            'conversation_id'=> $conversation->id,
            'request_id'     => $request_row->id,
            'full_name'      => $validated['full_name'],
            'phone'          => $validated['phone'],
            'email'          => $validated['email'] ?? null,
            'event_type'     => $validated['event_type'] ?? null,
            'event_date'     => $validated['event_date'] ?? null,
            'guest_count'    => $validated['guest_count'] ?? null,
            'city'           => $validated['city'] ?? null,
            'score'          => $score,
            'stage'          => 'requirements_collected',
            'priority'       => $score >= 70 ? 'high' : ($score >= 40 ? 'normal' : 'low'),
            'phone_hash'     => hash('sha256', preg_replace('/[^\d+]/', '', $validated['phone'])),
            'email_hash'     => filled($validated['email'] ?? null) ? hash('sha256', strtolower(trim($validated['email']))) : null,
        ]);

        \App\Models\ChatbotFollowUp::create([
            'lead_id'     => $lead->id,
            'status'      => 'pending',
            'due_at'      => now()->addHours(4),
            'notes'       => 'Suivi automatique après demande via l\'assistant.',
        ]);

        // Staff notification
        $recipient = config('chatbot.notifications.email');
        if (filled($recipient)) {
            try {
                \Illuminate\Support\Facades\Mail::raw(
                    "Nouvelle demande de devis — Royal Flavor by AFA\n\n".
                    "Référence : {$reference}\n".
                    "Nom : {$validated['full_name']}\n".
                    "Téléphone : {$validated['phone']}\n".
                    "E-mail : ".($validated['email'] ?? '—')."\n".
                    "Type d'événement : ".($validated['event_type'] ?? '—')."\n".
                    "Date : ".($validated['event_date'] ?? '—')."\n".
                    "Ville : ".($validated['city'] ?? '—')."\n".
                    "Invités : ".($validated['guest_count'] ?? '—')."\n".
                    "Style : ".($validated['catering_style'] ?? '—')."\n\n".
                    "Consulter l'administration : ".url('/admin/leads'),
                    function ($mail) use ($recipient, $reference) {
                        $mail->to($recipient)->subject("[Devis {$reference}] Nouvelle demande — Royal Flavor by AFA");
                    }
                );
            } catch (\Throwable $e) {
                Log::error('Quote notification failed', ['error' => $e->getMessage()]);
            }
        }

        return response()->json([
            'reference'  => $reference,
            'lead_ref'   => $lead->reference,
            'created'    => true,
            'message'    => $language === 'en'
                ? "Your request has been recorded. Reference: {$reference}. Our team will contact you shortly with a personalised quotation."
                : "Votre demande a bien été enregistrée. Référence : {$reference}. Notre équipe vous recontactera rapidement avec un devis personnalisé.",
        ]);
    }

    // -----------------------------------------------------------------
    // Helpers
    // -----------------------------------------------------------------

    private function language(Request $request): string
    {
        $locale = (string) $request->query('lang', $request->header('X-Chatbot-Lang', config('app.locale', 'fr')));

        return in_array($locale, ['fr', 'en'], true) ? $locale : 'fr';
    }

    private function requiresHuman(string $text): bool
    {
        $always = (array) config('chatbot.handover.always_escalate', []);
        foreach ($always as $needle) {
            if (Str::contains(Str::lower($text), $needle)) {
                return true;
            }
        }

        $keywords = (array) config('chatbot.handover.keywords', []);
        foreach ($keywords as $list) {
            foreach ((array) $list as $needle) {
                if (Str::contains(Str::lower($text), $needle)) {
                    return true;
                }
            }
        }

        return false;
    }

    /** Guides the conversation to the next useful step (never aggressive). */
    private function nextAction(array $slots, string $language): ?array
    {
        $required = ['event_type', 'guests', 'date', 'city', 'name', 'phone'];

        foreach ($required as $slot) {
            if (empty($slots[$slot])) {
                return [
                    'slot'      => $slot,
                    'question'  => match ($slot) {
                        'event_type' => $language === 'en' ? 'What type of event are you planning?' : 'Quel type d\'événement organisez-vous ?',
                        'guests'     => $language === 'en' ? 'How many guests are you expecting?' : 'Combien d\'invités attendez-vous ?',
                        'date'       => $language === 'en' ? 'On which date would you like it to take place?' : 'À quelle date souhaitez-vous le réaliser ?',
                        'city'       => $language === 'en' ? 'In which city will it be held?' : 'Dans quelle ville se déroulera-t-il ?',
                        'name'       => $language === 'en' ? 'May I have your full name?' : 'Puis-je avoir votre nom complet ?',
                        'phone'      => $language === 'en' ? 'And your phone number so our team can reach you?' : 'Et votre numéro de téléphone pour que notre équipe vous joigne ?',
                        default      => null,
                    },
                ];
            }
        }

        return [
            'slot'     => 'ready_to_submit',
            'question' => $language === 'en'
                ? 'I have everything I need. Would you like me to summarise your request so you can submit it?'
                : 'J\'ai toutes les informations. Souhaitez-vous que je vous présente un récapitulatif pour soumettre votre demande ?',
        ];
    }

    /** Configurable lead scoring (transparent, no invented data). */
    private function scoreLead(ChatbotRequest $request): int
    {
        $score = 10;

        if ($request->event_date)     { $score += 20; }
        if ($request->guest_count)    { $score += 20; }
        if ($request->city)           { $score += 10; }
        if ($request->catering_style) { $score += 10; }
        if (filled($request->email))  { $score += 10; }
        if ($request->guest_count >= 100) { $score += 10; }

        return min(100, $score);
    }

    private function buildHandoverSummary(ChatbotConversation $conversation): string
    {
        $slots = $conversation->slots();
        $lines = $slots !== []
            ? implode("\n", array_map(fn ($k, $v) => "- {$k}: {$v}", array_keys($slots), $slots))
            : '- (aucune information structurée collectée)';

        $messages = $conversation->messages()->orderBy('id')->limit(20)->get();

        $transcript = $messages
            ->map(fn ($m) => strtoupper($m->role).': '.Str::limit($m->content, 200))
            ->implode("\n");

        return "Langue : {$conversation->language}\n\nINFORMATIONS COLLECTÉES:\n{$lines}\n\nEXTRAIT DE LA CONVERSATION:\n{$transcript}";
    }
}
