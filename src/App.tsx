import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  eventsData,
  SEO_META,
  buildJsonLd,
} from './utils/rf';
import { LanguageProvider } from './i18n/LanguageContext';
import { Shell } from './components/Shell';
import { HomePage } from './pages/HomePage';
import {
  MenusPage,
  FormulesPage,
  ServicesHubPage,
  EventUniversePage,
  LivraisonMaterielPage,
  GaleriePage,
  AProposPage,
  FaqPage,
} from './pages/CatalogPages';
import {
  DevisWizardPage,
  MerciPage,
  ContactPage,
  SubmittedQuoteData,
} from './pages/ConversionPages';
import {
  MentionsLegalesPage,
  ConfidentialitePage,
  ConditionsReservationPage,
  PaiementPage,
  StyleguidePage,
  NotFoundPage,
} from './pages/SystemAndLegalPages';
import { AdminApp } from './admin/AdminApp';

const SELECTION_STORAGE_KEY = 'rf_selected_dishes_v2';

export function App() {
  const [routeUrl, setRouteUrl] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    const p = window.location.pathname || '/';
    const s = window.location.search || '';
    return `${p}${s}`;
  });

  const [selectedDishes, setSelectedDishes] = useState<string[]>(() => {
    try {
      const raw = sessionStorage.getItem(SELECTION_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [lastQuote, setLastQuote] = useState<SubmittedQuoteData | null>(() => {
    try {
      const raw = sessionStorage.getItem('rf_last_quote');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(SELECTION_STORAGE_KEY, JSON.stringify(selectedDishes));
    } catch {
      // ignore
    }
  }, [selectedDishes]);

  useEffect(() => {
    const onPopState = () => {
      setRouteUrl(`${window.location.pathname}${window.location.search}`);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextUrl: string) => {
    const normalized = nextUrl.startsWith('/') ? nextUrl : `/${nextUrl}`;
    try {
      window.history.pushState({}, '', normalized);
    } catch {
      // fallback if pushState is restricted in sandboxed iframe
    }
    setRouteUrl(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const { pathname, searchParams } = useMemo(() => {
    const [rawPath, rawQuery = ''] = routeUrl.split('?');
    const cleanPath =
      rawPath.length > 1 && rawPath.endsWith('/')
        ? rawPath.slice(0, -1)
        : rawPath || '/';
    return {
      pathname: cleanPath,
      searchParams: new URLSearchParams(rawQuery),
    };
  }, [routeUrl]);

  // Update SEO <title>, <meta name="description"> & JSON-LD (TECH §13 & CP §13)
  useEffect(() => {
    const meta = SEO_META[pathname] || SEO_META['/404'];
    if (meta) {
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) {
        descEl.setAttribute('content', meta.description);
      }
      let robotsEl = document.querySelector('meta[name="robots"]');
      if (meta.noindex) {
        if (!robotsEl) {
          robotsEl = document.createElement('meta');
          robotsEl.setAttribute('name', 'robots');
          document.head.appendChild(robotsEl);
        }
        robotsEl.setAttribute('content', 'noindex, nofollow');
      } else if (robotsEl) {
        robotsEl.remove();
      }
    }
  }, [pathname]);

  const toggleDish = useCallback((dishId: string) => {
    setSelectedDishes((prev) =>
      prev.includes(dishId) ? prev.filter((id) => id !== dishId) : [...prev, dishId]
    );
  }, []);

  const removeDish = useCallback((dishId: string) => {
    setSelectedDishes((prev) => prev.filter((id) => id !== dishId));
  }, []);

  const clearDishes = useCallback(() => {
    setSelectedDishes([]);
  }, []);

  const jsonLdString = useMemo(() => JSON.stringify(buildJsonLd()), []);

  // Dedicated Administrative Environment (Logical separation per Section 2)
  if (pathname === '/admin' || pathname.startsWith('/admin')) {
    return <AdminApp onExit={() => navigate('/')} />;
  }

  const renderPage = () => {
    switch (pathname) {
      case '/':
      case '/index.html':
        return (
          <HomePage
            onNavigate={navigate}
            selectedDishes={selectedDishes}
            onToggleDish={toggleDish}
          />
        );
      case '/specialites':
      case '/menus':
        return (
          <MenusPage
            onNavigate={navigate}
            selectedDishes={selectedDishes}
            onToggleDish={toggleDish}
          />
        );
      case '/prestations':
      case '/formules':
        return <FormulesPage onNavigate={navigate} />;
      case '/services':
        return <ServicesHubPage onNavigate={navigate} />;
      case '/evenements-prives': {
        const ev = eventsData.find((e) => e.id === 'prive') || eventsData[0];
        return <EventUniversePage event={ev} onNavigate={navigate} />;
      }
      case '/evenements-professionnels': {
        const ev = eventsData.find((e) => e.id === 'pro') || eventsData[1];
        return <EventUniversePage event={ev} onNavigate={navigate} />;
      }
      case '/evenements-associatifs': {
        const ev = eventsData.find((e) => e.id === 'asso') || eventsData[2];
        return <EventUniversePage event={ev} onNavigate={navigate} />;
      }
      case '/vente-a-emporter':
      case '/livraison-et-materiel':
        return <LivraisonMaterielPage onNavigate={navigate} />;
      case '/photos-videos':
      case '/galerie':
        return <GaleriePage onNavigate={navigate} />;
      case '/qui-sommes-nous':
      case '/a-propos':
        return <AProposPage onNavigate={navigate} />;
      case '/faq':
        return <FaqPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/devis':
        return (
          <DevisWizardPage
            queryParams={searchParams}
            selectedDishes={selectedDishes}
            onToggleDish={toggleDish}
            onNavigate={navigate}
            onQuoteSubmitted={(quote) => {
              setLastQuote(quote);
              setSelectedDishes([]);
            }}
          />
        );
      case '/merci':
        return (
          <MerciPage
            queryParams={searchParams}
            lastQuote={lastQuote}
            onNavigate={navigate}
          />
        );
      case '/paiement':
        return <PaiementPage queryParams={searchParams} onNavigate={navigate} />;
      case '/mentions-legales':
        return <MentionsLegalesPage onNavigate={navigate} />;
      case '/confidentialite':
        return <ConfidentialitePage onNavigate={navigate} />;
      case '/conditions-reservation':
        return <ConditionsReservationPage onNavigate={navigate} />;
      case '/_styleguide':
        return (
          <StyleguidePage
            onNavigate={navigate}
            selectedDishes={selectedDishes}
            onToggleDish={toggleDish}
          />
        );
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <LanguageProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />
      <Shell
        currentPath={pathname}
        onNavigate={navigate}
        selectedDishes={selectedDishes}
        onRemoveDish={removeDish}
        onClearDishes={clearDishes}
        onToggleDish={toggleDish}
      >
        {renderPage()}
      </Shell>
    </LanguageProvider>
  );
}

export default App;
