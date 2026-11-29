@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-xl">Merci !</h1>
    <hr class="rf-rule-gold">
  </div>
</section>
<main><section class="rf-section"><div class="rf-container rf-maxw-sm rf-text-center">
  <div class="rf-card">
    <p class="rf-body">Votre demande est bien reçue !</p>
    @if($ref)<p class="rf-body">Votre référence : <strong>{{ $ref }}</strong></p>@endif
    <p class="rf-body">Notre équipe vous recontactera rapidement avec un devis personnalisé.</p>
    <a href="{{ route('home') }}" class="rf-btn rf-btn-primary rf-mt-lg">Retour à l'accueil</a>
  </div>
</div></section></main>
@endsection
