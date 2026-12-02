<?php

namespace App\Services\AI\Support;

use Illuminate\Support\Str;

/**
 * Token budgeting. Real provider-reported usage is always preferred and
 * recorded; the estimator is used ONLY when a provider does not report usage,
 * so statistics are never fabricated.
 */
final class TokenManager
{
    /** Conservative estimator (~4 chars/token) for Latin scripts. */
    public static function estimate(string $text): int
    {
        $charsPerToken = max(1, (int) config('chatbot.memory.chars_per_token', 4));

        return (int) ceil(Str::length(trim($text)) / $charsPerToken);
    }

    /**
     * Build a message array that respects the configured input budget.
     * Keeps: system prompt + rolling summary + most recent N messages.
     *
     * @param  array<int, array{role:string,content:string}> $history  oldest → newest
     * @return array<int, array{role:string,content:string}>
     */
    public static function buildBoundedContext(
        string $systemPrompt,
        ?string $rollingSummary,
        array $history,
        int $maxInputTokens,
        int $historyMessages,
    ): array {
        $budget = max(200, $maxInputTokens - self::estimate($systemPrompt) - 64);
        $used   = $rollingSummary ? self::estimate($rollingSummary) : 0;

        $system = ['role' => 'system', 'content' => $systemPrompt];

        if ($rollingSummary) {
            $system[] = ['role' => 'system', 'content' => "Résumé du contexte jusqu'ici:\n".$rollingSummary];
        }

        // Take the newest messages that still fit; older ones are dropped (never invented)
        $selected = [];
        foreach (array_reverse($history) as $message) {
            $cost = self::estimate((string) $message['content']);
            if ($used + $cost > $budget || count($selected) >= $historyMessages) {
                break;
            }
            $used += $cost;
            array_unshift($selected, $message);
        }

        return array_merge($system, $selected);
    }

    /** Clamp output length. */
    public static function clampOutputTokens(int $requested): int
    {
        return min(max(64, $requested), (int) config('chatbot.memory.max_output_tokens', 450));
    }
}
