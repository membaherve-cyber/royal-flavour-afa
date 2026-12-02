@extends('layouts.app')
@section('title', 'Surveillance IA — Administration')

@section('content')
<section class="rf-section">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-lg">Surveillance IA</h1>
    <hr class="rf-rule-gold">
    <a href="{{ route('admin.dashboard') }}" class="rf-btn rf-btn-sm">← Retour</a>

    <h2 class="rf-admin-h2">Santé des fournisseurs</h2>
    <table class="rf-table">
      <thead><tr><th>Fournisseur</th><th>État</th><th>Dernier échec</th><th>Dernier succès</th><th>Dernière erreur</th></tr></thead>
      <tbody>
        @foreach($health as $h)
          <tr>
            <td>{{ ucfirst($h->provider) }}</td>
            <td><span class="rf-badge rf-badge--{{ $h->status }}">{{ $h->status }}</span></td>
            <td>{{ $h->last_failure_at?->diffForHumans() ?? '—' }}</td>
            <td>{{ $h->last_success_at?->diffForHumans() ?? '—' }}</td>
            <td>{{ $h->last_error_code ?? '—' }}</td>
          </tr>
        @endforeach
      </tbody>
    </table>

    <h2 class="rf-admin-h2">100 derniers appels</h2>
    <table class="rf-table">
      <thead><tr><th>Date</th><th>Fournisseur</th><th>Modèle</th><th>Latence</th><th>HTTP</th><th>Succès</th><th>Erreur</th></tr></thead>
      <tbody>
        @foreach($logs as $log)
          <tr>
            <td>{{ $log->created_at?->format('d/m H:i') }}</td>
            <td>{{ ucfirst($log->provider) }}</td>
            <td>{{ $log->model ?? '—' }}</td>
            <td>{{ $log->latency_ms ?? '—' }} ms</td>
            <td>{{ $log->http_status ?? '—' }}</td>
            <td>{{ $log->success ? '✓' : '✗' }}</td>
            <td>{{ $log->error_code ?? '—' }}</td>
          </tr>
        @endforeach
      </tbody>
    </table>

    <h2 class="rf-admin-h2">Questions sans réponse (à ajouter à la base)</h2>
    <table class="rf-table">
      <thead><tr><th>Question</th><th>Langue</th><th>Occurrences</th></tr></thead>
      <tbody>
        @forelse($unanswered as $u)
          <tr><td>{{ Str::limit($u->question, 90) }}</td><td>{{ strtoupper($u->language) }}</td><td>{{ $u->occurrences }}</td></tr>
        @empty
          <tr><td colspan="3">Aucune question sans réponse.</td></tr>
        @endforelse
      </tbody>
    </table>
  </div>
</section>
@endsection
