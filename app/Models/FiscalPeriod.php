<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FiscalPeriod extends Model
{
    protected $fillable = ["name","starts_on","ends_on","is_closed","closed_by","closed_at"]; protected $casts = ["starts_on"=>"date","ends_on"=>"date","is_closed"=>"boolean","closed_at"=>"datetime"];
}
