<?php

namespace App\Services\Backoffice;

use App\Models\Booking;
use App\Models\Expense;
use App\Models\InventoryMovement;
use App\Models\Invoice;
use App\Models\LabourAllocation;
use App\Models\ProjectCost;
use Illuminate\Support\Facades\DB;

/**
 * Per-project financial statement (section 15).
 *
 * A booking IS a project cost centre. Every cost allocated to it — whether it
 * came from an expense, an inventory consumption, a labour allocation or a
 * purchase — lands in project_costs and rolls up here.
 */
final class ProjectFinancialService
{
    /** Direct cost categories used for gross contribution. */
    public const DIRECT_CATEGORIES = [
        'food', 'beverage', 'labour', 'transport', 'equipment', 'venue', 'decoration', 'other_direct',
    ];

    /**
     * Allocate a cost to a project (idempotent per source).
     */
    public function allocateCost(
        Booking $project,
        string $category,
        int $amount,
        string $description,
        ?string $sourceType = null,
        ?int $sourceId = null,
        bool $isEstimated = false,
    ): ProjectCost {
        if ($amount === 0) {
            // keep a zero line if it is a real source event, otherwise skip
            if ($sourceType === null) {
                return $project->costs()->make([]);
            }
        }

        return DB::transaction(function () use ($project, $category, $amount, $description, $sourceType, $sourceId, $isEstimated) {
            if ($sourceType !== null && $sourceId !== null) {
                $existing = ProjectCost::where('project_id', $project->id)
                    ->where('source_type', $sourceType)
                    ->where('source_id', $sourceId)
                    ->first();

                if ($existing) {
                    $existing->update(['amount' => $amount, 'category' => $category]);
                    $this->recalculate($project);

                    return $existing;
                }
            }

            $cost = ProjectCost::create([
                'project_id'   => $project->id,
                'category'     => $category,
                'description'  => $description,
                'amount'       => $amount,
                'source_type'  => $sourceType,
                'source_id'    => $sourceId,
                'is_estimated' => $isEstimated,
            ]);

            $this->recalculate($project);

            return $cost;
        });
    }

    /** Recalculate every derived financial figure on the project. */
    public function recalculate(Booking $project): void
    {
        $direct = $project->costs()
            ->whereIn('category', self::DIRECT_CATEGORIES)
            ->sum('amount');

        $overhead = $project->costs()->where('category', 'overhead')->sum('amount');

        $invoiced = $project->invoices()
            ->whereIn('status', ['issued', 'partially_paid', 'paid'])
            ->sum('amount');

        $paid = $project->payments()->sum('amount');

        $actualCost = $direct + $overhead;

        $contract = max(
            (int) $project->contract_amount,
            (int) $project->quoted_amount,
        );

        $grossProfit = $contract - $direct;
        $netProfit   = $contract - $actualCost;

        $margin = $contract > 0
            ? (int) round(($netProfit / $contract) * 100)
            : 0;

        $budgetUtil = $project->approved_budget > 0
            ? (int) round(($actualCost / $project->approved_budget) * 100)
            : 0;

        // Budget monitoring (section 6 / automation 8)
        $budgetStatus = 'ok';
        if ($project->approved_budget > 0 && $actualCost > $project->approved_budget) {
            $budgetStatus = 'exceeded';
        } elseif ($project->approved_budget > 0 && $budgetUtil >= 80) {
            $budgetStatus = 'warning';
        }

        $project->update([
            'actual_cost'   => $actualCost,
            'total_invoiced'=> $invoiced,
            'total_paid'    => $paid,
            'budget_status' => $budgetStatus,
        ]);

        // Store derived figures as JSON on the row so the dashboard does not
        // have to recompute them for every project.
        DB::table('bookings')
            ->where('id', $project->id)
            ->update([
                'financial_snapshot' => json_encode([
                    'contract_amount'  => $contract,
                    'direct_costs'     => $direct,
                    'overhead'         => $overhead,
                    'actual_cost'      => $actualCost,
                    'gross_profit'     => $grossProfit,
                    'net_profit'       => $netProfit,
                    'margin_percent'   => $margin,
                    'budget_util'      => $budgetUtil,
                    'budget_status'    => $budgetStatus,
                    'total_invoiced'   => $invoiced,
                    'total_paid'       => $paid,
                    'outstanding'      => max(0, $invoiced - $paid),
                    'computed_at'      => now()->toIso8601String(),
                ]),
                'updated_at' => now(),
            ]);
    }

    /** Full financial statement for one project (section 15). */
    public function statement(Booking $project): array
    {
        $costs = $project->costs()
            ->selectRaw('category, SUM(amount) AS total')
            ->groupBy('category')
            ->pluck('total', 'category');

        $direct = collect(self::DIRECT_CATEGORIES)
            ->map(fn ($cat) => ['category' => $cat, 'amount' => (int) ($costs[$cat] ?? 0)])
            ->filter(fn ($row) => $row['amount'] > 0)
            ->values();

        $overhead    = (int) ($costs['overhead'] ?? 0);
        $totalDirect = $direct->sum('amount');
        $actualCost  = $totalDirect + $overhead;

        $contract = max((int) $project->contract_amount, (int) $project->quoted_amount);
        $invoiced = (int) $project->invoices()->whereIn('status', ['issued', 'partially_paid', 'paid'])->sum('amount');
        $paid     = (int) $project->payments()->sum('amount');

        $grossProfit = $contract - $totalDirect;
        $netProfit   = $contract - $actualCost;

        return [
            'reference'        => $project->reference,
            'customer'         => $project->customer?->full_name,
            'event_date'       => $project->event_date?->toDateString(),
            'guests'           => $project->guest_count,

            'contract_amount'  => $contract,
            'total_invoiced'   => $invoiced,
            'total_paid'       => $paid,
            'outstanding'      => max(0, $invoiced - $paid),

            'cost_breakdown'   => $direct,
            'total_direct'     => $totalDirect,
            'overhead'         => $overhead,
            'total_cost'       => $actualCost,
            'approved_budget'  => (int) $project->approved_budget,
            'budget_util'      => $project->approved_budget > 0
                                    ? (int) round(($actualCost / $project->approved_budget) * 100)
                                    : 0,

            'gross_contribution'=> $grossProfit,
            'net_result'        => $netProfit,
            'margin_percent'    => $contract > 0 ? round(($netProfit / $contract) * 100, 1) : 0,
            'margin_target'     => (int) $project->margin_target,
            'below_target'      => $contract > 0 && (($netProfit / $contract) * 100) < $project->margin_target,

            'budget_status'    => $project->budget_status,
            'is_finalised'     => (bool) $project->is_finalised,
        ];
    }
}
