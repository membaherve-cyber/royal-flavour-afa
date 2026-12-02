<?php

namespace App\Services\AI\Support;

use App\Models\ChatbotProviderHealth;
use Illuminate\Support\Facades\Cache;

/**
 * Persistent circuit breaker. State lives in MySQL so it survives queue
 * restarts and is shared across any number of app instances.
 *
 * closed   → normal operation
 * open     → provider skipped until cooldown_until elapses
 * half_open→ single probe allowed after cooldown
 */
final class CircuitBreaker
{
    public function isClosed(string $provider): bool
    {
        $health = $this->row($provider);

        if ($health === null) {
            return true; // never used yet
        }

        if ($health->status === 'open' || $health->status === 'degraded') {
            if ($health->cooldown_until && $health->cooldown_until->isFuture()) {
                return false;
            }

            // Cooldown elapsed → half_open, allow one probe
            $health->update(['status' => 'half_open']);

            return true;
        }

        return true;
    }

    public function recordSuccess(string $provider, int $latencyMs): void
    {
        $health = $this->row($provider);

        if ($health === null) {
            ChatbotProviderHealth::create([
                'provider'         => $provider,
                'status'           => 'healthy',
                'success_count'    => 1,
                'failure_count'    => 0,
                'last_success_at'  => now(),
                'avg_latency_ms'   => $latencyMs,
            ]);

            return;
        }

        $successes = $health->success_count + 1;
        $avg = $health->avg_latency_ms > 0
            ? (int) (($health->avg_latency_ms * 3 + $latencyMs) / 4)
            : $latencyMs;

        $health->update([
            'status'           => 'healthy',
            'success_count'    => $successes,
            'failure_count'    => 0,               // reset consecutive failures
            'last_success_at'  => now(),
            'avg_latency_ms'   => $avg,
            'circuit_opened_at'=> null,
            'cooldown_until'   => null,
            'last_error_code'  => null,
            'last_error_message' => null,
        ]);

        Cache::forget("ai.health.{$provider}");
    }

    public function recordFailure(string $provider, string $code, string $message, ?int $retryAfter = null): void
    {
        $threshold = (int) config("chatbot.{$provider}.circuit_threshold", 3);
        $cooldown  = (int) config("chatbot.{$provider}.circuit_cooldown_seconds", 120);
        $health    = $this->row($provider);

        $failures = ($health?->failure_count ?? 0) + 1;

        // A 429 with Retry-After is honoured exactly — never guessed.
        $cooldownUntil = null;
        if ($retryAfter !== null && $retryAfter > 0) {
            $cooldownUntil = now()->addSeconds(min($retryAfter, 3600));
        } elseif ($failures >= $threshold) {
            $cooldownUntil = now()->addSeconds(min($cooldown, 900));
        }

        $status = $failures >= $threshold ? 'open' : ($failures > 0 ? 'degraded' : 'healthy');

        if ($health === null) {
            ChatbotProviderHealth::create([
                'provider'           => $provider,
                'status'             => $status,
                'failure_count'      => $failures,
                'last_failure_at'    => now(),
                'circuit_opened_at'  => $status === 'open' ? now() : null,
                'cooldown_until'     => $cooldownUntil,
                'last_error_code'    => $code,
                'last_error_message' => Str::limit($message, 250),
            ]);
        } else {
            $health->update([
                'status'             => $status,
                'failure_count'      => $failures,
                'last_failure_at'    => now(),
                'circuit_opened_at'  => $status === 'open' && ! $health->circuit_opened_at ? now() : $health->circuit_opened_at,
                'cooldown_until'     => $cooldownUntil ?? $health->cooldown_until,
                'last_error_code'    => $code,
                'last_error_message' => Str::limit($message, 250),
            ]);
        }

        Cache::forget("ai.health.{$provider}");
    }

    /** Clear a stuck breaker (admin action / scheduled reset). */
    public function reset(string $provider): void
    {
        ChatbotProviderHealth::where('provider', $provider)->update([
            'status' => 'healthy',
            'failure_count' => 0,
            'circuit_opened_at' => null,
            'cooldown_until' => null,
            'retry_after_until' => null,
        ]);

        Cache::forget("ai.health.{$provider}");
    }

    private function row(string $provider): ?ChatbotProviderHealth
    {
        return Cache::remember(
            "ai.health.{$provider}",
            now()->addSeconds(15),
            fn () => ChatbotProviderHealth::where('provider', $provider)->first()
        );
    }
}
