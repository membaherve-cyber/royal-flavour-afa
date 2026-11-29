<footer class="rf-footer">
    <div class="rf-container rf-footer-grid">
        <div>
            <img src="{{ asset('images/royal-flavors-logo.png') }}" alt="Royal Flavors by Afah" class="rf-footer-logo">
            <p class="rf-footer-copy">© {{ date('Y') }} {{ config('chatbot.business.name') }} — {{ __('Traiteur & Événementiel.') }}</p>
            <p class="rf-footer-tag">« {{ config('chatbot.business.name') }} — Des saveurs royales pour vos plus beaux moments »</p>
        </div>

        <div class="rf-footer-col">
            <h3>{{ __('Navigation') }}</h3>
            <ul>
                <li><a href="{{ route('home') }}">{{ __('Accueil') }}</a></li>
                <li><a href="{{ route('prestations') }}">{{ __('Prestations & Packs') }}</a></li>
                <li><a href="{{ route('specialites') }}">{{ __('Spécialités & Menus') }}</a></li>
                <li><a href="{{ route('takeaway') }}">{{ __('Livraison & Vente à emporter') }}</a></li>
            </ul>
        </div>

        <div class="rf-footer-col">
            <h3>{{ __('Découvrir') }}</h3>
            <ul>
                <li><a href="{{ route('gallery') }}">{{ __('Photos – Vidéos') }}</a></li>
                <li><a href="{{ route('about') }}">{{ __('Qui sommes-nous?') }}</a></li>
                <li><a href="{{ route('quote') }}">{{ __('Demander un devis') }}</a></li>
                <li><a href="{{ route('faq') }}">{{ __('Questions fréquentes') }}</a></li>
            </ul>
        </div>

        <div class="rf-footer-col">
            <h3>{{ __('Nous trouver') }}</h3>
            <ul>
                @foreach(config('chatbot.business.phones') as $phone)
                    <li><a href="tel:{{ $phone['e164'] }}">{{ $phone['display'] }}</a></li>
                @endforeach
                <li><a href="{{ route('contact') }}">{{ __('Formulaire de contact') }}</a></li>
                <li><a href="{{ route('legal') }}">{{ __('Mentions légales') }}</a></li>
                <li><a href="{{ route('conditions') }}">{{ __('Conditions de réservation') }}</a></li>
            </ul>
        </div>
    </div>
</footer>
