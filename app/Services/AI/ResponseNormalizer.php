<?php

namespace App\Services\AI;

class ResponseNormalizer
{
    /**
     * Normalize AI provider responses into a consistent enterprise format.
     */
    public static function normalize(
        string $provider,
        string $model,
        string $content,
        int $inputTokens = 0,
        int $outputTokens = 0,
        int $latencyMs = 0,
        array $metadata = []
    ): array {
        return [
            'success' => true,
            'provider' => $provider,
            'model' => $model,
            'content' => trim($content),
            'usage' => [
                'input_tokens' => $inputTokens,
                'output_tokens' => $outputTokens,
                'total_tokens' => $inputTokens + $outputTokens,
            ],
            'latency_ms' => $latencyMs,
            'timestamp' => time(),
            'metadata' => $metadata,
        ];
    }

    /**
     * Create a standardized error response.
     */
    public static function error(string $provider, string $errorMessage, int $statusCode = 500): array
    {
        return [
            'success' => false,
            'provider' => $provider,
            'error' => $errorMessage,
            'status_code' => $statusCode,
            'timestamp' => time(),
        ];
    }
}
