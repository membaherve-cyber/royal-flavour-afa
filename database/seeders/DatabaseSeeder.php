<?php

namespace Database\Seeders;

use App\Models\ChatbotKnowledge;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

final class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            BackofficeSeeder::class,
        ]);

        $this->users();
        $this->chatbotKnowledge();
    }

    private function users(): void
    {
        if (User::where('email', 'admin@royalflavour.cm')->exists()) {
            return;
        }

        User::create([
            'name'     => 'Propriétaire',
            'email'    => 'admin@royalflavour.cm',
            'password' => Hash::make('RoyalFlavour2026!'),
            'role'     => 'owner',
        ]);

        User::create([
            'name'     => 'Comptable',
            'email'    => 'comptable@royalflavour.cm',
            'password' => Hash::make('Compta2026!'),
            'role'     => 'accountant',
        ]);
    }

    private function chatbotKnowledge(): void
    {
        if (ChatbotKnowledge::count() > 0) {
            return;
        }

        $entries = [
            ['company', 'Présentation Royal Flavor by AFA',
             "Royal Flavor by AFA est un service de traiteur et d'événementiel au Cameroun proposant une cuisine camerounaise, africaine et européenne raffinée pour des réceptions de 10 à 1 000 invités.",
             'Royal Flavor by AFA is a catering and events service in Cameroon offering refined Cameroonian, African and European cuisine for receptions from 10 to 1,000 guests.',
             ['royal flavor', 'traiteur', 'catering', 'qui êtes-vous', 'who are you'], 10],
            ['company', 'Coordonnées et contact',
             'Téléphone principal : +237 695 51 15 34. Téléphone secondaire : +237 677 91 58 00. WhatsApp : mêmes numéros.',
             'Primary phone: +237 695 51 15 34. Secondary: +237 677 91 58 00. WhatsApp: same numbers.',
             ['contact', 'téléphone', 'phone', 'whatsapp', 'joindre'], 20],
            ['services', 'Services proposés',
             'Nos services : repas servi au buffet ; repas servi à table ; cocktails et mises en bouche ; livraison de repas chauds ; location de matériel ; formule clé en main.',
             'Our services: buffet dining; plated table service; cocktails and appetisers; hot meal delivery; equipment rental; turnkey coordination.',
             ['service', 'prestation', 'buffet', 'cocktail', 'livraison', 'location'], 20],
            ['booking', 'Comment réserver',
             'Pour réserver : indiquez le type d\'événement, la date, la ville et le nombre d\'invités. Votre demande est enregistrée avec une référence unique. Seul le personnel autorisé confirme une réservation.',
             'To book: tell us the event type, date, city and guest count. Your enquiry is recorded with a unique reference. Only authorised staff confirm a booking.',
             ['réserver', 'réservation', 'booking', 'confirmer', 'capacité'], 30],
            ['quotation', 'Comment obtenir un devis',
             'Toutes nos prestations sont établies sur devis personnalisé — nous n\'affichons et n\'inventons jamais de prix. Pour obtenir un devis : décrivez votre événement et laissez vos coordonnées.',
             'All our services are quoted on a personalised basis — we never display or invent prices. To get a quotation: describe your event and leave your contact details.',
             ['devis', 'prix', 'quotation', 'quote', 'cost', 'combien', 'how much'], 25],
            ['payment', 'Paiement et acompte',
             'Le règlement d\'acompte s\'effectue après validation de votre devis personnalisé. Contactez-nous sur WhatsApp avec votre référence de dossier.',
             'The deposit is settled after your personalised quotation is validated. Contact us on WhatsApp with your file reference.',
             ['paiement', 'acompte', 'payment', 'mobile money'], 60],
        ];

        foreach ($entries as [$cat, $title, $fr, $en, $keywords, $priority]) {
            ChatbotKnowledge::updateOrCreate(
                ['category' => $cat, 'title' => $title],
                ['body_fr' => $fr, 'body_en' => $en, 'keywords' => $keywords,
                 'priority' => $priority, 'is_published' => true, 'source' => 'seeded']
            );
        }
    }
}
