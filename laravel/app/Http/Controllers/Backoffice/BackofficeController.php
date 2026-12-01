<?php

namespace App\Http\Controllers\Backoffice;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\BankAccount;
use App\Models\BankTransaction;
use App\Models\ChatbotLead;
use App\Models\Customer;
use App\Models\Expense;
use App\Models\InventoryItem;
use App\Models\Invoice;
use App\Models\JournalLine;
use App\Models\Payment;
use App\Models\Supplier;
use App\Models\SupplierPrice;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * Business command centre (section 4) and Owner's Management Centre (section 18).
 * Every figure comes from real database rows — no simulated data.
 */
final class BackofficeController extends Controller
{
    public function dashboard(Request $request)
    {
        $monthStart = now()->startOfMonth()->toDateString();
        $monthEnd   = now()->endOfMonth()->toDateString();

        // ---- Financial indicators ------------------------------------------
        $invoiced = (int) Invoice::whereIn('status', ['issued', 'partially_paid', 'paid'])->sum('amount');
        $received = (int) Payment::sum('amount');
        $expenses = (int) Expense::where('approval_status', 'approved')->sum('amount');
        $expensesMonth = (int) Expense::where('approval_status', 'approved')
            ->whereBetween('expense_date', [$monthStart, $monthEnd])->sum('amount');

        $projectCosts = (int) DB::table('project_costs')
            ->whereIn('category', ['food','beverage','labour','transport','equipment','venue','decoration','other_direct'])
            ->sum('amount');

        $grossProfit = $invoiced - $projectCosts;
        $operatingProfit = $grossProfit - ($expenses - $projectCosts);

        $receivables = (int) Invoice::whereIn('status', ['issued', 'partially_paid'])
            ->selectRaw('COALESCE(SUM(amount - amount_paid),0) AS bal')->value('bal');

        $payables = (int) DB::table('purchase_orders')
            ->whereIn('status', ['sent', 'partially_received', 'received'])
            ->selectRaw('COALESCE(SUM(total_amount - amount_paid),0) AS bal')->value('bal');

        $cash = $this->cashPosition();

        // ---- Operational indicators ----------------------------------------
        $stats = [
            'customers'        => Customer::count(),
            'new_enquiries'    => ChatbotLead::whereDate('created_at', '>=', $monthStart)->count(),
            'pending_quotes'   => DB::table('quotations')->whereIn('status', ['draft','pending_approval','sent'])->count(),
            'confirmed'        => Booking::where('status', 'booking_confirmed')->count(),
            'upcoming'         => Booking::whereDate('event_date', '>=', today())->count(),
            'ongoing'          => Booking::whereIn('status', ['in_progress','booking_confirmed'])->count(),
            'completed'        => Booking::where('status', 'completed')->count(),
            'awaiting_payment' => Booking::whereIn('budget_status', ['warning','exceeded'])->count()
                                  + Invoice::where('status', 'issued')->whereDate('due_on', '<', today())->count(),
            'pending_pr'       => DB::table('purchase_requests')->where('status', 'pending')->count(),
            'low_stock'        => InventoryItem::whereColumn('current_qty', '<=', 'min_qty')->where('alerts_on', true)->count(),
        ];

        // ---- Monthly trend (last 12 months, real data) -----------------------
        $trend = $this->monthlyTrend();

        // ---- Health indicator (section 4, configurable thresholds) ----------
        $health = $this->healthIndicator($invoiced, $received, $expenses, $receivables, $payables, $cash);

        // ---- Alerts (section 18) -------------------------------------------
        $alerts = $this->buildAlerts($receivables, $payables, $stats['low_stock']);

        return view('backoffice.dashboard', [
            'invoiced'        => $invoiced,
            'received'        => $received,
            'expenses'        => $expenses,
            'expensesMonth'   => $expensesMonth,
            'projectCosts'    => $projectCosts,
            'grossProfit'     => $grossProfit,
            'operatingProfit' => $operatingProfit,
            'receivables'     => $receivables,
            'payables'        => $payables,
            'cash'            => $cash,
            'accounts'        => BankAccount::with('account')->where('is_active', true)->get(),
            'stats'           => $stats,
            'trend'           => $trend,
            'health'          => $health,
            'alerts'          => $alerts,
            'upcoming'        => Booking::whereDate('event_date', '>=', today())
                                    ->orderBy('event_date')->limit(6)->with('customer')->get(),
            'recentPayments'  => Payment::orderByDesc('paid_at')->limit(6)->get(),
        ]);
    }

    /** MY BUSINESS PERFORMANCE (section 18) — owner only. */
    public function myBusiness(Request $request)
    {
        $data = $this->dashboardData();

        return view('backoffice.my-business', $data);
    }

    // ------------------------------------------------------------------
    // Helpers — shared by dashboard and reports
    // ------------------------------------------------------------------

    public function dashboardData(): array
    {
        return [
            'invoiced'   => (int) Invoice::whereIn('status', ['issued','partially_paid','paid'])->sum('amount'),
            'received'   => (int) Payment::sum('amount'),
            'expenses'   => (int) Expense::where('approval_status','approved')->sum('amount'),
            'receivables'=> (int) Invoice::whereIn('status', ['issued','partially_paid'])
                                ->selectRaw('COALESCE(SUM(amount - amount_paid),0) AS b')->value('b'),
            'payables'   => (int) DB::table('purchase_orders')
                                ->whereIn('status', ['sent','partially_received','received'])
                                ->selectRaw('COALESCE(SUM(total_amount - amount_paid),0) AS b')->value('b'),
            'cash'       => $this->cashPosition(),
            'trend'      => $this->monthlyTrend(),
        ];
    }

    public function cashPosition(): int
    {
        $accounts = BankAccount::all();

        if ($accounts->isEmpty()) {
            return 0;
        }

        $total = 0;
        foreach ($accounts as $account) {
            $in  = $account->transactions()->where('direction', 'in')->sum('amount');
            $out = $account->transactions()->where('direction', 'out')->sum('amount');
            $total += $account->opening_balance + $in - $out;
        }

        return (int) $total;
    }

    /** Last 12 months of invoiced revenue, received cash and expenses. */
    public function monthlyTrend(): array
    {
        $months = [];

        for ($i = 11; $i >= 0; $i--) {
            $start = now()->subMonths($i)->startOfMonth();
            $end   = now()->subMonths($i)->endOfMonth();
            $key   = $start->format('Y-m');

            $months[$key] = [
                'label'    => $start->format('M Y'),
                'invoiced' => (int) Invoice::whereBetween('created_at', [$start, $end])->sum('amount'),
                'received' => (int) Payment::whereBetween('paid_at', [$start, $end])->sum('amount'),
                'expenses' => (int) Expense::where('approval_status','approved')
                                    ->whereBetween('expense_date', [$start, $end])->sum('amount'),
            ];
        }

        return array_values($months);
    }

    /** GREEN / ORANGE / RED financial health (configurable thresholds). */
    public function healthIndicator(int $invoiced, int $received, int $expenses, int $receivables, int $payables, int $cash): array
    {
        $profit      = $received - $expenses;
        $margin      = $invoiced > 0 ? round(($profit / $invoiced) * 100, 1) : 0;
        $cashCover   = $expenses > 0 ? round(($cash / $expenses) * 100) : 100;
        $overdueRate = $invoiced > 0 ? round(($receivables / $invoiced) * 100) : 0;

        $minMargin      = (int) config('backoffice.min_margin', 20);
        $maxOverdueRate = (int) config('backoffice.max_overdue_rate', 40);
        $minCashCover   = (int) config('backoffice.min_cash_cover', 30);

        $level = 'green';
        $reasons = [];

        if ($margin < $minMargin) {
            $level = 'orange';
            $reasons[] = "La marge ({$margin}%) est sous le seuil de {$minMargin}%.";
        }
        if ($overdueRate > $maxOverdueRate) {
            $level = $cashCover < 10 ? 'red' : 'orange';
            $reasons[] = "{$overdueRate}% du chiffre d'affaires facturé reste encaissé.";
        }
        if ($cashCover < $minCashCover) {
            $level = 'red';
            $reasons[] = "La trésorerie couvre seulement {$cashCover}% des dépenses.";
        }
        if ($payables > $cash) {
            $level = 'red';
            $reasons[] = 'Les dettes fournisseurs dépassent la trésorerie disponible.';
        }

        if ($reasons === []) {
            $reasons[] = 'Les indicateurs financiers sont dans les objectifs.';
        }

        return ['level' => $level, 'reasons' => $reasons, 'margin' => $margin, 'cash_cover' => $cashCover];
    }

    /** Actionable management alerts (section 18). */
    public function buildAlerts(int $receivables, int $payables, int $lowStock): array
    {
        $alerts = [];

        $overdue = Invoice::whereIn('status', ['issued','partially_paid'])
            ->whereDate('due_on', '<', today())->count();
        if ($overdue > 0) {
            $alerts[] = ['level' => 'red', 'text' => "{$overdue} facture(s) client en retard de paiement.", 'url' => '/admin/invoices?status=overdue'];
        }

        $exceeded = Booking::where('budget_status', 'exceeded')->count();
        if ($exceeded > 0) {
            $alerts[] = ['level' => 'red', 'text' => "{$exceeded} projet(s) ont dépassé le budget approuvé.", 'url' => '/admin/projects?budget=exceeded'];
        }

        if ($lowStock > 0) {
            $alerts[] = ['level' => 'orange', 'text' => "{$lowStock} produit(s) en stock sous le niveau minimum.", 'url' => '/admin/inventory?low=1'];
        }

        if ($payables > 0) {
            $alerts[] = ['level' => 'orange', 'text' => 'Dettes fournisseurs en cours : '.number_format($payables).' FCFA.', 'url' => '/admin/purchasing'];
        }

        // Significant price increases (automation 7)
        $priceSpikes = SupplierPrice::query()
            ->join('supplier_products as sp', 'sp.id', '=', 'supplier_prices.supplier_product_id')
            ->select('sp.product_name', 'sp.unit',
                     DB::raw('MAX(supplier_prices.price) AS latest'),
                     DB::raw('MIN(supplier_prices.price) AS lowest'))
            ->groupBy('sp.product_name', 'sp.unit')
            ->havingRaw('MAX(supplier_prices.price) > MIN(supplier_prices.price) * 1.12')
            ->limit(3)
            ->get();

        foreach ($priceSpikes as $spike) {
            $pct = round((($spike->latest - $spike->lowest) / max(1, $spike->lowest)) * 100);
            $alerts[] = ['level' => 'orange', 'text' => "Le prix de {$spike->product_name} a augmenté de {$pct}%.", 'url' => '/admin/suppliers'];
        }

        return $alerts;
    }
}
