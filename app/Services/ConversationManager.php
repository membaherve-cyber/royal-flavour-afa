<?php

namespace App\Services;

use App\Models\ChatbotConversation;
use App\Models\ChatbotMemory;
use App\Models\ChatbotMessage;
use App\Models\Customer;
use App\Services\AI\Support\TokenManager;
use Illuminate\Support\Str;

/**
 * Conversation lifecycle: creation, sliding-window history, rolling summary,
 * slot memory (so the assistant never re-asks an answered question), language
 * tracking and idempotent submission protection.
 */
final class ConversationManager
{
    public function create(?string $uuid, string $language, ?string $ip = null, ?string $userAgent = null): ChatbotConversation
    {
        if ($uuid) {
            $existing = ChatbotConversation::where('uuid', $uuid)->first();
            if ($existing) {
                $existing->update([
                    'last_activity_at' => now(),
                    'language'         => $language,
                ]);

                return $existing;
            }
        }

        return ChatbotConversation::create([
            'uuid'             => (string) Str::uuid(),
            'language'         => $language,
            'ip_address'       => $ip,
            'user_agent'       => Str::limit((string) $userAgent, 250),
            'last_activity_at' => now(),
        ]);
    }

    public function history(ChatbotConversation $conversation, int $limit = null): array
    {
        $limit ??= (int) config('chatbot.memory.history_messages', 6);

        return $conversation->messages()
            ->whereIn('role', ['user', 'assistant'])
            ->orderByDesc('id')
            ->limit($limit)
            ->get()
            ->reverse()
            ->map(fn (ChatbotMessage $m) => ['role' => $m->role, 'content' => (string) $m->content])
            ->values()
            ->all();
    }

    public function addUserMessage(ChatbotConversation $conversation, string $content, bool $flagged = false): ChatbotMessage
    {
        $message = $conversation->messages()->create([
            'role'       => 'user',
            'content'    => $content,
            'is_flagged' => $flagged,
        ]);

        $conversation->increment('message_count');
        $conversation->update(['last_activity_at' => now()]);

        return $message;
    }

    public function addAssistantMessage(
        ChatbotConversation $conversation,
        string $content,
        string $provider,
        ?string $model = null,
        ?int $in = null,
        ?int $out = null,
        ?int $latency = null,
    ): ChatbotMessage {
        $message = $conversation->messages()->create([
            'role'          => 'assistant',
            'content'       => $content,
            'provider'      => $provider,
            'model'         => $model,
            'input_tokens'  => $in ?? 0,
            'output_tokens' => $out ?? 0,
            'latency_ms'    => $latency,
        ]);

        $conversation->increment('message_count');
        if ($in)  { $conversation->increment('input_tokens', $in); }
        if ($out) { $conversation->increment('output_tokens', $out); }
        $conversation->update(['last_provider' => $provider, 'last_activity_at' => now()]);

        return $message;
    }

    /**
     * Persist a fact the visitor gave us so it is never asked twice.
     */
    public function rememberSlot(ChatbotConversation $conversation, string $slot, string $value): void
    {
        ChatbotMemory::updateOrCreate(
            ['conversation_id' => $conversation->id, 'slot' => $slot],
            ['value' => $value, 'confidence' => 1.0]
        );
    }

    /**
     * Slot extraction — pulls event facts out of free text so the assistant
     * can build a structured quotation request without a rigid questionnaire.
     */
    public function extractSlots(string $text, array $existing = []): array
    {
        $t        = Str::lower($text);
        $newSlots = [];

        // Event type
        $eventMap = [
            'mariage' => 'prive', 'wedding' => 'prive',
            'anniversaire' => 'prive', 'birthday' => 'prive',
            'baptême' => 'prive', 'baptême' => 'prive', 'bapteme' => 'prive', 'baptism' => 'prive',
            'séminaire' => 'pro', 'seminaire' => 'pro', 'seminar' => 'pro',
            'cocktail d\'entreprise' => 'pro', 'corporate' => 'pro', 'entreprise' => 'pro',
            'gala' => 'pro',
            'banquet' => 'asso', 'réception officielle' => 'asso', 'official reception' => 'asso',
        ];

        foreach ($eventMap as $needle => $type) {
            if (Str::contains($t, $needle) && ! isset($existing['event_type'])) {
                $newSlots['event_type'] = $type;
                break;
            }
        }

        // Guest count (1 to 4 digits, ignoring the known 1000-cap noise)
        if (! isset($existing['guests']) && preg_match('/\b(\d{2,4})\s*(?:personnes|invités|invites|guests|people|pax)\b/u', $t, $m)) {
            $n = (int) $m[1];
            if ($n >= 1 && $n <= 5000) {
                $newSlots['guests'] = (string) $n;
            }
        }

        // City (Cameroonian cities)
        $cities = ['douala', 'yaoundé', 'yaounde', 'bafoussam', 'bamenda', 'garoua', 'maroua', 'ngaoundéré', 'ngaoundere', 'bertoua', 'ebolowa', 'kribi', 'limbé', 'limbe', 'buea', 'dschang'];
        foreach ($cities as $city) {
            if (Str::contains($t, $city) && ! isset($existing['city'])) {
                $newSlots['city'] = ucfirst($city);
                break;
            }
        }

        // Date (a few common formats)
        if (! isset($existing['date'])) {
            if (preg_match('/\b(\d{1,2})[\/\-\.](\d{1,2})(?:[\/\-\.](\d{2,4}))?\b/u', $text, $m)) {
                $newSlots['date'] = sprintf('%s/%s%s', $m[1], $m[2], isset($m[3]) ? '/'.$m[3] : '');
            } elseif (preg_match('/\b(\d{4})-(\d{2})-(\d{2})\b/u', $text, $m)) {
                $newSlots['date'] = $m[0];
            }
        }

        // Catering style
        $styleMap = [
            'buffet' => 'buffet', 'à table' => 'table', 'a table' => 'table',
            'servi à table' => 'table', 'plated' => 'table', 'cocktail' => 'cocktail',
            'clé en main' => 'cle_en_main', 'cle en main' => 'cle_en_main', 'turnkey' => 'cle_en_main',
            'livraison' => 'livraison', 'delivery' => 'livraison',
        ];
        foreach ($styleMap as $needle => $style) {
            if (Str::contains($t, $needle) && ! isset($existing['catering_style'])) {
                $newSlots['catering_style'] = $style;
                break;
            }
        }

        // Dietary requirements — always flagged for human confirmation
        $diet = ['allerg', 'végétarien', 'vegetarian', 'vegan', 'halal', 'casher', 'kosher', 'sans gluten', 'gluten free', 'diabét', 'diabet'];
        foreach ($diet as $needle) {
            if (Str::contains($t, $needle)) {
                $newSlots['dietary'] = $needle;
                break;
            }
        }

        foreach ($newSlots as $slot => $value) {
            $this->rememberSlot($conversation, $slot, $value);
        }

        return array_merge($existing, $newSlots);
    }

    /**
     * Rolling summary — keeps long conversations inside the token budget by
     * compressing older turns. Never invents content: it only condenses
     * what was actually said.
     */
    public function refreshSummary(ChatbotConversation $conversation): void
    {
        $count = $conversation->messages()->count();

        if ($count < (int) config('chatbot.memory.summary_after_messages', 12)) {
            return;
        }

        $older = $conversation->messages()
            ->whereIn('role', ['user', 'assistant'])
            ->orderByAsc('id')
            ->limit(max(1, $count - (int) config('chatbot.memory.history_messages', 6)))
            ->pluck('content');

        $lines = [];
        foreach ($older as $index => $content) {
            $role = ($index % 2 === 0) ? 'Visiteur' : 'Assistant';
            $lines[] = "{$role}: ".Str::limit(trim($content), 180);
        }

        $slots = $conversation->slots();
        $slotLine = $slots !== []
            ? "\nInformations collectées: ".implode('; ', array_map(fn ($k, $v) => "{$k}={$v}", array_keys($slots), $slots))
            : '';

        $conversation->update([
            'rolling_summary' => Str::limit(implode("\n", $lines).$slotLine, 1200),
        ]);
    }

    /** Token budget report — only counts what was actually sent/reported. */
    public function tokenBudget(array $messages, string $systemPrompt, ?string $summary): array
    {
        $max   = (int) config('chatbot.memory.max_input_tokens', 4000);
        $used  = TokenManager::estimate($systemPrompt) + ($summary ? TokenManager::estimate($summary) : 0);
        $used += array_sum(array_map(fn ($m) => TokenManager::estimate((string) $m['content']), $messages));

        return ['max_input_tokens' => $max, 'estimated_used' => $used, 'remaining' => max(0, $max - $used)];
    }

    /**
     * Find or create the Customer record (duplicate detection on phone).
     */
    public function upsertCustomer(string $name, string $phone, ?string $email, string $language): Customer
    {
        return Customer::updateOrCreate(
            ['phone' => preg_replace('/[^\d+]/', '', $phone)],
            [
                'full_name'          => $name,
                'email'              => $email,
                'preferred_language' => $language,
            ]
        );
    }

    /** Unique, human-readable reference: RF-YYYYMMDD-XXXX */
    public function generateReference(): string
    {
        do {
            $ref = 'RF-'.now()->format('Ymd').'-'.Str::upper(Str::random(4, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'));
        } while (\App\Models\ChatbotRequest::where('reference', $ref)->exists());

        return $ref;
    }
}
