<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotConversation extends Model
{
    protected $table = 'chatbot_conversations';

    protected $fillable = [
        'session_uuid',
        'language',
        'lead_id',
        'status',
        'summary',
        'last_intent',
    ];

    public function messages()
    {
        return $this->hasMany(ChatbotMessage::class, 'conversation_id');
    }

    public function lead()
    {
        return $this->belongsTo(ChatbotLead::class, 'lead_id');
    }
}
