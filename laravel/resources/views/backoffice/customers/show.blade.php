@extends('backoffice.layout')
@section('title', $customer->full_name)
@section('page_title', $customer->full_name)

@section('content')
<div class="bo-actions">
    <a href="{{ route('admin.customers') }}" class="bo-btn">← Retour</a>
    <a href="{{ route('admin.customers.edit', $customer) }}" class="bo-btn">✏️ Modifier</a>
</div>

<div class="bo-grid bo-grid-4">
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Projets</p><p class="bo-stat">{{ $totals['projects'] }}</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Total business</p><p class="bo-stat">{{ number_format($totals['business']) }}</p><p class="bo-stat-label">FCFA</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Encaissé</p><p class="bo-stat bo-pos">{{ number_format($totals['paid']) }}</p><p class="bo-stat-label">FCFA</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Solde dû</p><p class="bo-stat bo-warn">{{ number_format($totals['outstanding']) }}</p><p class="bo-stat-label">FCFA</p></div>
</div>

<div class="bo-grid bo-grid-2">
    <div class="bo-card">
        <p class="bo-card-title">📞 Coordonnées</p>
        <p style="margin:.2rem 0"><strong>{{ $customer->full_name }}</strong></p>
        <p style="margin:.2rem 0">{{ $customer->phone }} @if($customer->email) · {{ $customer->email }} @endif</p>
        <p style="margin:.2rem 0;color:var(--bo-muted)">{{ $customer->address }}</p>
        <p style="margin:.2rem 0"><span class="bo-badge bo-badge--muted">{{ $customer->category_label_fr }}</span></p>
    </div>
    <div class="bo-card">
        <p class="bo-card-title">📝 Notes</p>
        <p style="white-space:pre-wrap;margin:0">{{ $customer->notes ?? '—' }}</p>
    </div>
</div>

<div class="bo-card" style="margin-top:1.5rem">
    <p class="bo-card-title">🎉 Historique des projets</p>
    <div class="bo-table-wrap" style="box-shadow:none;border:none">
        <table class="bo-table">
            <thead><tr><th>Réf.</th><th>Date</th><th>Type</th><th>Lieu</th><th class="bo-num">Invités</th><th>Statut</th></tr></thead>
            <tbody>
                @forelse($bookings as $booking)
                    <tr><td><a href="{{ route('admin.projects.show', $booking) }}">{{ $booking->reference }}</a></td>
                        <td>{{ $booking->event_date?->format('d/m/Y') }}</td><td>{{ $booking->event_type }}</td>
                        <td>{{ $booking->city }}</td><td class="bo-num">{{ $booking->guest_count }}</td>
                        <td><span class="bo-badge bo-badge--muted">{{ $booking->status }}</span></td></tr>
                @empty
                    <tr><td colspan="6">Aucun projet.</td></tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
@endsection
