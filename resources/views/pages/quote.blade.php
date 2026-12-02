@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-xl">Demander un devis</h1>
    <hr class="rf-rule-gold">
    <p class="rf-body">Proposition sur mesure · De 10 à 1 000 invités</p>
  </div>
</section>
<main><section class="rf-section"><div class="rf-container rf-maxw-md">
  @if(session('status'))<p class="rf-body" style="color:#166534;font-weight:600">{{ session('status') }}</p>@endif
  @if($errors->any())
    <div class="rf-body" style="color:#8f1217">
      @foreach($errors->all() as $error)<p>• {{ $error }}</p>@endforeach
    </div>
  @endif
  <form method="POST" action="{{ route('quote.submit') }}" class="rf-card">
    @csrf
    <input type="text" name="website" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="rf-label">Type d'événement *
      <select name="event_type" required class="rf-input">
        <option value="prive">Privé (mariage, anniversaire…)</option>
        <option value="pro">Professionnel (séminaire, gala…)</option>
        <option value="asso">Associatif / public (banquet…)</option>
      </select>
    </label>
    <label class="rf-label">Date de l'événement<input type="date" name="event_date" class="rf-input"></label>
    <label class="rf-label">Ville / lieu de réception *<input type="text" name="city" required class="rf-input"></label>
    <label class="rf-label">Nombre d'invités * (10 à 1 000)<input type="number" name="guest_count" required min="10" max="1000" class="rf-input"></label>
    <label class="rf-label">Nom complet *<input type="text" name="full_name" required class="rf-input"></label>
    <label class="rf-label">Téléphone *<input type="tel" name="phone" required placeholder="Ex. 6 95 51 15 34" class="rf-input"></label>
    <label class="rf-label">E-mail<input type="email" name="email" class="rf-input"></label>
    <label class="rf-label">Message<textarea name="message" rows="5" class="rf-input"></textarea></label>
    <button type="submit" class="rf-btn rf-btn-primary rf-w-full">Envoyer ma demande</button>
  </form>
</div></section></main>
@endsection
