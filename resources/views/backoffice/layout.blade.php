<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}" class="h-full">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Backoffice') — {{ config('chatbot.business.name') }}</title>
    <link rel="icon" type="image/png" href="{{ asset('images/royal-flavors-logo.png') }}">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/backoffice.css') }}">
    @stack('styles')
</head>
<body class="bo-body">
<div class="bo-shell">
    <aside class="bo-sidebar" id="boSidebar">
        <div class="bo-brand">
            <img src="{{ asset('images/royal-flavors-logo.png') }}" alt="" class="bo-brand-logo">
            <div>
                <p class="bo-brand-name">Royal Flavor</p>
                <p class="bo-brand-sub">Backoffice</p>
            </div>
        </div>
        <nav class="bo-nav">
            @php $route = request()->route()->getName(); @endphp
            <a href="{{ route('admin.dashboard') }}" class="bo-link {{ str_starts_with($route,'admin.dashboard') ? 'is-active':'' }}">📊 {{ __('Tableau de bord') }}</a>
            <a href="{{ route('admin.my-business') }}" class="bo-link {{ str_ends_with($route,'my-business') ? 'is-active':'' }}">👑 {{ __('Ma performance') }}</a>
            <a href="{{ route('admin.customers') }}" class="bo-link {{ str_starts_with($route,'admin.customers') ? 'is-active':'' }}">👥 {{ __('Clients') }}</a>
            <a href="{{ route('admin.projects') }}" class="bo-link {{ str_starts_with($route,'admin.projects') ? 'is-active':'' }}">🎉 {{ __('Projets & Événements') }}</a>
            <a href="{{ route('admin.expenses') }}" class="bo-link {{ str_starts_with($route,'admin.expenses') ? 'is-active':'' }}">💳 {{ __('Dépenses') }}</a>
            <a href="{{ route('admin.conversations') }}" class="bo-link {{ str_starts_with($route,'admin.conversations') ? 'is-active':'' }}">💬 {{ __('Conversations') }}</a>
            <a href="{{ route('admin.knowledge') }}" class="bo-link {{ str_starts_with($route,'admin.knowledge') ? 'is-active':'' }}">📚 {{ __('Connaissances') }}</a>
            <a href="{{ route('admin.monitoring') }}" class="bo-link {{ str_starts_with($route,'admin.monitoring') ? 'is-active':'' }}">🤖 {{ __('Surveillance IA') }}</a>
            <a href="{{ route('admin.analytics') }}" class="bo-link {{ str_starts_with($route,'admin.analytics') ? 'is-active':'' }}">📈 {{ __('Analytique') }}</a>
            <a href="{{ route('admin.settings') }}" class="bo-link {{ str_starts_with($route,'admin.settings') ? 'is-active':'' }}">⚙️ {{ __('Paramètres') }}</a>
            <a href="/" class="bo-link bo-link-site">🌐 {{ __('Voir le site') }}</a>
        </nav>
        <form method="POST" action="{{ route('logout') }}" class="bo-logout">
            @csrf
            <button type="submit" class="bo-link bo-logout-btn">↪ {{ __('Déconnexion') }}</button>
        </form>
    </aside>

    <div class="bo-main">
        <header class="bo-topbar">
            <button type="button" class="bo-burger" onclick="document.getElementById('boSidebar').classList.toggle('is-open')">☰</button>
            <div class="bo-topbar-title">@yield('page_title', 'Backoffice')</div>
            <div class="bo-topbar-right">
                <span class="bo-currency">XAF / FCFA</span>
                <span class="bo-user">{{ auth()->user()?->name }}</span>
            </div>
        </header>

        <main class="bo-content">
            @if(session('status'))
                <div class="bo-alert bo-alert--success">{{ session('status') }}</div>
            @endif
            @if(session('error'))
                <div class="bo-alert bo-alert--danger">{{ session('error') }}</div>
            @endif
            @yield('content')
        </main>
    </div>
</div>
@stack('scripts')
</body>
</html>
