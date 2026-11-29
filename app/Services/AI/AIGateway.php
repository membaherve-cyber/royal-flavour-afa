<?php

namespace App\Services\AI;

class AIGateway
{
    /**
     * Process an incoming user message through the 4-layer hybrid architecture.
     */
    public static function processMessage(string $userMessage, array $history = [], string $lang = 'fr', string $clientId = 'guest'): array
    {
        // 0. Rate limiting
        if (RateLimitManager::isRateLimited($clientId)) {
            return ResponseNormalizer::error('gateway', 'Rate limit exceeded. Please wait a moment before sending another message.', 429);
        }
        RateLimitManager::hit($clientId);

        // Layer 1: Local PHP Rule Intelligence (greetings, capacity, pricing policy, contacts)
        $localMatch = LocalIntelligenceEngine::match($userMessage, $lang);
        if ($localMatch !== null) {
            return $localMatch;
        }

        // Prepare System Prompt & Context Knowledge
        $knowledgeSnippets = KnowledgeRetriever::search($userMessage, $lang);
        $knowledgeContext = !empty($knowledgeSnippets)
            ? "\n\nVERIFIED BUSINESS INFORMATION TO USE:\n" . implode("\n", $knowledgeSnippets)
            : "";

        $systemPrompt = <<<SYS
You are the official Enterprise AI Assistant for Royal Flavor by AFA (Traiteur & Événementiel au Cameroun).
Your primary role is to assist visitors with catering inquiries, menu recommendations, event planning, and requesting custom quotations.

CORE RULES:
1. Language: Default to French ($lang). If the user speaks English, respond in English.
2. Capacity: Royal Flavor by AFA caters events from 10 to 1,000 guests (mariages, anniversaires, séminaires, cocktails, réceptions).
3. Cuisines: Cameroonian, African, European.
4. Pricing: NEVER invent fixed prices or discounts. All pricing is strictly « Sur devis » (Custom quotation based on guest count, menu selection, and service requirements).
5. Booking: Help the user collect details (Event Type, Date, City/Location, Guest Count, Menu Preferences, Budget, Contact Info). You cannot independently approve or confirm financial commitments.
6. Tone: Warm, regal, professional, commercially aware, and attentive.
$knowledgeContext
SYS;

        $messages = [
            ['role' => 'system', 'content' => $systemPrompt],
        ];

        // Append optimized history
        foreach ($history as $h) {
            if (isset($h['role'], $h['content'])) {
                $messages[] = ['role' => $h['role'], 'content' => $h['content']];
            }
        }
        $messages[] = ['role' => 'user', 'content' => $userMessage];
        $optimizedMessages = TokenManager::optimizeHistory($messages);

        // Layer 2 & 3: External AI with Failover Chain (Groq -> Gemini)
        $chain = AIProviderRouter::getFailoverChain();
        $errors = [];

        foreach ($chain as $providerId) {
            if (CircuitBreaker::isOpen($providerId)) {
                $errors[] = "{$providerId} skipped (circuit breaker open)";
                continue;
            }

            $provider = ProviderRegistry::get($providerId);
            if (!$provider || !$provider->isAvailable()) {
                $errors[] = "{$providerId} not available or missing API credentials";
                continue;
            }

            $res = $provider->chatCompletion($optimizedMessages);
            if (!empty($res['success'])) {
                CircuitBreaker::recordSuccess($providerId);
                return $res;
            }

            CircuitBreaker::recordFailure($providerId);
            $errors[] = "{$providerId} failed: " . ($res['error'] ?? 'unknown error');
        }

        // Layer 4: Verified Local Fallback
        $fallbackReply = $lang === 'en'
            ? "Thank you for reaching out to Royal Flavor by AFA. Our catering team caters private, corporate, and wedding events from 10 to 1,000 guests in Cameroon (Douala, Yaoundé, and across the region). Every menu is crafted on custom quotation (« Sur devis »). Please leave your event details or contact our team directly on WhatsApp at +237 695 51 15 34."
            : "Merci pour votre message auprès de Royal Flavor by AFA. Notre équipe traiteur accompagne vos événements privés, professionnels et mariages de 10 à 1 000 invités au Cameroun. Toutes nos prestations sont personnalisées sur devis. Vous pouvez nous confier votre projet ou joindre directement notre équipe sur WhatsApp au +237 695 51 15 34.";

        return ResponseNormalizer::normalize(
            'local_fallback',
            'verified-company-data',
            $fallbackReply,
            20,
            85,
            2,
            ['chain_errors' => $errors]
        );
    }
}
