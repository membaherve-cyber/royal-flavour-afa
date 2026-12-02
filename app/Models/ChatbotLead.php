<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ChatbotLead extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'reference', 'customer_id', 'conversation_id', 'request_id', 'full_name',
        'phone', 'email', 'event_type', 'event_date', 'guest_count', 'city', 'score',
        'stage', 'priority', 'assigned_to', 'phone_hash', 'email_hash',
    ];

    protected $casts = ['event_date' => 'date', 'guest_count' => 'integer', 'score' => 'integer'];
}
