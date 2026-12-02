@extends('layouts.app')
@section('title', 'Prospects — Administration')

@section('content')
<section class="rf-section">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-lg">Prospects</h1>
    <hr class="rf-rule-gold">
    <a href="{{ route('admin.dashboard') }}" class="rf-btn rf-btn-sm">← Retour</a>

    <table class="rf-table rf-mt-lg">
      <thead><tr><th>Réf.</th><th>Nom</th><th>Téléphone</th><th>Type</th><th>Date</th><th>Invités</th><th>Score</th><th>Étape</th><th>Priorité</th></tr></thead>
      <tbody>
        @forelse($leads as $lead)
          <tr>
            <td><code>{{ $lead->reference }}</code></td>
            <td>{{ $lead->full_name }}</td>
            <td>{{ $lead->phone }}</td>
            <td>{{ $lead->event_type ?? '—' }}</td>
            <td>{{ $lead->event_date?->format('d/m/Y') ?? '—' }}</td>
            <td>{{ $lead->guest_count ?? '—' }}</td>
            <td><strong>{{ $lead->score }}</strong></td>
            <td>{{ $lead->stage }}</td>
            <td>{{ $lead->priority }}</td>
          </tr>
        @empty
          <tr><td colspan="9">Aucun prospect.</td></tr>
        @endforelse
      </tbody>
    </table>
    {{ $leads->links() }}
  </div>
</section>
@endsection
