@extends('layouts.app')

@section('title', 'Royal Flavor by AFA – Traiteur & Événementiel au Cameroun')

@section('content')
<section id="hero" class="rf-hero" aria-label="Royal Flavors by Afah — introduction">
    <video class="rf-hero-video" poster="{{ asset('images/chef-hero-poster.jpg') }}"
           muted playsInline autoplay loop="false" preload="auto"
           disablePictureInPicture controls="false">
        <source src="{{ asset('videos/chef-hero.mp4') }}" type="video/mp4">
        <source src="{{ asset('videos/chef-hero.webm') }}" type="video/webm">
    </video>
    <div class="rf-hero-scrim" aria-hidden="true"></div>
</section>

<main>
    <section class="rf-section rf-bg-background rf-text-center">
        <div class="rf-container">
            <h1 class="rf-section-title rf-title-xl">Bienvenue chez Royal Flavor by AFA</h1>
            <hr class="rf-rule-gold">
            <p class="rf-subtitle">Traiteur camerounais, africain & européen · Événementiel de 10 à 1 000 invités</p>
        </div>
    </section>

    <section class="rf-section rf-bg-surface-muted">
        <div class="rf-container rf-text-center">
            <h2 class="rf-section-title rf-title-lg">À la découverte de l'ambiance royale et camerounaise !</h2>
            <p class="rf-body">Nous vous laissons découvrir le traiteur à l'instinct culinaire qui vous propose une cuisine camerounaise, africaine et européenne généreuse et raffinée.</p>
            <p class="rf-body">Afin de rendre vos réceptions plus belles, Royal Flavor by AFA cuisine chaleureusement vos plats préférés avec livraison, service sur place et location de matériel.</p>
        </div>
    </section>

    @php $knowledge = \App\Models\ChatbotKnowledge::where('is_published', true)->where('category', 'menu')->orderBy('priority')->limit(6)->get(); @endphp

    @if($knowledge->isNotEmpty())
    <section class="rf-section">
        <div class="rf-container rf-text-center">
            <h2 class="rf-section-title rf-title-lg">Nos spécialités</h2>
            <hr class="rf-rule-gold">
            <div class="rf-grid rf-grid-3">
                @foreach($knowledge as $item)
                    <article class="rf-card">
                        <h3 class="rf-card-title">{{ $item->title }}</h3>
                        <p class="rf-body">{{ \Illuminate\Support\Str::limit($item->body_fr, 140) }}</p>
                    </article>
                @endforeach
            </div>
            <a href="{{ route('specialites') }}" class="rf-btn rf-btn-primary">{{ __('Voir plus') }}</a>
        </div>
    </section>
    @endif

    <section class="rf-section rf-bg-surface-muted">
        <div class="rf-container rf-text-center">
            <h2 class="rf-section-title rf-title-lg">Contactez-nous!</h2>
            <hr class="rf-rule-gold">
            <div class="rf-contact-row">
                @foreach(config('chatbot.business.phones') as $phone)
                    <a href="tel:{{ $phone['e164'] }}" class="rf-contact-link">
                        <span class="rf-contact-phone">{{ $phone['display'] }}</span>
                    </a>
                @endforeach
            </div>
            <a href="{{ route('quote') }}" class="rf-btn rf-btn-primary rf-mt-lg">Demander un devis</a>
        </div>
    </section>
</main>
@endsection
