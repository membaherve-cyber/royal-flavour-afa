@extends('backoffice.layout')
@section('title', 'Clients')
@section('page_title', 'Clients')

@section('content')
<div class="bo-actions">
    <a href="{{ route('admin.customers.create') }}" class="bo-btn bo-btn--primary">➕ Nouveau client</a>
    <form method="GET" class="bo-actions" style="margin-bottom:0">
        <input type="text" name="q" value="{{ request('q') }}" placeholder="Nom, téléphone…" class="bo-input" style="width:14rem">
        <select name="category" class="bo-select" style="width:auto">
            <option value="">{{ __('Toutes catégories') }}</option>
            @foreach($categories as $key => $label)
                <option value="{{ $key }}" {{ request('category') === $key ? 'selected':'' }}>{{ $label }}</option>
            @endforeach
        </select>
        <button type="submit" class="bo-btn">Filtrer</button>
        <a href="{{ route('admin.customers') }}" class="bo-btn">Réinitialiser</a>
    </form>
</div>

<div class="bo-table-wrap">
    <table class="bo-table">
        <thead>
            <tr><th>Nom</th><th>Téléphone</th><th>Email</th><th>Catégorie</th>
                <th class="bo-num">Projets</th><th class="bo-num">Total business</th><th class="bo-num">Solde</th></tr>
        </thead>
        <tbody>
            @forelse($customers as $customer)
                @php
                    $projects = \App\Models\Booking::where('customer_id', $customer->id)->count();
                    $business = \App\Models\Invoice::whereHas('booking', fn($q)=>$q->where('customer_id',$customer->id))
                        ->whereIn('status',['issued','partially_paid','paid'])->sum('amount');
                    $paid = \App\Models\Payment::whereHas('booking', fn($q)=>$q->where('customer_id',$customer->id))->sum('amount');
                    $outstanding = max(0, $business - $paid);
                @endphp
                <tr>
                    <td><a href="{{ route('admin.customers.show', $customer) }}" style="font-weight:600;color:var(--bo-ink)">{{ $customer->full_name }}</a></td>
                    <td>{{ $customer->phone }}</td>
                    <td>{{ $customer->email ?? '—' }}</td>
                    <td><span class="bo-badge bo-badge--muted">{{ $customer->category }}</span></td>
                    <td class="bo-num">{{ $projects }}</td>
                    <td class="bo-num">{{ number_format($business) }}</td>
                    <td class="bo-num {{ $outstanding > 0 ? 'bo-warn':'' }}">{{ number_format($outstanding) }}</td>
                </tr>
            @empty
                <tr><td colspan="7">
                    <div class="bo-empty">
                        <div class="bo-empty-icon">👥</div>
                        <p>Aucun client enregistré.</p>
                        <a href="{{ route('admin.customers.create') }}" class="bo-btn bo-btn--primary">Ajouter un client</a>
                    </div>
                </td></tr>
            @endforelse
        </tbody>
    </table>
</div>
{{ $customers->withQueryString()->links() }}
@endsection
