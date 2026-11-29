@extends('layouts.app')
@section('title', 'Analytique — Administration')

@section('content')
<section class="rf-section">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-lg">Analytique</h1>
    <hr class="rf-rule-gold">
    <a href="{{ route('admin.dashboard') }}" class="rf-btn rf-btn-sm">← Retour</a>

    <h2 class="rf-admin-h2">Appels par fournisseur (14 jours)</h2>
    <table class="rf-table">
      <thead><tr><th>Date</th><th>Fournisseur</th><th>Appels</th></tr></thead>
      <tbody>
        @foreach($daily as $row)
          <tr><td>{{ $row->day }}</td><td>{{ ucfirst($row->provider) }}</td><td>{{ $row->calls }}</td></tr>
        @endforeach
      </tbody>
    </table>

    <h2 class="rf-admin-h2">Répartition par langue</h2>
    <table class="rf-table">
      <thead><tr><th>Langue</th><th>Conversations</th></tr></thead>
      <tbody>
        @foreach($byLanguage as $row)
          <tr><td>{{ strtoupper($row->language) }}</td><td>{{ $row->c }}</td></tr>
        @endforeach
      </tbody>
    </table>
  </div>
</section>
@endsection
