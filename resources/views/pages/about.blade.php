@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-xl">Qui sommes nous?</h1>
    <hr class="rf-rule-gold">
  </div>
</section>
<main><section class="rf-section"><div class="rf-container rf-text-center">
  <h2 class="rf-section-title rf-title-lg">Notre concept</h2>
  <h3 class="rf-section-title" style="font-size:1.75rem">#Service traiteur chic</h3>
  @php $company = \App\Models\ChatbotKnowledge::where('is_published',true)->where('category','company')->first(); @endphp
  @if($company)<p class="rf-body" style="white-space:pre-wrap">{{ $company->body_fr }}</p>@endif
  <a href="{{ route('quote') }}" class="rf-btn rf-btn-primary rf-mt-lg">Parlons de votre événement</a>
</div></section></main>
@endsection
