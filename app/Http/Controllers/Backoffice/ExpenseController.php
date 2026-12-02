<?php

namespace App\Http\Controllers\Backoffice;

use App\Http\Controllers\Controller;
use App\Models\Account;
use App\Models\BankAccount;
use App\Models\Booking;
use App\Models\Expense;
use App\Models\ExpenseCategory;
use App\Services\Backoffice\AccountingService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * Expense register (section 13). Every approved project-related expense
 * updates the project financial statement automatically (automation 6).
 */
final class ExpenseController extends Controller
{
    public function __construct(private readonly AccountingService $accounting) {}

    public function index(Request $request)
    {
        return view('backoffice.expenses.index', [
            'expenses'   => Expense::with(['category', 'project', 'recorder'])
                ->when($request->query('project_id'), fn ($q, $p) => $q->where('project_id', $p))
                ->when($request->query('category_id'), fn ($q, $c) => $q->where('category_id', $c))
                ->when($request->query('class'), fn ($q, $c) => $q->where('expense_class', $c))
                ->when($request->query('from'), fn ($q, $d) => $q->whereDate('expense_date', '>=', $d))
                ->when($request->query('to'), fn ($q, $d) => $q->whereDate('expense_date', '<=', $d))
                ->orderByDesc('expense_date')
                ->paginate(25),
            'categories' => ExpenseCategory::orderBy('name')->get(),
            'projects'   => Booking::orderByDesc('event_date')->limit(50)->get(['id','reference','event_date']),
            'total'      => (int) Expense::where('approval_status','approved')->sum('amount'),
        ]);
    }

    public function create()
    {
        return view('backoffice.expenses.form', [
            'expense'   => new Expense(),
            'categories'=> ExpenseCategory::orderBy('name')->get(),
            'projects'  => Booking::orderByDesc('event_date')->limit(50)->get(['id','reference','event_date','customer_id']),
            'accounts'  => BankAccount::where('is_active', true)->get(['id','name','type']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'expense_date'   => ['required','date'],
            'category_id'    => ['required','integer','exists:expense_categories,id'],
            'description'    => ['nullable','string','max:200'],
            'amount'         => ['required','integer','min:1'],
            'payment_method' => ['required','in:cash,momo_mtn,momo_orange,bank,transfer,credit'],
            'beneficiary'    => ['nullable','string','max:160'],
            'project_id'     => ['nullable','integer','exists:bookings,id'],
            'expense_class'  => ['required','in:project,operating,capital,prepaid'],
            'bank_account'   => ['nullable','string'],
            'approval_status'=> ['nullable','in:pending,approved,rejected'],
        ]);

        DB::transaction(function () use ($validated, $request) {
            $category = ExpenseCategory::findOrFail($validated['category_id']);
            $project  = $validated['project_id'] ? Booking::find($validated['project_id']) : null;
            $status   = $validated['approval_status'] ?? 'approved';

            $expense = Expense::create([
                'reference'       => $this->accounting->nextExpenseReference(),
                'expense_date'    => $validated['expense_date'],
                'category_id'     => $category->id,
                'description'     => $validated['description'] ?? null,
                'amount'          => $validated['amount'],
                'payment_method'  => $validated['payment_method'],
                'beneficiary'     => $validated['beneficiary'] ?? null,
                'project_id'      => $project?->id,
                'recorded_by'     => $request->user()->id,
                'approval_status' => $status,
                'approved_by'     => $status === 'approved' ? $request->user()->id : null,
                'expense_class'   => $project ? 'project' : $validated['expense_class'],
            ]);

            if ($status !== 'approved') {
                return;
            }

            // ---- Double-entry: Debit expense, Credit cash/bank or AP -------
            $expenseAccount = $category->account_id
                ? Account::find($category->account_id)
                : Account::where('subtype', $project ? 'direct_food' : 'operating')->first();

            if (! $expenseAccount) {
                $expenseAccount = Account::where('type', 'expense')->first();
            }

            $isCredit = $validated['payment_method'] === 'credit';
            $creditAccount = $isCredit
                ? Account::where('subtype', 'ap')->first()
                : Account::where('code', match ($validated['payment_method']) {
                    'momo_mtn', 'momo_orange' => '1052',
                    'bank', 'transfer'        => '1021',
                    default                   => '1011',
                })->first();

            if ($expenseAccount && $creditAccount) {
                $this->accounting->post(
                    [
                        ['account' => $expenseAccount, 'debit'  => $validated['amount'],
                         'memo' => ($project ? "[{$project->reference}] " : '').$category->name],
                        ['account' => $creditAccount,  'credit' => $validated['amount'],
                         'memo' => $isCredit ? 'Dettes fournisseurs' : 'Paiement dépense'],
                    ],
                    [
                        'description' => 'Dépense — '.$category->name,
                        'source_type' => 'expense',
                        'source_id'   => $expense->id,
                        'date'        => $validated['expense_date'],
                        'user_id'     => $request->user()->id,
                    ]
                );
            }

            // Cashbook
            if (! $isCredit) {
                $this->accounting->cash(
                    $validated['bank_account'] ?? 'Caisse principale',
                    'out',
                    $validated['amount'],
                    $validated['expense_date'],
                    'Dépense — '.$category->name,
                    'expense',
                    $expense->id,
                    $request->user()->id,
                );
            }

            // Automation 6: update project financial statement
            if ($project) {
                app(\App\Services\Backoffice\ProjectFinancialService::class)->allocateCost(
                    $project,
                    $this->mapCategory($category->name),
                    $validated['amount'],
                    $category->name.' — '.($validated['description'] ?? ''),
                    'expense',
                    $expense->id,
                );
            }

            $this->accounting->audit($request->user()->id, 'created', 'expenses', $expense->id,
                null, ['amount' => $validated['amount'], 'project' => $project?->reference]);
        });

        return back()->with('status', 'Dépense enregistrée.');
    }

    private function mapCategory(string $name): string
    {
        return match (mb_strtolower($name)) {
            'food purchases', 'nourriture'       => 'food',
            'beverages', 'boissons'              => 'beverage',
            'labour', 'main d\'œuvre'            => 'labour',
            'transportation', 'transport'        => 'transport',
            'fuel', 'carburant'                  => 'transport',
            'equipment', 'équipement'            => 'equipment',
            'equipment rental', 'location matériel' => 'equipment',
            'venue rental', 'location salle'     => 'venue',
            'decoration', 'décoration'           => 'decoration',
            default                              => 'other_direct',
        };
    }
}
