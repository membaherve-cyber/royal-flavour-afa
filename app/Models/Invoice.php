<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Invoice extends Model
{
    protected $fillable = [
        'quotation_id', 'booking_id', 'reference', 'invoice_type', 'currency',
        'amount', 'amount_paid', 'due_on', 'status', 'paid_at', 'line_items',
    ];

    protected $casts = [
        'amount'      => 'integer',
        'amount_paid' => 'integer',
        'due_on'      => 'date',
        'paid_at'     => 'datetime',
        'line_items'  => 'array',
    ];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class, 'booking_id');
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class, 'invoice_id');
    }
}
