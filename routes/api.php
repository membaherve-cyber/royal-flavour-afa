<?php

use App\Http\Controllers\BookingController;
use App\Http\Controllers\ChatbotController;
use App\Http\Controllers\LeadController;
use App\Http\Controllers\QuotationController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes for Royal Flavor by AFA Enterprise Hybrid AI Assistant
|--------------------------------------------------------------------------
*/

Route::prefix('v1/chatbot')->group(function () {
    Route::post('/message', [ChatbotController::class, 'message']);
    Route::get('/knowledge', [ChatbotController::class, 'knowledge']);
    Route::get('/health', [ChatbotController::class, 'health']);
    Route::post('/lead', [LeadController::class, 'store']);
    Route::post('/quotation', [QuotationController::class, 'store']);
    Route::post('/booking', [BookingController::class, 'store']);
    Route::get('/booking/check-availability', [BookingController::class, 'checkAvailability']);
});
