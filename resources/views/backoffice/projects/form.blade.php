@extends('backoffice.layout')
@section('title', $project->exists ? 'Modifier' : 'Nouveau projet')
@section('page_title', $project->exists ? 'Modifier '.$project->reference : 'Nouveau projet')

@section('content')
<form method="POST" action="{{ $project->exists ? route('admin.projects.update', $project) : route('admin.projects.store') }}">
    @csrf
    @if(!$project->exists && $quoteRef)
        <div class="bo-alert bo-alert--info">Lié au devis {{ $quoteRef }}</div>
    @endif

    <div class="bo-card">
        <p class="bo-card-title">📋 Informations générales</p>
        <div class="bo-form-grid bo-form-grid-3">
            <label class="bo-field"><span class="bo-label bo-required">Client</span>
                <select name="customer_id" required class="bo-select">
                    <option value="">— Sélectionner —</option>
                    @foreach($customers as $c)
                        <option value="{{ $c->id }}" {{ old('customer_id', $project->customer_id) == $c->id ? 'selected':'' }}>{{ $c->full_name }} ({{ $c->phone }})</option>
                    @endforeach
                </select>
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Type d'événement</span>
                <select name="event_type" required class="bo-select">
                    @php $types = ['prive'=>'Privé','pro'=>'Professionnel','asso'=>'Associatif / public']; @endphp
                    @foreach($types as $k => $v)
                        <option value="{{ $k }}" {{ old('event_type', $project->event_type) === $k ? 'selected':'' }}>{{ $v }}</option>
                    @endforeach
                </select>
            </label>
            <label class="bo-field"><span class="bo-label">Sous-type</span>
                <input type="text" name="event_subtype" class="bo-input" value="{{ old('event_subtype', $project->event_subtype) }}" placeholder="Mariage, séminaire…">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Date événement</span>
                <input type="date" name="event_date" required class="bo-input" value="{{ old('event_date', $project->event_date?->format('Y-m-d')) }}">
            </label>
            <label class="bo-field"><span class="bo-label">Heure</span>
                <input type="time" name="event_time" class="bo-input" value="{{ old('event_time', $project->event_time?->format('H:i')) }}">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Ville</span>
                <input type="text" name="city" required class="bo-input" value="{{ old('city', $project->city) }}">
            </label>
            <label class="bo-field"><span class="bo-label">Lieu / salle</span>
                <input type="text" name="venue" class="bo-input" value="{{ old('venue', $project->venue) }}">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Nombre d'invités</span>
                <input type="number" name="guest_count" required min="1" class="bo-input" value="{{ old('guest_count', $project->guest_count) }}">
            </label>
            <label class="bo-field"><span class="bo-label">Couverts</span>
                <input type="number" name="servings" class="bo-input" value="{{ old('servings', $project->servings) }}">
            </label>
            <label class="bo-field"><span class="bo-label">Style de prestation</span>
                <input type="text" name="catering_style" class="bo-input" value="{{ old('catering_style', $project->catering_style) }}" placeholder="Buffet, à table, cocktail…">
            </label>
            <label class="bo-field"><span class="bo-label">Chef de projet</span>
                <input type="text" name="manager_name" class="bo-input" value="{{ old('manager_name', $project->manager_name) }}">
            </label>
            <label class="bo-field"><span class="bo-label">Statut</span>
                <select name="status" class="bo-select">
                    @php $statuses = ['new_enquiry','pending_review','availability_check','quotation_requested','quotation_sent','awaiting_confirmation','booking_confirmed','in_progress','completed','cancelled']; @endphp
                    @foreach($statuses as $s)
                        <option value="{{ $s }}" {{ old('status', $project->status ?? 'pending_review') === $s ? 'selected':'' }}>{{ $s }}</option>
                    @endforeach
                </select>
            </label>
        </div>
    </div>

    <div class="bo-card" style="margin-top:1.25rem">
        <p class="bo-card-title">💰 Informations financières</p>
        <div class="bo-form-grid bo-form-grid-3">
            <label class="bo-field"><span class="bo-label">Montant devisé (FCFA)</span>
                <input type="number" name="quoted_amount" min="0" class="bo-input" value="{{ old('quoted_amount', $project->quoted_amount) }}">
            </label>
            <label class="bo-field"><span class="bo-label">Montant contrat (FCFA)</span>
                <input type="number" name="contract_amount" min="0" class="bo-input" value="{{ old('contract_amount', $project->contract_amount) }}">
            </label>
            <label class="bo-field"><span class="bo-label">Budget approuvé (FCFA)</span>
                <input type="number" name="approved_budget" min="0" class="bo-input" value="{{ old('approved_budget', $project->approved_budget) }}">
            </label>
            <label class="bo-field"><span class="bo-label">Estimation ingrédients (FCFA)</span>
                <input type="number" name="estimate_food" min="0" class="bo-input" value="{{ old('estimate_food') }}">
            </label>
            <label class="bo-field"><span class="bo-label">Estimation boissons (FCFA)</span>
                <input type="number" name="estimate_beverage" min="0" class="bo-input" value="{{ old('estimate_beverage') }}">
            </label>
        </div>
    </div>

    <div class="bo-card" style="margin-top:1.25rem">
        <p class="bo-card-title">📝 Opérations</p>
        <div class="bo-form-grid bo-form-grid-2">
            <label class="bo-field"><span class="bo-label">Instructions spéciales</span>
                <textarea name="special_instructions" rows="3" class="bo-textarea">{{ old('special_instructions', $project->special_instructions) }}</textarea>
            </label>
            <label class="bo-field"><span class="bo-label">Régimes alimentaires</span>
                <textarea name="dietary_requirements" rows="3" class="bo-textarea">{{ old('dietary_requirements', $project->dietary_requirements) }}</textarea>
            </label>
            <label class="bo-field"><span class="bo-label">Matériel requis</span>
                <textarea name="equipment_requirements" rows="3" class="bo-textarea">{{ old('equipment_requirements', $project->equipment_requirements) }}</textarea>
            </label>
            <label class="bo-field"><span class="bo-label">Transport</span>
                <textarea name="transport_notes" rows="3" class="bo-textarea">{{ old('transport_notes', $project->transport_notes) }}</textarea>
            </label>
        </div>
    </div>

    <div class="bo-actions" style="margin-top:1.5rem">
        <button type="submit" class="bo-btn bo-btn--primary">💾 {{ $project->exists ? 'Enregistrer' : 'Créer le projet' }}</button>
        <a href="{{ route('admin.projects') }}" class="bo-btn">Annuler</a>
    </div>
</form>
@endsection
