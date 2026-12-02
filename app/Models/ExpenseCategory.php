<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExpenseCategory extends Model
{
    protected $fillable = ["name","code","is_direct","account_id"]; protected $casts = ["is_direct"=>"boolean"];
}
