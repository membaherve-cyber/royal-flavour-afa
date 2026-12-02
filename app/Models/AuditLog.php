<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AuditLog extends Model
{
    protected $fillable = ["user_id","action","entity","entity_id","before","after","ip_address","user_agent","created_at"]; protected $casts = ["before"=>"array","after"=>"array","created_at"=>"datetime"]; public $timestamps = false;
}
