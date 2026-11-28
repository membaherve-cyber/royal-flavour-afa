import React, { useState } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import {
  siteConfig,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
  trackEvent,
} from '../utils/rf';
import {
  SOURCE_IMAGES,
  ScrollHero,
  TiltImage,
  HopButton,
  CountersSection,
  ParallaxGallery,
} from '../components/SourceInteractive';
import { useLang } from '../i18n/LanguageContext';

interface HomePageProps {
  onNavigate: (path: string) => void;
  selectedDishes: string[];
  onToggleDish: (dishId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { t } = useLang();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const primaryPhone = siteConfig.contact.phones[0];
  const secondaryPhone = siteConfig.contact.phones[1];

  const handleHomeContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
      e.currentTarget.reset();
    }, 350);
  };

  return (
    <div>
      {/* 1. Responsive Full-Bleed Hero */}
      <ScrollHero />

      <main>
        {/* 2. Welcome Banner */}
        <section className="bg-background py-10 sm:py-[44px] md:py-[60px]">
          <div className="container-1232 animate-fade-in-down text-center">
            <h1 className="section-title text-[38px] leading-[1.12] sm:text-[62px] md:text-[86.4px]">
              {t('Bienvenue chez Royal Flavour by AFA', 'Welcome to Royal Flavors by Afah')}
            </h1>
            <hr className="rule-gold my-4" />
            <p className="mt-2 font-serif text-[17px] leading-snug font-normal text-brand sm:text-[21px] md:text-[24px]">
              {t(
                'Traiteur camerounais, africain & européen · Événementiel de 10 à 1 000 invités',
                'Cameroonian, African & European Catering · Events from 10 to 1,000 guests'
              )}
            </p>
          </div>
        </section>

        {/* 3. Ambience Section with Background Image */}
        <section
          className="relative bg-cover bg-center bg-no-repeat py-[44px] sm:py-[56px] md:py-[90px]"
          style={{ backgroundImage: `url(${SOURCE_IMAGES.aboutBg})` }}
        >
          <div className="absolute inset-0 bg-background/85" />
          <div className="container-1232 relative flex flex-col items-center justify-center text-center md:min-h-[402px]">
            <h2 className="section-title text-[32px] leading-[1.2] sm:text-[42px] md:text-[46.4px]">
              {t(
                'À la découverte de l’ambiance royale et camerounaise !',
                'Discover a Royal Cameroonian Culinary Experience!'
              )}
            </h2>
            <p className="mt-6 max-w-[720px] font-body text-[14px] leading-[22.4px] text-text-dark">
              {t(
                'Nous vous laissons découvrir le traiteur à l’instinct culinaire qui vous propose une cuisine camerounaise, africaine et européenne généreuse et raffinée.',
                'Discover a passionate catering house bringing generous and refined Cameroonian, African, and European cuisine to your table.'
              )}
            </p>
            <p className="mt-2 max-w-[720px] font-body text-[14px] leading-[22.4px] text-text-dark">
              {t(
                'Afin de rendre vos réceptions plus belles, Royal Flavour by AFA cuisine chaleureusement vos plats préférés avec livraison, service sur place et location de matériel.',
                'To make every celebration unforgettable, Royal Flavors by Afah prepares your favorite dishes with care — complete with delivery, on-site staff, and equipment rental.'
              )}
            </p>
          </div>
        </section>

        {/* 4. Spécialités & Prestations (2-Column 3D Tilt Cards) */}
        <section className="pt-8 pb-[44px] sm:pt-10 sm:pb-[56px] md:pb-[90px]">
          <div className="container-1232 grid gap-10 md:grid-cols-2 lg:gap-12">
            <article className="flex flex-col items-center text-center">
              <TiltImage
                src={SOURCE_IMAGES.specialites}
                alt={t('Spécialités Royal Flavour by AFA', 'Specialties Royal Flavors by Afah')}
                className="aspect-[4/3] w-full"
                onClick={() => onNavigate('/specialites')}
              />
              <h3 className="section-title mt-6 text-[38px] leading-[1.2] sm:text-[52px] md:text-[64px]">
                {t('Spécialités', 'Specialties')}
              </h3>
              <p className="mt-3 max-w-[500px] font-body text-[14px] leading-[22.4px] text-text-dark">
                {t(
                  'Un large choix de spécialités camerounaises, africaines et européennes vous est proposé pour l’ensemble de votre évènement et peut être adapté afin de vous satisfaire.',
                  'A wide selection of Cameroonian, African, and European specialties curated for your entire event and tailored to your tastes.'
                )}
              </p>
              <HopButton
                text={t('Voir plus', 'Explore menus')}
                href="/specialites"
                onClick={() => onNavigate('/specialites')}
                className="mt-6"
              />
            </article>

            <article className="flex flex-col items-center text-center">
              <TiltImage
                src={SOURCE_IMAGES.prestations}
                alt={t('Prestations Royal Flavour by AFA', 'Services Royal Flavors by Afah')}
                className="aspect-[4/3] w-full"
                onClick={() => onNavigate('/prestations')}
              />
              <h3 className="section-title mt-6 text-[38px] leading-[1.2] sm:text-[52px] md:text-[64px]">
                {t('Prestations', 'Services')}
              </h3>
              <p className="mt-3 max-w-[500px] font-body text-[14px] leading-[22.4px] text-text-dark">
                {t(
                  'Nous pouvons organiser tout ou une partie de votre réception — mariages, séminaires, galas ou banquets jusqu’à 1 000 invités — avec des formules sur devis adaptées à votre projet.',
                  'We coordinate all or part of your reception — weddings, seminars, galas, or banquets up to 1,000 guests — with custom quote-based packages.'
                )}
              </p>
              <HopButton
                text={t('Voir plus', 'See services')}
                href="/prestations"
                onClick={() => onNavigate('/prestations')}
                className="mt-6"
              />
            </article>
          </div>
        </section>

        {/* 5. Qui sommes nous? Section */}
        <section className="bg-surface-muted py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232 grid items-center gap-8 md:gap-12 lg:grid-cols-2">
            <TiltImage
              src={SOURCE_IMAGES.quiSommesNous}
              alt={t('Qui sommes nous? — Royal Flavour by AFA', 'About Us — Royal Flavors by Afah')}
              className="aspect-[4/3] w-full"
              onClick={() => onNavigate('/qui-sommes-nous')}
            />
            <div className="text-center">
              <h3 className="section-title text-[38px] leading-[1.2] sm:text-[52px] md:text-[64px]">
                {t('Qui sommes nous?', 'Who are we?')}
              </h3>
              <div className="mt-3 space-y-1 font-body text-[14px] leading-[22.4px] text-text-dark">
                <p>
                  {t(
                    'Royal Flavour by AFA, traiteur événementiel d’excellence, vous offre une gamme de services de qualité pouvant être personnalisée pour vos évènements privés, professionnels ou associatifs.',
                    'Royal Flavors by Afah is a premier event catering service offering refined, bespoke culinary experiences for private, corporate, and official celebrations.'
                  )}
                </p>
              </div>
              <HopButton
                text={t('Voir plus', 'Learn more')}
                href="/qui-sommes-nous"
                onClick={() => onNavigate('/qui-sommes-nous')}
                className="mt-6"
              />
            </div>
          </div>
        </section>

        {/* 6. Animated Counters Section */}
        <CountersSection />

        {/* 7. Vente à emporter & Livraison Section */}
        <section className="py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232 grid items-center gap-8 md:gap-12 lg:grid-cols-2">
            <TiltImage
              src={SOURCE_IMAGES.venteAEmporter}
              alt={t(
                'Livraison et Vente à emporter — Royal Flavour by AFA',
                'Delivery and Takeaway — Royal Flavors by Afah'
              )}
              className="aspect-[4/3] w-full lg:order-2"
              onClick={() => onNavigate('/vente-a-emporter')}
            />
            <div className="text-center">
              <h3 className="section-title text-[36px] leading-[1.2] sm:text-[52px] md:text-[64px]">
                {t('Vente à emporter & Livraison', 'Delivery & Takeaway')}
              </h3>
              <div className="mt-3 space-y-1 font-body text-[14px] leading-[22.4px] text-text-dark">
                <p>
                  {t(
                    'Notre service de livraison et plats à emporter :',
                    'Our hot delivery & takeaway service:'
                  )}
                </p>
                <p>
                  {t(
                    'les plats chauds et généreux de Royal Flavour by AFA, préparés',
                    'freshly cooked signature dishes by Royal Flavors by Afah, prepared'
                  )}
                </p>
                <p>
                  {t(
                    'avec soin pour vos réceptions, pauses d’entreprise et repas de famille.',
                    'with care for your receptions, corporate lunches, and family gatherings.'
                  )}
                </p>
              </div>
              <HopButton
                text={t('Voir plus', 'See more')}
                href="/vente-a-emporter"
                onClick={() => onNavigate('/vente-a-emporter')}
                className="mt-6"
              />
            </div>
          </div>
        </section>

        {/* 8. Nos menus à emporter (3 Portrait 3D Tilt Cards) */}
        <section className="bg-surface-muted py-[44px] sm:py-[56px] md:py-[90px]">
          <div className="container-1232 text-center">
            <h3 className="section-title text-[38px] leading-[1.2] sm:text-[52px] md:text-[64px]">
              {t('Nos menus à emporter', 'Our Takeaway Classics')}
            </h3>
            <hr className="rule-gold mt-4" />
            <div className="mt-10 grid gap-6 sm:grid-cols-3 sm:gap-8">
              <figure>
                <TiltImage
                  src={SOURCE_IMAGES.samoussa}
                  alt={t('Menu Samoussa', 'Samoussa Platter')}
                  className="aspect-[4/3] w-full sm:aspect-[3/4]"
                  onClick={() => onNavigate('/specialites')}
                />
                <figcaption className="mt-4 font-serif text-[20px] text-brand sm:text-[24px]">
                  {t('Menu Samoussa', 'Samoussa Menu')}
                </figcaption>
              </figure>

              <figure>
                <TiltImage
                  src={SOURCE_IMAGES.nems}
                  alt={t('Menu Nems', 'Spring Rolls Menu')}
                  className="aspect-[4/3] w-full sm:aspect-[3/4]"
                  onClick={() => onNavigate('/specialites')}
                />
                <figcaption className="mt-4 font-serif text-[20px] text-brand sm:text-[24px]">
                  {t('Menu Nems', 'Nems Menu')}
                </figcaption>
              </figure>

              <figure>
                <TiltImage
                  src={SOURCE_IMAGES.pili}
                  alt={t('Menu Pili', 'Pili Menu')}
                  className="aspect-[4/3] w-full sm:aspect-[3/4]"
                  onClick={() => onNavigate('/specialites')}
                />
                <figcaption className="mt-4 font-serif text-[20px] text-brand sm:text-[24px]">
                  {t('Menu Pili', 'Pili Menu')}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 9. Photos – Vidéos Intro + Sticky 3D Angled Parallax Scroll Gallery (shortened by 25%) */}
        <section className="bg-background pt-[44px] sm:pt-[56px] md:pt-[90px]">
          <div className="container-1232 pb-10 text-center sm:pb-12">
            <h3 className="section-title text-[38px] leading-[1.2] sm:text-[52px] md:text-[64px]">
              {t('Photos – Vidéos', 'Photos – Videos')}
            </h3>
            <hr className="rule-gold mt-4" />
            <p className="mx-auto mt-3 max-w-[720px] font-body text-[14px] leading-[22.4px] text-text-dark">
              {t(
                'N’hésitez pas à découvrir un aperçu de nos différents plats ainsi que les différentes prestations que nous avons mises en place.',
                'Explore a curated preview of our signature dishes, buffets, and bespoke event setups.'
              )}
            </p>
            <HopButton
              text={t('Voir plus', 'View gallery')}
              href="/photos-videos"
              onClick={() => onNavigate('/photos-videos')}
              className="mt-6"
            />
          </div>
        </section>

        <ParallaxGallery images={SOURCE_IMAGES.gallery} />

        {/* 10. Contactez-nous! Full-bleed Section with Frosted Glass Form (Black text) */}
        <section
          className="relative bg-cover bg-center bg-no-repeat py-[56px] sm:py-[80px] md:py-[130px]"
          style={{ backgroundImage: `url(${SOURCE_IMAGES.contactBg})` }}
        >
          <div className="absolute inset-0 bg-background/85" />
          <div className="container-1232 relative">
            <div className="text-center">
              <h2 className="font-script text-[38px] leading-[1.25] text-black sm:text-[52px]">
                {t('Contactez-nous!', 'Contact Us!')}
              </h2>
              <hr className="rule-gold mt-4" />
              <div className="mx-auto mt-4 max-w-[760px] space-y-1 font-body text-[14px] leading-[22.4px] text-black">
                <p>
                  {t(
                    'Des questions sur l’organisation de votre futur évènement ?',
                    'Have questions about organizing your upcoming event?'
                  )}
                </p>
                <p>
                  {t(
                    'Ou sur la composition des recettes de votre réception ?',
                    'Or about curating the perfect menu for your reception?'
                  )}
                </p>
                <p>
                  {t(
                    'Quelles que soient vos interrogations, et forts de notre savoir-faire, nous saurons vous guider dans cette période pour vous aider à faire de votre fête un moment inoubliable.',
                    'Whatever your needs, our experienced catering team will guide you every step of the way to make your celebration truly unforgettable.'
                  )}
                </p>
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 font-body text-[14px] font-medium text-black sm:flex-row sm:gap-10">
                {primaryPhone && (
                  <a
                    href={`tel:${primaryPhone.e164}`}
                    onClick={() => trackEvent('call_click', { location: 'home_contact' })}
                    className="flex items-center gap-2 text-black hover:underline"
                  >
                    <Phone className="size-5 shrink-0 text-black" />
                    {primaryPhone.display}
                  </a>
                )}
                {secondaryPhone && (
                  <a
                    href={`tel:${secondaryPhone.e164}`}
                    onClick={() => trackEvent('call_click', { location: 'home_contact_2' })}
                    className="flex items-center gap-2 text-black hover:underline"
                  >
                    <Phone className="size-5 shrink-0 text-black" />
                    {secondaryPhone.display}
                  </a>
                )}
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'home_contact' })}
                  className="flex items-center gap-2 text-black hover:underline"
                >
                  <MessageCircle className="size-5 shrink-0 text-black" />
                  {t('WhatsApp Direct', 'Direct WhatsApp')}
                </a>
              </div>
            </div>

            <form
              onSubmit={handleHomeContactSubmit}
              className="mx-auto mt-10 max-w-[760px] border border-gold/40 bg-white/90 p-5 shadow-sm backdrop-blur-sm sm:mt-12 sm:p-8 text-center"
            >
              <h4 className="font-sans text-[20px] font-semibold text-black">
                {t('Formulaire de contact', 'Contact Form')}
              </h4>
              <div className="mt-6 grid gap-4">
                <label className="block text-left">
                  <span className="font-body text-[13px] font-medium text-black">
                    {t('Prénom - Nom *', 'Full Name *')}
                  </span>
                  <input
                    required
                    name="name"
                    className="w-full border border-gold/40 bg-surface px-4 py-3 font-body text-[16px] text-black outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40 sm:text-[14px] mt-1"
                  />
                </label>

                <label className="block text-left">
                  <span className="font-body text-[13px] font-medium text-black">
                    {t('E-mail *', 'Email *')}
                  </span>
                  <input
                    type="email"
                    required
                    name="email"
                    className="w-full border border-gold/40 bg-surface px-4 py-3 font-body text-[16px] text-black outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40 sm:text-[14px] mt-1"
                  />
                </label>

                <label className="block text-left">
                  <span className="font-body text-[13px] font-medium text-black">
                    {t('Téléphone', 'Phone')}
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Ex. +237 695 51 15 34"
                    className="w-full border border-gold/40 bg-surface px-4 py-3 font-body text-[16px] text-black outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40 sm:text-[14px] mt-1"
                  />
                </label>

                <label className="block text-left">
                  <span className="font-body text-[13px] font-medium text-black">
                    {t('Message', 'Message')}
                  </span>
                  <textarea
                    name="message"
                    rows={5}
                    className="w-full border border-gold/40 bg-surface px-4 py-3 font-body text-[16px] text-black outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40 sm:text-[14px] mt-1 resize-y"
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <HopButton
                  type="submit"
                  disabled={formState === 'submitting'}
                  text={
                    formState === 'submitting'
                      ? t('Envoi...', 'Sending...')
                      : t('Envoyer', 'Send')
                  }
                />
                <HopButton
                  text={t('Assistant Devis Complet', 'Full Quote Wizard')}
                  href="/devis"
                  onClick={() => onNavigate('/devis')}
                />
              </div>

              {formState === 'success' && (
                <p
                  role="status"
                  className="mt-4 text-center font-body text-[14px] font-semibold text-black"
                >
                  {t(
                    'Merci ! Votre message a bien été envoyé, nous vous répondrons rapidement.',
                    'Thank you! Your message has been sent and we will get back to you shortly.'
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
