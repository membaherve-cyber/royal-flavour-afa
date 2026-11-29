<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotProviderHealth extends Model
{
    protected $table = 'chatbot_provider_health';

    protected $fillable = [
        'provider',
        'is_healthy',
        'failure_count',
        'last_latency_ms',
        'last_error',
        'cooldown_until',
    ];

    protected $casts = [
        'is_healthy' => 'boolean',
        'cooldown_until' => 'datetime',
    ];
}
