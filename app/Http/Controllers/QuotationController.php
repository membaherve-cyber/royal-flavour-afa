<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class QuotationController
{
    /**
     * Submit a quotation request from Chatbot or Devis Wizard.
     */
    public function store(Request $request): JsonResponse
    {
        $fullName = trim((string) $request->input('full_name', ''));
        $phone = trim((string) $request->input('phone', ''));
        $eventType = trim((string) $request->input('event_type', 'Réception'));
        $guestCount = (int) $request->input('guest_count', 50);

        if (empty($fullName) || empty($phone)) {
            return response()->json([
                'success' => false,
                'error' => 'Full name and phone number are required.',
            ], 422);
        }

        $reference = 'RF-' . date('Ymd') . '-' . strtoupper(substr(md5(uniqid()), 0, 4));

        $data = [
            'reference_code' => $reference,
            'full_name' => $fullName,
            'phone' => $phone,
            'email' => $request->input('email'),
            'city' => $request->input('city', 'Douala / Yaoundé'),
            'event_type' => $eventType,
            'event_date' => $request->input('event_date'),
            'guest_count' => max(10, min(1000, $guestCount)),
            'formula_pack' => $request->input('formula_pack'),
            'selected_dishes' => (array) $request->input('selected_dishes', []),
            'budget_estimate' => $request->input('budget_estimate'),
            'status' => 'submitted',
            'created_at' => date('c'),
        ];

        return response()->json([
            'success' => true,
            'reference_code' => $reference,
            'message' => 'Demande de devis enregistrée avec succès. Notre équipe vous recontactera sous 24h.',
            'quotation' => $data,
        ], 201);
    }
}
