@extends('backoffice.layout')
@section('title', $customer->exists ? 'Modifier client' : 'Nouveau client')
@section('page_title', $customer->exists ? 'Modifier '.$customer->full_name : 'Nouveau client')

@section('content')
<form method="POST" action="{{ $customer->exists ? route('admin.customers.update', $customer) : route('admin.customers.store') }}">
    @csrf
    <div class="bo-card" style="max-width:44rem">
        <div class="bo-form-grid bo-form-grid-2">
            <label class="bo-field"><span class="bo-label bo-required">Nom complet</span>
                <input type="text" name="full_name" required class="bo-input" value="{{ old('full_name', $customer->full_name) }}">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Téléphone</span>
                <input type="text" name="phone" required class="bo-input" value="{{ old('phone', $customer->phone) }}" placeholder="+237 6XX XX XX XX">
            </label>
            <label class="bo-field"><span class="bo-label">Email</span>
                <input type="email" name="email" class="bo-input" value="{{ old('email', $customer->email) }}">
            </label>
            <label class="bo-field"><span class="bo-label">Adresse</span>
                <input type="text" name="address" class="bo-input" value="{{ old('address', $customer->address) }}">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Catégorie</span>
                <select name="category" required class="bo-select">
                    @foreach($categories as $key => $label)
                        <option value="{{ $key }}" {{ old('category', $customer->category) === $key ? 'selected':'' }}>{{ $label }}</option>
                    @endforeach
                </select>
            </label>
            <label class="bo-field"><span class="bo-label">Contact préféré</span>
                <select name="preferred_contact" class="bo-select">
                    @foreach(['WhatsApp','Appel','E-mail'] as $m)
                        <option value="{{ $m }}" {{ old('preferred_contact', $customer->preferred_contact) === $m ? 'selected':'' }}>{{ $m }}</option>
                    @endforeach
                </select>
            </label>
        </div>
        <label class="bo-field" style="margin-top:1rem"><span class="bo-label">Préférences</span>
            <textarea name="preferences" rows="3" class="bo-textarea">{{ old('preferences', $customer->preferences) }}</textarea>
        </label>
        <label class="bo-field"><span class="bo-label">Notes internes</span>
            <textarea name="notes" rows="3" class="bo-textarea">{{ old('notes', $customer->notes) }}</textarea>
        </label>
    </div>
    <div class="bo-actions" style="margin-top:1.5rem">
        <button type="submit" class="bo-btn bo-btn--primary">💾 Enregistrer</button>
        <a href="{{ route('admin.customers') }}" class="bo-btn">Annuler</a>
    </div>
</form>
@endsection
