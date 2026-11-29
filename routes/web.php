<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes — Royal Flavor by AFA
|--------------------------------------------------------------------------
| Serves the compiled React SPA (public/index.html) for every page URL,
| preserving the original site's full route set and SEO structure.
| The AI chatbot API lives in routes/api.php under /api/chatbot.
*/

$spaPages = [
    '/', '/index.html',
    '/prestations', '/formules', '/services',
    '/specialites', '/menus',
    '/evenements-prives', '/evenements-professionnels', '/evenements-associatifs',
    '/vente-a-emporter', '/livraison-et-materiel',
    '/photos-videos', '/galerie',
    '/qui-sommes-nous', '/a-propos',
    '/faq', '/contact', '/devis', '/merci', '/paiement',
    '/mentions-legales', '/confidentialite', '/conditions-reservation',
    '/_styleguide',
];

Route::get('/{any}', function () {
    $path = public_path('index.html');

    if (file_exists($path)) {
        return response()->file($path, ['Content-Type' => 'text/html; charset=UTF-8']);
    }

    abort(404, 'Compiled site not found. Run: npm run build');
})->where('any', '.*');
