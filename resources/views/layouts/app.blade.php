<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="h-full antialiased">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Royal Flavor by AFA – Traiteur & Événementiel au Cameroun')</title>
    <meta name="description" content="@yield('meta_description', 'Royal Flavor by AFA — Traiteur camerounais, africain et européen & événementiel. Buffets, repas à table, cocktails, livraison et location de matériel de 10 à 1 000 invités.')">
    <meta name="theme-color" content="#14110F">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:title" content="@yield('og_title', 'Royal Flavor by AFA – Traiteur & Événementiel au Cameroun')">

    <link rel="icon" type="image/png" href="{{ asset('images/royal-flavors-logo.png') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Allura&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Open+Sans:wght@400;600;700;800&family=Playfair+Display:ital,wght@0,400..700;1,400..600&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">

    {{-- Brand design system (identical to the original site) --}}
    <link rel="stylesheet" href="{{ asset('css/brand.css') }}">
    <link rel="stylesheet" href="{{ asset('css/chatbot.css') }}">

    @stack('styles')
</head>
<body class="min-h-full flex flex-col overflow-x-clip">
    <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-5 focus:py-3 focus:bg-gold focus:text-brand-dark focus:font-bold">
        {{ __('Aller au contenu') }}
    </a>

    @include('partials.header')

    <div id="main-content" class="flex-1">
        @yield('content')
    </div>

    @include('partials.footer')

    {{-- Enterprise Hybrid AI Chatbot widget --}}
    @include('chatbot.widget')

    <script src="{{ asset('js/site.js') }}" defer></script>
    <script src="{{ asset('js/chatbot.js') }}" defer></script>
    @stack('scripts')

    {{-- JSON-LD: FoodEstablishment built from server-side config --}}
    @php
        $jsonLd = [
            '@context' => 'https://schema.org',
            '@type' => 'FoodEstablishment',
            'name' => config('chatbot.business.name'),
            'telephone' => config('chatbot.business.phones.0.e164'),
            'servesCuisine' => ['Camerounaise', 'Africaine', 'Européenne'],
            'priceRange' => 'Sur devis',
        ];
    @endphp
    <script type="application/ld+json">{!! json_encode($jsonLd, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
</body>
</html>
