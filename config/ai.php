<?php

return [
    'defaults' => [
        'primary_provider' => env('AI_PRIMARY_PROVIDER', 'groq'),
        'secondary_provider' => env('AI_SECONDARY_PROVIDER', 'gemini'),
        'input_token_budget' => 4000,
        'output_token_limit' => 450,
        'timeout_seconds' => env('AI_REQUEST_TIMEOUT', 15),
    ],

    'providers' => [
        'groq' => [
            'api_key' => env('GROQ_API_KEY', ''),
            'model' => env('GROQ_MODEL', 'llama-3.3-70b-versatile'),
            'base_url' => env('GROQ_BASE_URL', 'https://api.groq.com/openai/v1'),
        ],

        'gemini' => [
            'api_key' => env('GEMINI_API_KEY', ''),
            'model' => env('GEMINI_MODEL', 'gemini-2.5-flash'),
            'base_url' => env('GEMINI_BASE_URL', 'https://generativelanguage.googleapis.com/v1beta/openai'),
        ],
    ],

    'circuit_breaker' => [
        'max_failures' => 3,
        'cooldown_seconds' => 60,
    ],
];
