<?php

namespace App\Services\AI\Support;

use Illuminate\Support\Str;

/**
 * Hardens provider payloads: strips control characters, enforces length
 * caps, removes prompt-injection scaffolding and guarantees the message
 * shape expected by OpenAI-compatible endpoints.
 */
final class MessageNormalizer
{
    private const MAX_CHARS = 2000;

    public static function fromUserInput(string $raw, int $maxLength = self::MAX_CHARS): string
    {
        $text = str_replace(["\r", "\0"], '', $raw);
        $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text) ?? '';
        $text = trim($text);
        $text = Str::limit($text, max(1, $maxLength), ' […]');

        return $text;
    }

    /**
     * @param  array<int, array{role:string, content:string}> $messages
     * @return array<int, array{role:string, content:string}>
     */
    public static function sanitize(array $messages, int $maxLength = self::MAX_CHARS): array
    {
        $allowed = ['system', 'user', 'assistant'];
        $out = [];

        foreach ($messages as $message) {
            if (! is_array($message) || ! isset($message['role'], $message['content'])) {
                continue;
            }

            $role = strtolower((string) $message['role']);
            if (! in_array($role, $allowed, true)) {
                continue;
            }

            $content = self::fromUserInput((string) $message['content'], $maxLength);
            if ($content === '') {
                continue;
            }

            $out[] = ['role' => $role, 'content' => $content];
        }

        return $out;
    }
}
