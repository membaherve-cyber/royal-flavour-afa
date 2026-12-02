<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InventoryItem extends Model
{
    protected $fillable = ["sku","name","category_id","unit","current_qty","min_qty","avg_price","last_price","supplier_id","expires_on","location","alerts_on"]; protected $casts = ["current_qty"=>"float","min_qty"=>"float","avg_price"=>"integer","last_price"=>"integer","expires_on"=>"date","alerts_on"=>"boolean"];
}
