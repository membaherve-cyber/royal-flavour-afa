<?php

namespace App\Services\AI;

use App\Models\ChatbotUnanswered;
use App\Services\AI\Support\AIResponse;
use Illuminate\Support\Str;

/**
 * Layer 1 — Local PHP Intelligence.
 * Answers common enquiries instantly with zero external API calls and zero
 * quota cost, using verified business data only. Confidence scoring decides
 * whether a local answer is good enough, otherwise the gateway escalates.
 */
final class LocalIntelligenceEngine
{
    public function __construct(
        private readonly \App\Services\AI\Support\KnowledgeRetriever $knowledge,
        private readonly \App\Services\AI\Support\ResponseNormalizer $normalizer,
    ) {}

    /**
     * Attempt a local answer. Returns a failed AIResponse (never an exception)
     * when confidence is below threshold, so the gateway escalates cleanly.
     */
    public function answer(string $message, string $language = 'fr', array $context = []): AIResponse
    {
        $text      = Str::lower(trim($message));
        $threshold = (float) config('chatbot.local.confidence_threshold', 0.72);

        $handlers = [
            'greeting'          => ['handleGreeting',          1.0],
            'farewell'          => ['handleFarewell',          1.0],
            'thanks'            => ['handleThanks',            1.0],
            'handover'          => ['handleHandover',          1.0],
            'price_inquiry'     => ['handlePrice',             1.0],
            'company_info'      => ['handleCompanyInfo',       0.95],
            'contact_info'      => ['handleContactInfo',       0.95],
            'services_overview' => ['handleServices',          0.90],
            'menu_general'      => ['handleMenu',              0.85],
            'capacity'          => ['handleCapacity',          0.95],
            'booking_how'       => ['handleBookingHow',        0.90],
            'quote_how'         => ['handleQuoteHow',          0.90],
            'cuisine_types'     => ['handleCuisines',          0.88],
            'delivery'          => ['handleDelivery',          0.88],
            'equipment'         => ['handleEquipment',         0.88],
        ];

        foreach ($handlers as $key => [$method, $confidence]) {
            if ($this->matches($key, $text, $language)) {
                if ($confidence < $threshold) {
                    continue;
                }

                $reply = $this->{$method}($language, $text, $context);

                if ($reply !== null) {
                    return AIResponse::success(
                        $this->normalizer->toWidgetMarkdown($reply),
                        'local',
                        null, null, null, false, null,
                        ['intent' => $key, 'confidence' => $confidence],
                    );
                }
            }
        }

        // Nothing matched confidently → record the gap so admins can extend
        // the knowledge base, then let the gateway escalate.
        try {
            $existing = ChatbotUnanswered::where('question', Str::limit($message, 400))
                ->where('language', $language)
                ->first();

            if ($existing) {
                $existing->increment('occurrences');
            } else {
                ChatbotUnanswered::create([
                    'conversation_id' => $context['conversation_id'] ?? null,
                    'question'        => Str::limit($message, 400),
                    'language'        => $language,
                    'detected_intent' => null,
                ]);
            }
        } catch (\Throwable) {
            // Never block the visitor because logging failed
        }

        return AIResponse::failure('no_local_match', 'No confident local answer.', null, null, true, 'local');
    }

    // -----------------------------------------------------------------
    // Pattern matching (keywords + synonyms, FR & EN)
    // -----------------------------------------------------------------

    private function matches(string $intent, string $text, string $language): bool
    {
        foreach ($this->patterns($intent, $language) as $needle) {
            if (Str::contains($text, $needle)) {
                return true;
            }
        }

        return false;
    }

    /** @return string[] */
    private function patterns(string $intent, string $language): array
    {
        $fr = [
            'greeting'          => ['bonjour', 'bonsoir', 'salut', 'hello', 'coucou', 'hey', 'bonne journée'],
            'farewell'          => ['au revoir', 'merci beaucoup', 'à bientôt', 'bye', 'goodbye', 'bonne soirée'],
            'thanks'            => ['merci', 'thanks', 'thank you', 'c\'est gentil'],
            'handover'          => ['parler à un humain', 'agent humain', 'conseiller', 'responsable', 'une personne', 'réclamation', 'allerg', 'urgent'],
            'price_inquiry'     => ['prix', 'combien', 'coût', 'cout', 'tarif', 'devis', 'price', 'cost', 'how much', 'quote'],
            'company_info'      => ['qui êtes', 'qui etes', 'à propos', 'a propos', 'votre entreprise', 'presentation', 'présentation', 'who are you', 'about you', 'royal flavor'],
            'contact_info'      => ['contact', 'téléphone', 'telephone', 'appeler', 'joindre', 'numéro', 'numero', 'whatsapp', 'email', 'mail'],
            'services_overview' => ['service', 'prestation', 'proposez', 'offrez', 'que faites', 'offer', 'what do you'],
            'menu_general'      => ['menu', 'plat', 'carte', 'mets', 'nourriture', 'repas', 'dish', 'food', 'meal', 'cuisine'],
            'capacity'          => ['combien de personnes', 'nombre de personnes', 'capacité', 'capacite', 'invités', 'invites', 'guest', 'people', 'personnes'],
            'booking_how'       => ['réserver', 'reserver', 'réservation', 'reservation', 'booking', 'book', 'confirmer une date', 'réserver une date'],
            'quote_how'         => ['demander un devis', 'obtenir un devis', 'faire une demande', 'devis personnalisé', 'request a quote', 'get a quote'],
            'cuisine_types'     => ['camerounaise', 'cameroonian', 'africaine', 'african', 'européenne', 'european', 'type de cuisine', 'cuisine'],
            'delivery'          => ['livraison', 'livrer', 'emporter', 'delivery', 'takeaway', 'pickup', 'livrez-vous'],
            'equipment'         => ['matériel', 'materiel', 'location de matériel', 'chaises', 'tables', 'vaisselle', 'rental', 'equipment'],
        ];

        $en = [
            'greeting'          => ['hello', 'hi', 'hey', 'good morning', 'good evening'],
            'farewell'          => ['bye', 'goodbye', 'see you', 'have a good'],
            'thanks'            => ['thank', 'thanks', 'appreciate'],
            'handover'          => ['speak to a human', 'human agent', 'real person', 'manager', 'complaint', 'allerg', 'urgent'],
            'price_inquiry'     => ['price', 'cost', 'how much', 'quote', 'rate', 'charge'],
            'company_info'      => ['who are you', 'about you', 'your company', 'tell me about', 'royal flavor'],
            'contact_info'      => ['contact', 'phone', 'call', 'number', 'whatsapp', 'email', 'reach you'],
            'services_overview' => ['service', 'what do you offer', 'what do you do', 'provide'],
            'menu_general'      => ['menu', 'dish', 'food', 'meal', 'eat', 'cuisine', 'dishes'],
            'capacity'          => ['how many people', 'how many guests', 'capacity', 'guests', 'people'],
            'booking_how'       => ['book', 'booking', 'reserve', 'reservation', 'confirm a date'],
            'quote_how'         => ['request a quote', 'get a quote', 'ask for a quote', 'quotation'],
            'cuisine_types'     => ['cameroonian', 'african', 'european', 'type of cuisine', 'cuisine'],
            'delivery'          => ['delivery', 'deliver', 'takeaway', 'pickup', 'do you deliver'],
            'equipment'         => ['equipment', 'rental', 'chairs', 'tables', 'tableware', 'rent'],
        ];

        $set = $language === 'en' ? $en : $fr;

        return $set[$intent] ?? [];
    }

    // -----------------------------------------------------------------
    // Handlers — verified facts only, never invented
    // -----------------------------------------------------------------

    private function handleGreeting(string $lang): string
    {
        return $lang === 'en'
            ? "Hello and welcome to **Royal Flavor by AFA**! 👋\n\nI'm your virtual assistant for catering and events. I can help you:\n· Discover our Cameroonian, African and European specialties\n· Plan an event (wedding, birthday, corporate, official reception)\n· Request a personalised quote\n\nHow may I help you today?"
            : "Bonjour et bienvenue chez **Royal Flavor by AFA** ! 👋\n\nJe suis votre assistant virtuel traiteur et événementiel. Je peux vous aider à :\n· Découvrir nos spécialités camerounaises, africaines et européennes\n· Organiser un événement (mariage, anniversaire, entreprise, réception officielle)\n· Demander un devis personnalisé\n\nComment puis-je vous aider aujourd'hui ?";
    }

    private function handleFarewell(string $lang): string
    {
        return $lang === 'en'
            ? "Thank you for visiting Royal Flavor by AFA. We look forward to catering your event — feel free to come back any time. Have a lovely day!"
            : "Merci de votre visite chez Royal Flavor by AFA. Nous serions honorés de cuisiner pour votre événement — revenez quand vous le souhaitez. Excellente journée !";
    }

    private function handleThanks(string $lang): string
    {
        return $lang === 'en'
            ? "You're very welcome! If you'd like, I can help you put together a quote request for your event. 😊"
            : "Avec grand plaisir ! Si vous le souhaitez, je peux vous aider à préparer une demande de devis pour votre événement. 😊";
    }

    private function handleHandover(string $lang): string
    {
        return $lang === 'en'
            ? "Of course — I'm transferring your request to a member of our team right away.\n\nYou can also reach us directly:\n· **+237 695 51 15 34**\n· **+237 677 91 58 00**\n· WhatsApp: same numbers\n\nEverything you've told me so far will be passed on, so you won't need to repeat it."
            : "Bien sûr — je transmets votre demande à un membre de notre équipe immédiatement.\n\nVous pouvez également nous joindre directement :\n· **+237 695 51 15 34**\n· **+237 677 91 58 00**\n· WhatsApp : mêmes numéros\n\nToutes les informations que vous m'avez déjà communiquées seront transmises — vous n'aurez rien à répéter.";
    }

    private function handlePrice(string $lang): string
    {
        return $lang === 'en'
            ? "All our catering services are quoted on request — we never display or estimate prices, because every event is unique (guest count, menu, venue, level of service).\n\nTo receive an accurate, personalised quotation I'll need:\n· The type of event\n· The date\n· The city / venue\n· The number of guests\n· Your preferred catering style\n\nWould you like me to start collecting these now?"
            : "Toutes nos prestations traiteur sont établies sur devis — nous n'affichons ni n'estimons jamais de prix, car chaque événement est unique (nombre d'invités, menu, lieu, niveau de service).\n\nPour vous établir un devis précis et personnalisé, j'ai besoin de :\n· Le type d'événement\n· La date\n· La ville / le lieu\n· Le nombre d'invités\n· Le style de prestation souhaité\n\nSouhaitez-vous que nous commencions à recueillir ces informations ?";
    }

    private function handleCompanyInfo(string $lang): string
    {
        return $lang === 'en'
            ? "**Royal Flavor by AFA** is a catering and events service offering refined Cameroonian, African and European cuisine for receptions from 10 to 1,000 guests.\n\nOur tagline: *\"Every bite, a royal experience.\"*\n\nWe handle full or partial event coordination — from buffet or plated dining to welcome cocktails, hot meal delivery and banquet equipment rental."
            : "**Royal Flavor by AFA** est un service de traiteur et d'événementiel proposant une cuisine camerounaise, africaine et européenne raffinée pour des réceptions de 10 à 1 000 invités.\n\nNotre signature : *« Chaque bouchée, une expérience royale. »*\n\nNous prenons en charge tout ou partie de l'organisation — du repas servi au buffet ou à table, au cocktail d'accueil, en passant par la livraison de repas chauds et la location de matériel de réception.";
    }

    private function handleContactInfo(string $lang): string
    {
        return $lang === 'en'
            ? "You can reach the Royal Flavor by AFA team:\n· **+237 695 51 15 34** (primary)\n· **+237 677 91 58 00** (secondary)\n· WhatsApp: same numbers\n\nYou can also use the contact form or the quote assistant on this site."
            : "L'équipe Royal Flavor by AFA est joignable :\n· **+237 695 51 15 34** (principal)\n· **+237 677 91 58 00** (secondaire)\n· WhatsApp : mêmes numéros\n\nVous pouvez aussi utiliser le formulaire de contact ou l'assistant de devis sur ce site.";
    }

    private function handleServices(string $lang): string
    {
        return $lang === 'en'
            ? "Our services:\n· **Buffet dining** — full setup, presentation and room service\n· **Plated table service** — multi-course meals with a dedicated team\n· **Cocktails & appetisers** — sweet and savoury finger food on trays\n· **Delivery** — hot meals and corporate platters\n· **Equipment rental** — tableware, chafing dishes, tables, chairs\n· **Turnkey coordination** — one single point of contact\n\nWhich of these interests you?"
            : "Nos services :\n· **Repas servi au buffet** — dressage, nappage et service en salle\n· **Repas servi à table** — menu en plusieurs services avec équipe dédiée\n· **Cocktails & mises en bouche** — bouchées salées et sucrées servies sur plateau\n· **Livraison** — repas chauds et plateaux d'entreprise\n· **Location de matériel** — vaisselle, chafing dishes, tables, chaises\n· **Clé en main** — un seul interlocuteur pour toute l'organisation\n\nLequel vous intéresse ?";
    }

    private function handleMenu(string $lang, string $text): string
    {
        // Pull real dishes from the catalogue — never invented
        $dishNames = \App\Models\ChatbotKnowledge::query()
            ->where('is_published', true)
            ->where('category', 'menu')
            ->limit(6)
            ->pluck('title')
            ->all();

        if ($dishNames !== []) {
            $list = '· '.implode("\n· ", $dishNames);

            return $lang === 'en'
                ? "Here is a selection from our menu:\n{$list}\n\nYou can explore the full catalogue on the **Specialties** page, or tell me the type of event you're planning and I'll suggest suitable options."
                : "Voici une sélection de notre menu :\n{$list}\n\nVous pouvez consulter le catalogue complet sur la page **Spécialités**, ou me préciser le type d'événement que vous organisez et je vous suggérerai des options adaptées.";
        }

        return $lang === 'en'
            ? "Our menu covers **Cameroonian, African and European** cuisines across starters, main courses, sides, appetisers, desserts and beverages — including signature dishes like Ndolé, Poulet DG, Poisson braisé and Riz jollof.\n\nYou can browse everything on the **Specialties** page. Would you like suggestions for a specific type of event?"
            : "Notre menu couvre les cuisines **camerounaise, africaine et européenne** : entrées, plats, accompagnements, mises en bouche, desserts et boissons — avec des plats signatures comme le Ndolé, le Poulet DG, le Poisson braisé ou le Riz jollof.\n\nVous pouvez tout consulter sur la page **Spécialités**. Souhaitez-vous des suggestions pour un type d'événement particulier ?";
    }

    private function handleCapacity(string $lang): string
    {
        return $lang === 'en'
            ? "We cater events from **10 to 1,000 guests**. Our logistics, service team and equipment are scaled to your guest count.\n\nHow many guests are you expecting?"
            : "Nous organisons des événements de **10 à 1 000 invités**. Notre logistique, notre équipe de service et notre matériel sont dimensionnés selon le nombre de convives.\n\nCombien d'invités attendez-vous ?";
    }

    private function handleBookingHow(string $lang): string
    {
        return $lang === 'en'
            ? "Here's how booking works:\n1. Share your event details with me (type, date, guests, city)\n2. I record your enquiry and generate a reference\n3. Our team reviews it and prepares a personalised quotation\n4. **Only our staff confirm a booking** — never automatically\n\nShall we start? I'll just need your event type and date."
            : "Voici comment fonctionne une réservation :\n1. Vous me communiquez les détails (type, date, invités, ville)\n2. J'enregistre votre demande et génère une référence\n3. Notre équipe l'étudie et prépare un devis personnalisé\n4. **Seul notre personnel confirme une réservation** — jamais automatiquement\n\nOn commence ? J'ai juste besoin du type d'événement et de la date.";
    }

    private function handleQuoteHow(string $lang): string
    {
        return $lang === 'en'
            ? "Requesting a quote is simple:\n1. Tell me about your event (type, date, city, guest count)\n2. Tell me your food preferences or catering style\n3. Leave your name and phone number\n4. I show you a full summary for confirmation\n5. Your request is recorded with a unique reference and sent to our team\n\nNothing is charged and no price is invented — our staff will send you a proper quotation. Shall we begin?"
            : "Demander un devis est simple :\n1. Décrivez votre événement (type, date, ville, nombre d'invités)\n2. Indiquez vos préferences culinaires ou le style de prestation\n3. Laissez votre nom et votre téléphone\n4. Je vous présente un récapitulatif complet à confirmer\n5. Votre demande est enregistrée avec une référence unique et transmise à notre équipe\n\nRien n'est facturé et aucun prix n'est inventé — notre équipe vous enverra un véritable devis. On commence ?";
    }

    private function handleCuisines(string $lang): string
    {
        return $lang === 'en'
            ? "We offer **three culinary universes**, which you can combine in a single menu:\n· **Cameroonian** — Ndolé, Poulet DG, Eru & waterfufu, Koki, Poisson braisé…\n· **African** — Riz jollof, Poulet yassa, Thiéboudienne, Mafé…\n· **European** — Filet de bœuf sauce poivre, Poulet rôti, Lasagnes…\n\nWould you like suggestions for your event?"
            : "Nous proposons **trois univers culinaires**, que vous pouvez associer dans un même menu :\n· **Camerounaise** — Ndolé, Poulet DG, Eru & waterfufu, Koki, Poisson braisé…\n· **Africaine** — Riz jollof, Poulet yassa, Thiéboudienne, Mafé…\n· **Européenne** — Filet de bœuf sauce poivre, Poulet rôti, Lasagnes…\n\nSouhaitez-vous des suggestions pour votre événement ?";
    }

    private function handleDelivery(string $lang): string
    {
        return $lang === 'en'
            ? "Yes, we offer **delivery of hot meals** and corporate platters, plus on-site catering service.\n\nTo confirm logistics, I'll need your **city and the event address** in your quote request — delivery zones and fees are confirmed by our team, never estimated."
            : "Oui, nous assurons la **livraison de repas chauds** et de plateaux d'entreprise, ainsi que le service traiteur sur place.\n\nPour confirmer la logistique, j'aurai besoin de **votre ville et de l'adresse de l'événement** dans votre demande de devis — les zones et frais de livraison sont confirmés par notre équipe, jamais estimés.";
    }

    private function handleEquipment(string $lang): string
    {
        return $lang === 'en'
            ? "Yes, we provide **equipment rental**: tableware, chafing dishes, tables, chairs and reception accessories.\n\nOur team will confirm exact quantities and availability for your guest count when preparing your quotation."
            : "Oui, nous assurons la **location de matériel** : vaisselle, chafing dishes, tables, chaises et accessoires de réception.\n\nNotre équipe confirmera les quantités exactes et la disponibilité selon votre nombre d'invités lors de la préparation de votre devis.";
    }
}
