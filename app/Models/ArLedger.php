<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ArLedger extends Model
{
    protected $fillable = ["customer_id","invoice_id","project_id","entry_date","description","debit","credit"]; protected $casts = ["entry_date"=>"date","debit"=>"integer","credit"=>"integer"];
}
