@extends('backoffice.layout')
@section('title', $project->reference)
@section('page_title', 'Projet '.$project->reference)

@section('content')
<div class="bo-actions">
    <a href="{{ route('admin.projects') }}" class="bo-btn">← Retour</a>
    <a href="{{ route('admin.projects.edit', $project) }}" class="bo-btn">✏️ Modifier</a>
    <a href="{{ route('admin.projects.statement', $project) }}" class="bo-btn">📄 Relevé financier</a>
    @unless($project->is_finalised)
        <form method="POST" action="{{ route('admin.projects.finalise', $project) }}" style="display:inline">
            @csrf
            <button type="submit" class="bo-btn bo-btn--primary" onclick="return confirm('Finaliser ce projet ?')">✅ Finaliser</button>
        </form>
    @endunless
</div>

<div class="bo-grid bo-grid-4">
    @php $f = $project->financials; @endphp
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Montant contrat</p><p class="bo-stat">{{ number_format($f['contract_amount']) }}</p><p class="bo-stat-label">FCFA</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Facturé</p><p class="bo-stat">{{ number_format($f['total_invoiced']) }}</p><p class="bo-stat-label">FCFA</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Encaissé</p><p class="bo-stat bo-pos">{{ number_format($f['total_paid']) }}</p><p class="bo-stat-label">FCFA</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Reste à encaisser</p><p class="bo-stat bo-warn">{{ number_format($f['outstanding']) }}</p><p class="bo-stat-label">FCFA</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Coût réel</p><p class="bo-stat bo-neg">{{ number_format($f['actual_cost']) }}</p><p class="bo-stat-label">FCFA</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Résultat net</p><p class="bo-stat {{ $f['net_profit'] >= 0 ? 'bo-pos':'bo-neg' }}">{{ number_format($f['net_profit']) }}</p><p class="bo-stat-label">FCFA</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Marge</p><p class="bo-stat {{ $f['margin_percent'] < $project->margin_target ? 'bo-neg':'bo-pos' }}">{{ $f['margin_percent'] }}%</p><p class="bo-stat-label">Cible : {{ $project->margin_target }}%</p></div>
    <div class="bo-card bo-card--stat"><p class="bo-card-title">Budget utilisé</p><p class="bo-stat">{{ $f['budget_util'] }}%</p><p class="bo-stat-label">{{ number_format($project->approved_budget) }} FCFA</p></div>
</div>

{{-- Financial statement (section 15) --}}
<div class="bo-card" style="margin-top:1.5rem">
    <p class="bo-card-title">📊 Relevé financier du projet</p>
    <div class="bo-table-wrap" style="box-shadow:none;border:none">
        <table class="bo-table">
            <thead><tr><th>{{ __('Rubrique') }}</th><th class="bo-num">{{ __('Montant (FCFA)') }}</th></tr></thead>
            <tbody>
                <tr><td><strong>Montant du contrat</strong></td><td class="bo-num"><strong>{{ number_format($statement['contract_amount']) }}</strong></td></tr>
                @forelse($statement['cost_breakdown'] as $line)
                    <tr><td>{{ ucfirst(str_replace('_',' ',$line['category'])) }}</td><td class="bo-num">{{ number_format($line['amount']) }}</td></tr>
                @empty
                    <tr><td colspan="2" style="color:var(--bo-muted)">Aucun coût enregistré.</td></tr>
                @endforelse
                <tr><td><strong>Total des coûts directs</strong></td><td class="bo-num"><strong>{{ number_format($statement['total_direct']) }}</strong></td></tr>
                @if($statement['overhead'] > 0)
                    <tr><td>Frais généraux alloués</td><td class="bo-num">{{ number_format($statement['overhead']) }}</td></tr>
                @endif
                <tr><td><strong>Coût total réel</strong></td><td class="bo-num"><strong>{{ number_format($statement['total_cost']) }}</strong></td></tr>
                <tr><td><strong>Contribution brute du projet</strong></td><td class="bo-num {{ $statement['gross_contribution'] >= 0 ? 'bo-pos':'bo-neg' }}"><strong>{{ number_format($statement['gross_contribution']) }}</strong></td></tr>
                <tr><td><strong>Résultat net du projet</strong></td><td class="bo-num {{ $statement['net_result'] >= 0 ? 'bo-pos':'bo-neg' }}"><strong>{{ number_format($statement['net_result']) }}</strong></td></tr>
                <tr><td><strong>Marge du projet</strong></td><td class="bo-num"><strong>{{ $statement['margin_percent'] }}%</strong></td></tr>
            </tbody>
        </table>
    </div>
    @if($statement['below_target'])
        <div class="bo-alert bo-alert--danger" style="margin-top:1rem">
            ⚠️ La marge du projet ({{ $statement['margin_percent'] }}%) est sous la cible ({{ $statement['margin_target'] }}%).
        </div>
    @endif
</div>

{{-- Record payment (section 7) --}}
<div class="bo-card" style="margin-top:1.5rem">
    <p class="bo-card-title">💰 Enregistrer un paiement client</p>
    <form method="POST" action="{{ route('admin.projects.payment', $project) }}">
        @csrf
        <div class="bo-form-grid bo-form-grid-3">
            <label class="bo-field"><span class="bo-label bo-required">Montant (FCFA)</span>
                <input type="number" name="amount" required min="1" class="bo-input">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Méthode</span>
                <select name="method" required class="bo-select">
                    <option value="cash">Espèces</option>
                    <option value="momo_mtn">MTN Mobile Money</option>
                    <option value="momo_orange">Orange Money</option>
                    <option value="bank">Virement bancaire</option>
                    <option value="transfer">Transfert</option>
                </select>
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Date</span>
                <input type="date" name="paid_on" required class="bo-input" value="{{ date('Y-m-d') }}">
            </label>
        </div>
        <button type="submit" class="bo-btn bo-btn--primary">Enregistrer le paiement</button>
    </form>
</div>

{{-- Labour allocation (section 12) --}}
<div class="bo-card" style="margin-top:1.5rem">
    <p class="bo-card-title">👷 Main d'œuvre du projet</p>
    @if($project->labour->isNotEmpty())
        <div class="bo-table-wrap" style="box-shadow:none;border:none;margin-bottom:1rem">
            <table class="bo-table">
                <thead><tr><th>Employé</th><th>Rôle</th><th class="bo-num">Jours</th><th class="bo-num">Taux/jour</th><th class="bo-num">Total</th></tr></thead>
                <tbody>
                    @foreach($project->labour as $labour)
                        <tr>
                            <td>{{ $labour->employee?->name ?? '—' }}</td>
                            <td>{{ $labour->role_on_project }}</td>
                            <td class="bo-num">{{ $labour->days }}</td>
                            <td class="bo-num">{{ number_format($labour->daily_rate) }}</td>
                            <td class="bo-num"><strong>{{ number_format($labour->total_cost) }}</strong></td>
                        </tr>
                    @endforeach
                    <tr><td colspan="4"><strong>Total main d'œuvre</strong></td><td class="bo-num"><strong>{{ number_format($project->labour->sum('total_cost')) }}</strong></td></tr>
                </tbody>
            </table>
        </div>
    @endif

    <form method="POST" action="{{ route('admin.projects.labour', $project) }}">
        @csrf
        <div class="bo-form-grid bo-form-grid-3">
            <label class="bo-field"><span class="bo-label bo-required">Employé</span>
                <select name="employee_id" required class="bo-select">
                    <option value="">— Sélectionner —</option>
                    @foreach($employees as $emp)
                        <option value="{{ $emp->id }}">{{ $emp->name }} ({{ $emp->position }})</option>
                    @endforeach
                </select>
            </label>
            <label class="bo-field"><span class="bo-label">Rôle sur le projet</span>
                <input type="text" name="role" class="bo-input">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Jours</span>
                <input type="number" name="days" required min="1" class="bo-input" value="1">
            </label>
            <label class="bo-field"><span class="bo-label bo-required">Taux journalier</span>
                <input type="number" name="daily_rate" required min="0" class="bo-input">
            </label>
            <label class="bo-field"><span class="bo-label">Transport</span>
                <input type="number" name="transport" min="0" class="bo-input" value="0">
            </label>
        </div>
        <button type="submit" class="bo-btn">➕ Ajouter</button>
    </form>
</div>

{{-- Costs detail --}}
<div class="bo-card" style="margin-top:1.5rem">
    <p class="bo-card-title">🧾 Coûts enregistrés ({{ $project->costs->count() }})</p>
    <div class="bo-table-wrap" style="box-shadow:none;border:none">
        <table class="bo-table">
            <thead><tr><th>Catégorie</th><th>Description</th><th class="bo-num">Montant</th><th>Estimé</th></tr></thead>
            <tbody>
                @forelse($project->costs as $cost)
                    <tr>
                        <td>{{ ucfirst(str_replace('_',' ',$cost->category)) }}</td>
                        <td>{{ $cost->description }}</td>
                        <td class="bo-num">{{ number_format($cost->amount) }}</td>
                        <td>{{ $cost->is_estimated ? '✓' : '—' }}</td>
                    </tr>
                @empty
                    <tr><td colspan="4">Aucun coût enregistré.</td></tr>
                @endforelse
            </tbody>
        </table>
    </div>
</div>
@endsection
