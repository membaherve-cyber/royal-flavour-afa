<?php

namespace App\Services\AI\Support;

use Illuminate\Support\Str;

/**
 * Guarantees every assistant reply is safe, on-brand, bilingual and free of
 * invented prices, technical leakage or markdown the UI cannot render.
 */
final class ResponseNormalizer
{
    /** Vendor signatures that must never reach a visitor. */
    private const LEAK_PATTERNS = [
        '/as an ai (language )?model[,.]*/iu'      => '',
        '/i am (chatgpt|gpt-?\d*|gemini|llama|groq)[,.]*/iu' => '',
        '/(generated|powered) by (groq|gemini|google|openai|meta)/iu' => '',
        '/\b(openai|gpt-oss-\d+b|gemini-[\d\.]+|llama-[\d\.\-]+|mixtral)\b/iu' => '[modèle]',
        '/https?:\/\/api\.(groq|generativelanguage)[^\s]*/iu' => '[service]',
        '/"?(role|content|system_fingerprint|finish_reason)"?\s*:/i' => '',
        '/```(?:json|sql|php|bash|sh|python|javascript|js)?\s*\n.*?\n```/su' => '',
    ];

    /** The chatbot must never invent commercial facts. */
    private const FORBIDDEN_CLAIMS = [
        '/\b(gratuit|free of charge|offert)\b/iu',
        '/\b(\d[\d\s\.]*)\s*(xaf|fcfa|f cfa)\b/iu',
        '/\b(promotion|remise|réduction|discount|solde)\s*(de\s*)?\d/iu',
        '/\b(disponible|available|confirmé|confirmed)\b(?=[^.]*\b(date|créneau|slot)\b)/iu',
    ];

    public static function clean(string $text): string
    {
        $text = PromptInjectionGuard::redact($text);

        foreach (self::LEAK_PATTERNS as $pattern => $replacement) {
            $text = preg_replace($pattern, $replacement, $text) ?? $text;
        }

        // Normalise whitespace / newlines
        $text = preg_replace("/\n{3,}/", "\n\n", $text) ?? $text;
        $text = str_replace("\r", '', $text);

        return trim($text);
    }

    /**
     * Strip responses that assert prices or confirm availability.
     * Returns null when the whole reply must be discarded.
     */
    public static function guardCommercialClaims(string $text, string $language = 'fr'): ?string
    {
        foreach (self::FORBIDDEN_CLAIMS as $pattern) {
            if (preg_match($pattern, $text)) {
                return null;
            }
        }

        return $text;
    }

    public static function safeFallback(string $language = 'fr'): string
    {
        return $language === 'en'
            ? "I'm sorry, I can't confirm that detail right now. A member of the Royal Flavor by AFA team will get back to you shortly — you can also reach us directly on WhatsApp."
            : "Je suis désolé, je ne peux pas confirmer ce détail pour le moment. Un membre de l'équipe Royal Flavor by AFA vous recontactera rapidement — vous pouvez aussi nous joindre directement sur WhatsApp.";
    }

    public static function unavailableNotice(string $language = 'fr'): string
    {
        return $language === 'en'
            ? "I'm currently experiencing a technical issue and can't answer that. Our team remains available on WhatsApp and by phone to help you plan your event."
            : "Je rencontre actuellement un problème technique et ne peux pas répondre à cette question. Notre équipe reste disponible sur WhatsApp et par téléphone pour vous aider à organiser votre événement.";
    }

    /** Convert light markdown (**bold**, lists) to the subset the widget renders. */
    public static function toWidgetMarkdown(string $text): string
    {
        $text = preg_replace('/\*\*(.+?)\*\*/u', '<strong>$1</strong>', $text) ?? $text;
        $text = preg_replace('/^[\s]*[-•]\s+/mu', '· ', $text) ?? $text;

        return Str::limit($text, 4000);
    }
}
