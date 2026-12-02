@extends('layouts.app')
@section('title', 'Conversations — Administration')

@section('content')
<section class="rf-section">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-lg">Conversations</h1>
    <hr class="rf-rule-gold">
    <a href="{{ route('admin.dashboard') }}" class="rf-btn rf-btn-sm">← Retour</a>

    <table class="rf-table rf-mt-lg">
      <thead><tr><th>Réf.</th><th>Langue</th><th>Statut</th><th>Messages</th><th>Dernier fournisseur</th><th>Dernière activité</th><th></th></tr></thead>
      <tbody>
        @forelse($conversations as $c)
          <tr>
            <td><code>{{ Str::limit($c->uuid, 8) }}</code></td>
            <td>{{ strtoupper($c->language) }}</td>
            <td>{{ $c->status }}</td>
            <td>{{ $c->messages_count }}</td>
            <td>{{ $c->last_provider ?? '—' }}</td>
            <td>{{ $c->last_activity_at?->diffForHumans() }}</td>
            <td><a href="{{ route('admin.conversations.show', $c) }}" class="rf-btn rf-btn-sm">Voir</a></td>
          </tr>
        @empty
          <tr><td colspan="7">Aucune conversation.</td></tr>
        @endforelse
      </tbody>
    </table>
    {{ $conversations->links() }}
  </div>
</section>
@endsection
