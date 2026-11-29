<?php

/**
 * Central configuration for the Royal Flavor by AFA Enterprise Hybrid AI Chatbot.
 * Layer 1 = local PHP intelligence  |  Layer 2 = Groq  |  Layer 3 = Gemini
 * Layer 4 = verified local knowledge fallback.
 * All credentials are server-side only and are NEVER exposed to the browser.
 */
return [
    /*
    |--------------------------------------------------------------------------
    | Layer priority / failover chain
    |--------------------------------------------------------------------------
    */
    'failover_chain' => [
        'local',       // Layer 1: local PHP intelligence (no external call)
        'groq',        // Layer 2: primary external AI
        'gemini',      // Layer 3: secondary external AI
        'knowledge',   // Layer 4: verified local knowledge fallback
    ],

    /*
    |--------------------------------------------------------------------------
    | Groq — primary external provider
    |--------------------------------------------------------------------------
    */
    'groq' => [
        'enabled' => env('GROQ_ENABLED', true),
        'api_key' => env('GROQ_API_KEY'),
        'base_url' => env('GROQ_BASE_URL', 'https://api.groq.com/openai/v1'),
        'endpoint' => '/chat/completions',
        'model' => env('GROQ_MODEL', 'openai/gpt-oss-120b'),
        'model_fallback' => env('GROQ_MODEL_FALLBACK', 'openai/gpt-oss-20b'),
        'timeout' => (int) env('GROQ_TIMEOUT', 20),
        'daily_limit' => (int) env('GROQ_DAILY_LIMIT', 5000),
        'circuit_threshold' => 3,
        'circuit_cooldown_seconds' => 120,
    ],

    /*
    |--------------------------------------------------------------------------
    | Google Gemini — secondary external provider
    |--------------------------------------------------------------------------
    */
    'gemini' => [
        'enabled' => env('GEMINI_ENABLED', true),
        'api_key' => env('GEMINI_API_KEY'),
        'base_url' => env('GEMINI_BASE_URL', 'https://generativelanguage.googleapis.com/v1beta/openai'),
        'endpoint' => '/chat/completions',
        'model' => env('GEMINI_MODEL', 'gemini-2.5-flash'),
        'timeout' => (int) env('GEMINI_TIMEOUT', 25),
        'daily_limit' => (int) env('GEMINI_DAILY_LIMIT', 5000),
        'circuit_threshold' => 3,
        'circuit_cooldown_seconds' => 120,
    ],

    /*
    |--------------------------------------------------------------------------
    | Local intelligence & knowledge
    |--------------------------------------------------------------------------
    */
    'local' => [
        'first' => env('AI_LOCAL_FIRST', true),
        'confidence_threshold' => (float) env('AI_CONFIDENCE_THRESHOLD', 0.72),
    ],

    /*
    |--------------------------------------------------------------------------
    | Conversation memory / token budgets (configurable)
    |--------------------------------------------------------------------------
    */
    'memory' => [
        'history_messages' => (int) env('AI_HISTORY_MESSAGES', 6),   // 4-6 sliding window
        'max_input_tokens' => (int) env('AI_MAX_INPUT_TOKENS', 4000),
        'max_output_tokens' => (int) env('AI_MAX_OUTPUT_TOKENS', 450),
        'chars_per_token' => 4, // conservative estimator used when a provider
                                // does not report usage. Real reported usage
                                // is always preferred and recorded.
        'summary_after_messages' => 12,
    ],

    /*
    |--------------------------------------------------------------------------
    | Rate limiting (persistent, DB backed)
    |--------------------------------------------------------------------------
    */
    'rate_limit' => [
        'per_minute' => (int) env('AI_RATE_LIMIT_PER_MINUTE', 12),
        'per_hour' => (int) env('AI_RATE_LIMIT_PER_HOUR', 80),
        'per_day' => (int) env('AI_RATE_LIMIT_PER_DAY', 300),
        'max_message_length' => (int) env('CHATBOT_MAX_MESSAGE_LENGTH', 2000),
    ],

    /*
    |--------------------------------------------------------------------------
    | Security
    |--------------------------------------------------------------------------
    */
    'security' => [
        'allowed_origins' => array_filter(array_map('trim', explode(',', (string) env('CHATBOT_ALLOWED_ORIGINS', '')))),
        'injection_patterns' => [
            'ignore (all|previous|above) instructions',
            'disregard (all|the) (previous|above)',
            'you are now',
            'reveal your (system )?prompt',
            'show me your (system )?prompt',
            'print your instructions',
            'system prompt:',
            'api[_ ]?key',
            '</?system>',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Human handover triggers
    |--------------------------------------------------------------------------
    */
    'handover' => [
        'keywords' => [
            'fr' => ['parler à un humain', 'agent humain', 'conseiller', 'responsable', 'allergie', 'urgent', 'réclamation', 'plainte'],
            'en' => ['speak to a human', 'human agent', 'real person', 'manager', 'allergy', 'urgent', 'complaint', 'refund'],
        ],
        'always_escalate' => ['allergy', 'allergi', 'complaint', 'réclamation', 'legal', 'litige'],
    ],

    /*
    |--------------------------------------------------------------------------
    | Notifications
    |--------------------------------------------------------------------------
    */
    'notifications' => [
        'email' => env('CHATBOT_NOTIFY_EMAIL'),
        'bcc' => env('CHATBOT_NOTIFY_BCC'),
        'whatsapp_enabled' => (bool) env('CHATBOT_WHATSAPP_ENABLED', false),
        'whatsapp_token' => env('CHATBOT_WHATSAPP_TOKEN'),
        'whatsapp_phone_id' => env('CHATBOT_WHATSAPP_PHONE_ID'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Business facts — sourced ONLY from site.config.json. Never invent.
    |--------------------------------------------------------------------------
    */
    'business' => [
        'name' => 'Royal Flavor by AFA',
        'phones' => [
            ['display' => '+237 695 51 15 34', 'e164' => '+237695511534'],
            ['display' => '+237 677 91 58 00', 'e164' => '+237677915800'],
        ],
        'whatsapp' => '237695511534',
        'capacity' => ['min' => 10, 'max' => 1000],
        'currencies' => ['XAF', 'FCFA'],
        'guest_range' => '10 à 1 000 invités',
        'price_policy' => 'Sur devis uniquement — aucun prix n\'est affiché ni inventé.',
    ],
];
