<?php

namespace App\Services\AI;

use App\Models\ChatbotUsageLog;
use App\Services\AI\Support\AIResponse;
use App\Services\AI\Support\MessageNormalizer;
use App\Services\AI\Support\PromptInjectionGuard;
use App\Services\AI\Support\RateLimitManager;
use Illuminate\Support\Facades\Log;

/**
 * The ONE and ONLY entry point to external AI providers.
 *
 * Failover chain (configurable in config/chatbot.php):
 *   local → groq → gemini → knowledge → honest "unavailable"
 *
 * Responsibilities:
 *  - sanitise + harden payloads (prompt-injection resistance)
 *  - consult circuit breakers and persistent rate limits
 *  - attempt providers in order, honouring Retry-After
 *  - normalise + filter assistant output
 *  - record real usage / latency / failures (never fabricated tokens)
 *  - guarantee the visitor never sees a technical error or a credential
 */
final class AIGateway
{
    public function __construct(
        private readonly ProviderRegistry $registry,
        private readonly \App\Services\AI\Support\CircuitBreaker $breaker,
        private readonly RateLimitManager $limits,
        private readonly \App\Services\AI\Support\ResponseNormalizer $normalizer,
    ) {}

    /**
     * @param  array<int, array{role:string, content:string}> $messages
     * @param  array<string, mixed> $context   conversation_id, language, ip, user_agent
     */
    public function handle(
        array $messages,
        string $language = 'fr',
        array $context = [],
        ?\App\Services\AI\Support\KnowledgeRetriever $retriever = null,
        ?\App\Services\AI\LocalIntelligenceEngine $localEngine = null,
    ): AIResponse {
        $conversationId = $context['conversation_id'] ?? null;
        $ip             = $context['ip'] ?? null;
        $model          = $context['model'] ?? null;

        // ------------------------------------------------------------------
        // 1. Sanitise every message (length caps, control chars, shape)
        // ------------------------------------------------------------------
        $messages = MessageNormalizer::sanitize($messages, (int) config('chatbot.rate_limit.max_message_length'));

        if ($messages === []) {
            return AIResponse::success($this->normalizer->unavailableNotice($language), 'local');
        }

        $lastUser = collect($messages)->reverse()->firstWhere('role', 'user');
        $lastUserText = (string) ($lastUser['content'] ?? '');

        // ------------------------------------------------------------------
        // 2. Prompt-injection resistance
        // ------------------------------------------------------------------
        $injectionSuspected = PromptInjectionGuard::isSuspicious($lastUserText);

        $messages = array_map(function ($message) use ($injectionSuspected) {
            if ($message['role'] === 'system') {
                $message['content'] = PromptInjectionGuard::hardenSystemPrompt($message['content']);
            }
            return $message;
        }, $messages);

        // ------------------------------------------------------------------
        // 3. Layer 1 — local PHP intelligence (no external call, no quota cost)
        // ------------------------------------------------------------------
        if ((bool) config('chatbot.local.first', true) && $localEngine !== null) {
            $local = $localEngine->answer($lastUserText, $language, $context);

            if ($local->success) {
                $this->logUsage($conversationId, 'local', null, $local, null, $ip);
                return $local;
            }
        }

        // ------------------------------------------------------------------
        // 4. Layer 2 + 3 — external providers in failover order
        // ------------------------------------------------------------------
        $chain = array_values(array_filter(
            (array) config('chatbot.failover_chain', []),
            fn ($step) => $step !== 'local' && $step !== 'knowledge',
        ));

        $previous = null;

        foreach ($chain as $providerKey) {
            if (! $this->registry->has($providerKey)) {
                continue;
            }

            $provider = $this->registry->get($providerKey);

            // Circuit breaker (persistent) — skip an open provider entirely
            if (! $this->breaker->isClosed($providerKey)) {
                $previous = $providerKey;
                continue;
            }

            // Persistent rate limits — a different model does NOT bypass an
            // account-level quota, so provider scope is always enforced.
            if (! $this->limits->allows($providerKey, $provider->model(), $ip)) {
                $this->breaker->recordFailure($providerKey, 'rate_limited_local', 'Persistent daily/hourly limit reached.');
                $previous = $providerKey;
                continue;
            }

            if (! $provider->isEnabled()) {
                $previous = $providerKey;
                continue;
            }

            // Hard per-request wall clock guard so a slow provider can never
            // make the website feel unresponsive.
            $attempt = $provider->complete($messages, [
                'max_tokens' => (int) config('chatbot.memory.max_output_tokens', 450),
            ]);

            // Consume quota counters for the request actually sent
            $this->limits->hit($providerKey, $provider->model(), $ip);

            if ($attempt->success) {
                // ------------------------------------------------------
                // 5. Normalise + commercially guard the output
                // ------------------------------------------------------
                $clean = $this->normalizer->clean($attempt->content);
                $guarded = $this->normalizer->guardCommercialClaims($clean, $language);

                if ($guarded === null) {
                    // The model asserted a price / confirmed availability.
                    // Discard and fall through to verified knowledge.
                    Log::warning('AI response discarded: commercial claim', ['provider' => $providerKey]);
                    $this->breaker->recordSuccess($providerKey, (int) $attempt->latencyMs);
                    $previous = $providerKey;
                    continue;
                }

                $final = AIResponse::success(
                    content: \App\Services\AI\Support\ResponseNormalizer::toWidgetMarkdown($guarded),
                    source: $providerKey,
                    model: $attempt->model,
                    in: $attempt->inputTokens,
                    out: $attempt->outputTokens,
                    reported: $attempt->tokensReported,
                    latency: $attempt->latencyMs,
                    meta: ['injection_suspected' => $injectionSuspected],
                );

                $this->breaker->recordSuccess($providerKey, (int) $attempt->latencyMs);
                $this->logUsage($conversationId, $providerKey, $attempt->model, $final, null, $ip);

                return $final;
            }

            // ----------------------------------------------------------
            // 6. Record the failure, honour Retry-After, continue chain
            // ----------------------------------------------------------
            $this->breaker->recordFailure(
                $providerKey,
                (string) $attempt->errorCode,
                (string) $attempt->errorMessage,
                $attempt->retryAfterSeconds,
            );

            $this->logUsage($conversationId, $providerKey, $provider->model(), $attempt, $attempt->httpStatus, $ip);

            if ($attempt->retryAfterSeconds !== null && $attempt->retryAfterSeconds > 0) {
                // Do not hammer this provider again within its own window
                $previous = $providerKey;
                continue;
            }

            if (! $attempt->shouldRetry) {
                // Auth / bad request → the other provider is very likely to
                // succeed, so keep going, but record precisely what happened.
                $previous = $providerKey;
                continue;
            }

            $previous = $providerKey;
        }

        // ------------------------------------------------------------------
        // 7. Layer 4 — verified local knowledge fallback
        // ------------------------------------------------------------------
        if ($retriever !== null) {
            $kb = $retriever->fallbackAnswer($lastUserText, $language);

            if ($kb !== null) {
                $response = AIResponse::success($kb, 'knowledge', null, null, null, false, null, ['fallback_from' => $previous]);
                $this->logUsage($conversationId, 'knowledge', null, $response, null, $ip);

                return $response;
            }
        }

        // ------------------------------------------------------------------
        // 8. Honest unavailable response — never a fabricated answer
        // ------------------------------------------------------------------
        $response = AIResponse::success(
            \App\Services\AI\Support\ResponseNormalizer::unavailableNotice($language),
            'local',
            null, null, null, false, null,
            ['fallback_from' => $previous, 'all_providers_failed' => true, 'injection_suspected' => $injectionSuspected],
        );

        $this->logUsage($conversationId, 'fallback', null, $response, null, $ip);

        return $response;
    }

    private function logUsage(
        ?int $conversationId,
        string $provider,
        ?string $model,
        AIResponse $response,
        ?int $httpStatus,
        ?string $ip,
    ): void {
        try {
            ChatbotUsageLog::create([
                'conversation_id' => $conversationId,
                'provider'        => $provider,
                'model'           => $response->model ?? $model,
                'input_tokens'    => $response->inputTokens ?? 0,
                'output_tokens'   => $response->outputTokens ?? 0,
                'tokens_reported' => $response->tokensReported,
                'latency_ms'      => $response->latencyMs,
                'http_status'     => $httpStatus ?? $response->httpStatus,
                'success'         => $response->success,
                'error_code'      => $response->errorCode,
                'fallback_from'   => $response->fallbackFrom,
                'created_at'      => now(),
            ]);
        } catch (\Throwable $e) {
            Log::error('Failed to persist AI usage log', ['error' => $e->getMessage()]);
        }
    }
}
