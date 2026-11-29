<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotFollowUp extends Model
{
    protected $fillable = [
        'lead_id', 'assigned_to', 'status', 'due_at', 'completed_at', 'notes',
    ];

    protected $casts = ['due_at' => 'datetime', 'completed_at' => 'datetime'];
}
