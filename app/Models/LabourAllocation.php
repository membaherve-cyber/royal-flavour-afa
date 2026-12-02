<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LabourAllocation extends Model
{
    protected $fillable = ["project_id","employee_id","role_on_project","days","daily_rate","overtime","allowances","transport","total_cost","counts_as_project_cost","notes"]; protected $casts = ["days"=>"integer","daily_rate"=>"integer","overtime"=>"integer","allowances"=>"integer","transport"=>"integer","total_cost"=>"integer","counts_as_project_cost"=>"boolean"];
}
