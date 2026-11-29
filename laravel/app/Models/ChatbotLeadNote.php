<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChatbotLeadNote extends Model
{
    protected $fillable = ['lead_id', 'user_id', 'body'];
}
