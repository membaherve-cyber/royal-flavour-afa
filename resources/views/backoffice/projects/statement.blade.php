@extends('backoffice.layout')
@section('title', 'Relevé financier')
@section('page_title', 'Relevé financier — '.$project->reference)

@section('content')
<div class="bo-actions">
    <a href="{{ route('admin.projects.show', $project) }}" class="bo-btn">← Retour</a>
    <button type="button" onclick="window.print()" class="bo-btn">🖨 Imprimer / PDF</button>
</div>

<div class="bo-card" style="max-width:52rem">
    <div style="text-align:center;margin-bottom:1.5rem">
        <img src="{{ asset('images/royal-flavors-logo.png') }}" alt="" style="height:3.5rem">
        <h2 style="margin:.5rem 0 0;font-family:Poppins;color:var(--bo-ink)">Relevé financier du projet</h2>
        <p style="margin:.2rem 0;color:var(--bo-muted)">{{ $project->reference }}</p>
    </div>

    <table class="bo-table">
        <tbody>
            <tr><th style="width:40%">Client</th><td>{{ $project->customer?->full_name }}</td></tr>
            <tr><th>Date de l'événement</th><td>{{ $project->event_date?->format('d/m/Y') }}</td></tr>
            <tr><th>Lieu</th><td>{{ $project->city }} {{ $project->venue ? ' — '.$project->venue : '' }}</td></tr>
            <tr><th>Nombre d'invités</th><td>{{ $project->guest_count }}</td></tr>
        </tbody>
    </table>

    <h3 style="margin:1.5rem 0 .75rem;color:var(--bo-ink)">Revenus</h3>
    <table class="bo-table">
        <tbody>
            <tr><td>Montant du contrat</td><td class="bo-num">{{ number_format($statement['contract_amount']) }}</td></tr>
            <tr><td>Total facturé</td><td class="bo-num">{{ number_format($statement['total_invoiced']) }}</td></tr>
            <tr><td>Total encaissé</td><td class="bo-num">{{ number_format($statement['total_paid']) }}</td></tr>
            <tr><td><strong>Reste à encaisser</strong></td><td class="bo-num"><strong>{{ number_format($statement['outstanding']) }}</strong></td></tr>
        </tbody>
    </table>

    <h3 style="margin:1.5rem 0 .75rem;color:var(--bo-ink)">Coûts</h3>
    <table class="bo-table">
        <tbody>
            @forelse($statement['cost_breakdown'] as $line)
                <tr><td>{{ ucfirst(str_replace('_',' ',$line['category'])) }}</td><td class="bo-num">{{ number_format($line['amount']) }}</td></tr>
            @empty
                <tr><td colspan="2">—</td></tr>
            @endforelse
            <tr><td><strong>Total coûts directs</strong></td><td class="bo-num"><strong>{{ number_format($statement['total_direct']) }}</strong></td></tr>
            @if($statement['overhead'])
                <tr><td>Frais généraux alloués</td><td class="bo-num">{{ number_format($statement['overhead']) }}</td></tr>
            @endif
            <tr><td><strong>Coût total</strong></td><td class="bo-num"><strong>{{ number_format($statement['total_cost']) }}</strong></td></tr>
        </tbody>
    </table>

    <h3 style="margin:1.5rem 0 .75rem;color:var(--bo-ink)">Rentabilité</h3>
    <table class="bo-table">
        <tbody>
            <tr><td>Contribution brute</td><td class="bo-num {{ $statement['gross_contribution'] >= 0 ? 'bo-pos':'bo-neg' }}">{{ number_format($statement['gross_contribution']) }}</td></tr>
            <tr><td>Résultat net</td><td class="bo-num {{ $statement['net_result'] >= 0 ? 'bo-pos':'bo-neg' }}"><strong>{{ number_format($statement['net_result']) }}</strong></td></tr>
            <tr><td><strong>Marge</strong></td><td class="bo-num"><strong>{{ $statement['margin_percent'] }}%</strong> (cible {{ $statement['margin_target'] }}%)</td></tr>
        </tbody>
    </table>

    <p style="margin-top:1.5rem;font-size:.7rem;color:var(--bo-muted);text-align:center">
        Généré le {{ now()->format('d/m/Y H:i') }} — {{ config('chatbot.business.name') }}
    </p>
</div>
@endsection
