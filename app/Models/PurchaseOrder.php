<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PurchaseOrder extends Model
{
    protected $fillable = ["reference","supplier_id","project_id","request_id","ordered_on","expected_on","payment_terms","total_amount","amount_paid","status","to_inventory","created_by"]; protected $casts = ["ordered_on"=>"date","expected_on"=>"date","total_amount"=>"integer","amount_paid"=>"integer","to_inventory"=>"boolean"]; protected $softDelete = true;
}
