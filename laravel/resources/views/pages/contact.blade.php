@extends('layouts.app')
@section('title', $title)
@section('content')
<section class="rf-section rf-bg-background rf-text-center">
  <div class="rf-container">
    <h1 class="rf-section-title rf-title-xl">Contactez-nous!</h1>
    <hr class="rf-rule-gold">
  </div>
</section>
<main><section class="rf-section"><div class="rf-container rf-maxw-md">
  @if(session('status'))<p class="rf-body" style="color:#166534;font-weight:600">{{ session('status') }}</p>@endif
  <form method="POST" action="{{ route('contact.submit') }}" class="rf-card">
    @csrf
    <input type="text" name="_gotcha" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="rf-label">Prénom - Nom *<input type="text" name="name" required class="rf-input"></label>
    <label class="rf-label">Email *<input type="email" name="email" required class="rf-input"></label>
    <label class="rf-label">Téléphone *<input type="tel" name="phone" required placeholder="Ex. +237 695 51 15 34" class="rf-input"></label>
    <label class="rf-label">Message<textarea name="message" rows="6" required class="rf-input"></textarea></label>
    <button type="submit" class="rf-btn rf-btn-primary rf-w-full">Envoyer</button>
  </form>
</div></section></main>
@endsection
