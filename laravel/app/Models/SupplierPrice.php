<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SupplierPrice extends Model
{
    protected $fillable = ["supplier_product_id","price","quoted_on","recorded_by"]; protected $casts = ["price"=>"integer","quoted_on"=>"date"];
}
