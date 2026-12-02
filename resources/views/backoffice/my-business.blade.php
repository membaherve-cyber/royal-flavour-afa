@extends('backoffice.layout')
@section('title', 'Ma performance')
@section('page_title', '👑 Ma performance — Vue propriétaire')

@section('content')
<div class="bo-health bo-health--{{ $health['level'] }}">
    <div>
        @if($health['level'] === 'green') ✅ @elseif($health['level'] === 'orange') ⚠️ @else 🔴 @endif
        {{ __('Situation de l\'entreprise') }}
        <ul class="bo-health-list">@foreach($health['reasons'] as $r)<li>{{ $r }}</li>@endforeach</ul>
    </div>
</div>

<div class="bo-grid bo-grid-3">
    <div class="bo-card bo-card--stat"><p class="bo-card-title">{{ __('Chiffre d\'affaires (facturé)') }}</p><p class="bo-stat">{{ number_format($invoiced) }} <small>FCFA</small></p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">{{ __('Argent reçu') }}</p><p class="bo-stat bo-pos">{{ number_format($received) }} <small>FCFA</small></p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">{{ __('Dépenses') }}</p><p class="bo-stat bo-neg">{{ number_format($expenses) }} <small>FCFA</small></p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">{{ __('Bénéfice opérationnel') }}</p><p class="bo-stat {{ ($received - $expenses) >= 0 ? 'bo-pos':'bo-neg' }}">{{ number_format($received - $expenses) }} <small>FCFA</small></p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">{{ __('Trésorerie disponible') }}</p><p class="bo-stat">{{ number_format($cash) }} <small>FCFA</small></p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">{{ __('Clients nous doivent') }}</p><p class="bo-stat bo-warn">{{ number_format($receivables) }} <small>FCFA</small></p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">{{ __('Nous devons aux fournisseurs') }}</p><p class="bo-stat bo-warn">{{ number_format($payables) }} <small>FCFA</small></p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">{{ __('Marge moyenne') }}</p><p class="bo-stat">{{ $health['margin'] }}%</p></div>
</div>

<div class="bo-card" style="margin-top:1.5rem">
    <p class="bo-card-title">📈 {{ __('Tendance sur 12 mois') }}</p>
    <div class="bo-trend">
        @php $max = max(1, max(array_merge(array_column($trend,'invoiced'), array_column($trend,'received')))); @endphp
        @foreach($trend as $m)
            <div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%">
                <div style="display:flex;flex-direction:column;justify-content:flex-end;height:100%">
                    <div class="bo-trend-bar" style="height: {{ max(3, round(($m['invoiced'] ?? $m['invoiced']) / $max * 60)) }}%" title="Facturé: {{ number_format($m['invoiced']) }}"></div>
                    <div class="bo-trend-bar" style="height: {{ max(3, round($m['received'] / $max * 60)) }}%; background:linear-gradient(180deg,#2e7d4f,#1b5e3a)" title="Reçu: {{ number_format($m['received']) }}"></div>
                    <div class="bo-trend-label">{{ substr($m['label'], 0, 3) }}</div>
                </div>
            </div>
        @endforeach
    </div>
</div>
@endsection
