<?php

namespace App\Services\AI;

class TokenManager
{
    private const DEFAULT_INPUT_BUDGET = 4000;
    private const DEFAULT_OUTPUT_LIMIT = 450;

    /**
     * Approximate token count (roughly 4 characters per token).
     */
    public static function estimateTokens(string $text): int
    {
        return (int) ceil(mb_strlen($text, 'UTF-8') / 4);
    }

    /**
     * Truncate message history to fit within token budget (sliding window).
     */
    public static function optimizeHistory(array $messages, int $maxInputBudget = self::DEFAULT_INPUT_BUDGET): array
    {
        $systemMessages = [];
        $conversationMessages = [];

        foreach ($messages as $msg) {
            if (($msg['role'] ?? '') === 'system') {
                $systemMessages[] = $msg;
            } else {
                $conversationMessages[] = $msg;
            }
        }

        // Keep system prompts first
        $budget = $maxInputBudget;
        foreach ($systemMessages as $sys) {
            $budget -= self::estimateTokens($sys['content'] ?? '');
        }

        // Keep last 6 messages if budget permits
        $retained = [];
        for ($i = count($conversationMessages) - 1; $i >= 0; $i--) {
            $msg = $conversationMessages[$i];
            $cost = self::estimateTokens($msg['content'] ?? '');
            if ($budget - $cost <= 0 && count($retained) >= 2) {
                break;
            }
            $budget -= $cost;
            array_unshift($retained, $msg);
            if (count($retained) >= 8) {
                break;
            }
        }

        return array_merge($systemMessages, $retained);
    }
}
