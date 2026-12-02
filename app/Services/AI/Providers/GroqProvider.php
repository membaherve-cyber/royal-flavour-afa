<?php

namespace App\Services\AI\Providers;

/**
 * Layer 2 — primary external AI provider (Groq).
 * Endpoint: https://api.groq.com/openai/v1/chat/completions
 * Auth: Bearer API key (server-side only).
 * Models: openai/gpt-oss-120b (primary), openai/gpt-oss-20b (fallback).
 */
final class GroqProvider extends AbstractOpenAICompatibleProvider
{
    protected function configKey(): string { return 'groq'; }
    protected function source(): string    { return 'groq'; }
}
