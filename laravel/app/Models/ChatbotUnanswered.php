<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotUnanswered extends Model
{
    protected $fillable = [
        'conversation_id', 'question', 'language', 'detected_intent',
        'occurrences', 'resolved',
    ];

    protected $casts = ['resolved' => 'boolean', 'occurrences' => 'integer'];
}
