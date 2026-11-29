<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotProviderHealth extends Model
{
    protected $fillable = [
        'provider', 'model', 'status', 'failure_count', 'success_count',
        'last_failure_at', 'last_success_at', 'circuit_opened_at', 'cooldown_until',
        'avg_latency_ms', 'last_error_code', 'last_error_message', 'retry_after_until',
    ];

    protected $casts = [
        'last_failure_at'   => 'datetime',
        'last_success_at'   => 'datetime',
        'circuit_opened_at' => 'datetime',
        'cooldown_until'    => 'datetime',
        'retry_after_until' => 'datetime',
    ];
}
