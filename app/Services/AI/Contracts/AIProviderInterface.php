<?php

namespace App\Services\AI\Contracts;

interface AIProviderInterface
{
    /**
     * Get the unique provider identifier (e.g., 'groq', 'gemini', 'local').
     */
    public function getIdentifier(): string;

    /**
     * Check if the provider is enabled and configured with necessary credentials.
     */
    public function isAvailable(): bool;

    /**
     * Execute a chat completion request.
     *
     * @param array $messages Array of ['role' => 'user'|'assistant'|'system', 'content' => string]
     * @param array $options Model options (temperature, max_tokens, etc.)
     * @return array Standardized response payload
     */
    public function chatCompletion(array $messages, array $options = []): array;
}
