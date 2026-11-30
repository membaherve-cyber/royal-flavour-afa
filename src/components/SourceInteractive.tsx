import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  HeartHandshake,
  Leaf,
  ThumbsUp,
  Globe,
  Grid3X3,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import royalFlavorsLogo from '../assets/royal-flavors-logo.png';
import chargeeAfahMain from '../assets/chargee-afah-main.jpg';
import chargeeAfahDetail from '../assets/chargee-afah-detail.jpg';
import chefHeroPoster from '../assets/chef-hero-poster.jpg';
import { useLang } from '../i18n/LanguageContext';

export const SOURCE_BASE = 'https://tout-est-grace.com';

export const SOURCE_IMAGES = {
  aboutBg: `${SOURCE_BASE}/images/about-bg.jpg`,
  specialites: `${SOURCE_BASE}/images/specialites.jpg`,
  prestations: `${SOURCE_BASE}/images/prestations.jpg`,
  prestationsPacks: `${SOURCE_BASE}/images/prestations-packs.jpg`,
  quiSommesNous: `${SOURCE_BASE}/images/qui-sommes-nous.jpg`,
  countersBg: `${SOURCE_BASE}/images/counters-bg.jpg`,
  venteAEmporter: `${SOURCE_BASE}/images/vente-a-emporter.jpg`,
  samoussa: `${SOURCE_BASE}/images/samoussa.jpg`,
  nems: `${SOURCE_BASE}/images/nems.jpg`,
  pili: `${SOURCE_BASE}/images/pili.jpg`,
  gallery: [
    `${SOURCE_BASE}/images/gallery-1.jpg`,
    `${SOURCE_BASE}/images/gallery-2.jpg`,
    `${SOURCE_BASE}/images/gallery-3.jpg`,
    `${SOURCE_BASE}/images/gallery-4.jpg`,
    `${SOURCE_BASE}/images/gallery-5.jpg`,
    `${SOURCE_BASE}/images/gallery-6.jpg`,
    `${SOURCE_BASE}/images/gallery-7.jpg`,
  ],
  specHero: `${SOURCE_BASE}/images/spec-hero.jpg`,
  specPetitDej: `${SOURCE_BASE}/images/gallery-3.jpg`,
  specEntrees: `${SOURCE_BASE}/images/spec-entrees.jpg`,
  specPlats: `${SOURCE_BASE}/images/spec-plats.jpg`,
  specAccompagnements: `${SOURCE_BASE}/images/spec-accompagnements.jpg`,
  specMiseEnBouche: `${SOURCE_BASE}/images/spec-mise-en-bouche.jpg`,
  specDesserts: `${SOURCE_BASE}/images/spec-desserts.jpg`,
  vaeHero: `${SOURCE_BASE}/images/vae-hero.jpg`,
  vaeCards: [
    `${SOURCE_BASE}/images/vae-1.jpg`,
    `${SOURCE_BASE}/images/vae-2.jpg`,
    `${SOURCE_BASE}/images/vae-3.jpg`,
    `${SOURCE_BASE}/images/vae-4.jpg`,
    `${SOURCE_BASE}/images/vae-5.jpg`,
    `${SOURCE_BASE}/images/vae-6.jpg`,
    `${SOURCE_BASE}/images/vae-7.jpg`,
  ],
  qsnConcept: `${SOURCE_BASE}/images/qsn-concept-traiteur.png`,
  chargeeMain: chargeeAfahMain,
  chargeeDetail: chargeeAfahDetail,
  contactHero: `${SOURCE_BASE}/images/contact-hero.jpg`,
  contactBg: `${SOURCE_BASE}/images/contact-bg.jpg`,
  sphere: Array.from(
    { length: 42 },
    (_, i) => `${SOURCE_BASE}/images/sphere/sphere-${String(i + 1).padStart(2, '0')}.jpg`
  ),
};

/* ============================================================================
   1. OFFICIAL ROYAL FLAVORS BY AFAH WHITE OVAL LOGO
   ============================================================================ */
export const RoyalFlavourCircleEmblem: React.FC<{
  inverse?: boolean;
  className?: string;
}> = ({ inverse = false, className = 'h-[88px] w-auto' }) => {
  return (
    <img
      src={royalFlavorsLogo}
      alt="Royal Flavors by Afah — Every Bite, a Royal Experience"
      decoding="async"
      className={`object-contain select-none ${
        inverse
          ? 'drop-shadow-[0_6px_18px_rgba(9,7,6,0.55)]'
          : 'drop-shadow-[0_3px_10px_rgba(20,17,15,0.22)]'
      } ${className}`}
    />
  );
};

/* ============================================================================
   2. HOP BUTTON (.btn-voir-plus with staggered character hop animation)
   ============================================================================ */
export const HopText: React.FC<{ text: string }> = ({ text }) => {
  const words = text.split(' ');
  let charIdx = 0;

  return (
    <>
      {words.map((word, wIdx) => (
        <React.Fragment key={`${word}-${wIdx}`}>
          <span className="inline-flex">
            {[...word].map((ch) => {
              const currentIdx = charIdx++;
              return (
                <span
                  key={`${ch}-${currentIdx}`}
                  style={{ '--i': currentIdx } as React.CSSProperties}
                >
                  {ch}
                </span>
              );
            })}
          </span>
          {wIdx < words.length - 1 && (
            <span style={{ '--i': charIdx++ } as React.CSSProperties}>{'\u00A0'}</span>
          )}
        </React.Fragment>
      ))}
    </>
  );
};

export const HopButton: React.FC<{
  text: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}> = ({ text, href, onClick, type = 'button', disabled = false, className = '' }) => {
  if (href) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick(e);
          }
        }}
        className={`btn-voir-plus ${className}`}
      >
        <HopText text={text} />
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`btn-voir-plus disabled:opacity-60 ${className}`}
    >
      <HopText text={text} />
    </button>
  );
};

/* ============================================================================
   3. TILT IMAGE (3D Perspective Tilt Card with Gold Aura & Specular Glare)
   Matches chunk 09w1-n38y5bj9.js -> TiltImage
   ============================================================================ */
export const TiltImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}> = ({ src, alt, className = 'aspect-[4/3] w-full', onClick, children }) => {
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const canTilt =
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!canTilt) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
      const y = -(((e.clientY - rect.top) / rect.height - 0.5) * 24);
      setRot({ x, y });
    },
    [canTilt]
  );

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    setRot({ x: 0, y: 0 });
  }, []);

  return (
    <div
      className={`relative [perspective:1200px] ${className} ${
        onClick ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      {/* Gold blurred glow aura behind card */}
      <div
        className="pointer-events-none absolute -inset-1 -z-10 bg-gold blur-xl transition-opacity duration-400"
        style={{ opacity: hovered ? 0.28 : 0 }}
      />
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="relative h-full w-full transform-gpu overflow-hidden rounded-2xl shadow-[0_12px_28px_-10px_rgba(20,17,15,0.42)] transition-transform duration-200 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rot.y}deg) rotateY(${rot.x}deg) scale(${
            hovered ? 1.03 : 1
          })`,
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        {children}
        {/* Dynamic diagonal specular glare */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute -inset-full transition-opacity duration-300"
            style={{
              background: hovered
                ? `linear-gradient(${
                    rot.x + 135
                  }deg, transparent 40%, rgba(255,255,255,0.25) 50%, transparent 60%)`
                : 'transparent',
            }}
          />
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   4. ANIMATED CONTAINER (Blur-In Reveal on Scroll)
   Matches chunk 09w1-n38y5bj9.js -> AnimatedContainer
   ============================================================================ */
export const AnimatedContainer: React.FC<{
  className?: string;
  delay?: number;
  children: React.ReactNode;
}> = ({ className = '', delay = 0.1, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        filter: visible ? 'blur(0px)' : 'blur(4px)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-8px)',
        transition: `filter 0.8s ease ${delay}s, opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

/* ============================================================================
   5. PARALLAX IMAGE (Mouse-Tracking 3D Perspective Portrait on Qui-sommes-nous)
   Matches chunk 02x4sw1d1aum9.js -> ParallaxImage
   ============================================================================ */
export const ParallaxImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  speedX?: number;
  speedY?: number;
  rotation?: number;
  overscan?: number;
}> = ({
  src,
  alt,
  className = 'aspect-[3/4] w-full',
  speedX = 0.035,
  speedY = 0.035,
  rotation = 0.035,
  overscan = 18,
}) => {
  const [pos, setPos] = useState({ x: 0, y: 0, rotate: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - window.innerWidth / 2;
      const dy = e.clientY - window.innerHeight / 2;
      setPos({
        x: dx,
        y: dy,
        rotate: (dx / (window.innerWidth / 2)) * 20,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const sizePct = `${100 + overscan}%`;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl shadow-[0_12px_28px_-10px_rgba(20,17,15,0.42)] ${className}`}
    >
      <div
        className="absolute left-1/2 top-1/2 transition-transform duration-[450ms] ease-out"
        style={{
          width: sizePct,
          height: sizePct,
          transform: `perspective(2300px) rotateY(${
            pos.rotate * rotation
          }deg) translateX(calc(-50% + ${-pos.x * speedX}px)) translateY(calc(-50% + ${
            pos.y * speedY
          }px))`,
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,7,6,0)_60%,rgba(9,7,6,0.48))]"
      />
    </div>
  );
};

/* ============================================================================
   6. HERO SECTION (Auto-Playing White-Cap Video Hero — Plays Once, Stops on Smile)
   - PLAYS AUTOMATICALLY the moment the video is loaded, so the hero is
     genuinely animated on first paint (muted + playsInline = allowed everywhere)
   - Plays exactly ONCE — never loops over and over
   - Stops itself on Chef Afah's smiling frame
   - Never locks scroll and never shows an "Ignorer l'intro" blocker
   - Scrolling simply continues down the page at any time
   ============================================================================ */
const SMILE_STOP_SEC = 9.79;

export const ScrollHero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoVisible, setVideoVisible] = useState(false);

  const isReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Idempotent play attempt. Sets muted via the DOM (React's `muted` prop
   * does NOT render a muted attribute, so browsers would block autoplay)
   * and retries on the next user gesture if the browser refuses.
   */
  const attemptPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video || isReduced) return;

    // If it is already playing, nothing to do.
    if (!video.paused) {
      setVideoVisible(true);
      return;
    }

    video.defaultMuted = true;
    video.muted = true;

    const promise = video.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {
        // A browser refused autoplay: allow a retry on the very next user
        // gesture (scroll / click / touch) so the hero still animates.
        const retry = () => {
          video.muted = true;
          const p2 = video.play();
          if (p2 && typeof p2.catch === 'function') p2.catch(() => undefined);
        };
        window.addEventListener('scroll', retry, { passive: true, once: true });
        window.addEventListener('pointerdown', retry, { once: true });
        window.addEventListener('touchstart', retry, { once: true });
      });
    }
  }, [isReduced]);
  // Play as soon as the first frame is decodable & paintable. Polls briefly
  // instead of relying only on 'canplay': a cached video can reach
  // readyState >= 3 BEFORE this effect attaches its listener, in which case
  // 'canplay' never fires and autoplay was silently skipped.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || isReduced) return;

    const evaluate = () => {
      // HAVE_FUTURE_DATA (3) / HAVE_ENOUGH_DATA (4) => frames can be shown
      if (video.readyState >= 3 && video.videoWidth > 0) {
        setVideoVisible(true);
        attemptPlay();
        return true;
      }
      return false;
    };

    let polls = 0;
    const timer = window.setInterval(() => {
      polls += 1;
      // After 12 s with no decodable frame, the media is unusable (404, codec
      // missing, blocked network). Fade the poster back in so the hero is
      // never a dark rectangle, and stop polling.
      if (polls > 120) {
        setVideoVisible(false);
        window.clearInterval(timer);
        return;
      }
      if (evaluate()) window.clearInterval(timer);
    }, 100);

    const onCanPlay = () => evaluate();
    const onPlaying = () => setVideoVisible(true);

    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('playing', onPlaying);
    evaluate();

    return () => {
      window.clearInterval(timer);
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('playing', onPlaying);
    };
  }, [isReduced, attemptPlay]);

  // Pause for good on the smiling frame — the clip never loops
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTimeUpdate = () => {
      if (video.currentTime >= SMILE_STOP_SEC - 0.03) {
        video.pause();
      }
    };
    video.addEventListener('timeupdate', onTimeUpdate);
    return () => video.removeEventListener('timeupdate', onTimeUpdate);
  }, [videoVisible]);

  // Safety net: if autoplay is refused outright, retry on first interaction
  useEffect(() => {
    if (isReduced) return;
    const onFirstGesture = () => attemptPlay();
    window.addEventListener('scroll', onFirstGesture, { passive: true, once: true });
    window.addEventListener('pointerdown', onFirstGesture, { once: true });
    window.addEventListener('touchstart', onFirstGesture, { once: true });
    return () => {
      window.removeEventListener('scroll', onFirstGesture);
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
    };
  }, [isReduced, attemptPlay]);

  // Pause for good on the smiling frame — the clip never loops
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTimeUpdate = () => {
      if (video.currentTime >= SMILE_STOP_SEC - 0.03) {
        video.pause();
      }
    };
    video.addEventListener('timeupdate', onTimeUpdate);
    return () => video.removeEventListener('timeupdate', onTimeUpdate);
  }, [videoVisible]);

  // Safety net: if autoplay is refused outright, retry on first interaction
  useEffect(() => {
    if (isReduced) return;
    const onFirstGesture = () => attemptPlay();
    window.addEventListener('scroll', onFirstGesture, { passive: true, once: true });
    window.addEventListener('pointerdown', onFirstGesture, { once: true });
    window.addEventListener('touchstart', onFirstGesture, { once: true });
    return () => {
      window.removeEventListener('scroll', onFirstGesture);
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
    };
  }, [isReduced, attemptPlay]);

  return (
    <section
      id="hero"
      aria-label="Royal Flavors by Afah — Chef Afah cinematic introduction"
      className="relative h-[62svh] min-h-[380px] max-h-[960px] w-full bg-background sm:h-[78svh] md:h-[85svh] lg:h-[92svh] xl:h-screen"
    >
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-background">
        {/* Inlined white-cap hero still guarantees an instant, never-dark hero */}
        <img
          src={chefHeroPoster}
          alt="Chef Afah — Royal Flavors by Afah"
          className="absolute inset-0 h-full w-full object-cover object-[50%_20%] md:object-center select-none"
        />
        {!isReduced && (
          <video
            ref={(node) => {
              videoRef.current = node;
              // React does NOT render the muted attribute, and browsers refuse
              // autoplay for unmuted media — so set it on the DOM node directly.
              if (node) {
                node.defaultMuted = true;
                node.muted = true;
              }
            }}
            poster={chefHeroPoster}
            playsInline
            preload="auto"
            disablePictureInPicture
            controls={false}
            autoPlay
            loop={false}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_20%] md:object-center select-none transition-opacity duration-300 ${
              videoVisible ? 'opacity-100' : 'opacity-0'
            }`}
            aria-label="Chef Afah lowers her gaze over the tray, then lifts her eyes and smiles at the visitor as the camera zooms in"
          >
            <source
              src="./videos/chef-hero.mp4"
              type="video/mp4"
              onError={() => setVideoVisible(false)}
            />
            <source
              src="./videos/chef-hero.webm"
              type="video/webm"
              onError={() => setVideoVisible(false)}
            />
            <source
              src="https://cdn.jsdelivr.net/gh/membaherve-cyber/royal-flavour-afa@main/public/videos/chef-hero.mp4"
              type="video/mp4"
            />
          </video>
        )}

        {/* Light top gradient scrim only behind transparent navbar links */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 via-black/10 to-transparent"
        />
      </div>
    </section>
  );
};

/* ============================================================================
   7. COUNTERS SECTION (IntersectionObserver Cubic Count-Up Animation)
   Matches chunk 00q8-_b7caljd.js -> Counters
   ============================================================================ */
interface CounterItemData {
  icon: 'certificate' | 'venus-mars' | 'leaf' | 'thumbs-up';
  value: number;
  prefix: string;
  labelFr: string;
  labelEn: string;
}

const COUNTER_ITEMS: CounterItemData[] = [
  {
    icon: 'certificate',
    value: 15,
    prefix: '',
    labelFr: 'Années d’expériences',
    labelEn: 'Years of experience',
  },
  {
    icon: 'venus-mars',
    value: 1448,
    prefix: '+',
    labelFr: 'mariages & réceptions',
    labelEn: 'weddings & receptions',
  },
  {
    icon: 'leaf',
    value: 193,
    prefix: '+',
    labelFr: 'Références de lieux',
    labelEn: 'Partner venues',
  },
  {
    icon: 'thumbs-up',
    value: 1000,
    prefix: '10 → ',
    labelFr: 'invités par événement',
    labelEn: 'guests per event',
  },
];

const CounterSingle: React.FC<{ item: CounterItemData; active: boolean }> = ({
  item,
  active,
}) => {
  const { t } = useLang();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(item.value);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / 2000, 1);
      setCount(Math.round(item.value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, item.value]);

  const IconComp =
    item.icon === 'certificate'
      ? Award
      : item.icon === 'venus-mars'
      ? HeartHandshake
      : item.icon === 'leaf'
      ? Leaf
      : ThumbsUp;

  return (
    <div className="flex flex-col items-center gap-3 px-2 text-center sm:gap-4 sm:px-4">
      <IconComp
        aria-hidden="true"
        className="size-10 stroke-[1.25] text-gold sm:size-[52px] lg:size-[60px]"
      />
      <span className="font-sans text-[clamp(1.45rem,5.5vw,3rem)] font-extrabold leading-none tabular-nums whitespace-nowrap text-text-light">
        {item.prefix}
        {count}
      </span>
      <span className="font-body text-[12px] leading-snug text-text-light sm:text-[14px]">
        {t(item.labelFr, item.labelEn)}
      </span>
    </div>
  );
};

export const CountersSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative bg-surface-counters bg-cover bg-center bg-no-repeat py-[44px] sm:py-[56px] md:py-[90px]"
      style={{ backgroundImage: `url(${SOURCE_IMAGES.countersBg})` }}
    >
      <div className="absolute inset-0 bg-overlay/70" />
      <div className="container-1232 relative grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-10 lg:grid-cols-4">
        {COUNTER_ITEMS.map((item) => (
          <CounterSingle key={item.labelFr} item={item} active={active} />
        ))}
      </div>
    </section>
  );
};

/* ============================================================================
   8. PARALLAX GALLERY (Home Page 280vh/600vh Sticky 3D Angled Scroll Gallery)
   Matches chunk 09w1-n38y5bj9.js -> ParallaxGallery
   ============================================================================ */
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.min(1, Math.max(0, t));
}

export const ParallaxGallery: React.FC<{ images?: string[] }> = ({
  images = SOURCE_IMAGES.gallery,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setProgress((prev) => {
        const next = prev + (p - prev) * 0.35;
        if (Math.abs(p - next) > 0.001) {
          if (!rafId) rafId = requestAnimationFrame(update);
          return next;
        }
        return p;
      });
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Phase 1: [0 -> 0.15] frame expansion
  const t1 = Math.min(1, Math.max(0, progress / 0.15));
  const widthVw = lerp(92, 100, t1);
  const heightVh = lerp(82, 100, t1);
  const radiusPx = lerp(36, 0, t1);
  const borderPx = lerp(3, 0, t1);

  // Phase 2: [0.15 -> 1] 3D plane rotation & column parallax
  const t2 = progress <= 0.15 ? 0 : Math.min(1, (progress - 0.15) / 0.85);
  const rotX = lerp(25, 4, t2);
  const rotY = lerp(-45, -8, t2);
  const rotZ = lerp(15, 2, t2);
  const transZ = lerp(-800, 0, t2);

  const colY = [
    lerp(0, -40, t2),
    lerp(-40, 10, t2),
    lerp(0, -40, t2),
    lerp(-30, 20, t2),
  ];

  const columns = useMemo(
    () =>
      Array.from({ length: 4 }, (_, colIdx) =>
        Array.from(
          { length: 5 },
          (__, rowIdx) => images[(4 * rowIdx + colIdx) % images.length]
        )
      ),
    [images]
  );

  return (
    <section
      ref={sectionRef}
      className="relative h-[145vh] bg-brand-dark sm:h-[200vh] md:h-[360vh] lg:h-[420vh]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        <div
          className="relative mx-auto flex max-w-[1920px] items-center justify-center overflow-hidden bg-brand-dark transition-transform duration-75"
          style={{
            width: `${widthVw}vw`,
            height: `${heightVh}svh`,
            borderRadius: `${radiusPx}px`,
            borderWidth: `${borderPx}px`,
            borderStyle: 'solid',
            borderColor: 'var(--gold-deep)',
          }}
        >
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center [perspective:1000px]">
            <div className="absolute inset-0 z-20 shadow-[inset_0_80px_120px_-40px_rgba(9,7,6,1),inset_0_-80px_120px_-40px_rgba(9,7,6,1)] md:shadow-[inset_0_100px_150px_-50px_rgba(9,7,6,1),inset_0_-100px_150px_-50px_rgba(9,7,6,1)]" />
            <div className="absolute inset-0 z-20 shadow-[inset_80px_0_120px_-40px_rgba(9,7,6,1),inset_-80px_0_120px_-40px_rgba(9,7,6,1)] md:shadow-[inset_150px_0_150px_-50px_rgba(9,7,6,1),inset_-150px_0_150px_-50px_rgba(9,7,6,1)]" />

            <div
              className="flex h-[140vh] w-[125vw] origin-center items-center justify-center gap-3 will-change-transform sm:gap-4 md:h-[150vh] md:w-[120vw] md:gap-6"
              style={{
                transformStyle: 'preserve-3d',
                transform: `translateZ(${transZ}px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
              }}
            >
              {columns.map((col, colIdx) => (
                <div
                  key={colIdx}
                  className="flex w-[22vw] min-w-[140px] flex-col gap-3 sm:min-w-[180px] sm:gap-4 md:min-w-[200px] md:gap-6"
                  style={{ transform: `translateY(${colY[colIdx]}%)` }}
                >
                  {col.map((imgSrc, rowIdx) => (
                    <div
                      key={`${colIdx}-${rowIdx}`}
                      className="relative h-[160px] w-full flex-shrink-0 overflow-hidden rounded-2xl shadow-[0_12px_28px_-10px_rgba(9,7,6,0.75)] sm:h-[260px] md:h-[360px]"
                    >
                      <img
                        src={imgSrc}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   9. CARD FAN CAROUSEL (Interactive 7-Card Elastic Fan on Livraison / Emporter)
   Matches chunk 0q4dp1~b39mwr.js -> CardFanCarousel
   ============================================================================ */
const FAN_SLOTS = [
  { rot: -21, scale: 0.7756, x: -30, y: 7.3, zIndex: 1 },
  { rot: -14, scale: 0.8498, x: -22, y: 4, zIndex: 2 },
  { rot: -7, scale: 0.9346, x: -11, y: 1.3, zIndex: 3 },
  { rot: 0, scale: 1, x: 0, y: 0, zIndex: 10 },
  { rot: 7, scale: 0.9346, x: 11, y: 1.3, zIndex: 3 },
  { rot: 14, scale: 0.8498, x: 22, y: 4, zIndex: 2 },
  { rot: 21, scale: 0.7756, x: 30, y: 7.3, zIndex: 1 },
];

function getViewportFactor(w: number) {
  return w < 380 ? 0.22 : w < 480 ? 0.28 : w < 640 ? 0.38 : w < 768 ? 0.5 : w < 1024 ? 0.75 : 1;
}

export const CardFanCarousel: React.FC<{
  cards?: { src: string; title: string }[];
}> = ({
  cards = [
    { src: SOURCE_IMAGES.vaeCards[0], title: 'Ndolé Royal aux Crevettes & Bœuf' },
    { src: SOURCE_IMAGES.vaeCards[1], title: 'Poulet DG aux Plantains Mûrs' },
    { src: SOURCE_IMAGES.vaeCards[2], title: 'Poisson Braisé & Miondo' },
    { src: SOURCE_IMAGES.vaeCards[3], title: 'Eru Traditionnel & Waterfufu' },
    { src: SOURCE_IMAGES.vaeCards[4], title: 'Riz Jollof & Brochettes Soya' },
    { src: SOURCE_IMAGES.vaeCards[5], title: 'Mbongo Tchobi & Macabo' },
    { src: SOURCE_IMAGES.vaeCards[6], title: 'Assortiment Cocktail & Samoussas' },
  ],
}) => {
  const [centerIndex, setCenterIndex] = useState(3);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [vw, setVw] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const factor = getViewportFactor(vw);
  const total = cards.length;
  const half = Math.floor(FAN_SLOTS.length / 2);

  const rotateFan = (dir: 'left' | 'right') => {
    setCenterIndex((prev) =>
      dir === 'right' ? (prev + 1) % total : (prev - 1 + total) % total
    );
  };

  return (
    <section className="flex w-full flex-col items-center">
      <div
        className="w-full overflow-hidden py-8 sm:py-12 md:py-16"
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
          const diff = endX - touchStartXRef.current;
          touchStartXRef.current = null;
          if (Math.abs(diff) > 36) {
            rotateFan(diff < 0 ? 'right' : 'left');
          }
        }}
      >
        <div
          className="relative flex h-[21rem] w-full items-center justify-center sm:h-[28rem] md:h-[34rem] lg:h-[38rem]"
          onMouseLeave={() => setHoveredSlot(null)}
        >
          {cards.map((card, cardIdx) => {
            // Find which slot [0..6] this card occupies relative to centerIndex
            let offset = (cardIdx - centerIndex) % total;
            if (offset < -half) offset += total;
            if (offset > half) offset -= total;
            const slotIdx = offset + half;
            const base = FAN_SLOTS[slotIdx] || FAN_SLOTS[3];

            let x = base.x * factor;
            let y = base.y * factor;
            let rot = base.rot;
            let scale = base.scale;

            if (hoveredSlot !== null) {
              const dist = Math.abs(slotIdx - hoveredSlot);
              if (slotIdx === hoveredSlot) {
                y -= 2.5;
                scale *= 1.08;
              } else {
                const push =
                  8 *
                  (1 - Math.abs((slotIdx - half) / half)) *
                  (1 + 0.2 * Math.max(0, 3 - dist));
                x += slotIdx < hoveredSlot ? -push * factor : push * factor;
                rot += slotIdx < hoveredSlot ? -3 / (dist + 1) : 3 / (dist + 1);
              }
            }

            return (
              <div
                key={card.src}
                onMouseEnter={() => setHoveredSlot(slotIdx)}
                onClick={() => setCenterIndex(cardIdx)}
                className="fan-card absolute h-[20rem] w-[11.4rem] cursor-pointer overflow-hidden rounded-2xl shadow-[0_12px_28px_-10px_rgba(20,17,15,0.48)] transition-all duration-500 ease-out will-change-transform sm:h-[25rem] sm:w-[14.3rem] md:h-[30rem] md:w-[17.1rem] lg:h-[34rem] lg:w-[19.4rem]"
                style={{
                  transform: `translate3d(${x}rem, ${y}rem, 0) rotate(${rot}deg) scale(${scale})`,
                  zIndex: base.zIndex,
                }}
              >
                <img
                  src={card.src}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 text-center">
                  <span className="font-serif text-sm text-white drop-shadow">
                    {card.title}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Left / Right Fan Controls */}
      <div className="mt-2 flex w-full max-w-md items-center justify-center gap-3 px-4 sm:gap-4">
        <button
          type="button"
          onClick={() => rotateFan('left')}
          aria-label="Carte précédente"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-surface text-brand shadow-sm transition-colors hover:bg-brand hover:text-text-light cursor-pointer"
        >
          <ChevronLeft className="size-5" />
        </button>
        <span className="min-w-0 flex-1 text-center font-serif text-[14px] leading-snug text-brand sm:flex-initial sm:text-[16px]">
          {cards[centerIndex]?.title}
        </span>
        <button
          type="button"
          onClick={() => rotateFan('right')}
          aria-label="Carte suivante"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-surface text-brand shadow-sm transition-colors hover:bg-brand hover:text-text-light cursor-pointer"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  );
};

/* ============================================================================
   10. GALLERY VIEWS (Interactive 3D Fibonacci Sphere + Tilt Grid on /photos-videos)
   Matches chunk 0u9blvdeetz-..js -> GalleryViews & Sphere
   ============================================================================ */
const degToRad = (deg: number) => (Math.PI / 180) * deg;
const wrapAngle = (angle: number) => {
  let a = angle;
  while (a > 180) a -= 360;
  while (a < -180) a += 360;
  return a;
};

const FibonacciSphereGallery: React.FC<{
  images: string[];
  maxSize?: number;
  autoRotateSpeed?: number;
  dragSensitivity?: number;
  momentumDecay?: number;
  maxRotationSpeed?: number;
  tileScale?: number;
}> = ({
  images,
  maxSize = 620,
  autoRotateSpeed = 0.18,
  dragSensitivity = 0.6,
  momentumDecay = 0.95,
  maxRotationSpeed = 6,
  tileScale = 0.15,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const velocity = useRef({ x: 0, y: 0 });

  const [size, setSize] = useState(560);
  const [rot, setRot] = useState({ x: 12, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const coords = useMemo(() => {
    const count = images.length;
    const goldenAngle = (2 * Math.PI) / ((1 + Math.sqrt(5)) / 2);
    return Array.from({ length: count }, (_, idx) => ({
      phi: 15 + (Math.acos(1 - (2 * (idx + 0.5)) / count) / Math.PI) * 150,
      theta: ((goldenAngle * idx * 180) / Math.PI) % 360,
    }));
  }, [images.length]);

  useEffect(() => {
    const measure = () => {
      const w = containerRef.current?.clientWidth ?? maxSize;
      setSize(Math.min(maxSize, Math.max(240, w)));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [maxSize]);

  useEffect(() => {
    const tick = () => {
      if (!dragging) {
        velocity.current = {
          x: velocity.current.x * momentumDecay,
          y: velocity.current.y * momentumDecay,
        };
        setRot((prev) => ({
          x: wrapAngle(prev.x + velocity.current.x),
          y: wrapAngle(prev.y + velocity.current.y + autoRotateSpeed),
        }));
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [dragging, momentumDecay, autoRotateSpeed]);

  const handleMove = useCallback(
    (clientX: number, clientY: number) => {
      const clamp = (v: number) =>
        Math.max(-maxRotationSpeed, Math.min(maxRotationSpeed, v));
      const dy = clamp((clientX - pointerPos.current.x) * dragSensitivity);
      const dx = clamp(-(clientY - pointerPos.current.y) * dragSensitivity);
      setRot((prev) => ({
        x: wrapAngle(prev.x + dx),
        y: wrapAngle(prev.y + dy),
      }));
      velocity.current = { x: dx, y: dy };
      pointerPos.current = { x: clientX, y: clientY };
    },
    [dragSensitivity, maxRotationSpeed]
  );

  useEffect(() => {
    if (!dragging) return;
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) handleMove(t.clientX, t.clientY);
    };
    const onEnd = () => setDragging(false);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onEnd);
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchend', onEnd);
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onEnd);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onEnd);
    };
  }, [dragging, handleMove]);

  useEffect(() => {
    if (!lightboxImg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImg(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxImg]);

  const radius = 0.38 * size;
  const baseTile = size * tileScale;

  const startDrag = (clientX: number, clientY: number) => {
    velocity.current = { x: 0, y: 0 };
    pointerPos.current = { x: clientX, y: clientY };
    setDragging(true);
  };

  return (
    <div ref={containerRef} className="w-full">
      <div
        className="relative mx-auto cursor-grab touch-none select-none isolate active:cursor-grabbing"
        style={{ width: size, height: size }}
        onMouseDown={(e) => {
          e.preventDefault();
          startDrag(e.clientX, e.clientY);
        }}
        onTouchStart={(e) => {
          const t = e.touches[0];
          if (t) startDrag(t.clientX, t.clientY);
        }}
      >
        {size > 0 &&
          images.map((src, idx) => {
            const c = coords[idx];
            if (!c) return null;
            const phi = degToRad(c.phi);
            const theta = degToRad(c.theta);
            const ry = degToRad(rot.y);
            const rx = degToRad(rot.x);

            let x = radius * Math.sin(phi) * Math.cos(theta);
            const y0 = radius * Math.cos(phi);
            let z = radius * Math.sin(phi) * Math.sin(theta);

            const xRot = x * Math.cos(ry) + z * Math.sin(ry);
            z = -x * Math.sin(ry) + z * Math.cos(ry);
            x = xRot;

            const y = y0 * Math.cos(rx) - z * Math.sin(rx);
            z = y0 * Math.sin(rx) + z * Math.cos(rx);

            const depthNorm = (z + radius) / (2 * radius);
            const tileDiam = baseTile * (0.55 + 0.55 * depthNorm);

            return (
              <button
                key={src}
                type="button"
                className="absolute rounded-full ring-2 ring-gold/40 transition-transform duration-200 cursor-pointer"
                style={{
                  width: tileDiam,
                  height: tileDiam,
                  left: size / 2 + x,
                  top: size / 2 - y,
                  opacity: 0.35 + 0.65 * depthNorm,
                  zIndex: Math.round(1000 + z),
                  transform: `translate(-50%, -50%) scale(${
                    hoveredIdx === idx ? 1.25 : 1
                  })`,
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => !dragging && setLightboxImg(src)}
                aria-label={`Agrandir la photo ${idx + 1}`}
              >
                <span className="relative block h-full w-full overflow-hidden rounded-full shadow-[0_6px_16px_-6px_rgba(20,17,15,0.65)]">
                  <img
                    src={src}
                    alt={`Buffet et créations culinaires Royal Flavour by AFA — photo ${
                      idx + 1
                    }`}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </span>
              </button>
            );
          })}
      </div>

      {lightboxImg &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-dark/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setLightboxImg(null)}
          >
            <div
              className="relative w-full max-w-[720px] overflow-hidden rounded-2xl bg-surface"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] bg-black">
                <img
                  src={lightboxImg}
                  alt="Réception Royal Flavour by AFA"
                  className="h-full w-full object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                aria-label="Fermer"
                className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-brand/85 text-text-light transition-colors hover:bg-brand cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export const GalleryViews: React.FC<{ images?: string[] }> = ({
  images = SOURCE_IMAGES.sphere,
}) => {
  const { t } = useLang();
  const [view, setView] = useState<'sphere' | 'grid'>('sphere');
  const [gridLightbox, setGridLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (!gridLightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGridLightbox(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [gridLightbox]);

  return (
    <div>
      {/* View Toggle: Sphère / Grille */}
      <div
        role="group"
        aria-label={t('Affichage de la galerie', 'Gallery view mode')}
        className="mx-auto flex w-fit items-center gap-1 border border-gold/40 bg-surface p-1"
      >
        <button
          type="button"
          onClick={() => setView('sphere')}
          aria-pressed={view === 'sphere'}
          className={`flex items-center gap-2 px-4 py-2 font-sans text-[12px] font-semibold uppercase tracking-[1px] transition-colors duration-300 cursor-pointer ${
            view === 'sphere'
              ? 'bg-brand text-text-light'
              : 'text-brand hover:bg-gold-tint'
          }`}
        >
          <Globe className="size-4" />
          {t('Sphère', 'Sphere')}
        </button>
        <button
          type="button"
          onClick={() => setView('grid')}
          aria-pressed={view === 'grid'}
          className={`flex items-center gap-2 px-4 py-2 font-sans text-[12px] font-semibold uppercase tracking-[1px] transition-colors duration-300 cursor-pointer ${
            view === 'grid'
              ? 'bg-brand text-text-light'
              : 'text-brand hover:bg-gold-tint'
          }`}
        >
          <Grid3X3 className="size-4" />
          {t('Grille', 'Grid')}
        </button>
      </div>

      {view === 'sphere' ? (
        <>
          <div className="mt-10">
            <FibonacciSphereGallery images={images} />
          </div>
          <p className="mt-6 text-center font-body text-[13px] text-text-dark/70">
            {t(
              'Faites glisser pour explorer, cliquez sur une photo pour l’agrandir.',
              'Drag to explore, click any photo to enlarge.'
            )}
          </p>
        </>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((src, idx) => (
            <TiltImage
              key={src}
              src={src}
              alt={`Buffet et plats servis par Royal Flavour by AFA — photo ${idx + 1}`}
              className="aspect-[4/3] w-full"
              onClick={() => setGridLightbox(src)}
            />
          ))}
        </div>
      )}

      {gridLightbox &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-dark/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setGridLightbox(null)}
          >
            <div
              className="relative w-full max-w-[720px] overflow-hidden rounded-2xl bg-surface"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] bg-black">
                <img
                  src={gridLightbox}
                  alt="Réception Royal Flavour by AFA"
                  className="h-full w-full object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => setGridLightbox(null)}
                aria-label="Fermer"
                className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-brand/85 text-text-light transition-colors hover:bg-brand cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

/* ============================================================================
   11. SUBPAGE HERO BANNER (Matches source subpage hero banner exactly)
   ============================================================================ */
export const SubpageHeroBanner: React.FC<{
  title: string;
  bgImage: string;
  subtitle?: string;
}> = ({ title, bgImage, subtitle }) => (
  <section
    className="relative flex min-h-[280px] items-end justify-center overflow-hidden bg-cover bg-center bg-no-repeat pt-32 pb-10 sm:min-h-[340px] sm:pt-36 sm:pb-12 md:min-h-[420px] md:pt-44 md:pb-16"
    style={{ backgroundImage: `url(${bgImage})` }}
  >
    <div className="absolute inset-0 bg-overlay/60" />
    <div className="relative max-w-4xl px-4 text-center animate-fade-in-down">
      <h1 className="section-title-light text-[38px] leading-[1.1] break-words sm:text-[58px] md:text-[74px] lg:text-[86.4px]">
        {title}
      </h1>
      <hr className="rule-gold mt-4" />
      {subtitle && (
        <p className="mt-3 font-serif text-[15px] text-text-light/90 sm:text-[18px]">
          {subtitle}
        </p>
      )}
    </div>
  </section>
);
