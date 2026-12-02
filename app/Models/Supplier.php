<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Supplier extends Model
{
    protected $fillable = ["name","contact_person","phone","email","address","city","products_supplied","payment_terms","is_preferred","rating","total_purchases","outstanding_balance","notes"]; protected $casts = ["is_preferred"=>"boolean","rating"=>"integer","total_purchases"=>"integer","outstanding_balance"=>"integer"]; protected $softDelete = true;
}
