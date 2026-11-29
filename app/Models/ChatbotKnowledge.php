<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotKnowledge extends Model
{
    protected $table = 'chatbot_knowledge';

    protected $fillable = [
        'category',
        'keywords',
        'question_fr',
        'answer_fr',
        'question_en',
        'answer_en',
        'is_published',
    ];

    protected $casts = [
        'keywords' => 'array',
        'is_published' => 'boolean',
    ];
}
