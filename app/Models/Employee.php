<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    protected $fillable = ["name","position","phone","category","pay_type","salary_monthly","daily_rate","status"]; protected $casts = ["salary_monthly"=>"integer","daily_rate"=>"integer"]; protected $softDelete = true;
}
