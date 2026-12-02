<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Booking extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'customer_id', 'reference', 'event_type', 'event_subtype', 'event_date',
        'event_time', 'date_flexible', 'city', 'venue', 'guest_count',
        'catering_style', 'menu_preferences', 'services', 'dietary_requirements',
        'special_instructions', 'source', 'status', 'assigned_to',
        'quoted_amount', 'contract_amount', 'approved_budget', 'estimated_cost',
        'deposit_paid', 'actual_cost', 'total_invoiced', 'total_paid',
        'margin_target', 'overhead_rate', 'manager_name', 'budget_status',
        'is_finalised', 'finalised_at', 'servings', 'equipment_requirements',
        'transport_notes', 'decoration_notes', 'venue_requirements',
        'financial_snapshot',
    ];

    protected $casts = [
        'menu_preferences' => 'array',
        'services'         => 'array',
        'date_flexible'    => 'boolean',
        'event_date'       => 'date',
        'event_time'       => 'datetime:H:i',
        'is_finalised'     => 'boolean',
        'finalised_at'     => 'datetime',
        'guest_count'      => 'integer',
        'servings'         => 'integer',
        'financial_snapshot' => 'array',
    ];

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function invoices(): HasMany
    {
        return $this->hasMany(Invoice::class, 'booking_id');
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class, 'booking_id');
    }

    public function costs(): HasMany
    {
        return $this->hasMany(ProjectCost::class, 'project_id');
    }

    public function labour(): HasMany
    {
        return $this->hasMany(LabourAllocation::class, 'project_id');
    }

    public function purchaseOrders(): HasMany
    {
        return $this->hasMany(PurchaseOrder::class, 'project_id');
    }

    /** Human-readable event category label (FR). */
    public function getCategoryLabelFrAttribute(): string
    {
        return match ($this->event_type) {
            'pro'   => 'Événement professionnel',
            'asso'  => 'Événement associatif / public',
            default => 'Événement privé',
        };
    }

    /** Snapshot accessor with sensible zeros. */
    public function getFinancialsAttribute(): array
    {
        $snapshot = $this->financial_snapshot ?? [];

        return [
            'contract_amount'  => (int) ($snapshot['contract_amount'] ?? $this->contract_amount),
            'total_invoiced'   => (int) ($snapshot['total_invoiced'] ?? $this->total_invoiced),
            'total_paid'       => (int) ($snapshot['total_paid'] ?? $this->total_paid),
            'outstanding'      => (int) ($snapshot['outstanding'] ?? max(0, $this->total_invoiced - $this->total_paid)),
            'actual_cost'      => (int) ($snapshot['actual_cost'] ?? $this->actual_cost),
            'net_profit'       => (int) ($snapshot['net_profit'] ?? ($this->contract_amount - $this->actual_cost)),
            'margin_percent'   => (int) ($snapshot['margin_percent'] ?? 0),
            'budget_util'      => (int) ($snapshot['budget_util'] ?? 0),
            'budget_status'    => $snapshot['budget_status'] ?? $this->budget_status,
        ];
    }
}
