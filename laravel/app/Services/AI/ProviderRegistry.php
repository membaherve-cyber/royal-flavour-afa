<?php

namespace App\Services\AI;

use InvalidArgumentException;

/**
 * Single source of truth for provider instances. Registering a future
 * compatible provider requires one line here — nothing else changes.
 */
final class ProviderRegistry
{
    /** @var array<string, AIProviderInterface> */
    private array $providers = [];

    public function __construct()
    {
        $this->register(app(\App\Services\AI\Providers\GroqProvider::class));
        $this->register(app(\App\Services\AI\Providers\GeminiProvider::class));
    }

    public function register(AIProviderInterface $provider): void
    {
        $this->providers[$provider->key()] = $provider;
    }

    public function get(string $key): AIProviderInterface
    {
        if (! isset($this->providers[$key])) {
            throw new InvalidArgumentException("Unknown AI provider [{$key}].");
        }

        return $this->providers[$key];
    }

    public function has(string $key): bool
    {
        return isset($this->providers[$key]);
    }

    /** @return array<string, AIProviderInterface> */
    public function all(): array
    {
        return $this->providers;
    }

    /** @return string[] */
    public function keys(): array
    {
        return array_keys($this->providers);
    }
}
