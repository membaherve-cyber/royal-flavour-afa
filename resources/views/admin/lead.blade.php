@extends('layouts.app')
@section('title', 'Prospect — Administration')

@section('content')
<section class="rf-section">
  <div class="rf-container rf-maxw-md">
    <a href="{{ route('admin.leads') }}" class="rf-btn rf-btn-sm">← Retour</a>
    <h1 class="rf-section-title rf-title-lg rf-mt-lg">{{ $lead->full_name }}</h1>
    <p class="rf-body"><strong>{{ $lead->phone }}</strong> @if($lead->email) · {{ $lead->email }} @endif · Score {{ $lead->score }} · {{ $lead->stage }}</p>

    <form method="POST" action="{{ route('admin.leads.update', $lead) }}" class="rf-card rf-mt-lg">
      @csrf
      <h2 class="rf-admin-h2">Mettre à jour</h2>
      <label class="rf-label">Étape
        <select name="stage" class="rf-input">
          @foreach(['new_lead','contacted','requirements_collected','quotation_preparation','quotation_sent','negotiation','booking_confirmed','completed','lost'] as $stage)
            <option value="{{ $stage }}" {{ $lead->stage === $stage ? 'selected' : '' }}>{{ $stage }}</option>
          @endforeach
        </select>
      </label>
      <label class="rf-label">Priorité
        <select name="priority" class="rf-input">
          @foreach(['low','normal','high','urgent'] as $p)
            <option value="{{ $p }}" {{ $lead->priority === $p ? 'selected' : '' }}>{{ $p }}</option>
          @endforeach
        </select>
      </label>
      <button type="submit" class="rf-btn rf-btn-primary">Enregistrer</button>
    </form>

    <form method="POST" action="{{ route('admin.leads.followup', $lead) }}" class="rf-card rf-mt-lg">
      @csrf
      <h2 class="rf-admin-h2">Planifier un suivi</h2>
      <label class="rf-label">Notes<textarea name="notes" required rows="3" class="rf-input"></textarea></label>
      <label class="rf-label">Échéance<input type="date" name="due_at" class="rf-input"></label>
      <button type="submit" class="rf-btn rf-btn-primary">Planifier</button>
    </form>

    @if($lead->followups->isNotEmpty())
      <h2 class="rf-admin-h2">Suivis</h2>
      <ul class="rf-list">
        @foreach($lead->followups as $f)
          <li><strong>{{ $f->status }}</strong> — {{ $f->due_at?->format('d/m/Y') }} : {{ Str::limit($f->notes, 100) }}</li>
        @endforeach
      </ul>
    @endif
  </div>
</section>
@endsection
