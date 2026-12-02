<?php

namespace App\Services\AI\Support;

use RuntimeException;

final class RateLimitException extends RuntimeException
{
    public function __construct(
        public readonly string $provider,
        public readonly ?int $retryAfterSeconds = null,
        public readonly string $window = 'day',
    ) {
        parent::__construct("Rate limit reached for [{$provider}] on window [{$window}].");
    }
}
