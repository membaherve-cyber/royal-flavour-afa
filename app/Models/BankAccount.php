<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BankAccount extends Model
{
    protected $fillable = ["name","type","opening_balance","account_id","is_active"]; protected $casts = ["opening_balance"=>"integer","is_active"=>"boolean"];
}
