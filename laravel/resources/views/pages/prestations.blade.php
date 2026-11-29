@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-xl">Nos packs</h1>
    <hr class="rf-rule-gold">
    <p class="rf-body">Prestations sur devis · De 10 à 1 000 invités</p>
  </div>
</section>
<main>
  <section class="rf-section">
    <div class="rf-container rf-text-center">
      <h2 class="rf-section-title rf-title-lg">Services</h2>
      @php $services = \App\Models\ChatbotKnowledge::where('is_published',true)->where('category','services')->first(); @endphp
      @if($services)
        <p class="rf-body" style="white-space:pre-wrap">{{ $services->body_fr }}</p>
      @endif
      <a href="{{ route('quote') }}" class="rf-btn rf-btn-primary rf-mt-lg">Demander un devis</a>
    </div>
  </section>
</main>
@endsection
