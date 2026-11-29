<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotUsageLog extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'conversation_id', 'provider', 'model', 'input_tokens', 'output_tokens',
        'tokens_reported', 'latency_ms', 'http_status', 'success', 'error_code',
        'fallback_from', 'created_at',
    ];

    protected $casts = [
        'tokens_reported' => 'boolean',
        'success'         => 'boolean',
        'created_at'      => 'datetime',
    ];
}
