<?php

namespace App\Services\AI\Support;

use App\Models\ChatbotRateLimit;
use Illuminate\Support\Str;

/**
 * Persistent, DB-backed rate limiting.
 * Windows: minute / hour / day. Scopes: global, provider:*, model:*, ip:*.
 *
 * Important: switching models does NOT bypass a provider-level account quota,
 * so provider scope always applies in addition to model scope.
 */
final class RateLimitManager
{
    public function allows(string $provider, ?string $model = null, ?string $ip = null): bool
    {
        $checks = [
            ['scope' => 'global',                 'key' => 'per_minute', 'window' => 'minute'],
            ['scope' => 'global',                 'key' => 'per_hour',   'window' => 'hour'],
            ['scope' => 'global',                 'key' => 'per_day',    'window' => 'day'],
            ['scope' => "provider:{$provider}",   'key' => 'per_minute', 'window' => 'minute'],
            ['scope' => "provider:{$provider}",   'key' => 'per_day',    'window' => 'day'],
        ];

        if ($model) {
            $checks[] = ['scope' => "model:{$model}", 'key' => 'per_day', 'window' => 'day'];
        }

        if ($ip) {
            $checks[] = ['scope' => 'ip:'.hash('sha256', $ip), 'key' => 'per_hour', 'window' => 'hour'];
        }

        foreach ($checks as $check) {
            $limit = $this->limitFor($check['scope'], $check['key'], $provider);
            if ($limit <= 0) {
                continue;
            }

            $used = $this->used($check['scope'], $check['window']);
            if ($used >= $limit) {
                return false;
            }
        }

        return true;
    }

    /** Increment all counters. Must be called once per outbound provider request. */
    public function hit(string $provider, ?string $model = null, ?string $ip = null): void
    {
        $scopes = ['global', "provider:{$provider}"];
        if ($model) {
            $scopes[] = "model:{$model}";
        }
        if ($ip) {
            $scopes[] = 'ip:'.hash('sha256', $ip);
        }

        foreach ($scopes as $scope) {
            foreach (['minute', 'hour', 'day'] as $window) {
                $this->increment($scope, $window);
            }
        }
    }

    public function used(string $scope, string $window): int
    {
        $key = $this->periodKey($window);

        $cached = cache()->get("ai.ratelimit.{$scope}.{$window}.{$key}");
        if ($cached !== null) {
            return (int) $cached;
        }

        $row = ChatbotRateLimit::where('scope', $scope)
            ->where('window', $window)
            ->where('period_key', $key)
            ->first();

        $value = $row?->hits ?? 0;
        cache()->put("ai.ratelimit.{$scope}.{$window}.{$key}", $value, now()->addSeconds(10));

        return $value;
    }

    public function remaining(string $scope, string $window, string $provider): int
    {
        $limit = $this->limitFor($scope, $this->configKeyFor($window), $provider);
        if ($limit <= 0) {
            return PHP_INT_MAX;
        }

        return max(0, $limit - $this->used($scope, $window));
    }

    private function increment(string $scope, string $window): void
    {
        $key = $this->periodKey($window);
        [$start, $end] = $this->windowBounds($window);

        ChatbotRateLimit::upsert(
            [
                'scope'            => $scope,
                'period_key'       => $key,
                'window'           => $window,
                'hits'             => 1,
                'limit'            => 0,
                'window_starts_at' => $start,
                'window_ends_at'   => $end,
                'created_at'       => now(),
                'updated_at'       => now(),
            ],
            ['scope', 'period_key', 'window'],
            [
                'hits'       => app('db')->raw('hits + 1'),
                'updated_at' => now(),
            ],
        );

        cache()->forget("ai.ratelimit.{$scope}.{$window}.{$key}");
    }

    private function limitFor(string $scope, string $key, string $provider): int
    {
        if ($scope === 'global') {
            return (int) config("chatbot.rate_limit.{$key}", 0);
        }

        if (Str::startsWith($scope, 'provider:')) {
            return (int) config("chatbot.{$provider}.daily_limit", 0);
        }

        // model / ip scopes inherit the provider day limit
        return (int) config("chatbot.{$provider}.daily_limit", 0);
    }

    private function configKeyFor(string $window): string
    {
        return match ($window) {
            'minute' => 'per_minute',
            'hour'   => 'per_hour',
            default  => 'per_day',
        };
    }

    private function periodKey(string $window): string
    {
        return match ($window) {
            'minute' => now()->format('YmdHi'),
            'hour'   => now()->format('YmdH'),
            default  => now()->format('Ymd'),
        };
    }

    /** @return array{0:\DateTimeInterface,1:\DateTimeInterface} */
    private function windowBounds(string $window): array
    {
        return match ($window) {
            'minute' => [now()->startOfMinute(), now()->endOfMinute()],
            'hour'   => [now()->startOfHour(), now()->endOfHour()],
            default  => [now()->startOfDay(), now()->endOfDay()],
        };
    }
}
