<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PurchaseRequest extends Model
{
    protected $fillable = ["reference","requested_by","project_id","needed_by","purpose","status","approved_by","approved_at"]; protected $casts = ["needed_by"=>"date","approved_at"=>"datetime"];
}
