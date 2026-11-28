import React from 'react';
import { Check, Plus, Phone, MessageCircle, ArrowRight, Sparkles, Utensils } from 'lucide-react';
import royalFlavorsLogo from '../assets/royal-flavors-logo.png';
import {
  DishItem,
  siteConfig,
  frTypo,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  trackEvent,
  menusData,
} from '../utils/rf';

export const RoyalFlavourLogo: React.FC<{
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}> = ({ variant = 'dark', size = 'md' }) => {
  const isDarkSurface = variant === 'dark';
  const heightClass = size === 'sm' ? 'h-12' : size === 'lg' ? 'h-24' : 'h-16';

  return (
    <span className="inline-flex items-center select-none" aria-label={siteConfig.brand.name}>
      <img
        src={royalFlavorsLogo}
        alt="Royal Flavors by Afah — Every Bite, a Royal Experience"
        className={`${heightClass} w-auto object-contain ${
          isDarkSurface
            ? 'drop-shadow-[0_6px_18px_rgba(9,7,6,0.55)]'
            : 'drop-shadow-[0_3px_10px_rgba(20,17,15,0.22)]'
        }`}
      />
    </span>
  );
};

export const QuoteBadge: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <span className={dark ? 'rf-badge-quote-dark' : 'rf-badge-quote-light'}>
    <span
      className="w-1.5 h-1.5 rounded-full"
      style={{ backgroundColor: dark ? 'var(--rf-gold)' : 'var(--rf-burgundy)' }}
      aria-hidden="true"
    />
    {frTypo('Sur devis')}
  </span>
);

export const GoldDivider: React.FC<{ align?: 'center' | 'left' }> = ({ align = 'center' }) => (
  <div
    className={`flex items-center gap-3 my-4 ${
      align === 'center' ? 'justify-center' : 'justify-start'
    }`}
    aria-hidden="true"
  >
    <span className="h-[1px] w-12 bg-[#C9A24B]/60" />
    <span className="w-2 h-2 rotate-45 border border-[#C9A24B] bg-[#C9A24B]/30" />
    <span className="h-[1px] w-12 bg-[#C9A24B]/60" />
  </div>
);

export const SectionHeading: React.FC<{
  eyebrow?: string;
  title: string;
  lead?: string;
  dark?: boolean;
  align?: 'center' | 'left';
}> = ({ eyebrow, title, lead, dark = false, align = 'center' }) => {
  const isCenter = align === 'center';
  return (
    <div className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : 'text-left'} mb-10 md:mb-14`}>
      {eyebrow && (
        <p className={`mb-2.5 ${dark ? 'rf-eyebrow-dark' : 'rf-eyebrow-light'}`}>
          {frTypo(eyebrow)}
        </p>
      )}
      <h2
        className="font-serif-rf font-bold tracking-tight"
        style={{
          fontSize: 'var(--rf-fs-h2)',
          color: dark ? 'var(--rf-cream)' : 'var(--rf-ink)',
        }}
      >
        {frTypo(title)}
      </h2>
      <GoldDivider align={align} />
      {lead && (
        <p
          className="text-base md:text-lg leading-relaxed mt-2"
          style={{
            color: dark ? 'rgba(250, 245, 236, 0.82)' : 'var(--rf-muted)',
          }}
        >
          {frTypo(lead)}
        </p>
      )}
    </div>
  );
};

/**
 * Neutral on-brand SVG panel labelled « Photo à venir » (TECH §6.7)
 * Never uses stock photos or AI-generated food images.
 */
export const PlaceholderMedia: React.FC<{
  aspectRatio?: '4/3' | '3/4' | '16/9' | '1/1';
  category?: string;
  subtitle?: string;
  variant?: 'warm' | 'ink' | 'burgundy';
  className?: string;
}> = ({
  aspectRatio = '4/3',
  category,
  subtitle,
  variant = 'ink',
  className = '',
}) => {
  const ratioClass =
    aspectRatio === '3/4'
      ? 'aspect-[3/4]'
      : aspectRatio === '16/9'
      ? 'aspect-video'
      : aspectRatio === '1/1'
      ? 'aspect-square'
      : 'aspect-[4/3]';

  const bgGradient =
    variant === 'burgundy'
      ? 'linear-gradient(135deg, #2B1217 0%, #5E1620 55%, #14110F 100%)'
      : variant === 'warm'
      ? 'linear-gradient(135deg, #2B2420 0%, #1F1A17 60%, #14110F 100%)'
      : 'linear-gradient(135deg, #14110F 0%, #1F1A17 50%, #2B2420 100%)';

  return (
    <div
      data-placeholder="true"
      role="img"
      aria-label=""
      className={`relative overflow-hidden select-none flex flex-col items-center justify-center p-6 text-center ${ratioClass} ${className}`}
      style={{ background: bgGradient }}
    >
      {/* Architectural culinary line-art SVG */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="200" cy="150" r="110" stroke="#C9A24B" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="200" cy="150" r="82" stroke="#C9A24B" strokeWidth="1.2" />
        <path
          d="M125 175C125 135 158 105 200 105C242 105 275 135 275 175H125Z"
          stroke="#C9A24B"
          strokeWidth="1.5"
        />
        <circle cx="200" cy="96" r="6" stroke="#C9A24B" strokeWidth="1.5" />
        <line x1="100" y1="185" x2="300" y2="185" stroke="#C9A24B" strokeWidth="1.5" />
        <rect x="18" y="18" width="364" height="264" rx="14" stroke="#C9A24B" strokeWidth="0.75" />
      </svg>

      <div className="relative z-10 flex flex-col items-center max-w-[240px]">
        <span className="w-10 h-10 rounded-full border border-[#C9A24B]/50 bg-[#14110F]/70 flex items-center justify-center mb-3 text-[#C9A24B]">
          <Utensils className="w-4 h-4" strokeWidth={1.5} />
        </span>
        {category && (
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C9A24B] mb-1">
            {frTypo(category)}
          </span>
        )}
        {subtitle && (
          <span className="font-serif-rf text-sm md:text-base text-[#FAF5EC] font-semibold mb-2 line-clamp-2">
            {frTypo(subtitle)}
          </span>
        )}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[#14110F]/85 text-[#FAF5EC]/90 border border-[#C9A24B]/40">
          {frTypo('Photo à venir')}
        </span>
      </div>
    </div>
  );
};

export const PageHeader: React.FC<{
  breadcrumb: string;
  parentBreadcrumb?: { label: string; path: string };
  eyebrow?: string;
  title: string;
  lead?: string;
  onNavigate: (path: string) => void;
}> = ({ breadcrumb, parentBreadcrumb, eyebrow, title, lead, onNavigate }) => {
  return (
    <section
      className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 md:pt-40 md:pb-20 border-b border-[#C9A24B]/20"
      style={{
        background: 'linear-gradient(180deg, #14110F 0%, #1F1A17 100%)',
        color: 'var(--rf-cream)',
      }}
    >
      <div className="rf-container">
        <nav aria-label="Fil d'Ariane" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-[#FAF5EC]/75">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="hover:text-[#C9A24B] transition-colors underline-offset-4 hover:underline"
              >
                {frTypo('Accueil')}
              </a>
            </li>
            <li aria-hidden="true" className="text-[#C9A24B]">
              ›
            </li>
            {parentBreadcrumb && (
              <>
                <li>
                  <a
                    href={parentBreadcrumb.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(parentBreadcrumb.path);
                    }}
                    className="hover:text-[#C9A24B] transition-colors underline-offset-4 hover:underline"
                  >
                    {frTypo(parentBreadcrumb.label)}
                  </a>
                </li>
                <li aria-hidden="true" className="text-[#C9A24B]">
                  ›
                </li>
              </>
            )}
            <li aria-current="page" className="text-[#C9A24B] font-medium">
              {frTypo(breadcrumb)}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          {eyebrow && <p className="rf-eyebrow-dark mb-3">{frTypo(eyebrow)}</p>}
          <h1
            className="font-serif-rf font-bold text-[#FAF5EC] tracking-tight"
            style={{ fontSize: 'var(--rf-fs-h1)' }}
          >
            {frTypo(title)}
          </h1>
          <GoldDivider align="left" />
          {lead && (
            <p className="text-base md:text-lg text-[#FAF5EC]/85 leading-relaxed mt-3">
              {frTypo(lead)}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export const DishCard: React.FC<{
  dish: DishItem;
  cuisineLabel?: string;
  isSelected: boolean;
  onToggleDish: (dishId: string) => void;
}> = ({ dish, cuisineLabel, isSelected, onToggleDish }) => {
  const courseLabel = menusData.courseLabels[dish.course]?.fr || dish.course;
  const isSignature = dish.tags.includes('signature');

  return (
    <article className="rf-card rf-card-hover bg-white border border-[#14110F]/10 overflow-hidden flex flex-col h-full">
      <div className="relative">
        <PlaceholderMedia
          aspectRatio="4/3"
          category={cuisineLabel || courseLabel}
          subtitle={dish.name.fr}
          variant={isSignature ? 'burgundy' : 'warm'}
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {isSignature && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#C9A24B] text-[#14110F] shadow-sm">
              <Sparkles className="w-3 h-3" strokeWidth={2} />
              Signature
            </span>
          )}
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#14110F]/80 text-[#FAF5EC] backdrop-blur-xs">
            {frTypo(courseLabel)}
          </span>
        </div>
      </div>

      <div className="p-5 md:p-6 flex flex-col flex-1 justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-serif-rf font-bold text-lg md:text-xl text-[#14110F]">
              {frTypo(dish.name.fr)}
            </h3>
            <QuoteBadge />
          </div>
          <p className="text-sm text-[#6E625A] leading-relaxed">
            {frTypo(dish.description.fr)}
          </p>
        </div>

        <div className="pt-3 border-t border-[#14110F]/10 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onToggleDish(dish.id);
              if (!isSelected) {
                trackEvent('menu_add', { dish: dish.id });
              }
            }}
            aria-pressed={isSelected}
            className={`flex-1 min-h-[44px] px-4 py-2 rounded-full text-xs md:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              isSelected
                ? 'bg-[#2E7D4F] text-white border-2 border-[#2E7D4F]'
                : 'bg-[#FAF5EC] text-[#14110F] border-2 border-[#14110F]/20 hover:border-[#14110F]'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-4 h-4" strokeWidth={2} />
                {frTypo('Ajouté ✓')}
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" strokeWidth={2} />
                {frTypo('Ajouter à ma demande')}
              </>
            )}
          </button>

          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.dish(dish.name.fr))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: `dish_${dish.id}` })}
            aria-label={frTypo(`Demander un devis sur WhatsApp pour ${dish.name.fr}`)}
            title={frTypo('Discuter sur WhatsApp')}
            className="min-w-[44px] min-h-[44px] rounded-full bg-[#0F7A6C] text-white inline-flex items-center justify-center hover:brightness-110 transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </article>
  );
};

export const CtaBand: React.FC<{
  title?: string;
  text?: string;
  onNavigate: (path: string) => void;
}> = ({
  title = 'Votre événement mérite une table royale',
  text = 'Dites-nous la date, le nombre d’invités et le style de réception. Nous revenons vers vous avec une proposition sur mesure.',
  onNavigate,
}) => {
  const primaryPhone = siteConfig.contact.phones[0];

  return (
    <section
      aria-label={frTypo('Demander un devis')}
      className="relative overflow-hidden py-16 md:py-24 border-t border-[#C9A24B]/25"
      style={{
        background: 'linear-gradient(135deg, #14110F 0%, #1F1A17 55%, #5E1620 100%)',
        color: 'var(--rf-cream)',
      }}
    >
      <div className="rf-container relative z-10 text-center max-w-3xl mx-auto">
        <p className="rf-eyebrow-dark mb-3">{frTypo('Parlons de votre événement')}</p>
        <h2
          className="font-serif-rf font-bold text-[#FAF5EC] mb-4"
          style={{ fontSize: 'var(--rf-fs-h2)' }}
        >
          {frTypo(title)}
        </h2>
        <GoldDivider align="center" />
        <p className="text-base md:text-lg text-[#FAF5EC]/85 mb-8 leading-relaxed">
          {frTypo(text)}
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
          <a
            href="/devis"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/devis');
            }}
            className="rf-btn rf-btn-primary px-7 py-3.5 text-sm md:text-base w-full sm:w-auto"
          >
            {frTypo('Demander un devis')}
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </a>

          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'cta_band' })}
            className="rf-btn rf-btn-whatsapp px-6 py-3.5 text-sm md:text-base w-full sm:w-auto"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
            {frTypo('Discuter sur WhatsApp')}
          </a>

          {primaryPhone && (
            <a
              href={`tel:${primaryPhone.e164}`}
              onClick={() => trackEvent('call_click', { location: 'cta_band' })}
              className="rf-btn rf-btn-secondary-dark px-6 py-3.5 text-sm md:text-base w-full sm:w-auto"
            >
              <Phone className="w-4 h-4" strokeWidth={1.75} />
              {frTypo(`Appeler (${primaryPhone.display})`)}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
