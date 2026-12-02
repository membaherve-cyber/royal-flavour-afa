<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ChatbotKnowledge extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'category', 'title', 'body_fr', 'body_en', 'keywords', 'priority',
        'is_published', 'source', 'updated_by',
    ];

    protected $casts = ['keywords' => 'array', 'is_published' => 'boolean', 'priority' => 'integer'];
}
