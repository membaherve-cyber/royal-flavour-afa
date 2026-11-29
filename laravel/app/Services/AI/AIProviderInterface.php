<?php

namespace App\Services\AI;

/**
 * Contract every AI provider must satisfy. Adding a new compatible
 * provider requires only a new implementation + registry entry —
 * the gateway, failover chain and admin UI need no rewrite.
 */
interface AIProviderInterface
{
    /**
     * Stable provider identifier used in health/rate-limit/usage tables.
     */
    public function key(): string;

    public function displayName(): string;

    /**
     * Whether this provider may currently be attempted.
     * Checks enabled flag, API key presence, circuit-breaker state,
     * Retry-After window and persistent daily limits.
     */
    public function isAvailable(): bool;

    /**
     * Send a chat completion request.
     *
     * @param array<int, array{role:string, content:string}> $messages
     * @param array<string, mixed> $options
     * @return \App\Services\AI\Support\AIResponse
     */
    public function complete(array $messages, array $options = []): Support\AIResponse;

    /** Reported input tokens, or null if the provider did not report usage. */
    public function lastInputTokens(): ?int;

    /** Reported output tokens, or null if the provider did not report usage. */
    public function lastOutputTokens(): ?int;

    public function model(): string;
}
