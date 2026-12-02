<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotRequest extends Model
{
    protected $fillable = [
        'uuid', 'reference', 'conversation_id', 'customer_id', 'booking_id',
        'full_name', 'phone', 'email', 'event_type', 'event_subtype', 'event_date',
        'date_flexible', 'city', 'venue', 'guest_count', 'catering_style',
        'menu_preferences', 'services', 'dietary_requirements', 'budget_range',
        'special_instructions', 'language', 'status', 'requires_human_review',
    ];

    protected $casts = [
        'menu_preferences'      => 'array',
        'services'              => 'array',
        'date_flexible'         => 'boolean',
        'requires_human_review' => 'boolean',
        'event_date'            => 'date',
    ];
}
