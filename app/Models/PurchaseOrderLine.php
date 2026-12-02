<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PurchaseOrderLine extends Model
{
    protected $fillable = ["purchase_order_id","item_name","inventory_item_id","qty_ordered","qty_received","unit","unit_price","line_total","actual_unit_price"]; protected $casts = ["qty_ordered"=>"float","qty_received"=>"float","unit_price"=>"integer","line_total"=>"integer","actual_unit_price"=>"integer"];
}
