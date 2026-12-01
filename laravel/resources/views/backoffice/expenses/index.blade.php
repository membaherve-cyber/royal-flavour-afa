@extends('backoffice.layout')
@section('title', 'Dépenses')
@section('page_title', 'Dépenses')

@section('content')
<div class="bo-actions">
    <a href="{{ route('admin.expenses.create') }}" class="bo-btn bo-btn--primary">➕ Enregistrer une dépense</a>
    <form method="GET" class="bo-actions" style="margin-bottom:0">
        <input type="date" name="from" value="{{ request('from') }}" class="bo-input" style="width:auto">
        <input type="date" name="to" value="{{ request('to') }}" class="bo-input" style="width:auto">
        <select name="category_id" class="bo-select" style="width:auto">
            <option value="">{{ __('Toutes catégories') }}</option>
            @foreach($categories as $cat)
                <option value="{{ $cat->id }}" {{ request('category_id') == $cat->id ? 'selected':'' }}>{{ $cat->name }}</option>
            @endforeach
        </select>
        <button type="submit" class="bo-btn">Filtrer</button>
        <a href="{{ route('admin.expenses') }}" class="bo-btn">Réinitialiser</a>
    </form>
</div>

<div class="bo-card" style="margin-bottom:1.25rem">
    <p class="bo-card-title">{{ __('Total dépenses approuvées') }}</p>
    <p class="bo-stat bo-neg">{{ number_format($total) }} <small>FCFA</small></p>
</div>

<div class="bo-table-wrap">
    <table class="bo-table">
        <thead><tr><th>Réf.</th><th>Date</th><th>Catégorie</th><th>Description</th>
            <th class="bo-num">Montant</th><th>Méthode</th><th>Projet</th><th>Classe</th></tr></thead>
        <tbody>
            @forelse($expenses as $expense)
                <tr>
                    <td><code>{{ $expense->reference }}</code></td>
                    <td>{{ $expense->expense_date->format('d/m/Y') }}</td>
                    <td>{{ $expense->category?->name }}</td>
                    <td>{{ Str::limit($expense->description, 40) }}</td>
                    <td class="bo-num">{{ number_format($expense->amount) }}</td>
                    <td>{{ $expense->payment_method }}</td>
                    <td>{{ $expense->project?->reference ?? '—' }}</td>
                    <td><span class="bo-badge bo-badge--muted">{{ $expense->expense_class }}</span></td>
                </tr>
            @empty
                <tr><td colspan="8">
                    <div class="bo-empty">
                        <div class="bo-empty-icon">💳</div>
                        <p>Aucune dépense enregistrée.</p>
                        <a href="{{ route('admin.expenses.create') }}" class="bo-btn bo-btn--primary">Enregistrer la première</a>
                    </div>
                </td></tr>
            @endforelse
        </tbody>
    </table>
</div>
{{ $expenses->withQueryString()->links() }}
@endsection
