@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-xl">{{ $pageTitle }}</h1>
    <hr class="rf-rule-gold">
  </div>
</section>
<main><section class="rf-section"><div class="rf-container rf-text-center">
  @if($event)<p class="rf-body" style="white-space:pre-wrap">{{ $event->body_fr }}</p>@endif
  <a href="{{ route('quote') }}" class="rf-btn rf-btn-primary rf-mt-lg">Devis événement</a>
</div></section></main>
@endsection
