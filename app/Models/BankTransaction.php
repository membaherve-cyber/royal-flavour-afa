<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BankTransaction extends Model
{
    protected $fillable = ["bank_account_id","reference","transacted_on","direction","amount","description","source_type","source_id","is_reconciled","created_by"]; protected $casts = ["transacted_on"=>"date","amount"=>"integer","is_reconciled"=>"boolean"];
}
