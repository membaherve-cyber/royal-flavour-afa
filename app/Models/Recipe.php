<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Recipe extends Model
{
    protected $fillable = ["menu_id","servings","instructions","labour_cost","other_cost","total_cost","cost_per_serving","target_margin","selling_price","recommended_price"]; protected $casts = ["servings"=>"integer","labour_cost"=>"integer","other_cost"=>"integer","total_cost"=>"integer","cost_per_serving"=>"integer","target_margin"=>"integer","selling_price"=>"integer","recommended_price"=>"integer"];
}
