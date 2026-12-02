<header class="rf-header" id="rf-header">
    <div class="rf-header-inner">
        <a href="{{ route('home') }}" class="rf-logo" aria-label="Royal Flavors by Afah — Accueil">
            <img src="{{ asset('images/royal-flavors-logo.png') }}" alt="Royal Flavors by Afah" class="rf-logo-img">
        </a>

        <nav class="rf-nav" aria-label="Navigation principale">
            <ul class="rf-nav-list">
                <li><a href="{{ route('home') }}" class="rf-nav-link {{ request()->routeIs('home') ? 'is-active' : '' }}">{{ __('Accueil') }}</a></li>
                <li><a href="{{ route('prestations') }}" class="rf-nav-link {{ request()->routeIs('prestations') ? 'is-active' : '' }}">{{ __('Prestations') }}</a></li>
                <li><a href="{{ route('specialites') }}" class="rf-nav-link {{ request()->routeIs('specialites') ? 'is-active' : '' }}">{{ __('Spécialités') }}</a></li>
                <li><a href="{{ route('takeaway') }}" class="rf-nav-link {{ request()->routeIs('takeaway') ? 'is-active' : '' }}">{{ __('Vente à emporter') }}</a></li>
                <li><a href="{{ route('gallery') }}" class="rf-nav-link {{ request()->routeIs('gallery') ? 'is-active' : '' }}">{{ __('Photos – Vidéos') }}</a></li>
                <li><a href="{{ route('about') }}" class="rf-nav-link {{ request()->routeIs('about') ? 'is-active' : '' }}">{{ __('Qui-sommes-nous?') }}</a></li>
                <li><a href="{{ route('contact') }}" class="rf-nav-link {{ request()->routeIs('contact') ? 'is-active' : '' }}">{{ __('Contact') }}</a></li>
                <li><a href="{{ route('quote') }}" class="rf-nav-link rf-nav-cta {{ request()->routeIs('quote') ? 'is-active' : '' }}">{{ __('Devis') }}</a></li>
            </ul>
        </nav>

        <div class="rf-lang" role="group" aria-label="Choisir la langue">
            <button type="button" data-lang="fr" class="rf-lang-btn {{ app()->getLocale() === 'fr' ? 'is-active' : '' }}">FR</button>
            <button type="button" data-lang="en" class="rf-lang-btn {{ app()->getLocale() === 'en' ? 'is-active' : '' }}">EN</button>
        </div>

        <button type="button" class="rf-burger" id="rf-burger" aria-label="Ouvrir le menu" aria-expanded="false">
            <span></span><span></span><span></span>
        </button>
    </div>
</header>
