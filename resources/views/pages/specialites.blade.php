@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-xl">Spécialités</h1>
    <hr class="rf-rule-gold">
    <p class="rf-body">Cuisine camerounaise, africaine et européenne · Sur devis</p>
  </div>
</section>
<main>
  <section class="rf-section rf-bg-surface-muted">
    <div class="rf-container">
      @php $menus = \App\Models\ChatbotKnowledge::where('is_published',true)->where('category','menu')->orderBy('priority')->get(); @endphp
      <div class="rf-grid rf-grid-3">
        @foreach($menus as $menu)
          <article class="rf-card">
            <h3 class="rf-card-title">{{ $menu->title }}</h3>
            <p class="rf-body" style="white-space:pre-wrap">{{ $menu->body_fr }}</p>
          </article>
        @endforeach
      </div>
      <div class="rf-text-center rf-mt-lg">
        <a href="{{ route('quote') }}" class="rf-btn rf-btn-primary">Demander mon devis personnalisé</a>
      </div>
    </div>
  </section>
</main>
@endsection
