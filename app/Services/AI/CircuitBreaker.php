<?php

namespace App\Services\AI;

class CircuitBreaker
{
    private const MAX_FAILURES = 3;
    private const COOLDOWN_SECONDS = 60;

    /**
     * Check if the circuit for a given provider is open (blocked).
     */
    public static function isOpen(string $provider): bool
    {
        $stateFile = sys_get_temp_dir() . "/circuit_{$provider}.json";
        if (!file_exists($stateFile)) {
            return false;
        }

        $data = json_decode(file_get_contents($stateFile), true);
        if (!$data) {
            return false;
        }

        if (($data['failures'] ?? 0) >= self::MAX_FAILURES) {
            if (time() - ($data['last_failure'] ?? 0) < self::COOLDOWN_SECONDS) {
                return true; // Still in cooldown
            }
            // Cooldown expired, reset to half-open
            self::reset($provider);
        }

        return false;
    }

    /**
     * Record a failure for a provider.
     */
    public static function recordFailure(string $provider): void
    {
        $stateFile = sys_get_temp_dir() . "/circuit_{$provider}.json";
        $data = ['failures' => 0, 'last_failure' => time()];
        if (file_exists($stateFile)) {
            $data = json_decode(file_get_contents($stateFile), true) ?: $data;
        }

        $data['failures'] = ($data['failures'] ?? 0) + 1;
        $data['last_failure'] = time();

        @file_put_contents($stateFile, json_encode($data));
    }

    /**
     * Record a success for a provider (resets failure count).
     */
    public static function recordSuccess(string $provider): void
    {
        self::reset($provider);
    }

    /**
     * Reset the circuit breaker state.
     */
    public static function reset(string $provider): void
    {
        $stateFile = sys_get_temp_dir() . "/circuit_{$provider}.json";
        if (file_exists($stateFile)) {
            @unlink($stateFile);
        }
    }
}
