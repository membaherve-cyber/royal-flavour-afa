@extends('backoffice.layout')
@section('title', __('Changer le mot de passe'))
@section('page_title', __('Changer votre mot de passe'))

@section('content')
<div style="max-width:28rem;margin-inline:auto">
    <div class="bo-card">
        @if(session('warning'))
            <div class="bo-alert bo-alert--danger">{{ session('warning') }}</div>
        @endif

        <p class="rf-body" style="color:var(--bo-muted);margin-bottom:1.25rem">
            {{ __('Votre compte utilise un mot de passe temporaire. Veuillez définir un nouveau mot de passe pour continuer.') }}
        </p>

        <form method="POST" action="{{ route('password.update') }}">
            @csrf
            <label class="bo-field">
                <span class="bo-label bo-required">{{ __('Mot de passe actuel') }}</span>
                <input type="password" name="current_password" required class="bo-input" autocomplete="current-password">
            </label>
            <label class="bo-field">
                <span class="bo-label bo-required">{{ __('Nouveau mot de passe') }}</span>
                <input type="password" name="password" required class="bo-input" autocomplete="new-password">
                <small style="color:var(--bo-muted);font-size:.7rem">
                    {{ __('Minimum 12 caractères, avec majuscules, minuscules, chiffres et symboles.') }}
                </small>
            </label>
            <label class="bo-field">
                <span class="bo-label bo-required">{{ __('Confirmer le nouveau mot de passe') }}</span>
                <input type="password" name="password_confirmation" required class="bo-input" autocomplete="new-password">
            </label>
            <button type="submit" class="bo-btn bo-btn--primary bo-w-full">{{ __('Définir le mot de passe') }}</button>
        </form>
    </div>
</div>
@endsection
