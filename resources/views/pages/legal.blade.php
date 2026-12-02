@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container"><h1 class="rf-section-title rf-title-xl">Mentions légales</h1><hr class="rf-rule-gold"></div>
</section>
<main><section class="rf-section"><div class="rf-container rf-maxw-sm"><div class="rf-card rf-text-left">
  @php $company = \App\Models\ChatbotKnowledge::where('is_published',true)->where('category','company')->first(); @endphp
  <h2 class="rf-admin-h2">Éditeur du site</h2>
  <p class="rf-body">{{ $company?->body_fr }}</p>
  <h2 class="rf-admin-h2">Contact</h2>
  <p class="rf-body">@foreach(config('chatbot.business.phones') as $p){{ $p['display'] }} · @endforeach</p>
</div></div></section></main>
@endsection
