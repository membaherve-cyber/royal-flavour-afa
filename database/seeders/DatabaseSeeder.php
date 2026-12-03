<?php

namespace Database\Seeders;

use App\Models\ChatbotKnowledge;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * Creates one backoffice account per role, each with a unique
 * cryptographically random password.
 *
 * Passwords are printed ONCE to the console during seeding and are
 * never stored in plain text anywhere. The business owner must save
 * them immediately. All accounts have must_change_password = true
 * so each user is prompted to set their own password on first login.
 */
final class DatabaseSeeder extends Seeder
{
    /** Plaintext passwords collected during seeding, printed at the end. */
    public static array $credentials = [];

    public function run(): void
    {
        $this->backofficeUsers();
        $this->chatbotKnowledge();
    }

    private function backofficeUsers(): void
    {
        if (User::where('email', 'like', '%@royalflavour.cm')->exists()) {
            $this->command?->warn('Users already exist — skipping account creation.');
            return;
        }

        $accounts = [
            ['name' => 'Propriétaire — Direction',       'email' => 'owner@royalflavour.cm',      'role' => 'owner'],
            ['name' => 'Directeur Général',              'email' => 'manager@royalflavour.cm',    'role' => 'general_manager'],
            ['name' => 'Comptable',                      'email' => 'comptable@royalflavour.cm',  'role' => 'accountant'],
            ['name' => 'Responsable Achats',             'email' => 'achats@royalflavour.cm',     'role' => 'procurement_officer'],
            ['name' => 'Responsable Événements',         'email' => 'evenements@royalflavour.cm', 'role' => 'event_manager'],
            ['name' => 'Chef de Cuisine',                'email' => 'cuisine@royalflavour.cm',    'role' => 'kitchen_manager'],
            ['name' => 'Personnel',                      'email' => 'staff@royalflavour.cm',      'role' => 'staff'],
        ];

        foreach ($accounts as [$name, $email, $role]) {
            $password = $this->generatePassword();

            User::create([
                'name'     => $name,
                'email'    => $email,
                'password' => Hash::make($password),
                'role'     => $role,
                'must_change_password' => true,
            ]);

            self::$credentials[] = ['name' => $name, 'email' => $email, 'role' => $role, 'password' => $password];
        }

        $this->printCredentials();
    }

    /**
     * Cryptographically random 20-character password:
     * uppercase + lowercase + digits + special characters.
     */
    private function generatePassword(): string
    {
        $upper  = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
        $lower  = 'abcdefghijkmnpqrstuvwxyz';
        $digits = '23456789';
        $special = '!@#$%&*+-=';

        // Guarantee at least one of each type
        $password = $upper[RandomInt($upper)]
                  . $lower[RandomInt($lower)]
                  . $digits[RandomInt($digits)]
                  . $special[RandomInt($special)];

        // Fill the rest (20 chars total) with a random mix
        $all = $upper . $lower . $digits . $special;
        for ($i = strlen($password); $i < 20; $i++) {
            $password .= $all[RandomInt($all)];
        }

        return str_shuffle($password);
    }

    private function printCredentials(): void
    {
        $this->command?->warn('');
        $this->command?->warn('╔══════════════════════════════════════════════════════════════════╗');
        $this->command?->warn('║  BACKOFFICE ACCOUNTS — SAVE THESE CREDENTIALS NOW                 ║');
        $this->command?->warn('║  These passwords are shown ONCE and cannot be recovered later.    ║');
        $this->command?->warn('║  Each user must change their password on first login.             ║');
        $this->command?->warn('╠══════════════════════════════════════════════════════════════════╣');

        foreach (self::$credentials as $cred) {
            $this->command?->warn(sprintf(
                '║  %-28s  %-34s  %s',
                $cred['role'],
                $cred['email'],
                $cred['password'],
            ));
        }

        $this->command?->warn('╚══════════════════════════════════════════════════════════════════╝');
        $this->command?->warn('');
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
            ['policy', 'Allergies et régimes alimentaires',
             'Toute allergie ou contrainte alimentaire doit être signalée lors de la demande de devis. Notre équipe confirmera la faisabilité en cuisine avant validation — l\'assistant ne peut pas garantir une préparation sans allergène.',
             'Any allergy or dietary requirement must be reported with the quote request. Our team will confirm feasibility in the kitchen before validation — the assistant cannot guarantee allergen-free preparation.',
             ['allergie', 'allergy', 'végétarien', 'vegetarian', 'vegan', 'halal', 'régime', 'diet'], 35],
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

if (! function_exists('RandomInt')) {
    function RandomInt(string $pool): int
    {
        return random_int(0, strlen($pool) - 1);
    }
}
