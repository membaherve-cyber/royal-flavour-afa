<?php

namespace App\Services\AI;

class LocalIntelligenceEngine
{
    /**
     * Process message using local intelligence rules.
     * Returns null if no high-confidence local intent matches.
     */
    public static function match(string $message, string $lang = 'fr'): ?array
    {
        $q = mb_strtolower(trim($message), 'UTF-8');
        $knowledge = KnowledgeRetriever::loadKnowledge();

        // 1. Greetings
        if (preg_match('/^(bonjour|bonsoir|salut|hello|hi|coucou|bienvenue|hey)\b/ui', $q)) {
            $reply = $lang === 'en'
                ? "Hello and welcome to Royal Flavor by AFA! I am your catering & events assistant. How may I assist you today? You can explore our menus, plan an event, or request a customized quotation."
                : "Bonjour et bienvenue chez Royal Flavor by AFA ! Je suis votre assistante traiteur & événementiel. Comment puis-je vous accompagner aujourd'hui ? Vous pouvez découvrir nos spécialités culinaires, planifier une réception ou demander un devis sur mesure.";
            return ResponseNormalizer::normalize('local', 'rule-engine-v1', $reply, 15, 60, 5, ['intent' => 'greeting']);
        }

        // 2. Capacity / Number of guests
        if (preg_match('/(combien d\'invit[ée]s|capacit[ée]|combien de personnes|minimum d\'invit[ée]s|maximum d\'invit[ée]s|how many guests|capacity)/ui', $q)) {
            $reply = $lang === 'en'
                ? "Royal Flavor by AFA caters events from 10 up to 1,000 guests! Whether it is an intimate family dinner, a gala, or a large wedding, we deliver tailored service."
                : "Royal Flavor by AFA prend en charge vos réceptions de 10 à 1 000 invités ! Qu'il s'agisse d'un repas de famille intimiste, d'un séminaire d'entreprise ou d'un grand mariage, nous adaptons nos formules à votre envergure.";
            return ResponseNormalizer::normalize('local', 'rule-engine-v1', $reply, 15, 65, 6, ['intent' => 'capacity']);
        }

        // 3. Pricing Policy (Strict: "Sur devis")
        if (preg_match('/(combien (coute|co[uû]te|pour)|vos prix|vos tarifs|tarifs|tarif|le prix|grille tarifaire|how much|prices|cost)/ui', $q)) {
            $reply = $lang === 'en'
                ? "At Royal Flavor by AFA, each reception is unique. Our services are exclusively customized upon quotation (« Sur devis »), with no standard fixed prices, taking into account your guest count (10 to 1,000), menu choices, and services required. Would you like to draft a quotation request now?"
                : "Chez Royal Flavor by AFA, chaque événement est unique. Nos prestations s'effectuent exclusivement « Sur devis personnalisé », sans prix standardisé, selon le nombre d'invités (10 à 1 000), le choix des mets et les services souhaités. Souhaitez-vous que nous préparions votre demande de devis ensemble dès maintenant ?";
            return ResponseNormalizer::normalize('local', 'rule-engine-v1', $reply, 20, 80, 8, ['intent' => 'pricing_policy']);
        }

        // 4. Contact & Phones
        if (preg_match('/(num[ée]ro|t[ée]l[ée]phone|contact|appeler|joindre|whatsapp|adresse|phone|call|reach)/ui', $q)) {
            $reply = $lang === 'en'
                ? "You can reach Royal Flavor by AFA directly by phone at +237 695 51 15 34 (Main) or +237 677 91 58 00 (Secondary). You can also chat directly on WhatsApp at +237 695 51 15 34!"
                : "Vous pouvez joindre Royal Flavor by AFA directement au +237 695 51 15 34 (Principal) ou au +237 677 91 58 00 (Secondaire). Vous pouvez également démarrer un échange direct sur WhatsApp au +237 695 51 15 34 !";
            return ResponseNormalizer::normalize('local', 'rule-engine-v1', $reply, 15, 60, 5, ['intent' => 'contact_info']);
        }

        // 5. Human Handover
        if (preg_match('/(humain|conseiller|parler [aà] quelqu\'un|agent|responsable|directeur|human|representative|agent)/ui', $q)) {
            $reply = $lang === 'en'
                ? "I am connecting you with Chef Afah and our event team! You can reach our coordinator directly on WhatsApp at +237 695 51 15 34 or call +237 677 91 58 00 for immediate personalized assistance."
                : "Je vous mets immédiatement en relation avec Chef Afah et notre équipe événementielle ! Vous pouvez joindre notre chargée de réception sur WhatsApp au +237 695 51 15 34 ou appeler au +237 677 91 58 00 pour un accompagnement sur mesure.";
            return ResponseNormalizer::normalize('local', 'rule-engine-v1', $reply, 15, 70, 5, ['intent' => 'human_handover']);
        }

        return null;
    }
}
