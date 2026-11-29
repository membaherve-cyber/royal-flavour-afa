<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotQuotationRequest extends Model
{
    protected $table = 'chatbot_quotations';

    protected $fillable = [
        'reference_code',
        'lead_id',
        'event_family', // prive, pro, asso
        'event_type',   // mariage, anniversaire, seminaire, cocktail, etc.
        'event_date',
        'event_location',
        'guest_count',
        'budget_estimate',
        'formula_pack',
        'selected_dishes',
        'status', // draft, submitted, approved, sent, rejected
    ];

    protected $casts = [
        'selected_dishes' => 'array',
        'event_date' => 'date',
    ];

    public function lead()
    {
        return $this->belongsTo(ChatbotLead::class, 'lead_id');
    }
}
