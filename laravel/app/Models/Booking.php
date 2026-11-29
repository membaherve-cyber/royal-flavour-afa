<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Booking extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'customer_id', 'reference', 'event_type', 'event_subtype', 'event_date',
        'event_time', 'date_flexible', 'city', 'venue', 'guest_count',
        'catering_style', 'menu_preferences', 'services', 'dietary_requirements',
        'special_instructions', 'source', 'status', 'assigned_to',
    ];

    protected $casts = [
        'menu_preferences' => 'array',
        'services'         => 'array',
        'date_flexible'    => 'boolean',
        'event_date'       => 'date',
        'event_time'       => 'datetime:H:i',
    ];
}
