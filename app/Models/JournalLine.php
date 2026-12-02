<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JournalLine extends Model
{
    protected $fillable = ["entry_id","account_id","debit","credit","memo"]; protected $casts = ["debit"=>"integer","credit"=>"integer"];
}
