<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Customer extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'full_name', 'phone', 'email', 'address', 'category',
        'preferred_language', 'preferred_contact', 'preferences',
        'total_business', 'outstanding_balance', 'first_contact_at', 'notes',
    ];

    protected $casts = [
        'total_business'      => 'integer',
        'outstanding_balance' => 'integer',
        'first_contact_at'    => 'datetime',
    ];

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }

    public function getCategoryLabelFrAttribute(): string
    {
        return match ($this->category) {
            'corporate'     => 'Client corporate',
            'organisation'  => 'Organisation',
            'institution'   => 'Institution',
            'event_planner' => 'Événementiel',
            'recurring'     => 'Client récurrent',
            default         => 'Particulier',
        };
    }
}
