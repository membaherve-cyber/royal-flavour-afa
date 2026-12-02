<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GoodsReceipt extends Model
{
    protected $fillable = ["purchase_order_id","received_on","notes","delivery_note_ref","received_by"]; protected $casts = ["received_on"=>"date"];
}
