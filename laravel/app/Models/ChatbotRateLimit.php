<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotRateLimit extends Model
{
    protected $fillable = [
        'scope', 'period_key', 'window', 'hits', 'limit',
        'window_starts_at', 'window_ends_at',
    ];

    protected $casts = [
        'window_starts_at' => 'datetime',
        'window_ends_at'   => 'datetime',
    ];
}
