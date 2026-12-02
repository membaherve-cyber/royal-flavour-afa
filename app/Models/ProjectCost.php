<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProjectCost extends Model
{
    protected $fillable = ["project_id","category","description","amount","source_type","source_id","is_estimated"]; protected $casts = ["amount"=>"integer","is_estimated"=>"boolean"];
}
