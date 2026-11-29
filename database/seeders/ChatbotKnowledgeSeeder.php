<?php

namespace Database\Seeders;

use App\Models\ChatbotKnowledge;
use Illuminate\Database\Seeder;

class ChatbotKnowledgeSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'category' => 'general',
                'keywords' => ['capacite', 'invites', 'personnes', 'combien'],
                'question_fr' => 'Quelle est la capacité d’accueil de Royal Flavor by AFA ?',
                'answer_fr' => 'Royal Flavor by AFA prend en charge des événements de 10 à 1 000 invités (mariages, cérémonies, banquets, cocktails et repas d’entreprise).',
                'question_en' => 'What is the guest capacity of Royal Flavor by AFA?',
                'answer_en' => 'Royal Flavor by AFA caters events from 10 to 1,000 guests (weddings, ceremonies, banquets, cocktails, and corporate dining).',
            ],
            [
                'category' => 'pricing',
                'keywords' => ['prix', 'tarif', 'combien', 'devis', 'cout'],
                'question_fr' => 'Pourquoi vos menus n’affichent-ils pas de prix ?',
                'answer_fr' => 'Chez Royal Flavor by AFA, chaque réception est unique. Toutes nos prestations sont établies « Sur devis personnalisé » selon le nombre d’invités, les mets choisis et les options de service.',
                'question_en' => 'Why are there no fixed prices on your menus?',
                'answer_en' => 'At Royal Flavor by AFA, each event is unique. All services are custom-quoted (« Sur devis ») based on guest count, selected cuisine, and service options.',
            ],
            [
                'category' => 'cuisines',
                'keywords' => ['cuisines', 'plats', 'specialites', 'camerounais', 'africain'],
                'question_fr' => 'Quelles cuisines proposez-vous ?',
                'answer_fr' => 'Nous proposons trois univers gastronomiques : Cuisine Camerounaise (Ndolé, Poulet DG, Eru, Koki, Poisson braisé), Cuisine Africaine et Cuisine Européenne raffinée.',
                'question_en' => 'What types of cuisines do you offer?',
                'answer_en' => 'We offer three culinary universes: Authentic Cameroonian (Ndolé, Poulet DG, Eru, Koki, Grilled fish), Pan-African, and refined European cuisine.',
            ],
            [
                'category' => 'contact',
                'keywords' => ['contact', 'telephone', 'appeler', 'whatsapp', 'douala', 'yaounde'],
                'question_fr' => 'Comment contacter Royal Flavor by AFA ?',
                'answer_fr' => 'Vous pouvez nous joindre par téléphone ou WhatsApp au +237 695 51 15 34 (Principal) et +237 677 91 58 00 (Secondaire).',
                'question_en' => 'How can I contact Royal Flavor by AFA?',
                'answer_en' => 'You can reach us by phone or WhatsApp at +237 695 51 15 34 (Main) and +237 677 91 58 00 (Secondary).',
            ],
        ];

        foreach ($items as $item) {
            ChatbotKnowledge::updateOrCreate(
                ['question_fr' => $item['question_fr']],
                $item
            );
        }
    }
}
