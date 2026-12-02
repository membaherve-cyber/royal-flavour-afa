<?php

namespace App\Services\AI\Providers;

/**
 * Layer 3 — secondary external AI provider (Google Gemini).
 * OpenAI-compatible endpoint:
 * https://generativelanguage.googleapis.com/v1beta/openai/chat/completions
 * Auth: Bearer API key (server-side only).
 */
final class GeminiProvider extends AbstractOpenAICompatibleProvider
{
    protected function configKey(): string { return 'gemini'; }
    protected function source(): string    { return 'gemini'; }
}
