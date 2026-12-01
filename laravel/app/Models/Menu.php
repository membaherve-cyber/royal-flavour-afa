<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Menu extends Model
{
    protected $fillable = ["name","description","category","image_path","is_active"]; protected $casts = ["is_active"=>"boolean"];
}
