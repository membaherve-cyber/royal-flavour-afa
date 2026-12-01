<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SupplierPayment extends Model
{
    protected $fillable = ["reference","purchase_order_id","supplier_id","amount","method","paid_on","provider_reference","recorded_by"]; protected $casts = ["amount"=>"integer","paid_on"=>"date"];
}
