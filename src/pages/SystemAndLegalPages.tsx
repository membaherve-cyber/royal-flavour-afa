import React from 'react';
import {
  ArrowRight,
  MessageCircle,
  ShieldAlert,
  CheckCircle2,
  Palette,
  Layers,
} from 'lucide-react';
import {
  siteConfig,
  frTypo,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  menusData,
} from '../utils/rf';
import {
  PageHeader,
  SectionHeading,
  QuoteBadge,
  RoyalFlavourLogo,
  PlaceholderMedia,
  DishCard,
} from '../components/DesignSystem';

/* ============================================================================
   MENTIONS LÉGALES (/mentions-legales) — CP §12.1
   ============================================================================ */
export const MentionsLegalesPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const legal = siteConfig.legal;
  const phonesDisplay = siteConfig.contact.phones.map((p) => p.display).join(' · ');

  return (
    <div>
      <PageHeader
        breadcrumb="Mentions légales"
        eyebrow="Informations réglementaires"
        title="Mentions légales"
        onNavigate={onNavigate}
      />

      <section className="rf-section bg-[#FAF5EC]">
        <div className="rf-container max-w-3xl space-y-6">
          <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#14110F]/12 space-y-5 text-sm md:text-base leading-relaxed">
            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-2">
                {frTypo('Éditeur du site')}
              </h2>
              <p>
                {frTypo(
                  `${legal.companyName || '[Raison sociale — À COMPLÉTER]'} — ${
                    siteConfig.brand.name
                  }`
                )}
              </p>
              <p>{frTypo(`Forme juridique : ${legal.legalForm || '[À COMPLÉTER]'}`)}</p>
              <p>
                {frTypo(
                  `Siège : ${
                    siteConfig.contact.address.street ||
                    siteConfig.contact.address.city ||
                    '[À COMPLÉTER]'
                  }`
                )}
              </p>
              <p>{frTypo(`RCCM : ${legal.rccm || '[À COMPLÉTER]'}`)}</p>
              <p>{frTypo(`NIU : ${legal.niu || '[À COMPLÉTER]'}`)}</p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-2">
                {frTypo('Directeur de la publication')}
              </h2>
              <p>{frTypo(legal.publisher || '[À COMPLÉTER]')}</p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-2">
                {frTypo('Contact')}
              </h2>
              <p>
                {phonesDisplay} ·{' '}
                {siteConfig.contact.email || '[E-mail À COMPLÉTER]'}
              </p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-2">
                {frTypo('Hébergeur')}
              </h2>
              <p>{frTypo(legal.host || '[À COMPLÉTER]')}</p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-2">
                {frTypo('Propriété intellectuelle')}
              </h2>
              <p>
                {frTypo(
                  'Les contenus de ce site (textes, images, logos) sont protégés. Toute reproduction sans autorisation est interdite.'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   POLITIQUE DE CONFIDENTIALITÉ (/confidentialite) — CP §12.2
   ============================================================================ */
export const ConfidentialitePage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <div>
      <PageHeader
        breadcrumb="Confidentialité"
        eyebrow="Protection des données"
        title="Politique de confidentialité"
        onNavigate={onNavigate}
      />

      <section className="rf-section bg-[#FAF5EC]">
        <div className="rf-container max-w-3xl">
          <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#14110F]/12 space-y-5 text-sm md:text-base leading-relaxed">
            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Données collectées')}
              </h2>
              <p>
                {frTypo(
                  "Nom, téléphone, e-mail, détails de l'événement et message transmis via les formulaires de devis ou de contact."
                )}
              </p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Finalité')}
              </h2>
              <p>
                {frTypo(
                  'Répondre à votre demande, établir un devis personnalisé et organiser la prestation.'
                )}
              </p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Base légale')}
              </h2>
              <p>{frTypo('Votre demande de devis et votre consentement explicite.')}</p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Destinataires')}
              </h2>
              <p>
                {frTypo(
                  "Équipe Royal Flavour by AFA ; prestataires techniques d'hébergement et d'envoi d'e-mails."
                )}
              </p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Conservation')}
              </h2>
              <p>{frTypo('Durée de conservation : [durée À CONFIRMER].')}</p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Vos droits')}
              </h2>
              <p>
                {frTypo(
                  `Accès, rectification, suppression — contact : ${
                    siteConfig.contact.email || '[À COMPLÉTER]'
                  } ou ${siteConfig.contact.phones[0]?.display}.`
                )}
              </p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Cookies')}
              </h2>
              <p>
                {frTypo(
                  "Aucun cookie de suivi publicitaire n'est déposé par défaut sur ce site."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   CONDITIONS DE RÉSERVATION (/conditions-reservation) — CP §12.3
   ============================================================================ */
export const ConditionsReservationPage: React.FC<{
  onNavigate: (path: string) => void;
}> = ({ onNavigate }) => {
  return (
    <div>
      <PageHeader
        breadcrumb="Conditions de réservation"
        eyebrow="Modalités de prestation"
        title="Conditions de réservation"
        onNavigate={onNavigate}
      />

      <section className="rf-section bg-[#FAF5EC]">
        <div className="rf-container max-w-3xl">
          <div className="p-6 md:p-8 rounded-3xl bg-white border border-[#14110F]/12 space-y-5 text-sm md:text-base leading-relaxed">
            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Devis')}
              </h2>
              <p>
                {frTypo(
                  'Chaque prestation fait l’objet d’un devis personnalisé (validité [À COMPLÉTER]).'
                )}
              </p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Acompte et confirmation')}
              </h2>
              <p>
                {frTypo(
                  'Modalités de confirmation : [montant/% À COMPLÉTER] ; règlement selon les modalités indiquées sur votre proposition [À COMPLÉTER].'
                )}
              </p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo("Modification du nombre d'invités")}
              </h2>
              <p>{frTypo('Délai de modification avant la réception : [délai À COMPLÉTER].')}</p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Annulation')}
              </h2>
              <p>{frTypo("Conditions d'annulation : [conditions À COMPLÉTER].")}</p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Allergies et régimes')}
              </h2>
              <p>
                {frTypo(
                  'Toute allergie ou contrainte alimentaire doit être signalée lors de la demande de devis.'
                )}
              </p>
            </div>

            <div>
              <h2 className="font-serif-rf font-bold text-xl text-[#14110F] mb-1">
                {frTypo('Livraison, service et matériel loué')}
              </h2>
              <p>
                {frTypo(
                  'Créneaux, zones de livraison et conditions de restitution du matériel loué : [À COMPLÉTER].'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   PAIEMENT MODULE (/paiement) — Phase 6 (TECH §11)
   Ships with payments.mode = "off" by default
   ============================================================================ */
export const PaiementPage: React.FC<{
  queryParams: URLSearchParams;
  onNavigate: (path: string) => void;
}> = ({ queryParams, onNavigate }) => {
  const mode = siteConfig.payments.mode;
  const ref = queryParams.get('ref') || '';

  return (
    <div>
      <PageHeader
        breadcrumb="Règlement d'acompte"
        eyebrow=" Espace réservation"
        title="Règlement d'acompte"
        onNavigate={onNavigate}
      />

      <section className="rf-section bg-[#FAF5EC]">
        <div className="rf-container max-w-2xl">
          {mode === 'off' ? (
            <div className="p-5 sm:p-8 rounded-3xl bg-white border border-[#14110F]/12 text-center space-y-4">
              <ShieldAlert className="w-10 h-10 text-[#7A1F2B] mx-auto" />
              <h2 className="font-serif-rf font-bold text-xl sm:text-2xl text-[#14110F]">
                {frTypo('Confirmation de réservation sur devis')}
              </h2>
              <p className="text-sm md:text-base text-[#6E625A]">
                {frTypo(
                  "Le règlement d'acompte s'effectue après validation de votre devis personnalisé avec notre équipe. Contactez-nous sur WhatsApp avec votre référence de dossier."
                )}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rf-btn rf-btn-whatsapp px-6 py-3 text-sm w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" />
                  {frTypo('Discuter sur WhatsApp')}
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/devis')}
                  className="rf-btn rf-btn-primary px-6 py-3 text-sm w-full sm:w-auto"
                >
                  {frTypo('Demander un devis')}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-5 sm:p-8 rounded-3xl bg-white border border-[#C9A24B]/40 space-y-5">
              <h2 className="font-serif-rf font-bold text-2xl text-[#14110F]">
                {frTypo(`Règlement d'acompte — Réf. ${ref || 'À renseigner'}`)}
              </h2>
              <p className="text-sm text-[#6E625A]">
                {frTypo(
                  'Sélectionnez votre opérateur Mobile Money (MTN MoMo ou Orange Money) ou envoyez la preuve de règlement sur WhatsApp.'
                )}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   STYLEGUIDE PAGE (/_styleguide) — Phase 1 Task 3 Deliverable (noindex)
   ============================================================================ */
export const StyleguidePage: React.FC<{
  onNavigate: (path: string) => void;
  selectedDishes: string[];
  onToggleDish: (id: string) => void;
}> = ({ onNavigate, selectedDishes, onToggleDish }) => {
  const sampleDish = menusData.cuisines[0]?.items[0];

  const colorTokens = [
    { name: '--rf-ink', hex: '#14110F', text: '#FAF5EC', contrast: '17.3:1 vs Cream ✅' },
    { name: '--rf-ink-2', hex: '#1F1A17', text: '#FAF5EC', contrast: '15.2:1 vs Cream ✅' },
    { name: '--rf-gold', hex: '#C9A24B', text: '#14110F', contrast: '7.8:1 vs Ink ✅' },
    { name: '--rf-burgundy', hex: '#7A1F2B', text: '#FFFFFF', contrast: '10.2:1 vs White ✅' },
    { name: '--rf-cream', hex: '#FAF5EC', text: '#14110F', contrast: '17.3:1 vs Ink ✅' },
    { name: '--rf-sand', hex: '#F1E6D3', text: '#14110F', contrast: '15.4:1 vs Ink ✅' },
    { name: '--rf-whatsapp', hex: '#0F7A6C', text: '#FFFFFF', contrast: '5.2:1 vs White ✅' },
    { name: '--rf-success', hex: '#2E7D4F', text: '#FFFFFF', contrast: '5.1:1 vs White ✅' },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb="Styleguide"
        eyebrow="Phase 1 · Design System"
        title="Système de design — Royal Flavour by AFA"
        lead="Référentiel interne des jetons CSS (tokens.css), contrastes WCAG 2.1 AA mesurés, typographie et composants réutilisables."
        onNavigate={onNavigate}
      />

      <section className="rf-section bg-[#FAF5EC]">
        <div className="rf-container space-y-16">
          {/* 1. Palette & Contrastes WCAG */}
          <div>
            <SectionHeading
              eyebrow="Tokens"
              title="Palette & Contrastes vérifiés (WCAG 2.1 AA)"
              align="left"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {colorTokens.map((t) => (
                <div
                  key={t.name}
                  className="rounded-2xl overflow-hidden border border-[#14110F]/15 bg-white shadow-xs"
                >
                  <div
                    className="h-24 p-4 flex items-end justify-between font-mono text-xs font-bold"
                    style={{ backgroundColor: t.hex, color: t.text }}
                  >
                    <span>{t.name}</span>
                    <span>{t.hex}</span>
                  </div>
                  <div className="p-3.5 text-xs text-[#2B2420] font-medium">
                    {t.contrast}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Wordmarks & Badges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-[#14110F] text-[#FAF5EC] space-y-4">
              <p className="rf-eyebrow-dark">Surface sombre (--rf-ink)</p>
              <RoyalFlavourLogo variant="dark" size="lg" />
              <div className="pt-2 flex flex-wrap gap-3">
                <QuoteBadge dark />
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#14110F]/12 space-y-4">
              <p className="rf-eyebrow-light">Surface claire (--rf-white / --rf-cream)</p>
              <RoyalFlavourLogo variant="light" size="lg" />
              <div className="pt-2 flex flex-wrap gap-3">
                <QuoteBadge />
              </div>
            </div>
          </div>

          {/* 3. Boutons */}
          <div className="p-8 rounded-3xl bg-white border border-[#14110F]/12 space-y-6">
            <div className="flex items-center gap-2 text-[#7A1F2B] font-bold text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Boutons & Actions (cibles ≥ 48 px)</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" className="rf-btn rf-btn-primary px-6 py-3 text-sm">
                {frTypo('Demander un devis')}
              </button>
              <button type="button" className="rf-btn rf-btn-secondary-light px-6 py-3 text-sm">
                {frTypo('Découvrir nos menus')}
              </button>
              <button type="button" className="rf-btn rf-btn-whatsapp px-6 py-3 text-sm">
                <MessageCircle className="w-4 h-4" />
                {frTypo('Discuter sur WhatsApp')}
              </button>
            </div>
          </div>

          {/* 4. Dish Card & Placeholders */}
          {sampleDish && (
            <div>
              <SectionHeading
                eyebrow="Composants"
                title="Carte de plat & Panneau Placeholder"
                align="left"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <DishCard
                  dish={sampleDish}
                  cuisineLabel="Cuisine camerounaise"
                  isSelected={selectedDishes.includes(sampleDish.id)}
                  onToggleDish={onToggleDish}
                />
                <div className="rounded-3xl overflow-hidden border border-[#14110F]/15">
                  <PlaceholderMedia
                    aspectRatio="4/3"
                    category="Placeholder SVG"
                    subtitle="data-placeholder='true'"
                    variant="burgundy"
                  />
                </div>
                <div className="p-6 rounded-3xl bg-white border border-[#14110F]/12 space-y-3 text-xs">
                  <div className="flex items-center gap-2 font-bold text-sm text-[#14110F]">
                    <Palette className="w-4 h-4 text-[#7A1F2B]" />
                    <span>Drapeaux actifs (site.config.json)</span>
                  </div>
                  <pre className="p-3 rounded-xl bg-[#FAF5EC] overflow-x-auto font-mono text-[11px]">
                    {JSON.stringify(siteConfig.features, null, 2)}
                  </pre>
                  <div className="flex items-center gap-2 text-[#2E7D4F] font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Aucun prix affiché · 100 % Sur devis</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   404 SYSTEM PAGE (/404) — CP §19.1
   ============================================================================ */
export const NotFoundPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <section className="pt-32 pb-20 sm:pt-36 sm:pb-24 bg-[#FAF5EC]">
      <div className="rf-container max-w-2xl text-center space-y-6">
        <p className="rf-eyebrow-light">404</p>
        <h1
          className="font-serif-rf font-bold text-[#14110F]"
          style={{ fontSize: 'var(--rf-fs-h1)' }}
        >
          {frTypo('Page introuvable')}
        </h1>
        <p className="text-base md:text-lg text-[#6E625A]">
          {frTypo(
            "Cette page n'existe pas ou a été déplacée. Retournez à l'accueil ou parlez-nous de votre événement."
          )}
        </p>
        <div className="pt-2 flex flex-col sm:flex-row flex-wrap justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="rf-btn rf-btn-secondary-light px-6 py-3.5 text-sm md:text-base w-full sm:w-auto"
          >
            {frTypo("Retour à l'accueil")}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/devis')}
            className="rf-btn rf-btn-primary px-6 py-3.5 text-sm md:text-base w-full sm:w-auto"
          >
            {frTypo('Demander un devis')}
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="rf-btn rf-btn-whatsapp px-6 py-3.5 text-sm md:text-base w-full sm:w-auto"
          >
            <MessageCircle className="w-4 h-4" />
            {frTypo('Discuter sur WhatsApp')}
          </a>
        </div>
      </div>
    </section>
  );
};
