import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Check,
  CheckCircle2,
  AlertCircle,
  Edit3,
  Plus,
  X,
} from 'lucide-react';
import {
  siteConfig,
  allDishes,
  formulesData,
  addonsData,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  validateCameroonPhone,
  validateEmail,
  generateQuoteRef,
  trackEvent,
} from '../utils/rf';
import {
  SOURCE_IMAGES,
  SubpageHeroBanner,
  HopButton,
} from '../components/SourceInteractive';
import { useLang } from '../i18n/LanguageContext';

export interface SubmittedQuoteData {
  ref: string;
  submittedAt: string;
  eventType: 'prive' | 'pro' | 'asso';
  subType: string;
  formuleId: string;
  date: string;
  flexibleDate: boolean;
  guests: number;
  city: string;
  venueStatus: 'has-venue' | 'seeking-venue';
  cuisineChoice: string;
  services: string[];
  dishes: string[];
  dietary: string;
  budgetRange: string;
  message: string;
  name: string;
  phone: string;
  email: string;
  contactPreference: 'WhatsApp' | 'Appel' | 'E-mail';
  bestTime: string;
}

const SUBTYPES_BY_TYPE: Record<'prive' | 'pro' | 'asso', string[]> = {
  prive: [
    'Mariage',
    'Anniversaire',
    'Baptême',
    'Communion',
    'Repas en famille',
    'Autre',
  ],
  pro: [
    'Séminaire',
    'Lancement de produit',
    "Cocktail d'entreprise",
    'Gala',
    'Arbre de Noël',
    'Autre',
  ],
  asso: ['Banquet', "Fête de fin d'année", 'Réception officielle', 'Autre'],
};

const EVENT_TYPE_LABELS: Record<'prive' | 'pro' | 'asso', string> = {
  prive: 'Privé',
  pro: 'Professionnel',
  asso: 'Associatif / public',
};

const SERVICE_OPTIONS = [
  'Repas',
  'Cocktail',
  'Livraison',
  'Service sur place',
  'Location de matériel',
];

const CUISINE_OPTIONS = [
  'Camerounaise',
  'Africaine',
  'Européenne',
  'Un mélange',
];

const WIZARD_STORAGE_KEY = 'rf_devis_draft_v2';

/* ============================================================================
   CONTACT PAGE (/contact) — Matches /tmp/teg/contact.html customized for Royal Flavour
   ============================================================================ */
export const ContactPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const { t } = useLang();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const primaryPhone = siteConfig.contact.phones[0];
  const secondaryPhone = siteConfig.contact.phones[1];

  const inputClass =
    'w-full border border-border bg-surface px-4 py-3 font-body text-[16px] text-text-dark outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40 sm:text-[14px] mt-1';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (String(fd.get('_gotcha') || '').trim() !== '') return;

    setStatus('submitting');
    setTimeout(() => {
      form.reset();
      setStatus('success');
    }, 300);
  };

  return (
    <div>
      <SubpageHeroBanner
        title={t('Contactez-nous!', 'Contact Us!')}
        bgImage={SOURCE_IMAGES.contactHero}
      />

      <main>
        <section className="bg-background py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232">
            {/* 3 Contact Info Cards matching /contact */}
            <div className="grid gap-6 md:grid-cols-3 md:gap-8">
              <article className="flex flex-col items-center border border-border bg-surface p-6 text-center sm:p-8">
                <MapPin className="size-8 text-brand" aria-hidden="true" />
                <h2 className="mt-4 font-sans text-[20px] font-semibold text-brand">
                  {t('Zone d’intervention', 'Service Area')}
                </h2>
                <div className="mt-2 space-y-1 font-body text-[14px] leading-[22.4px] text-text-dark">
                  <p>
                    {t(
                      'Cameroun · Réceptions de 10 à 1 000 invités',
                      'Cameroon · Events from 10 to 1,000 guests'
                    )}
                  </p>
                  <p>
                    {t(
                      'Livraison, service sur place & location de matériel',
                      'Delivery, on-site staff & equipment rental'
                    )}
                  </p>
                </div>
              </article>

              <article className="flex flex-col items-center border border-border bg-surface p-6 text-center sm:p-8">
                <Mail className="size-8 text-brand" aria-hidden="true" />
                <h2 className="mt-4 font-sans text-[20px] font-semibold text-brand">
                  {t('Contact & Devis', 'Contact & Quotes')}
                </h2>
                <div className="mt-2 space-y-2 font-body text-[14px] leading-[22.4px] text-text-dark">
                  <p>
                    {t(
                      'Pour nous contacter veuillez utiliser le formulaire ci-dessous ou notre assistant devis',
                      'Reach out using the form below or our interactive event quote wizard'
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/devis')}
                    className="text-brand font-semibold underline hover:text-gold cursor-pointer"
                  >
                    {t('Ouvrir l’assistant de devis →', 'Open the quote wizard →')}
                  </button>
                </div>
              </article>

              <article className="flex flex-col items-center border border-border bg-surface p-6 text-center sm:p-8">
                <Phone className="size-8 text-brand" aria-hidden="true" />
                <h2 className="mt-4 font-sans text-[20px] font-semibold text-brand">
                  {t('Téléphone & WhatsApp', 'Phone & WhatsApp')}
                </h2>
                <div className="mt-2 space-y-1.5 font-body text-[14px] leading-[22.4px] text-text-dark">
                  {primaryPhone && (
                    <a
                      href={`tel:${primaryPhone.e164}`}
                      onClick={() => trackEvent('call_click', { location: 'contact_card_1' })}
                      className="block hover:underline font-medium"
                    >
                      {primaryPhone.display}
                    </a>
                  )}
                  {secondaryPhone && (
                    <a
                      href={`tel:${secondaryPhone.e164}`}
                      onClick={() => trackEvent('call_click', { location: 'contact_card_2' })}
                      className="block hover:underline font-medium"
                    >
                      {secondaryPhone.display}
                    </a>
                  )}
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'contact_card' })}
                    className="inline-flex items-center gap-1.5 text-brand font-semibold hover:underline pt-1"
                  >
                    <MessageCircle className="size-4" />
                    {t('Discuter sur WhatsApp', 'Chat on WhatsApp')}
                  </a>
                </div>
              </article>
            </div>

            {/* Formulaire de contact */}
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-12 max-w-[760px] border border-border bg-surface p-5 sm:mt-16 sm:p-8"
            >
              <h2 className="section-title text-center text-[32px]">
                {t('Formulaire de contact', 'Contact Form')}
              </h2>
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="mt-6 grid gap-4">
                <label className="block">
                  <span className="font-body text-[13px] text-text-dark">
                    {t('Prénom - Nom *', 'Full Name *')}
                  </span>
                  <input name="name" required className={inputClass} />
                </label>

                <label className="block">
                  <span className="font-body text-[13px] text-text-dark">
                    {t('Email *', 'Email *')}
                  </span>
                  <input type="email" name="email" required className={inputClass} />
                </label>

                <label className="block">
                  <span className="font-body text-[13px] text-text-dark">
                    {t('Téléphone *', 'Phone *')}
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Ex. +237 695 51 15 34"
                    className={inputClass}
                  />
                </label>

                <label className="block">
                  <span className="font-body text-[13px] text-text-dark">
                    {t('Message', 'Message')}
                  </span>
                  <textarea
                    name="message"
                    rows={6}
                    className={`${inputClass} resize-y`}
                  />
                </label>
              </div>

              <div className="mt-6 text-center">
                <HopButton
                  type="submit"
                  disabled={status === 'submitting'}
                  text={
                    status === 'submitting'
                      ? t('Envoi...', 'Sending...')
                      : t('Envoyer', 'Send')
                  }
                />
              </div>

              {status === 'success' && (
                <p
                  role="status"
                  className="mt-4 text-center font-body text-[14px] text-brand font-semibold"
                >
                  {t(
                    'Merci ! Votre message a bien été envoyé, nous vous répondrons rapidement.',
                    'Thank you! Your message has been sent and we will reply shortly.'
                  )}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};

/* ============================================================================
   5-STEP QUOTE WIZARD (/devis)
   ============================================================================ */
export const DevisWizardPage: React.FC<{
  queryParams: URLSearchParams;
  selectedDishes: string[];
  onToggleDish: (id: string) => void;
  onNavigate: (path: string) => void;
  onQuoteSubmitted: (quote: SubmittedQuoteData) => void;
}> = ({
  queryParams,
  selectedDishes,
  onToggleDish,
  onNavigate,
  onQuoteSubmitted,
}) => {
  const tomorrowStr = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  })();

  const [step, setStep] = useState<number>(1);
  const [honeypot, setHoneypot] = useState<string>('');
  const [eventType, setEventType] = useState<'prive' | 'pro' | 'asso'>('prive');
  const [subType, setSubType] = useState<string>('Mariage');
  const [formuleId, setFormuleId] = useState<string>('');
  const [date, setDate] = useState<string>(tomorrowStr);
  const [flexibleDate, setFlexibleDate] = useState<boolean>(false);
  const [guests, setGuests] = useState<number>(100);
  const [city, setCity] = useState<string>('');
  const [venueStatus, setVenueStatus] = useState<'has-venue' | 'seeking-venue'>('has-venue');
  const [cuisineChoice, setCuisineChoice] = useState<string>('Un mélange');
  const [services, setServices] = useState<string[]>(['Repas', 'Service sur place']);
  const [dietary, setDietary] = useState<string>('');
  const [budgetRange] = useState<string>('À discuter ensemble');
  const [message, setMessage] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [contactPreference, setContactPreference] = useState<'WhatsApp' | 'Appel' | 'E-mail'>('WhatsApp');
  const [bestTime] = useState<string>('En journée');
  const [consent, setConsent] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showDishPicker, setShowDishPicker] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(WIZARD_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.eventType) setEventType(parsed.eventType);
        if (parsed.subType) setSubType(parsed.subType);
        if (parsed.formuleId) setFormuleId(parsed.formuleId);
        if (parsed.date) setDate(parsed.date);
        if (typeof parsed.flexibleDate === 'boolean') setFlexibleDate(parsed.flexibleDate);
        if (parsed.guests) setGuests(parsed.guests);
        if (parsed.city) setCity(parsed.city);
        if (parsed.venueStatus) setVenueStatus(parsed.venueStatus);
        if (parsed.cuisineChoice) setCuisineChoice(parsed.cuisineChoice);
        if (Array.isArray(parsed.services)) setServices(parsed.services);
        if (parsed.dietary) setDietary(parsed.dietary);
        if (parsed.message) setMessage(parsed.message);
        if (parsed.name) setName(parsed.name);
        if (parsed.phone) setPhone(parsed.phone);
        if (parsed.email) setEmail(parsed.email);
      }
    } catch {
      // ignore
    }

    const qType = queryParams.get('type');
    if (qType === 'prive' || qType === 'pro' || qType === 'asso') {
      setEventType(qType);
      setSubType(SUBTYPES_BY_TYPE[qType][0]);
    }
    const qFormule = queryParams.get('formule');
    if (qFormule) setFormuleId(qFormule);
    trackEvent('quote_start');
  }, [queryParams]);

  useEffect(() => {
    try {
      sessionStorage.setItem(
        WIZARD_STORAGE_KEY,
        JSON.stringify({
          eventType,
          subType,
          formuleId,
          date,
          flexibleDate,
          guests,
          city,
          venueStatus,
          cuisineChoice,
          services,
          dietary,
          message,
          name,
          phone,
          email,
        })
      );
    } catch {
      // ignore
    }
  }, [
    eventType,
    subType,
    formuleId,
    date,
    flexibleDate,
    guests,
    city,
    venueStatus,
    cuisineChoice,
    services,
    dietary,
    message,
    name,
    phone,
    email,
  ]);

  const { t } = useLang();

  const stepTitles = [
    t('Votre événement', 'Your Event'),
    t('Date & invités', 'Date & Guests'),
    t('Vos envies', 'Menu & Services'),
    t('Détails', 'Extra Details'),
    t('Vos coordonnées', 'Contact Info'),
  ];

  const validateCurrentStep = (targetStep = step): boolean => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 1 && !subType) {
      nextErrors.subType = 'Ce champ est obligatoire.';
    } else if (targetStep === 2) {
      if (!date && !flexibleDate) nextErrors.date = 'Ce champ est obligatoire.';
      if (!guests || guests < siteConfig.capacity.min || guests > siteConfig.capacity.max) {
        nextErrors.guests = `Nombre d'invités entre ${siteConfig.capacity.min} et ${siteConfig.capacity.max}.`;
      }
      if (!city.trim()) nextErrors.city = 'Ce champ est obligatoire.';
    } else if (targetStep === 3 && services.length === 0) {
      nextErrors.services = 'Sélectionnez au moins une prestation.';
    } else if (targetStep === 5) {
      if (!name.trim()) nextErrors.name = 'Ce champ est obligatoire.';
      const phoneCheck = validateCameroonPhone(phone);
      if (!phone.trim()) nextErrors.phone = 'Ce champ est obligatoire.';
      else if (!phoneCheck.valid) nextErrors.phone = 'Entrez un numéro valide (ex. 6 95 51 15 34).';
      if (email.trim() && !validateEmail(email)) nextErrors.email = 'Entrez une adresse e-mail valide.';
      if (!consent) nextErrors.consent = 'Merci de cocher la case pour continuer.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateCurrentStep(step)) return;
    setStep((s) => Math.min(5, s + 1));
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  const toggleService = (srv: string) => {
    setServices((prev) =>
      prev.includes(srv) ? prev.filter((item) => item !== srv) : [...prev, srv]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') return;
    if (!validateCurrentStep(5)) return;

    const phoneCheck = validateCameroonPhone(phone);
    const ref = generateQuoteRef();
    const quotePayload: SubmittedQuoteData = {
      ref,
      submittedAt: new Date().toISOString(),
      eventType,
      subType,
      formuleId,
      date: flexibleDate ? `${date} (date flexible)` : date,
      flexibleDate,
      guests,
      city: city.trim(),
      venueStatus,
      cuisineChoice,
      services,
      dishes: selectedDishes,
      dietary: dietary.trim(),
      budgetRange,
      message: message.trim(),
      name: name.trim(),
      phone: phoneCheck.e164 || phone.trim(),
      email: email.trim(),
      contactPreference,
      bestTime,
    };

    try {
      sessionStorage.removeItem(WIZARD_STORAGE_KEY);
      sessionStorage.setItem('rf_last_quote', JSON.stringify(quotePayload));
    } catch {
      // ignore
    }

    trackEvent('quote_submit', { guests: quotePayload.guests });
    onQuoteSubmitted(quotePayload);
    onNavigate(`/merci?ref=${encodeURIComponent(ref)}`);
  };

  const selectedDishObjs = selectedDishes
    .map((id) => allDishes.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const inputClass =
    'w-full border border-border bg-surface px-4 py-3 font-body text-[16px] text-text-dark outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40 sm:text-[14px] mt-1';

  return (
    <div>
      <SubpageHeroBanner
        title={t('Demander un devis', 'Request a Quote')}
        bgImage={SOURCE_IMAGES.prestations}
        subtitle={t(
          'Proposition sur mesure en 5 étapes · De 10 à 1 000 invités',
          'Tailor-made proposal in 5 steps · From 10 to 1,000 guests'
        )}
      />

      <main>
        <section className="bg-background py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232 max-w-[820px]">
            {/* Progress Header */}
            <div className="mb-6 border border-border border-t-2 border-t-gold bg-surface p-4 sm:mb-8 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-serif text-[13px] uppercase text-brand mb-3 sm:text-[15px]">
                <span aria-live="polite">
                  {t(`Étape ${step} sur 5`, `Step ${step} of 5`)} — {stepTitles[step - 1]}
                </span>
                <span className="text-gold-deep font-bold">{Math.round((step / 5) * 100)}%</span>
              </div>
              <div className="w-full h-2 bg-surface-muted overflow-hidden">
                <div
                  className="h-full bg-gold transition-all duration-300"
                  style={{ width: `${(step / 5) * 100}%` }}
                />
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-border border-t-2 border-t-gold bg-surface p-5 sm:p-8 md:p-10 space-y-6"
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="section-title text-center text-[30px] sm:text-[38px]">
                    1. Votre événement
                  </h2>

                  <div>
                    <span className="block font-body text-[13px] font-semibold text-text-dark mb-2">
                      Type d’événement *
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {(['prive', 'pro', 'asso'] as const).map((tKey) => (
                        <button
                          key={tKey}
                          type="button"
                          onClick={() => {
                            setEventType(tKey);
                            setSubType(SUBTYPES_BY_TYPE[tKey][0]);
                          }}
                          className={`p-4 border font-serif text-[15px] uppercase transition-colors cursor-pointer ${
                            eventType === tKey
                              ? 'bg-brand text-gold border-brand'
                              : 'bg-surface-muted text-text-dark border-border hover:border-gold'
                          }`}
                        >
                          {EVENT_TYPE_LABELS[tKey]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block font-body text-[13px] font-semibold text-text-dark mb-2">
                      Nature de la réception *
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SUBTYPES_BY_TYPE[eventType].map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => setSubType(sub)}
                          className={`px-4 py-2 border font-body text-[13px] transition-colors cursor-pointer ${
                            subType === sub
                              ? 'bg-brand text-gold border-brand'
                              : 'bg-surface text-text-dark border-border hover:border-gold'
                          }`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-body text-[13px] font-semibold text-text-dark">
                      Pack / Formule souhaitée (facultatif)
                      <select
                        value={formuleId}
                        onChange={(e) => setFormuleId(e.target.value)}
                        className={inputClass}
                      >
                        <option value="">À définir ensemble sur devis</option>
                        {formulesData.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name.fr}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="section-title text-center text-[30px] sm:text-[38px]">
                    2. Date &amp; invités
                  </h2>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-body text-[13px] font-semibold text-text-dark">
                        Date de l’événement *
                        <input
                          type="date"
                          min={tomorrowStr}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className={inputClass}
                        />
                      </label>
                      <label className="mt-2 inline-flex items-center gap-2 font-body text-[13px] text-text-dark cursor-pointer">
                        <input
                          type="checkbox"
                          checked={flexibleDate}
                          onChange={(e) => setFlexibleDate(e.target.checked)}
                        />
                        Ma date est flexible
                      </label>
                    </div>

                    <div>
                      <label className="block font-body text-[13px] font-semibold text-text-dark">
                        Nombre d’invités (10 à 1 000) *
                        <input
                          type="number"
                          min={10}
                          max={1000}
                          step={5}
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className={inputClass}
                        />
                      </label>
                      {errors.guests && (
                        <p className="mt-1 text-xs text-red-700">{errors.guests}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block font-body text-[13px] font-semibold text-text-dark">
                      Ville / lieu de réception *
                      <input
                        type="text"
                        placeholder="Ex. quartier, salle ou ville"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className={inputClass}
                      />
                    </label>
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-700">{errors.city}</p>
                    )}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="section-title text-center text-[30px] sm:text-[38px]">
                    3. Vos envies
                  </h2>

                  <div>
                    <span className="block font-body text-[13px] font-semibold text-text-dark mb-2">
                      Cuisine souhaitée
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {CUISINE_OPTIONS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCuisineChoice(c)}
                          className={`p-3 border font-body text-[13px] cursor-pointer ${
                            cuisineChoice === c
                              ? 'bg-brand text-gold border-brand'
                              : 'bg-surface-muted text-text-dark border-border'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block font-body text-[13px] font-semibold text-text-dark mb-2">
                      Prestations souhaitées *
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[...SERVICE_OPTIONS, ...addonsData.map((a) => a.name.fr)].map(
                        (srv) => {
                          const active = services.includes(srv);
                          return (
                            <button
                              key={srv}
                              type="button"
                              onClick={() => toggleService(srv)}
                              className={`px-4 py-2 border font-body text-[13px] inline-flex items-center gap-1.5 cursor-pointer ${
                                active
                                  ? 'bg-brand text-gold border-brand'
                                  : 'bg-surface text-text-dark border-border'
                              }`}
                            >
                              {active && <Check className="size-3.5" />}
                              {srv}
                            </button>
                          );
                        }
                      )}
                    </div>
                    {errors.services && (
                      <p className="mt-1 text-xs text-red-700">{errors.services}</p>
                    )}
                  </div>

                  {/* Selected Dishes */}
                  <div className="p-4 bg-surface-muted border border-border space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif text-[15px] text-brand">
                        Plats sélectionnés ({selectedDishObjs.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowDishPicker((p) => !p)}
                        className="min-h-[36px] text-xs font-semibold text-brand underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="size-3.5" />
                        {showDishPicker ? 'Fermer la carte' : 'Choisir des plats'}
                      </button>
                    </div>

                    {selectedDishObjs.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {selectedDishObjs.map((d) => (
                          <span
                            key={d.id}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs bg-surface border border-border text-text-dark"
                          >
                            {d.name.fr}
                            <button
                              type="button"
                              onClick={() => onToggleDish(d.id)}
                              className="text-brand hover:text-red-700 cursor-pointer"
                            >
                              <X className="size-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}

                    {showDishPicker && (
                      <div className="pt-2 border-t border-border max-h-52 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {allDishes.map((d) => {
                          const chosen = selectedDishes.includes(d.id);
                          return (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => onToggleDish(d.id)}
                              className={`px-3 py-1.5 text-xs text-left flex justify-between border cursor-pointer ${
                                chosen
                                  ? 'bg-brand text-gold border-brand'
                                  : 'bg-surface text-text-dark border-border'
                              }`}
                            >
                              <span>{d.name.fr}</span>
                              <span>{chosen ? '✓' : '+'}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="section-title text-center text-[30px] sm:text-[38px]">
                    4. Détails &amp; Précisions
                  </h2>
                  <div>
                    <label className="block font-body text-[13px] font-semibold text-text-dark">
                      Allergies ou régimes particuliers (facultatif)
                      <input
                        type="text"
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        className={inputClass}
                      />
                    </label>
                  </div>
                  <div>
                    <label className="block font-body text-[13px] font-semibold text-text-dark">
                      Précisions sur votre événement (facultatif)
                      <textarea
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Horaires souhaités, style de service, besoins en matériel…"
                        className={inputClass}
                      />
                    </label>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <h2 className="section-title text-center text-[30px] sm:text-[38px]">
                    5. Vos coordonnées
                  </h2>

                  <div className="p-4 bg-surface-muted border border-border text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <strong>Récapitulatif :</strong>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-brand underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="size-3" /> Modifier
                      </button>
                    </div>
                    <p>
                      {EVENT_TYPE_LABELS[eventType]} — {subType} · {date} · {guests} invités ·{' '}
                      {city}
                    </p>
                    <p>
                      Cuisine : {cuisineChoice} · Prestations : {services.join(', ')}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="font-body text-[13px] font-semibold text-text-dark">
                        Nom complet *
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={inputClass}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                      )}
                    </label>

                    <label className="block">
                      <span className="font-body text-[13px] font-semibold text-text-dark">
                        Téléphone *
                      </span>
                      <input
                        type="tel"
                        placeholder="Ex. 6 95 51 15 34"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={inputClass}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="font-body text-[13px] font-semibold text-text-dark">
                        E-mail (recommandé)
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputClass}
                      />
                    </label>

                    <label className="block">
                      <span className="font-body text-[13px] font-semibold text-text-dark">
                        Contact préféré
                      </span>
                      <select
                        value={contactPreference}
                        onChange={(e) =>
                          setContactPreference(
                            e.target.value as 'WhatsApp' | 'Appel' | 'E-mail'
                          )
                        }
                        className={inputClass}
                      >
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Appel">Appel</option>
                        <option value="E-mail">E-mail</option>
                      </select>
                    </label>
                  </div>

                  <label className="flex items-start gap-2.5 font-body text-[13px] text-text-dark cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1"
                    />
                    <span>
                      J’accepte que mes informations soient utilisées pour répondre à ma demande de
                      devis.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="size-3.5" />
                      {errors.consent}
                    </p>
                  )}
                </div>
              )}

              <div className="pt-6 border-t border-border flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                {step > 1 ? (
                  <HopButton
                    text={t('Précédent', 'Previous')}
                    onClick={handlePrev}
                    className="w-full sm:w-auto"
                  />
                ) : (
                  <div className="hidden sm:block" />
                )}

                {step < 5 ? (
                  <HopButton
                    text={t('Suivant', 'Next')}
                    onClick={handleNext}
                    className="w-full sm:w-auto"
                  />
                ) : (
                  <HopButton
                    type="submit"
                    text={t('Envoyer ma demande', 'Submit quote request')}
                    className="w-full sm:w-auto"
                  />
                )}
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};

/* ============================================================================
   MERCI PAGE (/merci)
   ============================================================================ */
export const MerciPage: React.FC<{
  queryParams: URLSearchParams;
  lastQuote: SubmittedQuoteData | null;
  onNavigate: (path: string) => void;
}> = ({ queryParams, lastQuote, onNavigate }) => {
  const { t } = useLang();
  const refFromUrl = queryParams.get('ref') || lastQuote?.ref || 'RF-2026-CONF';

  const whatsappRecapMessage = lastQuote
    ? WHATSAPP_MESSAGES.quoteRecap({
        type: EVENT_TYPE_LABELS[lastQuote.eventType],
        subType: lastQuote.subType,
        date: lastQuote.date,
        guests: lastQuote.guests,
        lieu: lastQuote.city,
        prestations: `${lastQuote.cuisineChoice} (${lastQuote.services.join(', ')})`,
        ref: lastQuote.ref,
      })
    : WHATSAPP_MESSAGES.quoteRecap({
        type: 'Réception',
        subType: 'Sur mesure',
        date: 'À confirmer',
        guests: 'À confirmer',
        lieu: 'Cameroun',
        prestations: 'Devis traiteur',
        ref: refFromUrl,
      });

  return (
    <div>
      <SubpageHeroBanner
        title={t('Merci !', 'Thank You!')}
        bgImage={SOURCE_IMAGES.prestations}
      />

      <main>
        <section className="bg-background py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232 max-w-[680px]">
            <div className="border border-border border-t-2 border-t-gold bg-surface p-5 sm:p-8 text-center space-y-5">
              <CheckCircle2 className="size-12 text-brand mx-auto" />
              <h2 className="section-title text-[30px] sm:text-[42px]">
                {t('Votre demande est bien reçue !', 'Your quote request has been received!')}
              </h2>
              <p className="font-body text-[14px] text-text-dark flex flex-wrap items-center justify-center gap-2">
                <span>{t('Votre référence :', 'Your reference:')}</span>
                <strong className="px-2.5 py-1 bg-brand text-gold font-mono break-all">
                  {refFromUrl}
                </strong>
              </p>
              <p className="font-body text-[14px] text-text-dark">
                {t(
                  'Pour accélérer le traitement de votre devis, poursuivez directement la conversation avec notre équipe sur WhatsApp :',
                  'To speed up your quote, continue the conversation directly with our team on WhatsApp:'
                )}
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <HopButton
                  text={t('Continuer sur WhatsApp', 'Continue on WhatsApp')}
                  href={buildWhatsAppUrl(whatsappRecapMessage)}
                />
                <HopButton
                  text={t("Retour à l'accueil", 'Back to home')}
                  href="/"
                  onClick={() => onNavigate('/')}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
