<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Account extends Model
{
    protected $fillable = ["code","name","type","subtype","is_system","is_active"]; protected $casts = ["is_system"=>"boolean","is_active"=>"boolean"];
}
