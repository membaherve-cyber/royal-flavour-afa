<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PurchaseRequestLine extends Model
{
    protected $fillable = ["request_id","item_name","qty","unit","inventory_item_id"]; protected $casts = ["qty"=>"float"];
}
