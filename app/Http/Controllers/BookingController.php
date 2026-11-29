<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BookingController
{
    /**
     * Check event date availability.
     */
    public function checkAvailability(Request $request): JsonResponse
    {
        $date = $request->input('date');
        return response()->json([
            'success' => true,
            'date' => $date,
            'available' => true,
            'note' => 'Date tentatively open. Final confirmation requires staff review.',
        ]);
    }

    /**
     * Store booking enquiry.
     */
    public function store(Request $request): JsonResponse
    {
        $reference = 'RF-BK-' . date('Ymd') . '-' . strtoupper(substr(md5(uniqid()), 0, 4));

        return response()->json([
            'success' => true,
            'booking_reference' => $reference,
            'status' => 'new_enquiry',
            'message' => 'Réservation pré-enregistrée. Notre chargée d’événement prendra contact pour validation.',
        ], 201);
    }
}
