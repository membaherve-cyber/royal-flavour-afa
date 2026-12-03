import rawSiteConfig from '../../site.config.json';
import rawMenus from '../data/menus.json';
import rawFormules from '../data/formules.json';
import rawEvents from '../data/events.json';
import rawFaq from '../data/faq.json';
import rawTestimonials from '../data/testimonials.json';
import rawGallery from '../data/gallery.json';
import rawAddons from '../data/addons.json';

export interface LocalizedText {
  fr: string;
  en?: string;
}

export interface DishItem {
  id: string;
  course: string;
  name: LocalizedText;
  description: LocalizedText;
  tags: string[];
  image: string;
  placeholder: boolean;
  validated: boolean;
}

export interface CuisineGroup {
  id: string;
  title: LocalizedText;
  intro: LocalizedText;
  items: DishItem[];
}

export interface FormuleItem {
  id: string;
  name: LocalizedText;
  tagline: LocalizedText;
  includes: LocalizedText[];
  idealFor: LocalizedText[];
  image: string;
  placeholder: boolean;
  validated: boolean;
}

export interface EventUniverse {
  id: 'prive' | 'pro' | 'asso';
  slug: string;
  cardTitle: LocalizedText;
  cardText: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  helperText: LocalizedText;
  ctaLabel: LocalizedText;
  subtypes: { id: string; label: LocalizedText }[];
  handles: LocalizedText[];
  suggestedFormules: string[];
  image: string;
  placeholder: boolean;
}

export interface FaqItem {
  id: string;
  category: LocalizedText;
  q: LocalizedText;
  a: LocalizedText;
  requiresPaymentModule?: boolean;
  validated: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  author: string;
  eventType: LocalizedText;
  date?: string;
  photo?: string;
  consent: boolean;
}

export interface GalleryItem {
  id: string;
  category: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  width: number;
  height: number;
  placeholder: boolean;
}

export interface AddonItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  offered: boolean;
  image: string;
}

// Resolve feature flags based on actual data availability (TECH §8.1)
const consentedTestimonials = (rawTestimonials.testimonials as TestimonialItem[]).filter(
  (t) => t && t.consent === true && t.quote?.fr
);

const hasAddress = Boolean(
  rawSiteConfig.contact.address.street.trim() ||
    rawSiteConfig.contact.address.city.trim() ||
    rawSiteConfig.contact.address.mapEmbedUrl.trim() ||
    (rawSiteConfig.contact.address.lat !== null && rawSiteConfig.contact.address.lng !== null)
);

const realGalleryItems = (rawGallery.items as GalleryItem[]).filter(
  (g) => g && g.placeholder === false && g.src.trim() !== ''
);

export const siteConfig = {
  ...rawSiteConfig,
  features: {
    ...rawSiteConfig.features,
    testimonials: rawSiteConfig.features.testimonials && consentedTestimonials.length > 0,
    map: rawSiteConfig.features.map && hasAddress,
  },
};

export const menusData = {
  courses: rawMenus.courses as string[],
  courseLabels: rawMenus.courseLabels as Record<string, LocalizedText>,
  cuisines: rawMenus.cuisines as CuisineGroup[],
};

export const allDishes: (DishItem & { cuisineId: string; cuisineTitle: string })[] =
  menusData.cuisines.flatMap((c) =>
    c.items.map((item) => ({
      ...item,
      cuisineId: c.id,
      cuisineTitle: c.title.fr,
    }))
  );

export const formulesData = rawFormules.formules as FormuleItem[];
export const eventsData = rawEvents.events as EventUniverse[];
export const testimonialsData = consentedTestimonials;
export const galleryData = {
  categories: rawGallery.categories as string[],
  items: rawGallery.items as GalleryItem[],
  realItems: realGalleryItems,
  hasRealPhotos: realGalleryItems.length > 0,
};
export const addonsData = (rawAddons.addons as AddonItem[]).filter((a) => a.offered === true);

export const faqData: FaqItem[] = (rawFaq.faq as FaqItem[]).filter((f) => {
  if (f.requiresPaymentModule && siteConfig.payments.mode === 'off') {
    return false;
  }
  return true;
});

/**
 * French typographic formatter (MASTER_PROMPT §5.1):
 * Inserts non-breaking spaces (\u00A0) before : ; ? ! and inside « ... »
 */
export function frTypo(input: string): string {
  if (!input) return '';
  return input
    .replace(/«\s*/g, '«\u00A0')
    .replace(/\s*»/g, '\u00A0»')
    .replace(/\s+([:;?!])/g, '\u00A0$1');
}

/**
 * Build WhatsApp deep link (TECH §9.4 & CP §14.3)
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = (siteConfig.contact.whatsapp.number || '237677915800').replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  // Use direct api.whatsapp.com to prevent adblockers or corporate filters from blocking wa.me redirects
  return `https://api.whatsapp.com/send/?phone=${digits}&text=${encoded}`;
}

export const WHATSAPP_MESSAGES = {
  general: 'Bonjour Royal Flavour by AFA 👋 Je souhaite des informations sur vos services de traiteur.',
  dish: (dishName: string) =>
    `Bonjour Royal Flavour by AFA 👋 Je suis intéressé(e) par : ${dishName}. Pouvez-vous me proposer un devis ?`,
  formule: (formuleName: string) =>
    `Bonjour Royal Flavour by AFA 👋 Je souhaite un devis pour la ${formuleName}.`,
  quoteRecap: (params: {
    type: string;
    subType: string;
    date: string;
    guests: number | string;
    lieu: string;
    prestations: string;
    ref: string;
  }) =>
    [
      'Bonjour Royal Flavour by AFA 👋',
      'Je souhaite un devis.',
      `• Événement : ${params.type} – ${params.subType}`,
      `• Date : ${params.date}`,
      `• Invités : ${params.guests}`,
      `• Lieu : ${params.lieu}`,
      `• Prestations : ${params.prestations}`,
      `• Référence : ${params.ref}`,
      'Merci de me recontacter.',
    ].join('\n'),
};

/**
 * Validate and normalize Cameroon phone numbers (TECH §9.3)
 * Accepts 6XXXXXXXX, 2376XXXXXXXX, +2376XXXXXXXX
 */
export function validateCameroonPhone(raw: string): { valid: boolean; e164: string } {
  const cleaned = raw.replace(/[\s.\-()]/g, '');
  const match = /^(?:\+?237)?(6\d{8})$/.exec(cleaned);
  if (!match) {
    return { valid: false, e164: '' };
  }
  return { valid: true, e164: `+237${match[1]}` };
}

export function validateEmail(raw: string): boolean {
  if (!raw.trim()) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

/**
 * Generate quote reference RF-YYYYMMDD-XXXX (TECH §10.4)
 */
export function generateQuoteRef(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `RF-${yyyy}${mm}${dd}-${suffix}`;
}

/**
 * SEO metadata per route (CP §13)
 */
export const SEO_META: Record<string, { title: string; description: string; noindex?: boolean }> = {
  '/': {
    title: 'Royal Flavour by AFA – Traiteur & événementiel au Cameroun',
    description:
      "Traiteur pour mariages, cérémonies et événements d'entreprise. Cuisine camerounaise, africaine et européenne, de 10 à 1 000 invités. Devis sur demande.",
  },
  '/prestations': {
    title: 'Packs & prestations traiteur mariage & réception | Royal Flavour by AFA',
    description:
      'Simplifiez-vous l’organisation de vos événements : packs clé en main, repas au buffet, service à table, cocktails et location de matériel sur devis.',
  },
  '/specialites': {
    title: 'Spécialités camerounaises, africaines & européennes | Royal Flavour by AFA',
    description:
      'Suggestions du chef : petit-déjeuner, entrées, plats camerounais, africains et européens, accompagnements, mises en bouche et desserts.',
  },
  '/vente-a-emporter': {
    title: 'Livraison & plats à emporter | Royal Flavour by AFA',
    description:
      'Livraison de repas chauds, plateaux d’entreprise et commandes événementielles de 10 à 1 000 personnes.',
  },
  '/photos-videos': {
    title: 'Photos & vidéos de nos réceptions | Royal Flavour by AFA',
    description:
      'Découvrez en sphère 3D interactive et en grille les buffets, plats et réceptions préparés par Royal Flavour by AFA.',
  },
  '/qui-sommes-nous': {
    title: 'Qui sommes-nous : traiteur événementiel | Royal Flavour by AFA',
    description:
      'Découvrez notre concept #Service traiteur chic, nos avantages et votre chargée événementielle dédiée chez Royal Flavour by AFA.',
  },
  '/services': {
    title: 'Services traiteur & événementiel – Royal Flavour by AFA',
    description:
      'Événements privés, professionnels et associatifs : repas, cocktails, livraison, service sur place et location de matériel. Demandez votre devis.',
  },
  '/evenements-prives': {
    title: 'Traiteur mariage & fêtes privées – Royal Flavour by AFA',
    description:
      'Mariage, anniversaire, baptême, communion, repas en famille : une cuisine généreuse et un service soigné. Devis personnalisé.',
  },
  '/evenements-professionnels': {
    title: 'Traiteur séminaire & entreprise – Royal Flavour by AFA',
    description:
      "Séminaire, lancement de produit, cocktail d'entreprise, gala, arbre de Noël : repas, livraison et service sur place. Devis sur demande.",
  },
  '/evenements-associatifs': {
    title: 'Traiteur banquet & réception – Royal Flavour by AFA',
    description:
      "Banquets, fêtes de fin d'année et réceptions officielles jusqu'à 1 000 invités. Menus pour grands groupes, devis personnalisé.",
  },
  '/livraison-et-materiel': {
    title: 'Livraison, service & location de matériel – Royal Flavour',
    description:
      'Livraison de repas, service sur place et location de matériel de réception pour vos événements. Demandez un devis.',
  },
  '/menus': {
    title: 'Menus camerounais, africains & européens – Royal Flavour',
    description:
      'Découvrez nos menus : ndolé, poulet DG, riz jollof, plats européens et plus encore. Sélectionnez vos plats, recevez un devis.',
  },
  '/formules': {
    title: 'Formules traiteur : buffet, table, cocktail – Royal Flavour',
    description:
      'Buffet, service à table, cocktail, livraison entreprise ou formule clé en main : trouvez la formule adaptée à votre événement.',
  },
  '/galerie': {
    title: 'Galerie photos – Royal Flavour by AFA',
    description:
      'Plats, buffets et réceptions préparés par Royal Flavour by AFA. Inspirez-vous pour votre prochain événement.',
  },
  '/temoignages': {
    title: 'Avis & témoignages clients – Royal Flavour by AFA',
    description:
      'Découvrez les retours de nos clients après leurs événements avec Royal Flavour by AFA, traiteur & événementiel.',
  },
  '/a-propos': {
    title: 'À propos – Royal Flavour by AFA, traiteur & événementiel',
    description:
      'Découvrez Royal Flavour by AFA : une cuisine camerounaise, africaine et européenne pour des réceptions de 10 à 1 000 invités.',
  },
  '/faq': {
    title: 'Questions fréquentes – Royal Flavour by AFA',
    description:
      'Capacité, événements, menus, livraison, matériel, devis : retrouvez les réponses à vos questions sur nos services de traiteur.',
  },
  '/contact': {
    title: 'Contact & devis – Royal Flavour by AFA',
    description:
      'Contactez Royal Flavour by AFA par WhatsApp, téléphone ou formulaire. Nous répondons à chaque demande de devis.',
  },
  '/devis': {
    title: 'Demander un devis – Royal Flavour by AFA',
    description:
      'Remplissez notre formulaire en 2 minutes : date, invités, menu. Recevez une proposition sur mesure.',
  },
  '/merci': {
    title: 'Demande reçue – Royal Flavour by AFA',
    description: 'Confirmation de votre demande de devis auprès de Royal Flavour by AFA.',
    noindex: true,
  },
  '/paiement': {
    title: 'Règlement d’acompte – Royal Flavour by AFA',
    description: 'Module de règlement d’acompte Mobile Money après validation de devis.',
    noindex: true,
  },
  '/mentions-legales': {
    title: 'Mentions légales – Royal Flavour by AFA',
    description: 'Mentions légales du site Royal Flavour by AFA, traiteur & événementiel.',
  },
  '/confidentialite': {
    title: 'Politique de confidentialité – Royal Flavour by AFA',
    description: 'Politique de confidentialité et protection des données personnelles.',
  },
  '/conditions-reservation': {
    title: 'Conditions de réservation – Royal Flavour by AFA',
    description: 'Conditions de devis, de réservation, de livraison et de location de matériel.',
  },
  '/_styleguide': {
    title: 'Système de design (Styleguide) – Royal Flavour by AFA',
    description: 'Documentation interne des jetons, composants et règles d’accessibilité.',
    noindex: true,
  },
  '/404': {
    title: 'Page introuvable – Royal Flavour by AFA',
    description: "Cette page n'existe pas ou a été déplacée.",
    noindex: true,
  },
};

/**
 * Build JSON-LD structured data strictly from site.config.json (TECH §13)
 * Never includes invented addresses or fake ratings.
 */
export function buildJsonLd() {
  const sameAs = Object.values(siteConfig.social).filter((url) => Boolean(url && url.trim()));
  const base: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FoodEstablishment',
    name: siteConfig.brand.name,
    description: siteConfig.brand.tagline.fr,
    telephone: siteConfig.contact.phones[0]?.e164 || '',
    servesCuisine: ['Camerounaise', 'Africaine', 'Européenne'],
    priceRange: 'Sur devis',
  };

  if (siteConfig.contact.email.trim()) {
    base.email = siteConfig.contact.email.trim();
  }
  if (siteConfig.contact.address.city.trim() || siteConfig.contact.address.street.trim()) {
    base.address = {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.address.street || undefined,
      addressLocality: siteConfig.contact.address.city || undefined,
      addressRegion: siteConfig.contact.address.region || undefined,
      addressCountry: siteConfig.contact.address.country || 'CM',
    };
  }
  if (sameAs.length > 0) {
    base.sameAs = sameAs;
  }

  return base;
}

/**
 * Inert analytics hook (TECH §12.3)
 */
export function trackEvent(
  eventName:
    | 'quote_start'
    | 'quote_step_1'
    | 'quote_step_2'
    | 'quote_step_3'
    | 'quote_step_4'
    | 'quote_step_5'
    | 'quote_submit'
    | 'whatsapp_click'
    | 'call_click'
    | 'email_click'
    | 'menu_add'
    | 'payment_start'
    | 'payment_success',
  props?: Record<string, string | number>
) {
  if (!siteConfig.features.analytics) return;
  if (typeof window !== 'undefined' && 'plausible' in window) {
    const fn = (window as unknown as { plausible?: (e: string, o?: { props?: Record<string, string | number> }) => void }).plausible;
    fn?.(eventName, { props });
  }
}
