<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ChatbotMemory extends Model
{
    protected $fillable = [
        'conversation_id', 'customer_id', 'slot', 'value', 'confidence', 'source_message_id',
    ];

    protected $casts = ['confidence' => 'float'];

    public function conversation(): BelongsTo
    {
        return $this->belongsTo(ChatbotConversation::class, 'conversation_id');
    }
}
