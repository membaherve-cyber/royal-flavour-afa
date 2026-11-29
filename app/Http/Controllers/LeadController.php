<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LeadController
{
    /**
     * Store or update a CRM Lead.
     */
    public function store(Request $request): JsonResponse
    {
        $fullName = trim((string) $request->input('full_name', ''));
        $phone = trim((string) $request->input('phone', ''));

        if (empty($fullName) || empty($phone)) {
            return response()->json(['success' => false, 'error' => 'Name and phone required'], 422);
        }

        $lead = [
            'id' => rand(100, 9999),
            'full_name' => $fullName,
            'phone' => $phone,
            'email' => $request->input('email'),
            'city' => $request->input('city'),
            'status' => 'new',
            'lead_score' => 15,
            'created_at' => date('c'),
        ];

        return response()->json([
            'success' => true,
            'lead' => $lead,
        ]);
    }
}
