<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotEventRequirement extends Model
{
    protected $fillable = [
        'conversation_id', 'request_id', 'field', 'value', 'is_complete', 'collected_at',
    ];

    protected $casts = ['is_complete' => 'boolean', 'collected_at' => 'datetime'];
}
