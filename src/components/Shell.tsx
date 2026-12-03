import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  ShoppingBag,
  Trash2,
  ArrowRight,
  Sparkles,
  Languages,
  Lock,
} from 'lucide-react';
import {
  siteConfig,
  frTypo,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  trackEvent,
  allDishes,
} from '../utils/rf';
import {
  RoyalFlavourCircleEmblem,
  AnimatedContainer,
} from './SourceInteractive';
import { useLang } from '../i18n/LanguageContext';
import { ChatbotDrawer } from './Chatbot/ChatbotDrawer';

interface ShellProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  selectedDishes: string[];
  onRemoveDish: (id: string) => void;
  onClearDishes: () => void;
  onToggleDish?: (id: string) => void;
  children: React.ReactNode;
}

const NAV_LINKS = [
  { labelFr: 'Accueil', labelEn: 'Home', href: '/' },
  { labelFr: 'Prestations', labelEn: 'Services', href: '/prestations' },
  { labelFr: 'Spécialités', labelEn: 'Menus', href: '/specialites' },
  { labelFr: 'Vente à emporter', labelEn: 'Delivery & Takeaway', href: '/vente-a-emporter' },
  { labelFr: 'Photos – Vidéos', labelEn: 'Gallery', href: '/photos-videos' },
  { labelFr: 'Qui-sommes-nous?', labelEn: 'About Us', href: '/qui-sommes-nous' },
  { labelFr: 'Contact', labelEn: 'Contact', href: '/contact' },
  { labelFr: 'Devis', labelEn: 'Quote', href: '/devis' },
];

function isRouteActive(currentPath: string, href: string): boolean {
  if (href === '/') return currentPath === '/' || currentPath === '/index.html';
  if (href === '/prestations') {
    return (
      currentPath.startsWith('/prestations') ||
      currentPath.startsWith('/formules') ||
      currentPath.startsWith('/services') ||
      currentPath.startsWith('/evenements-')
    );
  }
  if (href === '/specialites') {
    return currentPath.startsWith('/specialites') || currentPath.startsWith('/menus');
  }
  if (href === '/vente-a-emporter') {
    return (
      currentPath.startsWith('/vente-a-emporter') ||
      currentPath.startsWith('/livraison-et-materiel')
    );
  }
  if (href === '/photos-videos') {
    return currentPath.startsWith('/photos-videos') || currentPath.startsWith('/galerie');
  }
  if (href === '/qui-sommes-nous') {
    return currentPath.startsWith('/qui-sommes-nous') || currentPath.startsWith('/a-propos');
  }
  return currentPath.startsWith(href);
}

export const Shell: React.FC<ShellProps> = ({
  currentPath,
  onNavigate,
  selectedDishes,
  onRemoveDish,
  onClearDishes,
  onToggleDish,
  children,
}) => {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trayExpanded, setTrayExpanded] = useState(false);
  const [themeVariant, setThemeVariant] = useState<'noir' | 'crimson'>('noir');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (themeVariant === 'crimson') {
      document.documentElement.setAttribute('data-rf-theme', 'crimson');
    } else {
      document.documentElement.removeAttribute('data-rf-theme');
    }
  }, [themeVariant]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const primaryPhone = siteConfig.contact.phones[0];
  const secondaryPhone = siteConfig.contact.phones[1];

  const selectedDishObjects = selectedDishes
    .map((id) => allDishes.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <div className="min-h-full flex flex-col overflow-x-clip bg-background text-text-dark">
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-5 focus:py-3 focus:bg-gold focus:text-brand-dark focus:font-bold"
      >
        {t(frTypo('Aller au contenu'), 'Skip to content')}
      </a>

      {/* Header */}
      <div
        className={`left-0 top-0 z-30 w-full transition-all duration-300 ${
          scrolled
            ? 'fixed border-b border-gold/40 bg-surface/85 py-2 shadow-[0_1px_8px_0_rgba(20,17,15,0.22)] backdrop-blur-xl sm:py-[10px] [backdrop-filter:blur(20px)_saturate(180%)] [-webkit-backdrop-filter:blur(20px)_saturate(180%)]'
            : 'absolute bg-transparent py-3 sm:py-5'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1395px] items-center justify-between gap-3 px-4 sm:gap-4">
          {/* Official Royal Flavors by Afah logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="relative flex shrink-0 items-center transition-transform duration-300 hover:scale-[1.03]"
            aria-label={t('Royal Flavors by Afah — Accueil', 'Royal Flavors by Afah — Home')}
          >
            <RoyalFlavourCircleEmblem
              inverse={!scrolled}
              className={`w-auto transition-all duration-300 ${
                scrolled
                  ? 'h-[48px] sm:h-[58px]'
                  : 'h-[62px] sm:h-[78px] xl:h-[94px]'
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={t('Navigation principale', 'Main navigation')}
            className="hidden xl:block min-w-0"
          >
            <ul className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1.5 2xl:gap-x-5">
              {NAV_LINKS.map((item) => {
                const active = isRouteActive(currentPath, item.href);
                const label = lang === 'en' ? item.labelEn : item.labelFr;
                return (
                  <li key={item.href} className="relative">
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.href);
                      }}
                      aria-current={active ? 'page' : undefined}
                      className={`whitespace-nowrap font-serif text-[11.5px] uppercase leading-[21px] transition-colors duration-300 hover:text-gold xl:text-[13px] ${
                        active
                          ? 'text-gold'
                          : scrolled
                          ? 'text-brand'
                          : 'text-text-light'
                      }`}
                    >
                      {label}
                    </a>
                    {active && (
                      <div className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-gold">
                        <div className="absolute -top-2 left-1/2 h-4 w-10 -translate-x-1/2 rounded-full bg-gold/30 blur-md" />
                        <div className="absolute -top-1 left-1/2 h-3 w-5 -translate-x-1/2 rounded-full bg-gold/40 blur-sm" />
                      </div>
                    )}
                  </li>
                );
              })}

              {/* FR / EN Language Switcher */}
              <li>
                <div
                  role="group"
                  aria-label={t('Choisir la langue', 'Select language')}
                  className={`inline-flex items-center border border-gold/60 overflow-hidden text-[11px] font-serif font-semibold uppercase tracking-wider ${
                    scrolled ? 'bg-surface/90' : 'bg-brand-dark/50 backdrop-blur-xs'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLang('fr')}
                    aria-pressed={lang === 'fr'}
                    className={`px-2.5 py-1 transition-colors cursor-pointer ${
                      lang === 'fr'
                        ? 'bg-gold text-brand-dark font-bold'
                        : scrolled
                        ? 'text-brand hover:bg-gold-tint'
                        : 'text-text-light hover:bg-white/10'
                    }`}
                  >
                    FR
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    aria-pressed={lang === 'en'}
                    className={`px-2.5 py-1 transition-colors cursor-pointer ${
                      lang === 'en'
                        ? 'bg-gold text-brand-dark font-bold'
                        : scrolled
                        ? 'text-brand hover:bg-gold-tint'
                        : 'text-text-light hover:bg-white/10'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </li>

              {/* Logo Theme Palette Toggle (Noir & Or / Carmin & Or) */}
              <li>
                <button
                  type="button"
                  onClick={() =>
                    setThemeVariant((prev) =>
                      prev === 'noir' ? 'crimson' : 'noir'
                    )
                  }
                  title={t(
                    "Changer l'ambiance du logo (Noir & Or / Carmin & Or)",
                    'Switch logo palette (Black & Gold / Crimson & Gold)'
                  )}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-serif uppercase tracking-wider border border-gold/50 transition-colors cursor-pointer ${
                    scrolled
                      ? 'text-brand hover:bg-gold-tint'
                      : 'text-text-light hover:bg-white/10'
                  }`}
                >
                  <Sparkles className="size-3 text-gold" />
                  <span>
                    {themeVariant === 'noir'
                      ? t('Noir & Or', 'Black & Gold')
                      : t('Carmin & Or', 'Crimson & Gold')}
                  </span>
                </button>
              </li>

              {selectedDishes.length > 0 && (
                <li>
                  <button
                    type="button"
                    onClick={() => setTrayExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold text-brand-dark font-sans text-[12px] font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <ShoppingBag className="size-3.5" />
                    <span>{selectedDishes.length}</span>
                  </button>
                </li>
              )}

              {/* Backoffice Login Button */}
              <li>
                <a
                  href="/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/admin');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-serif font-bold uppercase tracking-wider rounded border border-gold/70 transition-all cursor-pointer ${
                    scrolled
                      ? 'bg-gold/15 text-brand hover:bg-gold hover:text-brand-dark'
                      : 'bg-black/50 text-gold hover:bg-gold hover:text-brand-dark shadow-xs'
                  }`}
                  title={t('Connexion Backoffice Direction', 'Backoffice Management Login')}
                >
                  <Lock className="size-3 text-gold" />
                  <span>{t('Connexion Admin', 'Admin Login')}</span>
                </a>
              </li>
            </ul>
          </nav>

          {/* Mobile Controls: Quick FR/EN Switch + Hamburger */}
          <div className="flex items-center gap-2 xl:hidden">
            <div
              role="group"
              aria-label={t('Choisir la langue', 'Select language')}
              className={`inline-flex items-center border border-gold/60 overflow-hidden text-[11px] font-serif font-semibold uppercase tracking-wider ${
                scrolled ? 'bg-surface/90' : 'bg-brand-dark/55 backdrop-blur-xs'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-2 py-1 transition-colors cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-gold text-brand-dark font-bold'
                    : scrolled
                    ? 'text-brand'
                    : 'text-text-light'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-1 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-gold text-brand-dark font-bold'
                    : scrolled
                    ? 'text-brand'
                    : 'text-text-light'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t('Ouvrir le menu', 'Open menu')}
              aria-expanded={mobileMenuOpen}
              className={`-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
                scrolled
                  ? 'text-brand hover:bg-gold-tint'
                  : 'text-text-light hover:bg-white/10'
              }`}
            >
              <Menu className="size-7" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Portal */}
      {mobileMenuOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-50 xl:hidden">
            <button
              type="button"
              aria-label={t('Fermer le menu', 'Close menu')}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 h-full w-full bg-brand-dark/70 backdrop-blur-sm"
            />
            <nav
              aria-label={t('Menu mobile', 'Mobile menu')}
              className="absolute right-0 top-0 flex h-full w-[min(20rem,88vw)] flex-col overflow-y-auto border-l border-gold/30 bg-brand px-6 pb-10 pt-5 shadow-[-8px_0_32px_-12px_rgba(9,7,6,0.85)]"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 text-xs font-serif uppercase tracking-wider text-gold">
                  <Languages className="size-4" />
                  <button
                    type="button"
                    onClick={() => setLang('fr')}
                    className={`px-2 py-0.5 border border-gold/40 cursor-pointer ${
                      lang === 'fr' ? 'bg-gold text-brand-dark font-bold' : 'text-text-light'
                    }`}
                  >
                    FR
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-2 py-0.5 border border-gold/40 cursor-pointer ${
                      lang === 'en' ? 'bg-gold text-brand-dark font-bold' : 'text-text-light'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t('Fermer le menu', 'Close menu')}
                  className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full text-text-light transition-colors hover:bg-white/10"
                >
                  <X className="size-6" />
                </button>
              </div>

              <ul className="mt-4 flex flex-col">
                {NAV_LINKS.map((item) => {
                  const active = isRouteActive(currentPath, item.href);
                  const label = lang === 'en' ? item.labelEn : item.labelFr;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.href);
                          setMobileMenuOpen(false);
                        }}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-12 items-center border-b border-gold/20 font-serif text-[15px] uppercase leading-tight transition-colors ${
                          active ? 'text-gold' : 'text-text-light hover:text-gold'
                        }`}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href="/admin"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/admin');
                      setMobileMenuOpen(false);
                    }}
                    className="flex min-h-12 items-center gap-2 border-b border-gold/40 font-serif text-[15px] font-bold uppercase leading-tight text-gold hover:text-white transition-colors"
                  >
                    <Lock className="size-4 text-gold" />
                    <span>{t('Connexion Backoffice', 'Admin Login')}</span>
                  </a>
                </li>
              </ul>

              <div className="mt-6 pt-4 border-t border-gold/20">
                <button
                  type="button"
                  onClick={() =>
                    setThemeVariant((prev) =>
                      prev === 'noir' ? 'crimson' : 'noir'
                    )
                  }
                  className="inline-flex w-full min-h-11 items-center justify-center gap-2 px-3 py-2 text-xs font-serif uppercase tracking-wider border border-gold/50 text-text-light hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Sparkles className="size-3.5 text-gold" />
                  <span>
                    {themeVariant === 'noir'
                      ? t('Thème : Noir & Or', 'Theme: Black & Gold')
                      : t('Thème : Carmin & Or', 'Theme: Crimson & Gold')}
                  </span>
                </button>
              </div>

              <div className="mt-6 space-y-2">
                {primaryPhone && (
                  <a
                    href={`tel:${primaryPhone.e164}`}
                    onClick={() => trackEvent('call_click', { location: 'mobile_drawer' })}
                    className="block font-body text-[14px] text-text-light/80 transition-colors hover:text-gold"
                  >
                    {primaryPhone.display}
                  </a>
                )}
                {secondaryPhone && (
                  <a
                    href={`tel:${secondaryPhone.e164}`}
                    onClick={() => trackEvent('call_click', { location: 'mobile_drawer_2' })}
                    className="block font-body text-[14px] text-text-light/80 transition-colors hover:text-gold"
                  >
                    {secondaryPhone.display}
                  </a>
                )}
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pt-2 font-body text-[14px] text-gold hover:underline"
                >
                  <MessageCircle className="size-4" />
                  {t('Discuter sur WhatsApp', 'Chat on WhatsApp')}
                </a>
              </div>
            </nav>
          </div>,
          document.body
        )}

      {/* Main Content */}
      <div id="main-content" className="flex-1">
        {children}
      </div>

      {/* Dish Selection Tray (when items selected) */}
      {selectedDishes.length > 0 && currentPath !== '/devis' && (
        <aside
          aria-label={t(
            frTypo(`Ma sélection (${selectedDishes.length})`),
            `My selection (${selectedDishes.length})`
          )}
          className="fixed bottom-20 left-4 right-4 sm:bottom-6 sm:left-auto sm:right-24 sm:w-96 z-40 bg-brand text-text-light border-2 border-gold shadow-2xl overflow-hidden"
        >
          <div className="p-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setTrayExpanded((prev) => !prev)}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="size-8 bg-gold text-brand-dark font-bold text-xs flex items-center justify-center">
                {selectedDishes.length}
              </span>
              <div>
                <p className="text-sm font-serif uppercase tracking-wider text-gold">
                  {t(
                    frTypo(`Ma sélection (${selectedDishes.length})`),
                    `My selection (${selectedDishes.length})`
                  )}
                </p>
                <p className="text-xs text-text-light/75">
                  {trayExpanded
                    ? t('Masquer le détail', 'Hide details')
                    : t('Cliquer pour voir vos plats', 'Click to view selected dishes')}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/devis')}
              className="px-4 py-2 bg-gold text-brand-dark text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1 hover:brightness-110 cursor-pointer"
            >
              {t('Devis', 'Quote')}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {trayExpanded && (
            <div className="px-4 pb-4 pt-2 border-t border-gold/25 max-h-60 overflow-y-auto space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {selectedDishObjects.map((dish) => (
                  <span
                    key={dish.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs bg-brand-dark border border-gold/30 text-text-light"
                  >
                    {frTypo(dish.name.fr)}
                    <button
                      type="button"
                      onClick={() => onRemoveDish(dish.id)}
                      aria-label={t(`Retirer ${dish.name.fr}`, `Remove ${dish.name.fr}`)}
                      className="text-gold hover:text-white ml-1 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="pt-2 flex justify-between items-center text-xs">
                <button
                  type="button"
                  onClick={onClearDishes}
                  className="text-text-light/70 hover:text-gold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {t('Tout retirer', 'Clear all')}
                </button>
                <span className="text-gold font-serif uppercase">
                  {t('Sur devis', 'Quote on request')}
                </span>
              </div>
            </div>
          )}
        </aside>
      )}

      {/* Enterprise Hybrid AI Chatbot (Single Unified Virtual Assistant) */}
      <ChatbotDrawer
        onNavigate={onNavigate}
        selectedDishes={selectedDishes}
        onToggleDish={onToggleDish}
      />

      {/* Footer */}
      <footer className="relative border-t-2 border-gold bg-brand bg-[radial-gradient(35%_128px_at_50%_0%,rgba(200,160,47,0.16),transparent)] pt-12 pb-24 text-text-light sm:py-12 lg:py-16">
        <div className="absolute top-0 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/40 blur" />

        <div className="container-1232 grid gap-8 xl:grid-cols-3">
          <AnimatedContainer delay={0.05} className="space-y-4">
            <RoyalFlavourCircleEmblem inverse className="h-[78px] sm:h-[92px] w-auto" />
            <p className="font-body text-[13px] text-text-light/70">
              © {new Date().getFullYear()} {siteConfig.brand.name} —{' '}
              {t('Traiteur & Événementiel.', 'Catering & Events.')}
            </p>
            <p className="font-serif italic text-[13px] text-gold">
              {t(
                `«\u00A0${siteConfig.brand.tagline.fr}\u00A0»`,
                `“Every Bite, a Royal Experience”`
              )}
            </p>
          </AnimatedContainer>

          <div className="grid grid-cols-1 gap-8 min-[400px]:grid-cols-2 sm:gap-8 md:grid-cols-4 xl:col-span-2">
            <AnimatedContainer delay={0.1}>
              <h3 className="font-serif text-[13px] uppercase tracking-[1px] text-gold">
                {t('Navigation', 'Navigation')}
              </h3>
              <ul className="mt-4 space-y-2 font-body text-[13px] text-text-light/70">
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Accueil', 'Home')}
                  </a>
                </li>
                <li>
                  <a
                    href="/prestations"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/prestations');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Prestations & Packs', 'Services & Packages')}
                  </a>
                </li>
                <li>
                  <a
                    href="/specialites"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/specialites');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Spécialités & Menus', 'Specialties & Menus')}
                  </a>
                </li>
                <li>
                  <a
                    href="/vente-a-emporter"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/vente-a-emporter');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Livraison & Vente à emporter', 'Delivery & Takeaway')}
                  </a>
                </li>
              </ul>
            </AnimatedContainer>

            <AnimatedContainer delay={0.18}>
              <h3 className="font-serif text-[13px] uppercase tracking-[1px] text-gold">
                {t('Découvrir', 'Discover')}
              </h3>
              <ul className="mt-4 space-y-2 font-body text-[13px] text-text-light/70">
                <li>
                  <a
                    href="/photos-videos"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/photos-videos');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Photos – Vidéos', 'Photos & Videos')}
                  </a>
                </li>
                <li>
                  <a
                    href="/qui-sommes-nous"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/qui-sommes-nous');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Qui sommes-nous?', 'About Us')}
                  </a>
                </li>
                <li>
                  <a
                    href="/devis"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/devis');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Demander un devis', 'Request a quote')}
                  </a>
                </li>
                <li>
                  <a
                    href="/faq"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/faq');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Questions fréquentes', 'FAQ')}
                  </a>
                </li>
              </ul>
            </AnimatedContainer>

            <AnimatedContainer delay={0.26}>
              <h3 className="font-serif text-[13px] uppercase tracking-[1px] text-gold">
                {t('Nous trouver', 'Contact Us')}
              </h3>
              <ul className="mt-4 space-y-2 font-body text-[13px] text-text-light/70">
                {primaryPhone && (
                  <li>
                    <a
                      href={`tel:${primaryPhone.e164}`}
                      className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-gold"
                    >
                      <Phone className="size-3.5 text-gold" />
                      {primaryPhone.display}
                    </a>
                  </li>
                )}
                {secondaryPhone && (
                  <li>
                    <a
                      href={`tel:${secondaryPhone.e164}`}
                      className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-gold"
                    >
                      <Phone className="size-3.5 text-gold" />
                      {secondaryPhone.display}
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-gold"
                  >
                    <MessageCircle className="size-3.5 text-gold" />
                    {t('WhatsApp Direct', 'Direct WhatsApp')}
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Formulaire de contact', 'Contact form')}
                  </a>
                </li>
              </ul>
            </AnimatedContainer>

            <AnimatedContainer delay={0.34}>
              <h3 className="font-serif text-[13px] uppercase tracking-[1px] text-gold">
                {t('Réseaux & Infos', 'Social & Legal')}
              </h3>
              <ul className="mt-4 space-y-2 font-body text-[13px] text-text-light/70">
                <li>
                  <a
                    href={siteConfig.social.facebook || 'https://www.facebook.com/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    <svg
                      viewBox="0 0 1536 1896.0833"
                      aria-hidden="true"
                      className="me-2 size-4"
                      fill="currentColor"
                    >
                      <path d="M1248 128q119 0 203.5 84.5T1536 416v960q0 119-84.5 203.5T1248 1664h-188v-595h199l30-232h-229V689q0-56 23.5-84t91.5-28l122-1V369q-63-9-178-9-136 0-217.5 80T820 666v171H620v232h200v595H288q-119 0-203.5-84.5T0 1376V416q0-119 84.5-203.5T288 128h960z" />
                    </svg>
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.social.tiktok || 'https://www.tiktok.com/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    <svg
                      viewBox="0 0 1536 1896.0833"
                      aria-hidden="true"
                      className="me-2 size-4"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M288 128H1248A288 288 0 0 1 1536 416V1376A288 288 0 0 1 1248 1664H288A288 288 0 0 1 0 1376V416A288 288 0 0 1 288 128ZM1183 810A390 390 0 0 1 955 738V1069A302 302 0 1 1 695 770V937A138 138 0 1 0 792 1069V421H955A225 225 0 0 0 958 462A227 227 0 0 0 1059 611A225 225 0 0 0 1183 648Z"
                      />
                    </svg>
                    TikTok
                  </a>
                </li>
                <li>
                  <a
                    href="/mentions-legales"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/mentions-legales');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Mentions légales', 'Legal Notice')}
                  </a>
                </li>
                <li>
                  <a
                    href="/conditions-reservation"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/conditions-reservation');
                    }}
                    className="inline-flex items-center transition-colors duration-300 hover:text-gold"
                  >
                    {t('Conditions de réservation', 'Booking Terms')}
                  </a>
                </li>
                <li>
                  <a
                    href="/admin"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/admin');
                    }}
                    className="inline-flex items-center gap-1.5 transition-colors duration-300 text-gold hover:text-white font-semibold"
                  >
                    <Lock className="size-3 text-gold" />
                    <span>{t('Connexion Backoffice & Gestion', 'Backoffice & Management Login')}</span>
                  </a>
                </li>
              </ul>
            </AnimatedContainer>
          </div>
        </div>
      </footer>
    </div>
  );
};
