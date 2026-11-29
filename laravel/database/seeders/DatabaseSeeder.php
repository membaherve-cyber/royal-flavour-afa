<?php

namespace Database\Seeders;

use App\Models\ChatbotKnowledge;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * Seeds the verified knowledge base from site.config.json + src/data/*.json.
 * Seeds ONLY verified business information — nothing is invented.
 */
final class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->users();
        $this->companyAndServices();
        $this->menus();
        $this->formules();
        $this->events();
        $this->faq();
        $this->intents();
    }

    private function users(): void
    {
        if (User::where('email', 'admin@royalflavour.local')->exists()) {
            return;
        }

        User::create([
            'name'     => 'Administrateur',
            'email'    => 'admin@royalflavour.local',
            'password' => Hash::parse(env('ADMIN_PASSWORD_HASH', Hash::make('change-me-now'))),
            'role'     => 'admin',
        ]);
    }

    private function add(string $category, string $title, string $bodyFr, ?string $bodyEn, array $keywords, int $priority = 100): void
    {
        ChatbotKnowledge::updateOrCreate(
            ['category' => $category, 'title' => $title],
            [
                'body_fr'      => $bodyFr,
                'body_en'      => $bodyEn,
                'keywords'     => $keywords,
                'priority'     => $priority,
                'is_published' => true,
                'source'       => 'seeded_from_site_config',
            ]
        );
    }

    private function companyAndServices(): void
    {
        $this->add('company', 'Présentation Royal Flavor by AFA',
            "Royal Flavor by AFA est un service de traiteur et d'événementiel au Cameroun proposant une cuisine camerounaise, africaine et européenne raffinée pour des réceptions de 10 à 1 000 invités. Nous prenons en charge tout ou partie de l'organisation : repas servi au buffet ou à table, cocktail d'accueil, livraison de repas chauds et location de matériel de réception.",
            "Royal Flavor by AFA is a catering and events service in Cameroon offering refined Cameroonian, African and European cuisine for receptions from 10 to 1,000 guests. We handle full or partial organisation: buffet or plated dining, welcome cocktails, hot meal delivery and reception equipment rental.",
            ['royal flavor', 'traiteur', 'catering', 'qui êtes-vous', 'who are you', 'entreprise', 'company', 'présentation'], 10);

        $this->add('company', 'Coordonnées et contact',
            "Téléphone principal : +237 695 51 15 34. Téléphone secondaire : +237 677 91 58 00. WhatsApp : mêmes numéros. Vous pouvez aussi utiliser le formulaire de contact ou l'assistant de devis sur ce site.",
            "Primary phone: +237 695 51 15 34. Secondary phone: +237 677 91 58 00. WhatsApp: same numbers. You can also use the contact form or the quote assistant on this site.",
            ['contact', 'téléphone', 'phone', 'numéro', 'joindre', 'whatsapp', 'email', 'reach'], 20);

        $this->add('services', 'Services proposés',
            "Nos services : repas servi au buffet (dressage, nappage, service en salle) ; repas servi à table (menu en plusieurs services avec équipe dédiée) ; cocktails et mises en bouche salées et sucrées ; livraison de repas chauds et plateaux d'entreprise ; location de matériel (vaisselle, chafing dishes, tables, chaises) ; formule clé en main avec un seul interlocuteur.",
            "Our services: buffet dining (setup, presentation, room service); plated table service (multi-course with dedicated team); cocktails with sweet and savoury bites; hot meal and corporate platter delivery; equipment rental (tableware, chafing dishes, tables, chairs); turnkey coordination with one point of contact.",
            ['service', 'prestation', 'buffet', 'cocktail', 'livraison', 'matériel', 'location', 'services', 'offer'], 20);

        $this->add('booking', 'Comment réserver',
            "Pour réserver : 1) indiquez le type d'événement, la date, la ville et le nombre d'invités ; 2) votre demande est enregistrée avec une référence unique ; 3) notre équipe l'étudie et prépare un devis personnalisé ; 4) seul le personnel autorisé confirme une réservation — jamais automatiquement. Capacité : de 10 à 1 000 invités.",
            "To book: 1) tell us the event type, date, city and guest count; 2) your enquiry is recorded with a unique reference; 3) our team reviews it and prepares a personalised quotation; 4) only authorised staff confirm a booking — never automatically. Capacity: 10 to 1,000 guests.",
            ['réserver', 'réservation', 'booking', 'book', 'confirmer', 'capacité', 'capacity', 'guests'], 30);

        $this->add('quotation', 'Comment obtenir un devis',
            "Toutes nos prestations sont établies sur devis personnalisé — nous n'affichons et n'inventons jamais de prix. Pour obtenir un devis : décrivez votre événement (type, date, ville, nombre d'invités), indiquez vos préférences culinaires et votre style de prestation, puis laissez vos coordonnées. Notre équipe vous enverra un devis détaillé.",
            "All our services are quoted on a personalised basis — we never display or invent prices. To get a quotation: describe your event (type, date, city, guest count), tell us your culinary preferences and service style, then leave your contact details. Our team will send a detailed quotation.",
            ['devis', 'prix', 'quotation', 'quote', 'prix', 'cost', 'combien', 'how much', 'tarif'], 25);

        $this->add('payment', 'Paiement et acompte',
            "Le règlement d'acompte s'effectue après validation de votre devis personnalisé avec notre équipe. Contactez-nous sur WhatsApp avec votre référence de dossier. Le module de paiement Mobile Money est actuellement désactivé.",
            "The deposit is settled after your personalised quotation is validated with our team. Contact us on WhatsApp with your file reference. The Mobile Money payment module is currently disabled.",
            ['paiement', 'acompte', 'payment', 'mobile money', 'mtn', 'orange'], 60);

        $this->add('policy', 'Allergies et régimes alimentaires',
            "Toute allergie ou contrainte alimentaire doit être signalée lors de la demande de devis. Notre équipe confirmera la faisabilité en cuisine avant validation — l'assistant ne peut pas garantir une préparation sans allergène.",
            "Any allergy or dietary requirement must be reported with the quote request. Our team will confirm feasibility in the kitchen before validation — the assistant cannot guarantee allergen-free preparation.",
            ['allergie', 'allergy', 'végétarien', 'vegetarian', 'vegan', 'halal', 'régime', 'diet'], 35);
    }

    private function menus(): void
    {
        $path = dirname(__DIR__, 2).'/../resources/data/menus.json';
        if (! is_file($path)) { return; }

        $menus = json_decode((string) file_get_contents($path), true);
        if (! is_array($menus) || empty($menus['cuisines'])) { return; }

        foreach ($menus['cuisines'] as $index => $cuisine) {
            $this->add('menu', $cuisine['title']['fr'] ?? 'Cuisine',
                ($cuisine['intro']['fr'] ?? '')."\n\nPlats : ".
                implode(', ', array_map(fn ($i) => $i['name']['fr'], array_slice($cuisine['items'], 0, 12))),
                ($cuisine['intro']['en'] ?? '')."\n\nDishes: ".
                implode(', ', array_map(fn ($i) => $i['name']['fr'], array_slice($cuisine['items'], 0, 12))),
                array_merge(
                    [Str::slug($cuisine['id'])],
                    array_map(fn ($i) => Str::lower($i['name']['fr']), array_slice($cuisine['items'], 0, 8))
                ),
                40 + $index * 5
            );

            // Individual dishes for precise lookup
            foreach ($cuisine['items'] as $item) {
                $this->add('menu', $item['name']['fr'],
                    $item['description']['fr']." (Cuisine ".($cuisine['title']['fr'] ?? '').", course: ".($item['course'] ?? '').").",
                    null,
                    [Str::lower($item['name']['fr']), $item['id']],
                    200
                );
            }
        }
    }

    private function formules(): void
    {
        $path = dirname(__DIR__, 2).'/../resources/data/formules.json';
        if (! is_file($path)) { return; }

        $formules = json_decode((string) file_get_contents($path), true);
        if (! is_array($formules) || empty($formules['formules'])) { return; }

        foreach ($formules['formules'] as $formule) {
            $this->add('formule', $formule['name']['fr'],
                ($formule['tagline']['fr'] ?? '')."\nInclus : ".
                implode(', ', array_map(fn ($i) => $i['fr'], $formule['includes'] ?? [])).
                "\nIdéal pour : ".
                implode(', ', array_map(fn ($i) => $i['fr'], $formule['idealFor'] ?? [])).". Sur devis.",
                null,
                array_merge([Str::lower($formule['id']), Str::lower($formule['name']['fr'])],
                    array_map(fn ($i) => Str::lower($i['fr']), $formule['includes'] ?? [])),
                50
            );
        }
    }

    private function events(): void
    {
        $path = dirname(__DIR__, 2).'/../resources/data/events.json';
        if (! is_file($path)) { return; }

        $events = json_decode((string) file_get_contents($path), true);
        if (! is_array($events) || empty($events['events'])) { return; }

        foreach ($events['events'] as $event) {
            $this->add('event.'.$event['id'], $event['title']['fr'],
                ($event['intro']['fr'] ?? '')."\nNous prenons en charge : ".
                implode(', ', array_map(fn ($h) => $h['fr'], $event['handles'] ?? [])).
                "\nTypes : ".implode(', ', array_map(fn ($s) => $s['label']['fr'], $event['subtypes'] ?? [])).". Sur devis.",
                null,
                array_merge([Str::lower($event['id']), Str::lower($event['slug'])],
                    array_map(fn ($s) => Str::lower($s['label']['fr']), $event['subtypes'] ?? [])),
                55
            );
        }
    }

    private function faq(): void
    {
        $path = dirname(__DIR__, 2).'/../resources/data/faq.json';
        if (! is_file($path)) { return; }

        $faq = json_decode((string) file_get_contents($path), true);
        if (! is_array($faq) || empty($faq['faq'])) { return; }

        foreach ($faq['faq'] as $index => $item) {
            $this->add('faq', $item['q']['fr'], $item['a']['fr'], null,
                array_merge([Str::lower($item['q']['fr'])], explode(' ', Str::lower($item['q']['fr']))),
                70 + $index
            );
        }
    }

    private function intents(): void
    {
        \App\Models\ChatbotIntents::upsert(
            [
                ['key' => 'greeting',   'label_fr' => 'Salutation',   'label_en' => 'Greeting',    'is_active' => true, 'priority' => 10],
                ['key' => 'price_inquiry','label_fr' => 'Demande de prix','label_en' => 'Price inquiry','is_active' => true, 'priority' => 20],
                ['key' => 'menu_general','label_fr' => 'Question menu','label_en' => 'Menu question','is_active' => true, 'priority' => 30],
                ['key' => 'booking_how','label_fr' => 'Réservation',  'label_en' => 'Booking',     'is_active' => true, 'priority' => 40],
                ['key' => 'quote_how',  'label_fr' => 'Demande de devis','label_en' => 'Quote request','is_active' => true, 'priority' => 50],
                ['key' => 'handover',   'label_fr' => 'Transfert humain','label_en' => 'Human handover','is_active' => true, 'priority' => 5],
            ],
            ['key'],
            ['label_fr', 'label_en', 'is_active', 'priority']
        );
    }
}
