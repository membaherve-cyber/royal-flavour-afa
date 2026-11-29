<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotBooking extends Model
{
    protected $table = 'chatbot_bookings';

    protected $fillable = [
        'booking_reference',
        'lead_id',
        'quotation_id',
        'event_title',
        'event_date',
        'start_time',
        'end_time',
        'location',
        'status', // new_enquiry, pending_review, confirmed, completed, cancelled
        'confirmed_by',
        'deposit_received',
    ];

    protected $casts = [
        'event_date' => 'date',
        'deposit_received' => 'boolean',
    ];

    public function lead()
    {
        return $this->belongsTo(ChatbotLead::class, 'lead_id');
    }
}
