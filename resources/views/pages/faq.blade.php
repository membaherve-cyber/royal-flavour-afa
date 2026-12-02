@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-xl">Questions fréquentes</h1>
    <hr class="rf-rule-gold">
  </div>
</section>
<main><section class="rf-section"><div class="rf-container rf-maxw-md">
  @forelse($faqs as $faq)
    <details class="rf-card" style="margin-bottom:1rem">
      <summary class="rf-card-title">{{ $faq->title }}</summary>
      <p class="rf-body" style="white-space:pre-wrap;text-align:left">{{ $faq->body_fr }}</p>
    </details>
  @empty
    <p class="rf-body">Aucune question pour le moment.</p>
  @endforelse
</div></section></main>
@endsection
