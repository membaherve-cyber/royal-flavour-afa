<?php

namespace App\Http\Controllers;

use App\Services\AI\AIGateway;
use App\Services\AI\KnowledgeRetriever;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ChatbotController
{
    /**
     * Handle incoming chat message from frontend.
     */
    public function message(Request $request): JsonResponse
    {
        $message = trim((string) $request->input('message', ''));
        if (empty($message)) {
            return response()->json([
                'success' => false,
                'error' => 'Message cannot be empty',
            ], 422);
        }

        $history = (array) $request->input('history', []);
        $lang = in_array($request->input('lang'), ['fr', 'en']) ? $request->input('lang') : 'fr';
        $clientId = (string) ($request->ip() ?: 'guest');

        $response = AIGateway::processMessage($message, $history, $lang, $clientId);

        return response()->json($response);
    }

    /**
     * Get verified knowledge base categories and FAQ snippets.
     */
    public function knowledge(): JsonResponse
    {
        $knowledge = KnowledgeRetriever::loadKnowledge();
        return response()->json([
            'success' => true,
            'data' => $knowledge,
        ]);
    }

    /**
     * Health check endpoint for AI Gateway & Providers.
     */
    public function health(): JsonResponse
    {
        return response()->json([
            'status' => 'operational',
            'gateway' => 'active',
            'providers' => [
                'local' => ['status' => 'online', 'mode' => 'rule_engine_v1'],
                'groq' => ['status' => getenv('GROQ_API_KEY') ? 'configured' : 'key_missing'],
                'gemini' => ['status' => getenv('GEMINI_API_KEY') ? 'configured' : 'key_missing'],
            ],
            'timestamp' => time(),
        ]);
    }
}
