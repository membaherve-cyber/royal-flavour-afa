@extends('layouts.app')
@section('title', 'Configuration — Administration')

@section('content')
<section class="rf-section">
  <div class="rf-container rf-maxw-md">
    <h1 class="rf-section-title rf-title-lg">Configuration</h1>
    <hr class="rf-rule-gold">
    <a href="{{ route('admin.dashboard') }}" class="rf-btn rf-btn-sm">← Retour</a>

    <div class="rf-card rf-mt-lg">
      <p class="rf-body"><strong>Note sécurité :</strong> les clés API sont stockées uniquement dans le fichier
      <code>.env</code> du serveur (variables <code>GROQ_API_KEY</code> et <code>GEMINI_API_KEY</code>) et ne sont
      jamais exposées ici ni dans le navigateur. Modifiez-les directement sur le serveur.</p>
    </div>

    <form method="POST" action="{{ route('admin.settings.save') }}" class="rf-card rf-mt-lg">
      @csrf
      <h2 class="rf-admin-h2">Paramètres applicatifs</h2>
      @foreach($settings as $setting)
        <label class="rf-label">
          {{ $setting->key }}
          @if($setting->is_secret)
            <input type="password" name="settings[{{ $setting->key }}]" placeholder="•••••••• (laisser vide pour conserver)" class="rf-input">
          @else
            <input type="text" name="settings[{{ $setting->key }}]" value="{{ $setting->value }}" class="rf-input">
          @endif
        </label>
      @endforeach
      <button type="submit" class="rf-btn rf-btn-primary">Enregistrer</button>
    </form>
  </div>
</section>
@endsection
