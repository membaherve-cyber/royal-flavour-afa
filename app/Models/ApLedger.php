<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ApLedger extends Model
{
    protected $fillable = ["supplier_id","purchase_order_id","entry_date","description","debit","credit"]; protected $casts = ["entry_date"=>"date","debit"=>"integer","credit"=>"integer"];
}
