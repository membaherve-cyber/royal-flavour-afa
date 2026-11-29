<?php

namespace App\Services\AI\Support;

/**
 * Normalised response object. Every provider result — success or failure —
 * is expressed through this class so the gateway never deals with raw
 * vendor payloads.
 */
final class AIResponse
{
    public const SOURCE_LOCAL      = 'local';
    public const SOURCE_GROQ       = 'groq';
    public const SOURCE_GEMINI     = 'gemini';
    public const SOURCE_KNOWLEDGE  = 'knowledge';

    public function __construct(
        public readonly bool $success,
        public readonly string $content = '',
        public readonly string $source = self::SOURCE_LOCAL,
        public readonly ?string $model = null,
        public readonly ?int $inputTokens = null,
        public readonly ?int $outputTokens = null,
        public readonly bool $tokensReported = false,
        public readonly ?int $latencyMs = null,
        public readonly ?int $httpStatus = null,
        public readonly ?string $errorCode = null,
        public readonly ?string $errorMessage = null,
        public readonly ?int $retryAfterSeconds = null,
        public readonly bool $shouldRetry = false,
        public readonly ?string $fallbackFrom = null,
        public readonly array $meta = [],
    ) {}

    public static function success(
        string $content,
        string $source,
        ?string $model = null,
        ?int $in = null,
        ?int $out = null,
        bool $reported = false,
        ?int $latency = null,
        array $meta = [],
    ): self {
        return new self(
            success: true,
            content: $content,
            source: $source,
            model: $model,
            inputTokens: $in,
            outputTokens: $out,
            tokensReported: $reported,
            latencyMs: $latency,
            meta: $meta,
        );
    }

    public static function failure(
        string $errorCode,
        string $message,
        ?int $httpStatus = null,
        ?int $retryAfter = null,
        bool $shouldRetry = true,
        ?string $fallbackFrom = null,
        ?int $latency = null,
    ): self {
        return new self(
            success: false,
            source: $fallbackFrom ?? 'unknown',
            errorCode: $errorCode,
            errorMessage: $message,
            httpStatus: $httpStatus,
            retryAfterSeconds: $retryAfter,
            shouldRetry: $shouldRetry,
            latencyMs: $latency,
        );
    }
}
