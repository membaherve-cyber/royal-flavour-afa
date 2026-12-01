<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Expense extends Model
{
    protected $fillable = ["reference","expense_date","category_id","description","amount","payment_method","beneficiary","project_id","receipt_path","recorded_by","approval_status","approved_by","expense_class"]; protected $casts = ["expense_date"=>"date","amount"=>"integer"]; protected $softDelete = true;
}
