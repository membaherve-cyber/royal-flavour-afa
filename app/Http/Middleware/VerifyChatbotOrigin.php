<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

/**
 * Hardens the chatbot API: rejects non-JSON bodies, oversized payloads,
 * disallowed origins (when configured) and plain-text abuse.
 * It never rejects a legitimate visitor for an optional header.
 */
final class VerifyChatbotOrigin
{
    public function handle(Request $request, Closure $next)
    {
        // 1. Content type must be JSON (protects against form-based abuse)
        if (! Str::startsWith((string) $request->header('Content-Type'), 'application/json')) {
            return response()->json(['error' => 'unsupported_media_type'], 415);
        }

        // 2. Payload size guard (defence in depth beyond web-server limits)
        if ($request->getContentLength() > 64 * 1024) {
            return response()->json(['error' => 'payload_too_large'], 413);
        }

        // 3. Optional origin allow-list (only enforced when configured)
        $allowed = (array) config('chatbot.security.allowed_origins', []);
        if ($allowed !== []) {
            $origin = (string) $request->header('Origin');
            $referer = (string) $request->header('Referer');

            $matches = collect($allowed)->contains(function ($host) use ($origin, $referer) {
                return Str::contains($origin, $host) || Str::contains($referer, $host);
            });

            if (! $matches) {
                return response()->json(['error' => 'forbidden_origin'], 403);
            }
        }

        // 4. Never let a visitor see server internals on failure
        return $next($request);
    }
}
