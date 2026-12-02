@extends('backoffice.layout')
@section('title', 'Tableau de bord')
@section('page_title', 'Tableau de bord — Vue d\'ensemble')

@section('content')
{{-- Health indicator (section 4) --}}
<div class="bo-health bo-health--{{ $health['level'] }}">
    <div>
        @if($health['level'] === 'green') ✅ @elseif($health['level'] === 'orange') ⚠️ @else 🔴 @endif
        @if($health['level'] === 'green') {{ __('Situation financière saine') }}
        @elseif($health['level'] === 'orange') {{ __('Attention — certains indicateurs nécessitent un suivi') }}
        @else {{ __('Alerte — situation financière à risque') }}
        @endif
        <ul class="bo-health-list">
            @foreach($health['reasons'] as $reason)<li>{{ $reason }}</li>@endforeach
        </ul>
    </div>
</div>

{{-- Financial indicators (section 4) --}}
<div class="bo-grid bo-grid-4">
    <div class="bo-card bo-card--stat">
        <p class="bo-card-title">{{ __('Chiffre d\'affaires facturé') }}</p>
        <p class="bo-stat">{{ number_format($invoiced) }}</p>
        <p class="bo-stat-label">FCFA</p>
        <p class="bo-stat-sub">{{ __('Revenus reconnus (factures émises)') }}</p>
    </div>
    <div class="bo-card bo-card--stat">
        <p class="bo-card-title">{{ __('Argent reçu') }}</p>
        <p class="bo-stat bo-pos">{{ number_format($received) }}</p>
        <p class="bo-stat-label">FCFA</p>
        <p class="bo-stat-sub">{{ __('Trésorerie effectivement encaissée') }}</p>
    </div>
    <div class="bo-card bo-card--stat">
        <p class="bo-card-title">{{ __('Dépenses totales') }}</p>
        <p class="bo-stat bo-neg">{{ number_format($expenses) }}</p>
        <p class="bo-stat-label">FCFA</p>
        <p class="bo-stat-sub">Ce mois : {{ number_format($expensesMonth) }} FCFA</p>
    </div>
    <div class="bo-card bo-card--stat">
        <p class="bo-card-title">{{ __('Coûts directs projets') }}</p>
        <p class="bo-stat">{{ number_format($projectCosts) }}</p>
        <p class="bo-stat-label">FCFA</p>
        <p class="bo-stat-sub">{{ __('Affectés aux projets') }}</p>
    </div>
    <div class="bo-card bo-card--stat">
        <p class="bo-card-title">{{ __('Bénéfice brut') }}</p>
        <p class="bo-stat {{ $grossProfit >= 0 ? 'bo-pos' : 'bo-neg' }}">{{ number_format($grossProfit) }}</p>
        <p class="bo-stat-label">FCFA</p>
        <p class="bo-stat-sub">{{ __('CA facturé − coûts directs') }}</p>
    </div>
    <div class="bo-card bo-card--stat">
        <p class="bo-card-title">{{ __('Bénéfice opérationnel') }}</p>
        <p class="bo-stat {{ $operatingProfit >= 0 ? 'bo-pos' : 'bo-neg' }}">{{ number_format($operatingProfit) }}</p>
        <p class="bo-stat-label">FCFA</p>
        <p class="bo-stat-sub">{{ __('Après dépenses générales') }}</p>
    </div>
    <div class="bo-card bo-card--stat">
        <p class="bo-card-title">{{ __('Créances clients') }}</p>
        <p class="bo-stat bo-warn">{{ number_format($receivables) }}</p>
        <p class="bo-stat-label">FCFA</p>
        <p class="bo-stat-sub">{{ __('Restant à encaisser') }}</p>
    </div>
    <div class="bo-card bo-card--stat">
        <p class="bo-card-title">{{ __('Dettes fournisseurs') }}</p>
        <p class="bo-stat bo-warn">{{ number_format($payables) }}</p>
        <p class="bo-stat-label">FCFA</p>
        <p class="bo-stat-sub">{{ __('Restant à payer') }}</p>
    </div>
    <div class="bo-card bo-card--stat">
        <p class="bo-card-title">{{ __('Trésorerie disponible') }}</p>
        <p class="bo-stat">{{ number_format($cash) }}</p>
        <p class="bo-stat-label">FCFA</p>
        <p class="bo-stat-sub">{{ __('Toutes caisses & comptes') }}</p>
    </div>
</div>

{{-- Quick actions (section 4) --}}
<div class="bo-actions">
    <a href="{{ route('admin.customers.create') }}" class="bo-btn bo-btn--primary">👤 Nouveau client</a>
    <a href="{{ route('admin.projects.create') }}" class="bo-btn bo-btn--primary">🎉 Nouveau projet</a>
    <a href="{{ route('admin.expenses.create') }}" class="bo-btn">💳 Enregistrer une dépense</a>
    <a href="{{ route('admin.projects') }}" class="bo-btn">📋 Voir les projets</a>
</div>

{{-- Alerts (section 18) --}}
@if($alerts->isNotEmpty() || collect($alerts)->isNotEmpty())
<div class="bo-card" style="margin-bottom:1.5rem">
    <p class="bo-card-title">⚠️ {{ __('Alertes de gestion') }}</p>
    <div class="bo-alert-list">
        @foreach($alerts as $alert)
            <a href="{{ $alert['url'] }}" class="bo-alert-item bo-alert-item--{{ $alert['level'] }}">
                <span>{{ $alert['text'] }}</span>
            </a>
        @endforeach
    </div>
</div>
@endif

{{-- Operational indicators (section 4) --}}
<div class="bo-grid bo-grid-4">
    @foreach([
        ['customers', __('Clients')],
        ['new_enquiries', __('Nouvelles demandes (mois)')],
        ['pending_quotes', __('Devis en attente')],
        ['confirmed', __('Réservations confirmées')],
        ['upcoming', __('Événements à venir')],
        ['ongoing', __('Projets en cours')],
        ['completed', __('Projets terminés')],
        ['pending_pr', __('Demandes d\'achat')],
        ['low_stock', __('Stocks bas')],
    ] as $key => $label)
        <div class="bo-card">
            <p class="bo-stat bo-stat--sm">{{ $stats[$key] }}</p>
            <p class="bo-stat-label">{{ $label }}</p>
        </div>
    @endforeach
</div>

{{-- Revenue vs expenditure chart (section 4) --}}
<div class="bo-grid bo-grid-2">
    <div class="bo-card">
        <p class="bo-card-title">{{ __('Revenus vs Dépenses — 12 derniers mois') }}</p>
        <div class="bo-trend">
            @php $max = max(1, max(array_column($trend, 'invoiced'))); @endphp
            @foreach($trend as $m)
                <div style="flex:1">
                    <div class="bo-trend-bar" style="height: {{ max(3, round(($m['invoiced'] / $max) * 100)) }}%"
                         title="{{ $m['label'] }} — {{ number_format($m['invoiced']) }} FCFA facturé"></div>
                    <div class="bo-trend-label">{{ substr($m['label'], 0, 3) }}</div>
                </div>
            @endforeach
        </div>
    </div>

    <div class="bo-card">
        <p class="bo-card-title">{{ __('Argent reçu — 12 derniers mois') }}</p>
        <div class="bo-trend">
            @php $maxR = max(1, max(array_column($trend, 'received'))); @endphp
            @foreach($trend as $m)
                <div style="flex:1">
                    <div class="bo-trend-bar" style="height: {{ max(3, round(($m['received'] / $maxR) * 100)) }}%; background: linear-gradient(180deg,#2e7d4f,#1b5e3a)"
                         title="{{ $m['label'] }} — {{ number_format($m['received']) }} FCFA encaissé"></div>
                    <div class="bo-trend-label">{{ substr($m['label'], 0, 3) }}</div>
                </div>
            @endforeach
        </div>
    </div>
</div>

{{-- Cash accounts (section 4.E) --}}
<div class="bo-card">
    <p class="bo-card-title">{{ __('Comptes de trésorerie') }}</p>
    <div class="bo-table-wrap" style="box-shadow:none;border:none">
        <table class="bo-table">
            <thead><tr><th>{{ __('Compte') }}</th><th>{{ __('Type') }}</th><th class="bo-num">{{ __('Solde d\'ouverture') }}</th><th class="bo-num">{{ __('Solde actuel') }}</th></tr></thead>
            <tbody>
                @forelse($accounts as $account)
                    @php
                        $in  = $account->transactions()->where('direction','in')->sum('amount');
                        $out = $account->transactions()->where('direction','out')->sum('amount');
                        $bal = $account->opening_balance + $in - $out;
                    @endphp
                    <tr>
                        <td>{{ $account->name }}</td>
                        <td><span class="bo-badge bo-badge--info">{{ strtoupper($account->type) }}</span></td>
                        <td class="bo-num">{{ number_format($account->opening_balance) }}</td>
                        <td class="bo-num"><strong>{{ number_format($bal) }}</strong></td>
                    </tr>
                @empty
                    <tr><td colspan="4">
                        <div class="bo-empty">
                            <div class="bo-empty-icon">🏦</div>
                            <p>Aucun compte de trésorerie enregistré.</p>
                            <p>Ajoutez « Caisse principale », « Compte bancaire » ou « MTN MoMo » pour suivre la trésorerie.</p>
                        </div>
                    </td></tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>

{{-- Upcoming events --}}
<div class="bo-card" style="margin-top:1.5rem">
    <p class="bo-card-title">🎉 {{ __('Événements à venir') }}</p>
    @forelse($upcoming as $event)
        <div style="display:flex;justify-content:space-between;align-items:center;padding:.5rem 0;border-bottom:1px solid var(--bo-border)">
            <div>
                <strong>{{ $event->reference }}</strong> — {{ $event->customer?->full_name ?? '—' }}
                <div style="font-size:.7rem;color:var(--bo-muted)">{{ $event->event_date?->format('d/m/Y') }} · {{ $event->city }} · {{ $event->guest_count }} invités</div>
            </div>
            <span class="bo-badge bo-badge--info">{{ $event->status }}</span>
        </div>
    @empty
        <p class="bo-empty">Aucun événement à venir.</p>
    @endforelse
</div>
@endsection
