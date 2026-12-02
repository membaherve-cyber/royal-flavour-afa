<?php

namespace App\Http\Controllers\Backoffice;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Customer;
use App\Models\Employee;
use App\Models\Invoice;
use App\Models\LabourAllocation;
use App\Models\Payment;
use App\Models\ProjectCost;
use App\Services\Backoffice\AccountingService;
use App\Services\Backoffice\ProjectFinancialService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

/**
 * Project & catering event management (section 6) — the operational and
 * financial centre. Every booking is an independent cost centre.
 */
final class ProjectController extends Controller
{
    public function __construct(
        private readonly AccountingService $accounting,
        private readonly ProjectFinancialService $financials,
    ) {}

    public function index(Request $request)
    {
        $projects = Booking::query()
            ->with('customer')
            ->when($request->query('status'), fn ($q, $s) => $q->where('status', $s))
            ->when($request->query('budget'), fn ($q, $b) => $q->where('budget_status', $b))
            ->when($request->query('category'), fn ($q, $c) => $q->where('event_type', $c))
            ->when($request->query('q'), function ($q, $term) {
                $q->where(function ($inner) use ($term) {
                    $inner->where('reference', 'like', "%{$term}%")
                          ->orWhere('city', 'like', "%{$term}%")
                          ->orWhereHas('customer', fn ($c) => $c->where('full_name', 'like', "%{$term}%"));
                });
            })
            ->orderByDesc('event_date')
            ->paginate(20);

        return view('backoffice.projects.index', [
            'projects' => $projects,
            'statuses' => $this->statuses(),
        ]);
    }

    public function create(Request $request)
    {
        // Automation 1: quotation accepted -> project created (prefill)
        $quoteRef = $request->query('quote');

        return view('backoffice.projects.form', [
            'project'   => new Booking(),
            'customers' => Customer::orderBy('full_name')->get(['id','full_name','phone','email']),
            'employees' => Employee::where('status', 'active')->orderBy('name')->get(['id','name','position','category','daily_rate']),
            'quoteRef'  => $quoteRef,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $this->validated($request);

        $project = DB::transaction(function () use ($validated, $request) {
            $project = Booking::create($validated + [
                'reference'     => $this->nextReference(),
                'source'        => 'backoffice',
                'status'        => $validated['status'] ?? 'pending_review',
                'manager_name'  => $validated['manager_name'] ?? null,
                'margin_target' => (int) config('backoffice.min_margin', 30),
            ]);

            // Estimated budget lines (section 6)
            foreach (['food' => 'Food ingredients', 'beverage' => 'Beverages'] as $cat => $label) {
                if (! empty($validated["estimate_{$cat}"])) {
                    ProjectCost::create([
                        'project_id'   => $project->id,
                        'category'     => $cat,
                        'description'  => $label,
                        'amount'       => (int) $validated["estimate_{$cat}"],
                        'is_estimated' => true,
                    ]);
                }
            }

            $this->financials->recalculate($project);

            app(\App\Services\Backoffice\AccountingService::class)
                ->audit($request->user()->id, 'created', 'bookings', $project->id, null,
                       ['reference' => $project->reference]);

            return $project;
        });

        return redirect()
            ->route('admin.projects.show', $project)
            ->with('status', "Projet {$project->reference} créé.");
    }

    public function show(Booking $project)
    {
        $this->financials->recalculate($project);

        return view('backoffice.projects.show', [
            'project'   => $project->load(['customer', 'costs', 'labour.employee', 'invoices', 'payments', 'purchaseOrders.supplier']),
            'statement' => $this->financials->statement($project),
            'costsByCategory' => $project->costs()
                ->selectRaw('category, SUM(amount) AS total')
                ->groupBy('category')->pluck('total', 'category'),
            'employees' => Employee::where('status', 'active')->orderBy('name')->get(['id','name','position','category','daily_rate']),
        ]);
    }

    public function edit(Booking $project)
    {
        return view('backoffice.projects.form', [
            'project'   => $project,
            'customers' => Customer::orderBy('full_name')->get(['id','full_name','phone','email']),
            'employees' => Employee::where('status', 'active')->orderBy('name')->get(),
            'quoteRef'  => null,
        ]);
    }

    public function update(Request $request, Booking $project)
    {
        $validated = $this->validated($request, $project->id);

        DB::transaction(function () use ($project, $validated, $request) {
            $before = $project->only(['status','contract_amount','approved_budget','event_date']);
            $project->update($validated);
            $this->financials->recalculate($project->refresh());
            app(\App\Services\Backoffice\AccountingService::class)
                ->audit($request->user()->id, 'updated', 'bookings', $project->id, $before,
                       $project->only(['status','contract_amount','approved_budget','event_date']));
        });

        return redirect()->route('admin.projects.show', $project)
            ->with('status', 'Projet mis à jour.');
    }

    /** Record a customer payment — automation 5 (section 17). */
    public function recordPayment(Request $request, Booking $project)
    {
        $validated = $request->validate([
            'amount'       => ['required', 'integer', 'min:1'],
            'method'       => ['required', 'in:cash,momo_mtn,momo_orange,bank,transfer'],
            'paid_on'      => ['required', 'date'],
            'invoice_id'   => ['nullable', 'integer'],
            'bank_account' => ['nullable', 'string'],
        ]);

        DB::transaction(function () use ($validated, $project, $request) {
            $ref = 'PAY-'.now()->format('Ymd').'-'.strtoupper(\Illuminate\Support\Str::random(4, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'));

            $payment = Payment::create([
                'booking_id' => $project->id,
                'invoice_id' => $validated['invoice_id'] ?? null,
                'reference'  => $ref,
                'currency'   => 'XAF',
                'amount'     => $validated['amount'],
                'method'     => $validated['method'],
                'paid_at'    => $validated['paid_on'],
                'recorded_by'=> $request->user()->id,
            ]);

            // Update the linked invoice
            $invoice = $validated['invoice_id']
                ? Invoice::find($validated['invoice_id'])
                : $project->invoices()->whereIn('status', ['issued','partially_paid'])->first();

            if ($invoice) {
                $invoice->increment('amount_paid', $validated['amount']);
                $invoice->update(['status' => $invoice->amount_paid >= $invoice->amount ? 'paid' : 'partially_paid']);
            }

            // AR ledger (section 14.F)
            \App\Models\ArLedger::create([
                'customer_id' => $project->customer_id,
                'invoice_id'  => $invoice?->id,
                'project_id'  => $project->id,
                'entry_date'  => $validated['paid_on'],
                'description' => "Paiement {$ref} — {$project->reference}",
                'credit'      => $validated['amount'],
            ]);

            // Journal: Debit cash/bank, Credit Accounts Receivable
            $arAccount = \App\Models\Account::where('subtype', 'ar')->first();
            $cashCode  = match ($validated['method']) {
                'momo_mtn', 'momo_orange' => '1052',
                'bank', 'transfer'        => '1021',
                default                   => '1011',
            };
            $cashAccount = \App\Models\Account::where('code', $cashCode)->first();

            if ($arAccount && $cashAccount) {
                $this->accounting->post(
                    [
                        ['account' => $cashAccount, 'debit' => $validated['amount'], 'memo' => "Paiement client {$project->reference}"],
                        ['account' => $arAccount,   'credit'=> $validated['amount'], 'memo' => "Réduction créance client"],
                    ],
                    [
                        'description' => "Paiement client — {$project->reference}",
                        'source_type' => 'customer_payment',
                        'source_id'   => $payment->id,
                        'date'        => $validated['paid_on'],
                        'user_id'     => $request->user()->id,
                    ]
                );
            }

            // Cashbook (section 14.E)
            $this->accounting->cash(
                $validated['bank_account'] ?? ($validated['method'] === 'cash' ? 'Caisse principale' : 'Compte bancaire'),
                'in',
                $validated['amount'],
                $validated['paid_on'],
                "Paiement client — {$project->reference}",
                'customer_payment',
                $payment->id,
                $request->user()->id,
            );

            $this->financials->recalculate($project->refresh());
            $this->accounting->audit($request->user()->id, 'posted', 'payments', $payment->id, null, ['amount' => $validated['amount']]);
        });

        return back()->with('status', 'Paiement enregistré.');
    }

    /** Record labour allocation for this project. */
    public function addLabour(Request $request, Booking $project)
    {
        $validated = $request->validate([
            'employee_id' => ['required', 'integer', 'exists:employees,id'],
            'role'        => ['nullable', 'string', 'max:80'],
            'days'        => ['required', 'integer', 'min:1', 'max:60'],
            'daily_rate'  => ['required', 'integer', 'min:0'],
            'overtime'    => ['nullable', 'integer', 'min:0'],
            'allowances'  => ['nullable', 'integer', 'min:0'],
            'transport'   => ['nullable', 'integer', 'min:0'],
            'counts_as_cost' => ['nullable', 'boolean'],
        ]);

        $employee = Employee::findOrFail($validated['employee_id']);

        DB::transaction(function () use ($validated, $project, $employee) {
            $total = ($validated['days'] * $validated['daily_rate'])
                   + ($validated['overtime'] ?? 0)
                   + ($validated['allowances'] ?? 0)
                   + ($validated['transport'] ?? 0);

            LabourAllocation::create([
                'project_id'  => $project->id,
                'employee_id' => $employee->id,
                'role_on_project' => $validated['role'] ?? $employee->position,
                'days'        => $validated['days'],
                'daily_rate'  => $validated['daily_rate'],
                'overtime'    => $validated['overtime'] ?? 0,
                'allowances'  => $validated['allowances'] ?? 0,
                'transport'   => $validated['transport'] ?? 0,
                'total_cost'  => $total,
                // Permanent salaried staff are already in overhead — avoid double counting (section 23)
                'counts_as_project_cost' => $employee->pay_type !== 'monthly_salary',
            ]);

            if ($employee->pay_type !== 'monthly_salary') {
                $this->financials->allocateCost(
                    $project, 'labour', $total,
                    "Main d'œuvre : {$employee->name} ({$validated['days']} j)",
                    'labour', $employee->id,
                );
            }

            $this->financials->recalculate($project->refresh());
        });

        return back()->with('status', "Main d'œuvre ajoutée.");
    }

    /** Finalise the project and produce its reconciliation statement. */
    public function finalise(Request $request, Booking $project)
    {
        if ($project->is_finalised) {
            return back()->with('error', 'Projet déjà finalisé.');
        }

        DB::transaction(function () use ($project, $request) {
            $this->financials->recalculate($project->refresh());
            $project->update([
                'is_finalised'  => true,
                'finalised_at'  => now(),
                'status'        => 'completed',
            ]);
            app(\App\Services\Backoffice\AccountingService::class)
                ->audit($request->user()->id, 'finalised', 'bookings', $project->id, null, ['reference' => $project->reference]);
        });

        return redirect()
            ->route('admin.projects.statement', $project)
            ->with('status', 'Projet finalisé — relevé financier disponible.');
    }

    /** Downloadable per-project financial statement (section 15). */
    public function statement(Booking $project)
    {
        $this->financials->recalculate($project);

        return view('backoffice.projects.statement', [
            'project'   => $project->load(['customer', 'costs', 'payments', 'invoices', 'labour.employee']),
            'statement' => $this->financials->statement($project),
        ]);
    }

    // ------------------------------------------------------------------
    private function validated(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'customer_id'      => ['required', 'integer', 'exists:customers,id'],
            'project_name'     => ['nullable', 'string', 'max:180'],
            'event_type'       => ['required', 'in:prive,pro,asso'],
            'event_subtype'    => ['nullable', 'string', 'max:120'],
            'event_date'       => ['required', 'date'],
            'event_time'       => ['nullable', 'date_format:H:i'],
            'city'             => ['required', 'string', 'max:120'],
            'venue'            => ['nullable', 'string', 'max:180'],
            'guest_count'      => ['required', 'integer', 'min:1', 'max:5000'],
            'servings'         => ['nullable', 'integer', 'min:1'],
            'catering_style'   => ['nullable', 'string', 'max:120'],
            'manager_name'     => ['nullable', 'string', 'max:120'],
            'status'           => ['nullable', Rule::in(array_keys($this->statuses()))],
            'quoted_amount'    => ['nullable', 'integer', 'min:0'],
            'contract_amount'  => ['nullable', 'integer', 'min:0'],
            'approved_budget'  => ['nullable', 'integer', 'min:0'],
            'estimated_cost'   => ['nullable', 'integer', 'min:0'],
            'estimate_food'    => ['nullable', 'integer', 'min:0'],
            'estimate_beverage'=> ['nullable', 'integer', 'min:0'],
            'menu_preferences' => ['nullable', 'array'],
            'services'         => ['nullable', 'array'],
            'dietary_requirements' => ['nullable', 'string', 'max:1000'],
            'special_instructions' => ['nullable', 'string', 'max:2000'],
            'equipment_requirements'=> ['nullable', 'string', 'max:1000'],
            'transport_notes'  => ['nullable', 'string', 'max:500'],
            'decoration_notes' => ['nullable', 'string', 'max:500'],
            'venue_requirements' => ['nullable', 'string', 'max:500'],
        ]);
    }

    private function nextReference(): string
    {
        do {
            $ref = 'RF-'.now()->format('Ymd').'-'.strtoupper(\Illuminate\Support\Str::random(4, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'));
        } while (Booking::where('reference', $ref)->exists());

        return $ref;
    }

    private function statuses(): array
    {
        return [
            'new_enquiry'          => 'Nouvelle demande',
            'pending_review'       => 'En attente de revue',
            'availability_check'   => 'Vérification de disponibilité',
            'quotation_requested'  => 'Devis demandé',
            'quotation_sent'       => 'Devis envoyé',
            'awaiting_confirmation'=> 'En attente de confirmation',
            'booking_confirmed'    => 'Réservation confirmée',
            'in_progress'          => 'En cours',
            'completed'            => 'Terminé',
            'cancelled'            => 'Annulé',
        ];
    }
}
