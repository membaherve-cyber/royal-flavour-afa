<?php

namespace App\Services\AI\Support;

use App\Models\ChatbotKnowledge;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;

/**
 * Layer 4 — verified business knowledge retrieval.
 * Returns ONLY information published by administrators. If nothing matches,
 * it returns null so the gateway can answer honestly instead of inventing.
 */
final class KnowledgeRetriever
{
    /** @var Collection<int, ChatbotKnowledge>|null */
    private ?Collection $cache = null;

    public function published(): Collection
    {
        if ($this->cache === null) {
            $this->cache = ChatbotKnowledge::query()
                ->where('is_published', true)
                ->orderBy('priority')
                ->orderBy('updated_at', 'desc')
                ->get(['id', 'category', 'title', 'body_fr', 'body_en', 'keywords', 'priority']);
        }

        return $this->cache;
    }

    public function flush(): void
    {
        $this->cache = null;
    }

    /**
     * Best matching knowledge entries for a question.
     *
     * @return Collection<int, ChatbotKnowledge>
     */
    public function search(string $question, string $language = 'fr', int $limit = 3): Collection
    {
        $terms = $this->tokenise($question, $language);
        if ($terms === []) {
            return collect();
        }

        return $this->published()
            ->map(function (ChatbotKnowledge $entry) use ($terms) {
                $score = 0.0;
                $haystack = Str::lower($entry->title.' '.$entry->body_fr.' '.$entry->body_en.' '.implode(' ', (array) ($entry->keywords ?? [])));

                foreach ($terms as $term) {
                    if (Str::contains($haystack, $term)) {
                        $score += Str::contains(Str::lower($entry->title), $term) ? 2.0 : 1.0;
                    }
                }

                $score += max(0, 200 - (int) $entry->priority) / 1000;

                return ['entry' => $entry, 'score' => $score];
            })
            ->filter(fn ($row) => $row['score'] > 0)
            ->sortByDesc('score')
            ->take($limit)
            ->pluck('entry');
    }

    /**
     * Compose a verified fallback answer. Returns null when the knowledge
     * base has no confident match — the gateway then answers honestly.
     */
    public function fallbackAnswer(string $question, string $language = 'fr'): ?string
    {
        $entries = $this->search($question, $language, 2);
        if ($entries->isEmpty()) {
            return null;
        }

        $parts = $entries
            ->map(fn (ChatbotKnowledge $entry) => $language === 'en'
                ? trim((string) ($entry->body_en ?: $entry->body_fr))
                : trim((string) $entry->body_fr))
            ->filter()
            ->take(2)
            ->values();

        if ($parts->isEmpty()) {
            return null;
        }

        $contact = $language === 'en'
            ? "\n\nFor anything more specific, our team is available on WhatsApp at +237 695 51 15 34."
            : "\n\nPour toute précision, notre équipe reste disponible sur WhatsApp au +237 695 51 15 34.";

        return $parts->implode("\n\n").$contact;
    }

    /** Public facts injected into the system prompt (never invented by the model). */
    public function systemFacts(): string
    {
        $entries = $this->published()->take(40);

        if ($entries->isEmpty()) {
            return '';
        }

        return $entries
            ->map(fn (ChatbotKnowledge $e) => "• {$e->category} — {$e->title}: ".Str::limit(trim((string) $e->body_fr), 260))
            ->implode("\n");
    }

    /** @return string[] */
    private function tokenise(string $text, string $language): array
    {
        $stop = $language === 'en'
            ? ['the', 'and', 'for', 'you', 'your', 'with', 'are', 'is', 'can', 'do', 'does', 'have', 'how', 'what', 'we', 'my', 'a', 'to', 'of', 'in', 'on', 'i', 'me']
            : ['le', 'la', 'les', 'et', 'pour', 'vous', 'votre', 'avec', 'est', 'sont', 'nous', 'je', 'un', 'une', 'des', 'de', 'du', 'à', 'au', 'aux', 'en', 'sur', 'comment', 'quoi', 'quel', 'quelle', 'mes', 'ma', 'mon', 'je'];

        $words = preg_split('/[^\p{L}\p{N}]+/u', Str::lower($text)) ?: [];

        $words = array_values(array_filter($words, fn ($w) => Str::length($w) >= 3 && ! in_array($w, $stop, true)));

        return array_slice(array_unique($words), 0, 12);
    }
}
