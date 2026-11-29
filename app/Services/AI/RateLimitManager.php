<?php

namespace App\Services\AI;

class RateLimitManager
{
    private const MAX_REQUESTS_PER_MINUTE = 60;

    /**
     * Check if client/IP is rate limited.
     */
    public static function isRateLimited(string $identifier): bool
    {
        $hash = md5($identifier);
        $file = sys_get_temp_dir() . "/ratelimit_{$hash}.json";

        if (!file_exists($file)) {
            return false;
        }

        $data = json_decode(file_get_contents($file), true);
        if (!$data) {
            return false;
        }

        // Clean window if > 60 seconds
        if (time() - $data['window_start'] > 60) {
            @unlink($file);
            return false;
        }

        return ($data['count'] ?? 0) >= self::MAX_REQUESTS_PER_MINUTE;
    }

    /**
     * Increment usage counter for client/IP.
     */
    public static function hit(string $identifier): void
    {
        $hash = md5($identifier);
        $file = sys_get_temp_dir() . "/ratelimit_{$hash}.json";

        $now = time();
        $data = ['window_start' => $now, 'count' => 1];

        if (file_exists($file)) {
            $existing = json_decode(file_get_contents($file), true);
            if ($existing && ($now - $existing['window_start']) <= 60) {
                $data = [
                    'window_start' => $existing['window_start'],
                    'count' => ($existing['count'] ?? 0) + 1,
                ];
            }
        }

        @file_put_contents($file, json_encode($data));
    }
}
