<?php

namespace App\Services\AI;

class AIProviderRouter
{
    /**
     * Determine candidate providers in failover order.
     * Default: Groq (Primary) -> Gemini (Secondary)
     */
    public static function getFailoverChain(): array
    {
        $primary = getenv('AI_PRIMARY_PROVIDER') ?: 'groq';
        $secondary = getenv('AI_SECONDARY_PROVIDER') ?: 'gemini';

        return array_unique([$primary, $secondary]);
    }
}
