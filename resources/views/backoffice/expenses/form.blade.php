@extends('backoffice.layout')
@section('title', 'Nouvelle dépense')
@section('page_title', 'Enregistrer une dépense')

@section('content')
<form method="POST" action="{{ route('admin.expenses.store') }}" style="max-width:52rem">
    @csrf
    <div class="bo-card">
        <div class="bo-form-grid bo-form-grid-3">
            <label class="bo-field"><span class="bo-label bo-required">Date</span>
                <input type="date" name="expense_date" required class="bo-input" value="{{ old('expense_date', date('Y-m-d')) }}">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Catégorie</span>
                <select name="category_id" required class="bo-select">
                    <option value="">— Sélectionner —</option>
                    @foreach($categories as $cat)
                        <option value="{{ $cat->id }}" {{ old('category_id') == $cat->id ? 'selected':'' }}>{{ $cat->name }}</option>
                    @endforeach
                </select>
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Montant (FCFA)</span>
                <input type="number" name="amount" required min="1" class="bo-input" value="{{ old('amount') }}">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Méthode de paiement</span>
                <select name="payment_method" required class="bo-select">
                    <option value="cash">Espèces</option>
                    <option value="momo_mtn">MTN Mobile Money</option>
                    <option value="momo_orange">Orange Money</option>
                    <option value="bank">Virement bancaire</option>
                    <option value="transfer">Transfert</option>
                    <option value="credit">À crédit (fournisseur)</option>
                </select>
            </label>
            <label class="bo-field"><span class="bo-label">Bénéficiaire</span>
                <input type="text" name="beneficiary" class="bo-input" value="{{ old('beneficiary') }}">
            </label>
            <label class="bo-field"><span class="bo-label">Classe</span>
                <select name="expense_class" class="bo-select">
                    <option value="operating">Dépense générale</option>
                    <option value="project">Coût de projet</option>
                    <option value="capital">Investissement</option>
                    <option value="prepaid">Charge payée d'avance</option>
                </select>
            </label>
            <label class="bo-field" style="grid-column:1/-1"><span class="bo-label">Projet associé (laisser vide pour une dépense générale)</span>
                <select name="project_id" class="bo-select">
                    <option value="">— Aucun (dépense générale) —</option>
                    @foreach($projects as $p)
                        <option value="{{ $p->id }}">{{ $p->reference }} — {{ $p->event_date?->format('d/m/Y') }}</option>
                    @endforeach
                </select>
            </label>
            <label class="bo-field" style="grid-column:1/-1"><span class="bo-label">Description</span>
                <input type="text" name="description" class="bo-input" value="{{ old('description') }}">
            </label>
        </div>
    </div>
    <div class="bo-actions" style="margin-top:1.5rem">
        <button type="submit" class="bo-btn bo-btn--primary">💾 Enregistrer</button>
        <a href="{{ route('admin.expenses') }}" class="bo-btn">Annuler</a>
    </div>
</form>
@endsection
