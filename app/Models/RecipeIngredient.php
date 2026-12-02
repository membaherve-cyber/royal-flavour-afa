<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RecipeIngredient extends Model
{
    protected $fillable = ["recipe_id","inventory_item_id","qty_per_serving","unit","unit_price","line_cost"]; protected $casts = ["qty_per_serving"=>"float","unit_price"=>"integer","line_cost"=>"integer"];
}
