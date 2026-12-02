<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotIntents extends Model
{
    protected $table = 'chatbot_intents';

    protected $fillable = [
        'key', 'label_fr', 'label_en', 'patterns_fr', 'patterns_en',
        'synonyms', 'handler', 'is_active', 'priority',
    ];

    protected $casts = [
        'patterns_fr' => 'array',
        'patterns_en' => 'array',
        'synonyms'    => 'array',
        'is_active'   => 'boolean',
        'priority'    => 'integer',
    ];
}
