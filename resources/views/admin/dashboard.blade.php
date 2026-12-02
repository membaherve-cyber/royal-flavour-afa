@extends('layouts.app')
@section('title', 'Tableau de bord — Administration')

@section('content')
<section class="rf-section">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-lg">Tableau de bord</h1>
    <hr class="rf-rule-gold">

    <nav class="rf-admin-nav">
      <a href="{{ route('admin.conversations') }}">Conversations</a>
      <a href="{{ route('admin.leads') }}">Prospects</a>
      <a href="{{ route('admin.knowledge') }}">Base de connaissances</a>
      <a href="{{ route('admin.monitoring') }}">Surveillance IA</a>
      <a href="{{ route('admin.analytics') }}">Analytique</a>
      <a href="{{ route('admin.settings') }}">Configuration</a>
    </nav>

    <div class="rf-grid rf-grid-3 rf-admin-stats">
      <div class="rf-card"><p class="rf-stat-value">{{ $stats['conversations'] }}</p><p class="rf-stat-label">Conversations</p></div>
      <div class="rf-card"><p class="rf-stat-value">{{ $stats['requests'] }}</p><p class="rf-stat-label">Demandes de devis</p></div>
      <div class="rf-card"><p class="rf-stat-value">{{ $stats['leads'] }}</p><p class="rf-stat-label">Prospects</p></div>
      <div class="rf-card"><p class="rf-stat-value">{{ $stats['qualified'] }}</p><p class="rf-stat-label">Prospects qualifiés</p></div>
      <div class="rf-card"><p class="rf-stat-value">{{ $stats['unanswered'] }}</p><p class="rf-stat-label">Questions sans réponse</p></div>
      <div class="rf-card"><p class="rf-stat-value">{{ $stats['flagged'] }}</p><p class="rf-stat-label">Messages signalés</p></div>
    </div>

    <h2 class="rf-admin-h2">Santé des fournisseurs IA</h2>
    <table class="rf-table">
      <thead><tr><th>Fournisseur</th><th>État</th><th>Échecs</th><th>Succès</th><th>Latence moy.</th><th>Cooldown</th></tr></thead>
      <tbody>
        @forelse($health as $h)
          <tr>
            <td>{{ ucfirst($h->provider) }}</td>
            <td><span class="rf-badge rf-badge--{{ $h->status }}">{{ $h->status }}</span></td>
            <td>{{ $h->failure_count }}</td>
            <td>{{ $h->success_count }}</td>
            <td>{{ $h->avg_latency_ms }} ms</td>
            <td>{{ $h->cooldown_until?->diffForHumans() ?? '—' }}</td>
          </tr>
        @empty
          <tr><td colspan="6">Aucun appel enregistré.</td></tr>
        @endforelse
      </tbody>
    </table>

    <h2 class="rf-admin-h2">Usage IA</h2>
    <table class="rf-table">
      <thead><tr><th>Fournisseur</th><th>Appels</th><th>Tokens entrée</th><th>Tokens sortie</th><th>Latence moy.</th><th>Succès %</th></tr></thead>
      <tbody>
        @forelse($usage as $u)
          <tr><td>{{ ucfirst($u['provider']) }}</td><td>{{ $u['calls'] }}</td><td>{{ $u['input'] }}</td><td>{{ $u['output'] }}</td><td>{{ $u['latency'] }} ms</td><td>{{ $u['success'] }}%</td></tr>
        @empty
          <tr><td colspan="6">Aucun usage enregistré.</td></tr>
        @endforelse
      </tbody>
    </table>
  </div>
</section>
@endsection
