<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ChatbotMessage extends Model
{
    protected $fillable = [
        'conversation_id', 'role', 'content', 'provider', 'model', 'intent_id',
        'confidence', 'input_tokens', 'output_tokens', 'latency_ms', 'is_flagged',
    ];

    protected $casts = ['confidence' => 'float', 'is_flagged' => 'boolean'];
}
