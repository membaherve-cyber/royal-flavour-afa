<?php

use App\Http\Controllers\Admin\ChatbotAdminController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\KnowledgeController;
use App\Http\Controllers\Admin\LeadController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public website (preserves the existing page set / URLs / SEO structure)
|--------------------------------------------------------------------------
*/
Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/prestations', [PageController::class, 'prestations'])->name('prestations');
Route::get('/specialites', [PageController::class, 'specialites'])->name('specialites');
Route::get('/services', fn () => redirect()->route('prestations'));
Route::get('/evenements-prives', [PageController::class, 'events'])->defaults('universe', 'prive')->name('events.prive');
Route::get('/evenements-professionnels', [PageController::class, 'events'])->defaults('universe', 'pro')->name('events.pro');
Route::get('/evenements-associatifs', [PageController::class, 'events'])->defaults('universe', 'asso')->name('events.asso');
Route::get('/vente-a-emporter', [PageController::class, 'takeaway'])->name('takeaway');
Route::get('/photos-videos', [PageController::class, 'gallery'])->name('gallery');
Route::get('/qui-sommes-nous', [PageController::class, 'about'])->name('about');
Route::get('/faq', [PageController::class, 'faq'])->name('faq');
Route::get('/contact', [PageController::class, 'contact'])->name('contact');
Route::get('/devis', [PageController::class, 'quote'])->name('quote');
Route::get('/mentions-legales', [PageController::class, 'legal'])->name('legal');
Route::get('/confidentialite', [PageController::class, 'privacy'])->name('privacy');
Route::get('/conditions-reservation', [PageController::class, 'conditions'])->name('conditions');

Route::post('/contact', [PageController::class, 'submitContact'])->name('contact.submit');
Route::post('/devis', [PageController::class, 'submitQuote'])->name('quote.submit');
Route::get('/merci', [PageController::class, 'thanks'])->name('thanks');

Route::get('/sitemap.xml', fn () => response()->file(public_path('sitemap.xml')))->name('sitemap');

/*
|--------------------------------------------------------------------------
| Administration (role protected)
|--------------------------------------------------------------------------
*/
Route::prefix('admin')->name('admin.')->middleware(['auth', 'role:admin,staff'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/conversations', [ChatbotAdminController::class, 'conversations'])->name('conversations');
    Route::get('/conversations/{conversation}', [ChatbotAdminController::class, 'conversation'])->name('conversations.show');
    Route::get('/ai-monitoring', [ChatbotAdminController::class, 'monitoring'])->name('monitoring');
    Route::get('/analytics', [ChatbotAdminController::class, 'analytics'])->name('analytics');
    Route::get('/settings', [ChatbotAdminController::class, 'settings'])->name('settings');
    Route::post('/settings', [ChatbotAdminController::class, 'saveSettings'])->name('settings.save');

    Route::get('/knowledge', [KnowledgeController::class, 'index'])->name('knowledge');
    Route::post('/knowledge', [KnowledgeController::class, 'store'])->name('knowledge.store');
    Route::put('/knowledge/{entry}', [KnowledgeController::class, 'update'])->name('knowledge.update');
    Route::delete('/knowledge/{entry}', [KnowledgeController::class, 'destroy'])->name('knowledge.destroy');
    Route::post('/knowledge/{entry}/publish', [KnowledgeController::class, 'togglePublish'])->name('knowledge.publish');

    Route::get('/leads', [LeadController::class, 'index'])->name('leads');
    Route::get('/leads/{lead}', [LeadController::class, 'show'])->name('leads.show');
    Route::put('/leads/{lead}', [LeadController::class, 'update'])->name('leads.update');
    Route::post('/leads/{lead}/followup', [LeadController::class, 'addFollowUp'])->name('leads.followup');
});

require __DIR__.'/auth.php';
