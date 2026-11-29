<?php

use App\Http\Controllers\Api\ChatController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Hybrid AI Chatbot API (AI Gateway is the ONLY path to Groq / Gemini)
|--------------------------------------------------------------------------
| The frontend never talks to external AI providers directly.
*/

Route::prefix('api/chatbot')->middleware(['chatbot.origin', 'throttle:chatbot'])->group(function () {
    Route::post('/message', [ChatController::class, 'message'])->name('chatbot.message');
    Route::get('/bootstrap', [ChatController::class, 'bootstrap'])->name('chatbot.bootstrap');
    Route::get('/suggestions', [ChatController::class, 'suggestions'])->name('chatbot.suggestions');
    Route::get('/conversation/{uuid}', [ChatController::class, 'conversation'])->name('chatbot.conversation');
    Route::post('/conversation/{uuid}/clear', [ChatController::class, 'clear'])->name('chatbot.clear');
    Route::post('/conversation/{uuid}/feedback', [ChatController::class, 'feedback'])->name('chatbot.feedback');
    Route::post('/conversation/{uuid}/handover', [ChatController::class, 'handover'])->name('chatbot.handover');
    Route::post('/conversation/{uuid}/quote', [ChatController::class, 'submitQuote'])->name('chatbot.quote');
});
