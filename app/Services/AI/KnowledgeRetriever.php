<?php

namespace App\Services\AI;

class KnowledgeRetriever
{
    private static ?array $knowledgeCache = null;

    /**
     * Load knowledge base from project data files.
     */
    public static function loadKnowledge(): array
    {
        if (self::$knowledgeCache !== null) {
            return self::$knowledgeCache;
        }

        $baseDir = dirname(__DIR__, 3);
        $knowledge = [
            'brand' => [
                'name' => 'Royal Flavor by AFA',
                'phones' => ['+237 695 51 15 34', '+237 677 91 58 00'],
                'whatsapp' => '+237 695 51 15 34',
                'capacity' => '10 à 1 000 invités',
                'cuisines' => ['Camerounaise', 'Africaine', 'Européenne'],
                'services' => [
                    'Buffets chauds et froids',
                    'Service à table (Maître d’hôtel & serveurs)',
                    'Cocktails apéritifs & dînatoires',
                    'Livraison de repas chauds en barquettes',
                    'Location de vaisselle, tables, chaises et matériel',
                ],
                'pricing_policy' => 'Sur devis personnalisé uniquement (aucun prix fixe standard)',
            ],
            'dishes' => [],
            'packs' => [],
            'faq' => [],
        ];

        // Load menus if available
        $menusFile = $baseDir . '/src/data/menus.json';
        if (file_exists($menusFile)) {
            $menusData = json_decode(file_get_contents($menusFile), true);
            if (is_array($menusData)) {
                foreach ($menusData as $category) {
                    foreach ($category['items'] ?? [] as $item) {
                        $knowledge['dishes'][] = [
                            'name' => $item['name']['fr'] ?? $item['name'] ?? '',
                            'name_en' => $item['name']['en'] ?? '',
                            'category' => $category['title']['fr'] ?? '',
                            'description' => $item['description']['fr'] ?? '',
                        ];
                    }
                }
            }
        }

        // Load formules if available
        $formulesFile = $baseDir . '/src/data/formules.json';
        if (file_exists($formulesFile)) {
            $knowledge['packs'] = json_decode(file_get_contents($formulesFile), true) ?: [];
        }

        // Load FAQs if available
        $faqFile = $baseDir . '/src/data/faq.json';
        if (file_exists($faqFile)) {
            $knowledge['faq'] = json_decode(file_get_contents($faqFile), true) ?: [];
        }

        self::$knowledgeCache = $knowledge;
        return $knowledge;
    }

    /**
     * Search knowledge base for relevant snippets given a user prompt.
     */
    public static function search(string $query, string $lang = 'fr'): array
    {
        $knowledge = self::loadKnowledge();
        $q = mb_strtolower($query, 'UTF-8');
        $results = [];

        // Check dishes
        foreach ($knowledge['dishes'] as $dish) {
            $dname = mb_strtolower($dish['name'], 'UTF-8');
            if (str_contains($q, $dname) || (!empty($dish['name_en']) && str_contains($q, mb_strtolower($dish['name_en'], 'UTF-8')))) {
                $results[] = "Plat: {$dish['name']} ({$dish['category']}) - {$dish['description']}";
            }
        }

        // Check FAQs
        foreach ($knowledge['faq'] as $faq) {
            $question = mb_strtolower($faq['q'][$lang] ?? $faq['q']['fr'] ?? '', 'UTF-8');
            if (str_contains($q, 'prix') || str_contains($q, 'combien') || str_contains($q, 'tarif')) {
                if (str_contains($question, 'prix')) {
                    $results[] = "Information Tarification: " . ($faq['a'][$lang] ?? $faq['a']['fr'] ?? '');
                }
            }
            if (str_contains($q, 'livraison') && str_contains($question, 'livraison')) {
                $results[] = "Information Livraison: " . ($faq['a'][$lang] ?? $faq['a']['fr'] ?? '');
            }
        }

        return array_slice($results, 0, 5);
    }
}
