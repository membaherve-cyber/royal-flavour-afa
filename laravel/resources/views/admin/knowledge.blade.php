@extends('layouts.app')
@section('title', 'Base de connaissances — Administration')

@section('content')
<section class="rf-section">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-lg">Base de connaissances</h1>
    <hr class="rf-rule-gold">
    <a href="{{ route('admin.dashboard') }}" class="rf-btn rf-btn-sm">← Retour</a>

    <form method="POST" action="{{ route('admin.knowledge.store') }}" class="rf-card rf-mt-lg">
      @csrf
      <h2 class="rf-admin-h2">Nouvelle entrée</h2>
      <div class="rf-form-grid">
        <label class="rf-label">Catégorie
          <select name="category" required class="rf-input">
            @foreach(['company','services','menu','menu_signature','formule','event.prive','event.pro','event.asso','booking','quotation','payment','faq','policy','cuisine.traditional'] as $cat)
              <option value="{{ $cat }}">{{ $cat }}</option>
            @endforeach
          </select>
        </label>
        <label class="rf-label">Titre<input type="text" name="title" required class="rf-input"></label>
        <label class="rf-label">Priorité<input type="number" name="priority" value="100" min="0" max="1000" class="rf-input"></label>
      </div>
      <label class="rf-label">Contenu (FR)<textarea name="body_fr" required rows="4" class="rf-input"></textarea></label>
      <label class="rf-label">Contenu (EN)<textarea name="body_en" rows="4" class="rf-input"></textarea></label>
      <label class="rf-label">Mots-clés (séparés par des virgules)<input type="text" name="keywords" class="rf-input"></label>
      <button type="submit" class="rf-btn rf-btn-primary">Ajouter</button>
    </form>

    <h2 class="rf-admin-h2">Entrées existantes</h2>
    <table class="rf-table">
      <thead><tr><th>Catégorie</th><th>Titre</th><th>Priorité</th><th>Publié</th><th>Actions</th></tr></thead>
      <tbody>
        @foreach($entries as $entry)
          <tr class="{{ $entry->trashed() ? 'rf-row-deleted' : '' }}">
            <td>{{ $entry->category }}</td>
            <td>{{ Str::limit($entry->title, 50) }}</td>
            <td>{{ $entry->priority }}</td>
            <td>{{ $entry->is_published ? '✓' : '—' }}</td>
            <td>
              @unless($entry->trashed())
                <form method="POST" action="{{ route('admin.knowledge.publish', $entry) }}" class="rf-inline-form">
                  @csrf
                  <button type="submit" class="rf-btn rf-btn-sm">{{ $entry->is_published ? 'Dépublier' : 'Publier' }}</button>
                </form>
                <form method="POST" action="{{ route('admin.knowledge.destroy', $entry) }}" class="rf-inline-form" onsubmit="return confirm('Supprimer cette entrée ?')">
                  @csrf @method('DELETE')
                  <button type="submit" class="rf-btn rf-btn-sm rf-btn-danger">Supprimer</button>
                </form>
              @endunless
            </td>
          </tr>
        @endforeach
      </tbody>
    </table>
    {{ $entries->links() }}
  </div>
</section>
@endsection
