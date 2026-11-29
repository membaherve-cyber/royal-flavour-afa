<?php

namespace App\Services\AI;

use App\Services\AI\Contracts\AIProviderInterface;
use App\Services\AI\Providers\GroqProvider;
use App\Services\AI\Providers\GeminiProvider;

class ProviderRegistry
{
    private static array $providers = [];

    /**
     * Get or initialize all registered AI providers.
     */
    public static function getProviders(): array
    {
        if (empty(self::$providers)) {
            self::$providers = [
                'groq' => new GroqProvider(),
                'gemini' => new GeminiProvider(),
            ];
        }
        return self::$providers;
    }

    /**
     * Get a specific provider by identifier.
     */
    public static function get(string $identifier): ?AIProviderInterface
    {
        $providers = self::getProviders();
        return $providers[$identifier] ?? null;
    }
}
