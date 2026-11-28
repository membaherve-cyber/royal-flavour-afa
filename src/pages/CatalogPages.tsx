import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Check,
  Plus,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';
import {
  siteConfig,
  menusData,
  eventsData,
  faqData,
  frTypo,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  trackEvent,
  EventUniverse,
} from '../utils/rf';
import {
  SOURCE_IMAGES,
  SubpageHeroBanner,
  TiltImage,
  HopButton,
  CardFanCarousel,
  GalleryViews,
  ParallaxImage,
  AnimatedContainer,
} from '../components/SourceInteractive';
import { useLang } from '../i18n/LanguageContext';

/* ============================================================================
   1. PRESTATIONS & PACKS PAGE (/prestations, /formules, /services)
   Matches /tmp/teg/prestations.html customized for Royal Flavour by AFA
   ============================================================================ */
export const PrestationsPage: React.FC<{
  onNavigate: (path: string) => void;
}> = ({ onNavigate }) => {
  const { t } = useLang();

  const packs = [
    {
      id: 'cle-en-main',
      title: t('Tout Compris · Clé en Main', 'All-Inclusive · Turnkey'),
      items: [
        t(
          'Mise en place et décoration complète personnalisée',
          'Full custom table setup and styling'
        ),
        t(
          'Location de la vaisselle, tables, chaises et matériel',
          'Tableware, tables, chairs, and equipment rental'
        ),
        t(
          'Service traiteur : Repas et cocktail d’accueil apéritif',
          'Full catering: Welcome cocktail reception & main dining'
        ),
        t(
          'Service Maître d’hôtel et équipe dédiée pour vos invités',
          'Dedicated maître d’hôtel and waitstaff for your guests'
        ),
      ],
    },
    {
      id: 'buffet-royal',
      title: t('Royal Chic · Mariage & Gala', 'Royal Chic · Weddings & Galas'),
      items: [
        t(
          'Cocktail d’accueil apéritif gourmand',
          'Gourmet welcome cocktail reception'
        ),
        t(
          'Menu créatif camerounais, africain et européen',
          'Creative Cameroonian, African, and European menu'
        ),
        t(
          'Service Maître d’hôtel pour prendre soin de vos invités',
          'Professional hospitality staff taking care of your guests'
        ),
        t(
          'Notre formule la plus demandée (sur devis) !',
          'Our most requested package (quote on request)!'
        ),
      ],
    },
    {
      id: 'service-table',
      title: t('Very Privé & Sur Mesure', 'Very Private & Bespoke'),
      items: [
        t(
          'Suivi personnalisé de votre réception (10 à 1 000 invités)',
          'Personalized event planning (10 to 1,000 guests)'
        ),
        t(
          'Conseils sur la composition des menus et du service',
          'Tailored guidance on menu pairing and service format'
        ),
        t(
          'Expertise, logistique et coordination jusqu’au jour J',
          'Full logistics and coordination right through event day'
        ),
      ],
    },
  ];

  const otherServices = [
    {
      title: t('Dégustations', 'Menu Tastings'),
      text: t(
        'Afin de vous aider à faire votre choix, nous organisons des dégustations sur rendez-vous pour composer le menu idéal de votre réception.',
        'To help you choose with confidence, we arrange private menu tastings by appointment before finalizing your reception menu.'
      ),
    },
    {
      title: t('Vin d’honneur & Cocktail', 'Welcome Cocktail'),
      text: t(
        'Royal Flavour by AFA prend en charge l’accueil de vos invités en leur proposant des mises en bouche raffinées et boissons fraîches.',
        'Royal Flavors by Afah welcomes your guests with refined savory canapés, bites, and chilled natural beverages.'
      ),
    },
    {
      title: t('Pièce montée – Douceurs', 'Cakes & Sweet Table'),
      text: t(
        'Nous proposons également des gâteaux, pièces sucrées, verrines gourmandes et cascades de fruits de saison pour conclure votre repas.',
        'We also offer celebration cakes, pastries, dessert verrines, and seasonal fruit displays to conclude your meal in style.'
      ),
    },
    {
      title: t('Décoration & Dressage', 'Buffet & Table Styling'),
      text: t(
        'Une mise en place soignée, élégante et chaleureuse du buffet jusqu’à la table pour captiver vos convives dès leur arrivée.',
        'Thoughtful, warm, and refined buffet and table presentation designed to impress guests from the very first glance.'
      ),
    },
    {
      title: t('Location de matériel', 'Equipment Rental'),
      text: t(
        'En cas de besoin, nous mettons à votre disposition un service complet de vaisselle, chafing dishes, tables, chaises et accessoires.',
        'We provide complete tableware, chafing dishes, tables, chairs, and banquet accessories so you have a single partner.'
      ),
    },
    {
      title: t('Livraison Entreprise', 'Corporate Delivery'),
      text: t(
        'Pour vos séminaires, lancements de produits et réunions d’équipe, nous livrons vos repas et plateaux à l’adresse et à l’heure convenues.',
        'For seminars, product launches, and team meetings, we deliver hot meals and platters right on schedule.'
      ),
    },
  ];

  return (
    <div>
      <SubpageHeroBanner
        title={t('Nos packs', 'Our Packages')}
        bgImage={SOURCE_IMAGES.gallery[0]}
        subtitle={t(
          'Prestations sur devis · De 10 à 1 000 invités',
          'Quote-based catering · From 10 to 1,000 guests'
        )}
      />

      <main>
        {/* Top Packs Grid */}
        <section className="bg-background py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232">
            <p className="mx-auto max-w-[720px] text-center font-body text-[14px] leading-[22.4px] text-text-dark">
              {t(
                'Simplifiez-vous l’organisation de vos évènements en choisissant l’une de nos formules sur mesure (toutes nos prestations sont établies sur devis personnalisé) !',
                'Simplify your event planning by choosing one of our tailor-made packages (all services are quoted on request)!'
              )}
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
              {packs.map((pack) => (
                <article
                  key={pack.id}
                  className="flex flex-col justify-between border border-border border-t-2 border-t-gold bg-surface p-5 sm:p-8 shadow-xs"
                >
                  <div>
                    <h3 className="section-title text-center text-[28px] sm:text-[32px]">
                      {pack.title}
                    </h3>
                    <ul className="mt-4 space-y-2 font-body text-[14px] leading-[22.4px] text-text-dark">
                      {pack.items.map((li, i) => (
                        <li
                          key={i}
                          className="border-b border-border/60 pb-2 last:border-0"
                        >
                          {li}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 text-center">
                    <HopButton
                      text={t('Demander un devis', 'Request a quote')}
                      href={`/devis?formule=${pack.id}`}
                      onClick={() => onNavigate(`/devis?formule=${pack.id}`)}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section (Repas servi au buffet / Repas servi à table) */}
        <section
          className="relative bg-cover bg-center bg-no-repeat py-[44px] sm:py-[56px] md:py-[90px]"
          style={{ backgroundImage: `url(${SOURCE_IMAGES.prestationsPacks})` }}
        >
          <div className="absolute inset-0 bg-background/85" />
          <div className="container-1232 relative">
            <h2 className="section-title text-center text-[38px] leading-[1.2] sm:text-[52px] md:text-[64px]">
              {t('Services', 'Services')}
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8">
              <article className="flex flex-col border border-border border-t-2 border-t-gold bg-surface p-5 sm:p-8">
                <h3 className="section-title text-center text-[28px] sm:text-[32px]">
                  {t('Repas servi au buffet', 'Buffet Dining Service')}
                </h3>
                <p className="mt-3 text-center font-body text-[14px] leading-[22.4px] text-text-dark">
                  {t(
                    'Nos prestations incluent le dressage, le nappage et la mise en valeur du buffet ainsi que le service en salle avec des maîtres d’hôtel professionnels.',
                    'Our buffet packages include full linen setup, buffet presentation, and attentive room service by professional waitstaff.'
                  )}
                </p>
                <ul className="mt-4 space-y-2 font-body text-[14px] leading-[22.4px] text-text-dark">
                  <li className="border-b border-border/60 pb-2 last:border-0">
                    {t(
                      'Buffet Royal : Assortiment d’entrées fraîches + sélection de plats chauds camerounais, africains et européens au choix',
                      'Royal Buffet: Assorted fresh starters + curated selection of hot Cameroonian, African, and European mains'
                    )}
                  </li>
                  <li className="border-b border-border/60 pb-2 last:border-0">
                    {t(
                      'Menu Enfant : Frites, poulet doré ou bouchées et crudités servis à table',
                      'Kids Menu: Crispy fries, golden chicken bites, and fresh crudités served at the table'
                    )}
                  </li>
                  <li className="border-b border-border/60 pb-2 last:border-0">
                    {t(
                      'Cocktail déjeunatoire ou dînatoire : Assortiment de mises en bouche salées et sucrées servies sur plateau',
                      'Cocktail Reception: Selection of sweet and savory finger food served on trays'
                    )}
                  </li>
                  <li className="border-b border-border/60 pb-2 last:border-0">
                    {t(
                      'Formule réception conviviale : Service en buffet avec dressage, nappage et location de matériel adaptés à votre lieu',
                      'Convivial Reception: Complete buffet setup with linens and rental equipment tailored to your venue'
                    )}
                  </li>
                </ul>
              </article>

              <article className="flex flex-col border border-border border-t-2 border-t-gold bg-surface p-6 sm:p-8">
                <h3 className="section-title text-center text-[32px]">
                  {t('Repas servi à table', 'Plated Table Service')}
                </h3>
                <p className="mt-3 text-center font-body text-[14px] leading-[22.4px] text-text-dark">
                  {t(
                    'L’élégance d’un repas servi à l’assiette ou en mini-buffet de table avec une équipe de salle dédiée tout au long de votre réception.',
                    'The elegance of plated multi-course dining or table-side mini-buffets led by a dedicated hospitality team.'
                  )}
                </p>
                <ul className="mt-4 space-y-2 font-body text-[14px] leading-[22.4px] text-text-dark">
                  <li className="border-b border-border/60 pb-2 last:border-0">
                    {t(
                      'Formule à l’assiette : Entrée dressée + plat signature au choix + accompagnements + dessert gourmand',
                      'Plated Course: Dressed starter + signature main course + sides + gourmet dessert'
                    )}
                  </li>
                  <li className="border-b border-border/60 pb-2 last:border-0">
                    {t(
                      'Formule mini-buffet à table : Entrée + assortiment de plats chauds partagés à table + farandole de desserts',
                      'Table-Side Mini-Buffet: Starter + shared assortment of hot mains at each table + dessert medley'
                    )}
                  </li>
                  <li className="border-b border-border/60 pb-2 last:border-0">
                    {t(
                      'Formule Gala & Officiel : Service synchronisé pour banquets, séminaires et réceptions jusqu’à 1 000 invités',
                      'Gala & Official Banquet: Synchronized table service for galas, seminars, and banquets up to 1,000 guests'
                    )}
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Autres prestations */}
        <section className="bg-surface-muted py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232">
            <h2 className="section-title text-center text-[36px] leading-[1.2] sm:text-[52px] md:text-[64px]">
              {t('Autres prestations', 'Additional Services')}
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
              {otherServices.map((srv) => (
                <article
                  key={srv.title}
                  className="border border-border border-t-2 border-t-gold bg-surface p-6 text-center sm:p-8"
                >
                  <h3 className="section-title text-[28px] sm:text-[32px]">{srv.title}</h3>
                  <p className="mt-3 font-body text-[14px] leading-[22.4px] text-text-dark">
                    {srv.text}
                  </p>
                </article>
              ))}
            </div>

            {/* Trois Univers d'Événements */}
            <div className="mt-12 pt-10 border-t border-border sm:mt-16 sm:pt-12">
              <h2 className="section-title text-center text-[34px] leading-[1.2] sm:text-[48px] md:text-[56px]">
                {t('Trois univers d’événements', 'Three Event Universes')}
              </h2>
              <hr className="rule-gold mt-3 mb-10" />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {eventsData.map((ev) => (
                  <article
                    key={ev.id}
                    className="border border-border border-t-2 border-t-gold bg-surface p-6 text-center flex flex-col justify-between sm:p-8"
                  >
                    <div>
                      <h3 className="section-title text-[32px]">{ev.cardTitle.fr}</h3>
                      <p className="mt-2 font-body text-[14px] leading-[22.4px] text-text-dark">
                        {ev.intro.fr}
                      </p>
                      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                        {ev.subtypes.map((s) => (
                          <span
                            key={s.id}
                            className="px-2.5 py-1 text-[12px] bg-surface-muted border border-border text-text-dark"
                          >
                            {s.label.fr}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6">
                      <HopButton
                        text={ev.ctaLabel.fr}
                        href={`/${ev.slug}`}
                        onClick={() => onNavigate(`/${ev.slug}`)}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

/* ============================================================================
   2. SPÉCIALITÉS & MENUS PAGE (/specialites & /menus)
   Matches /tmp/teg/specialites.html + interactive Royal Flavour dish selection
   ============================================================================ */
interface SpecialtyCategory {
  title: string;
  bgImage: string;
  items: { id: string; label: string }[];
}

const SPECIALTY_CATEGORIES: SpecialtyCategory[] = [
  {
    title: 'Petit-déjeuner & Pauses',
    bgImage: SOURCE_IMAGES.specPetitDej,
    items: [
      { id: 'jus-fruits', label: 'Jus de fruits naturels (ananas, bissap, gingembre, orange).' },
      { id: 'beignets-haricots', label: 'Beignets de haricots dorés (koki / bouillie).' },
      { id: 'puff-puff', label: 'Puff-puff moelleux servis tièdes.' },
      { id: 'samoussas', label: 'Mini-viennoiseries, croissants, pains au chocolat et brioches.' },
      { id: 'gateaux', label: 'Café, thé (citron, menthe), chocolat chaud et mignardises.' },
      { id: 'salade-fruits', label: 'Corbeille et brochettes de fruits frais de saison.' },
    ],
  },
  {
    title: 'Entrées',
    bgImage: SOURCE_IMAGES.specEntrees,
    items: [
      { id: 'samoussas', label: 'Samoussas croustillants au poulet, bœuf ou poisson.' },
      { id: 'nems', label: 'Nems dorés à partager et sauce maison.' },
      { id: 'verrines', label: 'Verrines salées fraîcheur (avocat-crevettes, thon doux).' },
      { id: 'salade-composee', label: 'Salade composée personnalisée & crudités du marché.' },
      { id: 'plateau-charcuterie', label: 'Plateau de charcuterie fine et condiments.' },
    ],
  },
  {
    title: 'Plats',
    bgImage: SOURCE_IMAGES.specPlats,
    items: [
      { id: 'ndole', label: 'Ndolé royal aux arachides (viande de bœuf, crevettes, poisson fumé).' },
      { id: 'poulet-dg', label: 'Poulet DG sauté aux légumes frais et plantain mûr.' },
      { id: 'eru-waterfufu', label: 'Eru traditionnel parfumé servi avec son waterfufu.' },
      { id: 'poisson-braise', label: 'Poisson braisé aux épices du pays, bâton de manioc et piment.' },
      { id: 'mbongo-tchobi', label: 'Mbongo tchobi (sauce noire épicée au poisson ou à la viande).' },
      { id: 'koki', label: 'Koki cuit à la vapeur en feuilles de bananier & plantain.' },
      { id: 'okok', label: 'Okok onctueux aux arachides et sucre ou salé.' },
      { id: 'poulet-braise', label: 'Poulet braisé mariné aux fines herbes et grillé.' },
      { id: 'porc-braise', label: 'Porc braisé tendre aux épices camerounaises.' },
      { id: 'sauce-gombo', label: 'Sauce gombo veloutée traditionnelle.' },
      { id: 'riz-jollof', label: 'Riz Jollof parfumé des grandes tablées africaines.' },
      { id: 'yassa-poulet', label: 'Poulet Yassa mariné au citron et oignons fondants.' },
      { id: 'thieboudienne', label: 'Thiéboudienne au poisson et légumes.' },
      { id: 'mafe', label: 'Mafé onctueux à la sauce d’arachide.' },
      { id: 'attieke-poisson', label: 'Attiéké fin & poisson braisé aux oignons.' },
      { id: 'egusi', label: 'Sauce Egusi riche aux graines de courge.' },
      { id: 'filet-boeuf', label: 'Filet de bœuf tendre, sauce crémeuse au poivre.' },
      { id: 'poisson-creme', label: 'Filet de poisson noble, sauce crème-citron.' },
      { id: 'poulet-roti', label: 'Poulet rôti au four aux herbes de Provence.' },
      { id: 'lasagnes', label: 'Lasagnes gratinées généreuses à la bolognaise.' },
    ],
  },
  {
    title: 'Accompagnements',
    bgImage: SOURCE_IMAGES.specAccompagnements,
    items: [
      { id: 'plantain-frit', label: 'Plantain mûr frit doré ou plantain vapeur mi-mûr.' },
      { id: 'miondo-bobolo', label: 'Miondo & bobolo (bâtons de manioc traditionnels).' },
      { id: 'igname-macabo', label: 'Igname blanche, igname jaune et macabo vapeur.' },
      { id: 'alloco', label: 'Alloco fondant et croustillant.' },
      { id: 'riz-pilaf', label: 'Riz pilaf parfumé, riz cantonnais ou riz au curry.' },
      { id: 'gratin', label: 'Gratin dauphinois fondant à la crème.' },
      { id: 'legumes-rotis', label: 'Jardinière de légumes sautés et légumes rôtis.' },
    ],
  },
  {
    title: 'Mise en bouche',
    bgImage: SOURCE_IMAGES.specMiseEnBouche,
    items: [
      { id: 'soya', label: 'Brochettes de filet de bœuf épicées (Soya).' },
      { id: 'suya', label: 'Suya grillé à la flamme aux éclats d’arachide.' },
      { id: 'verrines', label: 'Verre fraîcheur avocat-crevette & verrines apéritives.' },
      { id: 'samoussas', label: 'Mini-tartelettes, canapés douceur, pilis et mini-brochettes.' },
      { id: 'beignets-haricots', label: 'Beignets dorés et bouchées apéritives chaudes.' },
    ],
  },
  {
    title: 'Desserts & Boissons',
    bgImage: SOURCE_IMAGES.specDesserts,
    items: [
      { id: 'verrines-sucrees', label: 'Verrines mangue-citron vert-coco et fruits exotiques.' },
      { id: 'salade-fruits', label: 'Cascade et plateau de fruits frais de saison (ananas, pastèque, mangue).' },
      { id: 'gateaux', label: 'Gâteaux d’événement, pièces sucrées et mini-pâtisseries.' },
      { id: 'puff-puff', label: 'Beignets sucrés et douceurs maison.' },
      { id: 'bissap', label: 'Jus de bissap frais à l’hibiscus.' },
      { id: 'gingembre', label: 'Jus de gingembre tonique bien frais.' },
    ],
  },
];

export const MenusPage: React.FC<{
  onNavigate: (path: string) => void;
  selectedDishes: string[];
  onToggleDish: (id: string) => void;
}> = ({ onNavigate, selectedDishes, onToggleDish }) => {
  const { t } = useLang();
  const [activeCuisine, setActiveCuisine] = useState<string>('all');

  const filteredCuisines =
    activeCuisine === 'all'
      ? menusData.cuisines
      : menusData.cuisines.filter((c) => c.id === activeCuisine);

  return (
    <div>
      <SubpageHeroBanner
        title={t('Spécialités', 'Specialties & Menus')}
        bgImage={SOURCE_IMAGES.specHero}
        subtitle={t(
          'Cuisine camerounaise, africaine et européenne · Sur devis',
          'Cameroonian, African & European Cuisine · Quote on Request'
        )}
      />

      <main>
        {/* 1. Exact 6-Card Course Grid from /specialites */}
        <section className="bg-surface-muted py-[56px] md:py-[90px]">
          <div className="container-1232">
            <h2 className="section-title text-center text-[32px] leading-[1.25]">
              {t('Suggestions du chef', "Chef's Suggestions")}
            </h2>
            <p className="mx-auto mt-4 max-w-[720px] text-center font-body text-[14px] leading-[22.4px] text-text-dark">
              {t(
                'Notre chef cuisinier saura surprendre vos invités avec ses créations camerounaises, africaines et européennes. Cliquez sur un plat pour l’ajouter à votre demande de devis.',
                'Our chef delights your guests with authentic Cameroonian, African, and European creations. Click any dish to add it to your custom quote request.'
              )}
            </p>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {SPECIALTY_CATEGORIES.map((cat) => (
                <article
                  key={cat.title}
                  className="overflow-hidden border border-border bg-surface shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="relative flex min-h-[180px] items-center justify-center bg-cover bg-center bg-no-repeat px-4 text-center"
                      style={{ backgroundImage: `url(${cat.bgImage})` }}
                    >
                      <div className="absolute inset-0 bg-overlay/60" />
                      <h2 className="section-title-light relative text-[40px] sm:text-[48px]">
                        {cat.title}
                      </h2>
                    </div>

                    <ul className="space-y-2.5 p-5 font-body text-[13.5px] leading-[22px] text-text-dark sm:p-8 sm:text-[14px]">
                      {cat.items.map((item, idx) => {
                        const selected = selectedDishes.includes(item.id);
                        return (
                          <li
                            key={`${item.id}-${idx}`}
                            className="flex items-start justify-between gap-3 border-b border-border/60 pb-2.5 last:border-0"
                          >
                            <span className="min-w-0 flex-1">{item.label}</span>
                            <button
                              type="button"
                              onClick={() => {
                                onToggleDish(item.id);
                                if (!selected) trackEvent('menu_add', { dish: item.id });
                              }}
                              title={
                                selected
                                  ? 'Retirer de ma demande'
                                  : 'Ajouter à ma demande de devis'
                              }
                              className={`shrink-0 whitespace-nowrap min-h-[34px] px-2.5 py-1 text-[11px] font-sans font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-brand text-gold border-brand'
                                  : 'bg-surface-muted text-brand border-border hover:border-gold'
                              }`}
                            >
                              {selected ? '✓ Ajouté' : '+ Devis'}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Interactive Filter by Royal Flavour Cuisines (Camerounaise, Africaine, Européenne) */}
        <section className="bg-background py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232">
            <h2 className="section-title text-center text-[36px] leading-[1.2] sm:text-[52px] md:text-[64px]">
              Nos trois univers culinaires
            </h2>
            <hr className="rule-gold mt-4" />
            <p className="mx-auto mt-4 max-w-[720px] text-center font-body text-[14px] leading-[22.4px] text-text-dark">
              Chaque réception est unique : composez votre menu sur devis en associant nos
              spécialités camerounaises, africaines et européennes.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCuisine('all')}
                className={`min-h-[42px] px-3.5 py-2 font-serif text-[12px] uppercase tracking-wider border transition-colors cursor-pointer sm:px-5 sm:py-2.5 sm:text-[13px] ${
                  activeCuisine === 'all'
                    ? 'bg-brand text-gold border-brand'
                    : 'bg-surface text-brand border-border hover:border-gold'
                }`}
              >
                Toutes les cuisines
              </button>
              {menusData.cuisines.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCuisine(c.id)}
                  className={`min-h-[42px] px-3.5 py-2 font-serif text-[12px] uppercase tracking-wider border transition-colors cursor-pointer sm:px-5 sm:py-2.5 sm:text-[13px] ${
                    activeCuisine === c.id
                      ? 'bg-brand text-gold border-brand'
                      : 'bg-surface text-brand border-border hover:border-gold'
                  }`}
                >
                  {c.title.fr}
                </button>
              ))}
            </div>

            <div className="mt-12 space-y-12">
              {filteredCuisines.map((cuisine) => (
                <div key={cuisine.id}>
                  <h3 className="section-title text-center text-[34px] sm:text-[48px]">
                    {cuisine.title.fr}
                  </h3>
                  <p className="mx-auto mt-2 max-w-[680px] text-center font-body text-[14px] text-text-dark/80">
                    {cuisine.intro.fr}
                  </p>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {cuisine.items.map((dish) => {
                      const isSelected = selectedDishes.includes(dish.id);
                      return (
                        <article
                          key={dish.id}
                          className="flex flex-col justify-between border border-border border-t-2 border-t-gold bg-surface p-5 sm:p-6"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="min-w-0 font-serif text-[18px] text-brand sm:text-[20px]">
                                {dish.name.fr}
                              </h4>
                              <span className="shrink-0 whitespace-nowrap px-2 py-0.5 text-[11px] font-sans uppercase tracking-wider bg-gold-tint text-gold-deep border border-gold/40">
                                Sur devis
                              </span>
                            </div>
                            <p className="mt-2 font-body text-[13px] leading-[21px] text-text-dark">
                              {dish.description.fr}
                            </p>
                          </div>

                          <div className="mt-5 pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onToggleDish(dish.id)}
                              className={`min-h-[40px] px-3.5 py-2 text-[12px] font-sans font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-brand text-gold border-brand'
                                  : 'bg-surface-muted text-brand border-border hover:border-gold'
                              }`}
                            >
                              {isSelected ? (
                                <>
                                  <Check className="size-3.5 shrink-0" />
                                  Ajouté à ma demande
                                </>
                              ) : (
                                <>
                                  <Plus className="size-3.5 shrink-0" />
                                  Ajouter au devis
                                </>
                              )}
                            </button>

                            <a
                              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.dish(dish.name.fr))}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="whitespace-nowrap py-2 text-[12px] font-sans font-semibold text-brand hover:text-gold uppercase tracking-wider"
                            >
                              WhatsApp →
                            </a>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center">
              <HopButton
                text="Demander mon devis personnalisé"
                href="/devis"
                onClick={() => onNavigate('/devis')}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

/* ============================================================================
   3. VENTE À EMPORTER & LIVRAISON PAGE (/vente-a-emporter & /livraison-et-materiel)
   Matches /tmp/teg/vente-a-emporter.html with the 7-card CardFanCarousel
   ============================================================================ */
export const LivraisonMaterielPage: React.FC<{
  onNavigate: (path: string) => void;
}> = ({ onNavigate }) => {
  const { t } = useLang();
  const primaryPhone = siteConfig.contact.phones[0];
  const secondaryPhone = siteConfig.contact.phones[1];

  return (
    <div>
      <SubpageHeroBanner
        title={t('Vente à emporter & Livraison', 'Delivery & Takeaway')}
        bgImage={SOURCE_IMAGES.vaeHero}
        subtitle={t(
          'Livraison de repas, service sur place et location de matériel',
          'Meal delivery, on-site hospitality staff & equipment rental'
        )}
      />

      <main>
        <section className="bg-background py-[56px] md:py-[90px]">
          <div className="container-1232">
            <div className="mx-auto max-w-[760px] space-y-4 text-center font-body text-[14px] leading-[22.4px] text-text-dark">
              <p>
                {t(
                  'Notre service de livraison, service sur place et plats à emporter : les plats chauds et généreux de Royal Flavour by AFA, préparés avec soin pour vos événements privés et professionnels.',
                  'Our delivery, on-site service, and takeaway offering: freshly cooked, generous dishes by Royal Flavors by Afah prepared for private and corporate events.'
                )}
              </p>
              <p>
                {t(
                  'Après avoir fait votre choix, vous pouvez nous appeler au ',
                  'Once you have made your selection, call us directly at '
                )}
                {primaryPhone && (
                  <a
                    href={`tel:${primaryPhone.e164}`}
                    className="text-brand font-semibold hover:underline"
                  >
                    {primaryPhone.display}
                  </a>
                )}
                {secondaryPhone && (
                  <>
                    {' / '}
                    <a
                      href={`tel:${secondaryPhone.e164}`}
                      className="text-brand font-semibold hover:underline"
                    >
                      {secondaryPhone.display}
                    </a>
                  </>
                )}
              </p>
            </div>

            {/* Interactive 7-Card Elastic Fan Carousel */}
            <CardFanCarousel />
          </div>
        </section>

        {/* Contactez-nous Band matching /vente-a-emporter */}
        <section className="bg-surface-muted py-[56px] md:py-[90px]">
          <div className="container-1232">
            <h2 className="section-title text-center text-[32px] leading-[1.25] sm:text-[48px]">
              Contactez-nous
            </h2>
            <div className="mx-auto mt-4 max-w-[720px] space-y-2 text-center font-body text-[14px] leading-[22.4px] text-text-dark">
              <p>Pour vos réceptions et commandes de 10 à 1 000 personnes</p>
              <p>Veuillez remplir le formulaire de devis ou nous contacter par :</p>
            </div>

            <div className="mt-6 flex flex-col items-center justify-center gap-4 font-body text-[14px] text-text-dark sm:flex-row sm:gap-10">
              {primaryPhone && (
                <a
                  href={`tel:${primaryPhone.e164}`}
                  className="flex items-center gap-2 hover:underline"
                >
                  <Phone className="size-5 shrink-0 text-brand" />
                  {primaryPhone.display}
                </a>
              )}
              {secondaryPhone && (
                <a
                  href={`tel:${secondaryPhone.e164}`}
                  className="flex items-center gap-2 hover:underline"
                >
                  <Phone className="size-5 shrink-0 text-brand" />
                  {secondaryPhone.display}
                </a>
              )}
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:underline text-brand"
              >
                <MessageCircle className="size-5 shrink-0" />
                Discuter sur WhatsApp
              </a>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4 text-center">
              <HopButton
                text="Formulaire de contact"
                href="/contact"
                onClick={() => onNavigate('/contact')}
              />
              <HopButton
                text="Demander un devis"
                href="/devis"
                onClick={() => onNavigate('/devis')}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

/* ============================================================================
   4. PHOTOS – VIDÉOS PAGE (/photos-videos & /galerie)
   Matches /tmp/teg/photos-videos.html with 3D Fibonacci Sphere & Tilt Grid
   ============================================================================ */
export const GaleriePage: React.FC<{ onNavigate: (path: string) => void }> = () => {
  const { t } = useLang();
  return (
    <div>
      <SubpageHeroBanner
        title={t('Photos – Vidéos', 'Photos – Videos')}
        bgImage={SOURCE_IMAGES.prestations}
      />

      <main>
        <section className="bg-background py-[56px] md:py-[90px]">
          <div className="container-1232">
            <p className="mx-auto max-w-[720px] text-center font-body text-[14px] leading-[22.4px] text-text-dark">
              {t(
                'N’hésitez pas à découvrir un aperçu de nos différents plats ainsi que les différentes prestations que nous avons mises en place.',
                'Discover a showcase of our signature dishes, buffets, and bespoke event receptions.'
              )}
            </p>
            <div className="mt-12">
              <GalleryViews images={SOURCE_IMAGES.sphere} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

/* ============================================================================
   5. QUI SOMMES-NOUS? PAGE (/qui-sommes-nous & /a-propos)
   Matches /tmp/teg/qui-sommes-nous.html with ParallaxImage & dual portrait
   ============================================================================ */
export const AProposPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const { t } = useLang();

  return (
    <div>
      <SubpageHeroBanner
        title={t('Qui sommes nous?', 'Who are we?')}
        bgImage={SOURCE_IMAGES.aboutBg}
      />

      <main>
        {/* Section 1: Notre concept + ParallaxImage */}
        <section className="bg-background py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232 grid items-center gap-8 md:gap-12 lg:grid-cols-2">
            <ParallaxImage
              src={SOURCE_IMAGES.qsnConcept}
              alt={t(
                'Buffet dressé avec chafing dishes dorés et présentation raffinée par Royal Flavour by AFA',
                'Gold chafing dishes and refined catering buffet setup by Royal Flavors by Afah'
              )}
              className="aspect-[4/3] w-full max-w-[460px] mx-auto sm:aspect-[3/4]"
            />
            <div>
              <h2 className="section-title text-center text-[36px] leading-[1.2] sm:text-[52px] md:text-[64px]">
                {t('Notre concept', 'Our Concept')}
              </h2>
              <h3 className="section-title mt-2 text-center text-[26px] sm:text-[36px]">
                {t('#Service traiteur chic', '#Royal Catering Experience')}
              </h3>
              <div className="mt-4 space-y-3 font-body text-[14px] leading-[22.4px] text-text-dark">
                <p>
                  {t(
                    'Spécialiste du service traiteur et de l’événementiel haut de gamme, Royal Flavour by AFA compose une cuisine camerounaise, africaine et européenne raffinée, adaptée à vos goûts et à la mesure de votre évènement (de 10 à 1 000 invités).',
                    'Specializing in upscale catering and event hospitality, Royal Flavors by Afah crafts refined Cameroonian, African, and European cuisine tailored to your tastes and event scale (10 to 1,000 guests).'
                  )}
                </p>
                <p>
                  {t(
                    'C’est avec le plus grand soin que nous préparons avec vous chaque détail de votre réception, du choix des plats à la présentation du buffet et au service à table.',
                    'With meticulous attention to detail, we plan every element of your reception alongside you — from menu creation to buffet presentation and plated service.'
                  )}
                </p>
                <p>
                  {t(
                    'Royal Flavour by AFA vous propose d’être le partenaire unique qui vous accompagne et vous facilite l’organisation complète de votre évènement.',
                    'Royal Flavors by Afah serves as your single trusted partner to simplify and elevate the entire organization of your celebration.'
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Narrative Band */}
        <section className="bg-surface-muted py-[56px] md:py-[90px]">
          <div className="container-1232">
            <div className="mx-auto max-w-[860px] space-y-3 text-center font-body text-[14px] leading-[22.4px] text-text-dark">
              <p>
                {t(
                  'Quel que soit l’évènement, la fête commencera avec une mise en place élégante et soignée !',
                  'Whatever the occasion, your celebration begins with an elegant and thoughtful table presentation!'
                )}
              </p>
              <p>
                {t(
                  'Nous pouvons tout prendre en charge, du repas servi au buffet ou à table, au cocktail d’accueil ou dînatoire, en passant par la livraison et la location de matériel de réception.',
                  'We take care of everything — buffet or plated dining, welcome cocktails, hot meal delivery, and full banquet equipment rental.'
                )}
              </p>
              <p>
                {t(
                  'Nous réaliserons pour vous et vos invités une réception inoubliable, nous ferons de cette occasion un moment Royal et Unique !',
                  'We create an unforgettable reception for you and your guests, turning your gathering into a truly Royal Experience!'
                )}
              </p>
              <p>
                {t(
                  'Au-delà de l’activité de traiteur, nous sommes aussi présents pour soutenir et conseiller nos clients durant toute l’organisation de leur événement jusqu’au jour « J ».',
                  'Beyond catering, we support and advise our clients throughout the entire planning journey right up to the big day.'
                )}
              </p>
              <p>
                {t(
                  'Nous mettons à disposition du matériel et un personnel de qualité, mais aussi un réel accompagnement.',
                  'We provide quality equipment, attentive staff, and genuine personal guidance.'
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Nos avantages + Votre chargée événementielle */}
        <section className="bg-background py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232">
            <h2 className="section-title text-center text-[36px] leading-[1.2] sm:text-[52px] md:text-[64px]">
              {t('Nos avantages', 'Why Choose Us')}
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12 lg:gap-8">
              <p className="border border-border border-t-2 border-t-gold bg-surface p-6 text-center font-body text-[14px] leading-[22.4px] text-text-dark sm:p-8">
                {t(
                  'Générosité, créativité et engagement qualité',
                  'Generosity, culinary creativity & quality commitment'
                )}
              </p>
              <p className="border border-border border-t-2 border-t-gold bg-surface p-6 text-center font-body text-[14px] leading-[22.4px] text-text-dark sm:p-8">
                {t(
                  'Équipe de salle et de cuisine dynamique et professionnelle',
                  'Dynamic, experienced culinary and hospitality team'
                )}
              </p>
              <p className="border border-border border-t-2 border-t-gold bg-surface p-6 text-center font-body text-[14px] leading-[22.4px] text-text-dark sm:p-8">
                {t(
                  'Trois cuisines (Camerounaise, Africaine, Européenne) de 10 à 1 000 invités',
                  'Three cuisines (Cameroonian, African, European) from 10 to 1,000 guests'
                )}
              </p>
            </div>

            <div className="mt-14 sm:mt-16">
              <h2 className="section-title text-center text-[34px] leading-[1.2] sm:text-[52px] md:text-[64px]">
                {t('Votre chargée événementielle', 'Your Event Coordinator')}
              </h2>
            </div>
            <p className="section-title mt-2 text-center text-[28px] sm:text-[32px]">
              {t('Qui suis-je?', 'Who am I?')}
            </p>

            <div className="mt-10 sm:mt-12">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-0">
                <AnimatedContainer
                  delay={0.1}
                  className="relative mx-auto w-full max-w-[420px] pb-12 pr-8 sm:pb-16 sm:pr-14 lg:pb-20 lg:pr-20"
                >
                  <TiltImage
                    src={SOURCE_IMAGES.chargeeMain}
                    alt={t(
                      'Direction événementielle Royal Flavour by AFA',
                      'Event Director — Royal Flavors by Afah'
                    )}
                    className="aspect-[3/4] w-full"
                  />
                  <div className="absolute bottom-0 right-0 aspect-square w-[52%] -rotate-3 overflow-hidden rounded-2xl border-4 border-background shadow-[0_18px_40px_-12px_rgba(20,17,15,0.48)]">
                    <img
                      src={SOURCE_IMAGES.chargeeDetail}
                      alt={t(
                        'Chef de cuisine Royal Flavour by AFA en tenue professionnelle',
                        'Executive Chef — Royal Flavors by Afah'
                      )}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </AnimatedContainer>

                <AnimatedContainer
                  delay={0.2}
                  className="relative z-10 rounded-2xl border border-border bg-surface p-6 shadow-[0_18px_40px_-12px_rgba(20,17,15,0.28)] sm:p-8 lg:-ml-16 lg:p-10"
                >
                  <h4 className="font-serif text-[24px] leading-tight text-brand sm:text-[28px]">
                    {t('Afah — Royal Flavors', 'Afah — Royal Flavors')}
                  </h4>
                  <p className="mt-1 font-sans text-[13px] uppercase tracking-[1px] text-gold-deep">
                    {t(
                      'Direction & Coordination Événementielle',
                      'Event Direction & Culinary Coordination'
                    )}
                  </p>
                  <div className="mt-5 space-y-3 font-body text-[14px] leading-[22.4px] text-text-dark">
                    <p>
                      {t(
                        'Je suis votre interlocutrice unique, du premier échange jusqu’au dernier plat servi.',
                        'I am your dedicated point of contact, from our very first conversation until the final dish is served.'
                      )}
                    </p>
                    <p>
                      {t(
                        'J’écoute votre projet, je vous conseille sur les menus et le format de service, puis je coordonne l’équipe le jour J pour que vous n’ayez qu’à profiter de vos invités.',
                        'I listen to your vision, advise on menus and service formats, and lead our team on the day so you can simply enjoy time with your guests.'
                      )}
                    </p>
                    <p>
                      {t(
                        'Chaque réception est différente : nous adaptons les quantités, les saveurs et la présentation à ce que vous imaginez, de 10 à 1 000 convives.',
                        'Every reception is unique: we customize portions, flavors, and table presentation to bring your vision to life for 10 to 1,000 guests.'
                      )}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <HopButton
                      text={t('Parlons de votre événement', "Let's talk about your event")}
                      href="/devis"
                      onClick={() => onNavigate('/devis')}
                    />
                  </div>
                </AnimatedContainer>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

/* ============================================================================
   6. EVENT UNIVERSE PAGE (/evenements-prives, /evenements-professionnels, /evenements-associatifs)
   ============================================================================ */
export const EventUniversePage: React.FC<{
  event: EventUniverse;
  onNavigate: (path: string) => void;
}> = ({ event, onNavigate }) => {
  return (
    <div>
      <SubpageHeroBanner
        title={event.cardTitle.fr}
        bgImage={SOURCE_IMAGES.prestations}
        subtitle={event.title.fr}
      />

      <main>
        <section className="bg-background py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232 grid items-center gap-8 md:gap-12 lg:grid-cols-2">
            <TiltImage
              src={SOURCE_IMAGES.gallery[1]}
              alt={event.title.fr}
              className="aspect-[4/3] w-full"
            />
            <div>
              <h2 className="section-title text-center text-[32px] leading-[1.2] sm:text-[44px] md:text-[54px]">
                {event.title.fr}
              </h2>
              <p className="mt-4 font-body text-[14px] leading-[22.4px] text-text-dark text-center">
                {event.intro.fr}
              </p>

              <ul className="mt-6 space-y-2.5 font-body text-[14px] text-text-dark">
                {event.handles.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 border-b border-border/60 pb-2">
                    <CheckCircle2 className="size-4 text-gold shrink-0 mt-1" />
                    <span>{h.fr}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 text-center">
                <HopButton
                  text={event.ctaLabel.fr}
                  href={`/devis?type=${event.id}`}
                  onClick={() => onNavigate(`/devis?type=${event.id}`)}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

/* ============================================================================
   7. FAQ PAGE (/faq)
   ============================================================================ */
export const FaqPage: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <div>
      <SubpageHeroBanner
        title="Questions fréquentes"
        bgImage={SOURCE_IMAGES.aboutBg}
      />

      <main>
        <section className="bg-background py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232 max-w-[860px]">
            <div className="space-y-4">
              {faqData.map((item) => (
                <details
                  key={item.id}
                  className="group border border-border border-t-2 border-t-gold bg-surface p-4 sm:p-6"
                >
                  <summary className="font-serif text-[16px] sm:text-[18px] text-brand cursor-pointer list-none flex items-center justify-between gap-4">
                    <span>{frTypo(item.q.fr)}</span>
                    <ChevronDown className="size-5 shrink-0 text-gold transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 pt-3 border-t border-border/60 font-body text-[14px] leading-[22.4px] text-text-dark">
                    {frTypo(item.a.fr)}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-10 text-center">
              <HopButton
                text="Demander un devis"
                href="/devis"
                onClick={() => onNavigate('/devis')}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export const FormulesPage = PrestationsPage;
export const ServicesHubPage = PrestationsPage;
