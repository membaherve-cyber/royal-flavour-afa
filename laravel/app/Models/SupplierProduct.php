<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SupplierProduct extends Model
{
    protected $fillable = ["supplier_id","product_name","unit","is_active"]; protected $casts = ["is_active"=>"boolean"];
}
