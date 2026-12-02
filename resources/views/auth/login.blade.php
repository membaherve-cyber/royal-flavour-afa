@extends('layouts.app')
@section('title', 'Connexion — Administration')

@section('content')
<section class="rf-section rf-bg-background">
    <div class="rf-container rf-maxw-sm">
        <h1 class="rf-section-title rf-title-lg rf-text-center">Administration</h1>
        <hr class="rf-rule-gold">

        <form method="POST" action="{{ route('login.store') }}" class="rf-card rf-mt-lg">
            @csrf
            <label class="rf-label">
                {{ __('E-mail') }}
                <input type="email" name="email" required autocomplete="username" class="rf-input">
            </label>

            <label class="rf-label">
                {{ __('Mot de passe') }}
                <input type="password" name="password" required autocomplete="current-password" class="rf-input">
            </label>

            <button type="submit" class="rf-btn rf-btn-primary rf-w-full">{{ __('Se connecter') }}</button>
        </form>
    </div>
</section>
@endsection
