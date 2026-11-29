<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotLead extends Model
{
    protected $table = 'chatbot_leads';

    protected $fillable = [
        'full_name',
        'phone',
        'email',
        'city',
        'lead_score',
        'status', // new, contacted, qualified, lost, converted
        'assigned_to',
        'internal_notes',
    ];

    public function quotations()
    {
        return $this->hasMany(ChatbotQuotationRequest::class, 'lead_id');
    }

    public function bookings()
    {
        return $this->hasMany(ChatbotBooking::class, 'lead_id');
    }
}
