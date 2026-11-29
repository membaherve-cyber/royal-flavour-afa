@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-xl">Vente à emporter & Livraison</h1>
    <hr class="rf-rule-gold">
    <p class="rf-body">Livraison de repas, service sur place et location de matériel</p>
  </div>
</section>
<main><section class="rf-section"><div class="rf-container rf-text-center">
  <p class="rf-body">Livraison de repas chauds, plateaux d'entreprise et commandes événementielles de 10 à 1 000 personnes.</p>
  <a href="{{ route('quote') }}" class="rf-btn rf-btn-primary rf-mt-lg">Demander un devis</a>
</div></section></main>
@endsection
