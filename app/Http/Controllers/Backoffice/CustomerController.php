<?php

namespace App\Http\Controllers\Backoffice;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Customer;
use App\Models\Invoice;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

final class CustomerController extends Controller
{
    public function index(Request $request)
    {
        $customers = Customer::query()
            ->when($request->query('category'), fn ($q, $c) => $q->where('category', $c))
            ->when($request->query('q'), function ($q, $term) {
                $q->where(function ($inner) use ($term) {
                    $inner->where('full_name', 'like', "%{$term}%")
                          ->orWhere('phone', 'like', "%{$term}%")
                          ->orWhere('email', 'like', "%{$term}%");
                });
            })
            ->orderBy('full_name')
            ->paginate(20);

        return view('backoffice.customers.index', [
            'customers'  => $customers,
            'categories' => $this->categories(),
        ]);
    }

    public function create()
    {
        return view('backoffice.customers.form', ['customer' => new Customer(), 'categories' => $this->categories()]);
    }

    public function store(Request $request)
    {
        $customer = Customer::create($this->validated($request) + ['first_contact_at' => now()]);

        return redirect()->route('admin.customers.show', $customer)
            ->with('status', 'Client créé.');
    }

    public function show(Customer $customer)
    {
        $bookings = Booking::where('customer_id', $customer->id)->orderByDesc('event_date')->get();
        $invoices = Invoice::whereHas('booking', fn ($q) => $q->where('customer_id', $customer->id))->get();
        $payments = Payment::whereHas('booking', fn ($q) => $q->where('customer_id', $customer->id))->get();

        // Live totals from real records (section 5)
        $totalBusiness = (int) $invoices->whereIn('status', ['issued','partially_paid','paid'])->sum('amount');
        $totalPaid     = (int) $payments->sum('amount');
        $outstanding   = max(0, $totalBusiness - $totalPaid);

        $customer->update(['total_business' => $totalBusiness, 'outstanding_balance' => $outstanding]);

        return view('backoffice.customers.show', [
            'customer'   => $customer,
            'bookings'   => $bookings,
            'invoices'   => $invoices,
            'payments'   => $payments,
            'totals'     => [
                'business'   => $totalBusiness,
                'paid'       => $totalPaid,
                'outstanding'=> $outstanding,
                'projects'   => $bookings->count(),
            ],
        ]);
    }

    public function edit(Customer $customer)
    {
        return view('backoffice.customers.form', ['customer' => $customer, 'categories' => $this->categories()]);
    }

    public function update(Request $request, Customer $customer)
    {
        $before = $customer->only(['full_name','phone','email','category']);
        $customer->update($this->validated($request, $customer->id));
        app(\App\Services\Backoffice\AccountingService::class)
            ->audit($request->user()->id, 'updated', 'customers', $customer->id, $before, $customer->only(['full_name','phone','email','category']));

        return back()->with('status', 'Client mis à jour.');
    }

    public function storeJson(Request $request)
    {
        $data = $request->validate([
            'full_name' => ['required','string','max:180'],
            'phone'     => ['required','string','max:32'],
            'email'     => ['nullable','email'],
            'category'  => ['nullable','in:individual,corporate,organisation,institution,event_planner,recurring'],
        ]);

        $customer = Customer::create($data + ['first_contact_at' => now()]);

        return response()->json(['id' => $customer->id, 'full_name' => $customer->full_name]);
    }

    private function validated(Request $request, ?int $ignore = null): array
    {
        $phoneRule = ['required','string','max:32'];
        if ($ignore) { $phoneRule[] = Rule::unique('customers','phone')->ignore($ignore); }
        else { $phoneRule[] = 'unique:customers,phone'; }

        return $request->validate([
            'full_name'         => ['required','string','max:180'],
            'phone'             => $phoneRule,
            'email'             => ['nullable','email','max:180'],
            'address'           => ['nullable','string','max:255'],
            'category'          => ['required','in:individual,corporate,organisation,institution,event_planner,recurring'],
            'preferred_language'=> ['nullable','in:fr,en'],
            'preferred_contact' => ['nullable','in:WhatsApp,Appel,E-mail'],
            'preferences'       => ['nullable','string','max:2000'],
            'notes'             => ['nullable','string','max:2000'],
        ]);
    }

    private function categories(): array
    {
        return [
            'individual'    => 'Particulier',
            'corporate'     => 'Client corporate',
            'organisation'  => 'Organisation',
            'institution'   => 'Institution',
            'event_planner' => 'Événementiel',
            'recurring'     => 'Client récurrent',
        ];
    }
}
