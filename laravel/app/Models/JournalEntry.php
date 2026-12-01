<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JournalEntry extends Model
{
    protected $fillable = ["reference","entry_date","description","source_type","source_id","fiscal_period_id","is_posted","is_reversal","reverses_entry_id","created_by","approved_by"]; protected $casts = ["entry_date"=>"date","is_posted"=>"boolean","is_reversal"=>"boolean"];
}
