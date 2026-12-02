<?php

namespace App\Services\AI\Support;

use RuntimeException;

final class CircuitOpenException extends RuntimeException
{
    public function __construct(
        public readonly string $provider,
        public readonly ?int $secondsRemaining = null,
    ) {
        parent::__construct("Circuit breaker OPEN for [{$provider}].");
    }
}
