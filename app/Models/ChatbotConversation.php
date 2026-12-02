<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ChatbotConversation extends Model
{
    protected $fillable = [
        'uuid', 'customer_id', 'language', 'status', 'rolling_summary', 'context',
        'message_count', 'input_tokens', 'output_tokens', 'last_provider',
        'ip_address', 'user_agent', 'last_activity_at',
    ];

    protected $casts = [
        'context'          => 'array',
        'last_activity_at' => 'datetime',
    ];

    public function messages(): HasMany
    {
        return $this->hasMany(ChatbotMessage::class, 'conversation_id');
    }

    public function memory(): HasMany
    {
        return $this->hasMany(ChatbotMemory::class, 'conversation_id');
    }

    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    public function slots(): array
    {
        return $this->memory->pluck('value', 'slot')->all();
    }
}
