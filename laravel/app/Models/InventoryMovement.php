<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InventoryMovement extends Model
{
    protected $fillable = ["item_id","type","qty","unit_price","total_value","project_id","purchase_order_id","reason","qty_before","qty_after","user_id"]; protected $casts = ["qty"=>"float","unit_price"=>"integer","total_value"=>"integer","qty_before"=>"float","qty_after"=>"float"];
}
