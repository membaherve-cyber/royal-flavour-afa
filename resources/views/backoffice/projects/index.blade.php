@extends('backoffice.layout')
@section('title', 'Projets & Événements')
@section('page_title', 'Projets & Événements')

@section('content')
<div class="bo-actions">
    <a href="{{ route('admin.projects.create') }}" class="bo-btn bo-btn--primary">➕ Nouveau projet</a>
    <form method="GET" class="bo-actions" style="margin-bottom:0">
        <input type="text" name="q" value="{{ request('q') }}" placeholder="Réf, client, ville…" class="bo-input" style="width:16rem">
        <select name="status" class="bo-select" style="width:auto">
            <option value="">{{ __('Tous les statuts') }}</option>
            @foreach($statuses as $key => $label)
                <option value="{{ $key }}" {{ request('status') === $key ? 'selected':'' }}>{{ $label }}</option>
            @endforeach
        </select>
        <button type="submit" class="bo-btn">Filtrer</button>
        <a href="{{ route('admin.projects') }}" class="bo-btn">Réinitialiser</a>
    </form>
</div>

<div class="bo-table-wrap">
    <table class="bo-table">
        <thead>
            <tr>
                <th>Référence</th><th>Client</th><th>Date événement</th><th>Lieu</th>
                <th class="bo-num">Invités</th>
                <th class="bo-num">Contrat</th>
                <th class="bo-num">Coût réel</th>
                <th class="bo-num">Encaissé</th>
                <th class="bo-num">Marge</th>
                <th>Budget</th><th>Statut</th>
            </tr>
        </thead>
        <tbody>
            @forelse($projects as $project)
                @php $f = $project->financials; @endphp
                <tr>
                    <td><a href="{{ route('admin.projects.show', $project) }}" style="font-weight:600;color:var(--bo-ink)">{{ $project->reference }}</a></td>
                    <td>{{ $project->customer?->full_name ?? '—' }}</td>
                    <td>{{ $project->event_date?->format('d/m/Y') }}</td>
                    <td>{{ $project->city }}</td>
                    <td class="bo-num">{{ $project->guest_count }}</td>
                    <td class="bo-num">{{ number_format($f['contract_amount']) }}</td>
                    <td class="bo-num">{{ number_format($f['actual_cost']) }}</td>
                    <td class="bo-num">{{ number_format($f['total_paid']) }}</td>
                    <td class="bo-num {{ $f['margin_percent'] < $project->margin_target ? 'bo-neg' : 'bo-pos' }}">{{ $f['margin_percent'] }}%</td>
                    <td>
                        <span class="bo-badge bo-badge--{{ $f['budget_status'] === 'exceeded' ? 'danger' : ($f['budget_status'] === 'warning' ? 'warn' : 'ok') }}">
                            {{ $f['budget_status'] === 'exceeded' ? 'Dépassé' : ($f['budget_status'] === 'warning' ? 'Alerte' : 'OK') }}
                        </span>
                    </td>
                    <td><span class="bo-badge bo-badge--muted">{{ $project->status }}</span></td>
                </tr>
            @empty
                <tr><td colspan="11">
                    <div class="bo-empty">
                        <div class="bo-empty-icon">🎉</div>
                        <p>Aucun projet enregistré.</p>
                        <p><a href="{{ route('admin.projects.create') }}" class="bo-btn bo-btn--primary">Créer le premier projet</a></p>
                    </div>
                </td></tr>
            @endforelse
        </tbody>
    </table>
</div>
{{ $projects->withQueryString()->links() }}
@endsection
