<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BackofficeSetting extends Model
{
    protected $fillable = ["key","value","group"];
}
