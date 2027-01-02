import React, { useEffect, useRef } from 'react';
import { Package, Star, ArrowRight } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';
import heroBiryaniVesselsImg from '../assets/images/hero_biryani_cashews_steam_1798890332531.jpg';

interface HeroSectionProps {
  currentLang: Language;
  loaderDone?: boolean;
  onPlanBudgetClick?: () => void;
}

const EXPLORE_PRODUCTS_LABEL: Record<Language, string> = {
  en: 'Explore our products',
  te: 'మా ఉత్పత్తులను చూడండి',
  hi: 'हमारे उत्पाद देखें',
  ta: 'எங்கள் தயாரிப்புகளைப் பார்க்க',
  ml: 'ഞങ്ങളുടെ ഉൽപ്പന്നങ്ങൾ കാണുക',
  kn: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ',
};

interface SmokePuff {
  emitterIdx: number;
  xOffset: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  growth: number;
  alpha: number;
  maxAlpha: number;
  age: number;
  life: number;
  swirlPhase: number;
  swirlAmp: number;
  warmth: number;
}

// Normalized (x, y) mouth positions inside the 16:9 hero feast image:
// 0: Jackfruit Biryani (left), 1: Mutton Biryani (center), 2: Chicken Curry (right)
const VESSEL_EMITTERS = [
  { nx: 0.31, ny: 0.51, spread: 0.036, intensity: 1.0, riseFactor: 0.95 },
  { nx: 0.49, ny: 0.59, spread: 0.044, intensity: 1.35, riseFactor: 1.15 },
  { nx: 0.72, ny: 0.72, spread: 0.042, intensity: 1.1, riseFactor: 1.05 },
];

const IMAGE_ASPECT = 16 / 9;

function mapImagePointToCover(
  nx: number,
  ny: number,
  containerW: number,
  containerH: number
) {
  const containerAspect = containerW / Math.max(containerH, 1);
  let drawW = containerW;
  let drawH = containerH;
  let offsetX = 0;
  let offsetY = 0;

  if (containerAspect > IMAGE_ASPECT) {
    drawW = containerW;
    drawH = containerW / IMAGE_ASPECT;
    offsetY = (containerH - drawH) * 0.5;
  } else {
    drawH = containerH;
    drawW = containerH * IMAGE_ASPECT;
    offsetX = (containerW - drawW) * 0.5;
  }

  return {
    x: offsetX + nx * drawW,
    y: offsetY + ny * drawH,
    drawW,
    drawH,
  };
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentLang,
  loaderDone = true,
}) => {
  const t = translations[currentLang];
  const smokeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const canvas = smokeCanvasRef.current;
    const container = bgContainerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let lastTime = performance.now();

    // Soft pre-rendered radial smoke sprite for smooth 60fps billowing wisps
    const spriteSize = 160;
    const sprite = document.createElement('canvas');
    sprite.width = spriteSize;
    sprite.height = spriteSize;
    const sCtx = sprite.getContext('2d');
    if (sCtx) {
      const half = spriteSize / 2;
      const grad = sCtx.createRadialGradient(half, half, 4, half, half, half);
      grad.addColorStop(0, 'rgba(255, 248, 236, 0.92)');
      grad.addColorStop(0.35, 'rgba(246, 236, 218, 0.55)');
      grad.addColorStop(0.7, 'rgba(232, 218, 196, 0.18)');
      grad.addColorStop(1, 'rgba(220, 206, 184, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, spriteSize, spriteSize);
    }

    const puffs: SmokePuff[] = [];

    const spawnPuff = (emitterIdx: number, preWarm = false): SmokePuff => {
      const em = VESSEL_EMITTERS[emitterIdx];
      const life = 4.2 + Math.random() * 2.8;
      const age = preWarm ? Math.random() * life : 0;
      const baseRadius = 22 + Math.random() * 20;
      const growth = 22 + Math.random() * 18;
      return {
        emitterIdx,
        xOffset: (Math.random() - 0.5) * 2 * em.spread,
        y: -Math.random() * 10,
        vx: (Math.random() - 0.5) * 14,
        vy: -(38 + Math.random() * 28) * em.riseFactor,
        radius: baseRadius + age * growth * 0.45,
        growth,
        alpha: 0,
        maxAlpha: (0.26 + Math.random() * 0.16) * em.intensity,
        age,
        life,
        swirlPhase: Math.random() * Math.PI * 2,
        swirlAmp: 12 + Math.random() * 20,
        warmth: Math.random(),
      };
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    // Pre-populate realistic smoke already rising above all 3 hot food vessels
    VESSEL_EMITTERS.forEach((em, idx) => {
      const count = Math.round(14 * em.intensity);
      for (let i = 0; i < count; i++) {
        puffs.push(spawnPuff(idx, true));
      }
    });

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        p.age += dt;
        if (p.age >= p.life) {
          puffs[i] = spawnPuff(p.emitterIdx, false);
          continue;
        }

        const progress = p.age / p.life;
        const em = VESSEL_EMITTERS[p.emitterIdx];
        const anchor = mapImagePointToCover(em.nx, em.ny, width, height);

        const riseDist = Math.abs(p.vy) * p.age;
        const swirl =
          Math.sin(p.swirlPhase + p.age * 1.15) * p.swirlAmp * (0.4 + progress * 1.1);
        const drawX =
          anchor.x + p.xOffset * anchor.drawW + p.vx * p.age + swirl;
        const drawY = anchor.y + p.y - riseDist;
        const r = p.radius + p.growth * p.age * 0.72;

        // Smooth fade-in right out of the vessel mouth, long billowing fade-out near top
        let alpha = p.maxAlpha;
        if (progress < 0.16) {
          alpha *= progress / 0.16;
        } else if (progress > 0.55) {
          alpha *= Math.max(0, 1 - (progress - 0.55) / 0.45);
        }

        ctx.globalAlpha = Math.min(0.55, alpha);
        ctx.drawImage(sprite, drawX - r, drawY - r, r * 2, r * 2);
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#11100E] border-b border-[#2E271C]/70"
    >
      {/* Full-Bleed Steaming Feast Background (3 Vessels: Jackfruit Biryani, Mutton Biryani, Chicken Curry + Raita & Sweets Buckets + Pot Curd) */}
      <div
        ref={bgContainerRef}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <img
          src={heroBiryaniVesselsImg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-82"
        />

        {/* Continuous billowing hot smoke/steam rising directly from both biryanis & chicken curry */}
        <canvas
          ref={smokeCanvasRef}
          className="absolute inset-0 h-full w-full mix-blend-screen opacity-90"
        />

        {/* Balanced warm gradient scrims so the steaming vessels & smoke stay vivid while text stays crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#11100E]/60 via-[#11100E]/30 to-[#11100E]/82" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 82% 72% at 50% 50%, rgba(17,16,14,0.12) 0%, rgba(17,16,14,0.58) 100%)',
          }}
        />
      </div>

      {/* Subtle Burnished Gold Ambient Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[44rem] h-[24rem] bg-[#D4AF37]/8 rounded-full blur-3xl pointer-events-none z-0 animate-orb-drift" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto pt-8 pb-14 sm:pt-11 sm:pb-20 lg:pt-14 lg:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center w-full space-y-9 sm:space-y-12">
          {/* Top Elegant 4 Stat / Trust Pillars Bar with Rolling Numbers */}
          <div className="animate-hero-fade-1 w-full rounded-2xl bg-[#16130F]/75 backdrop-blur-md border border-[#D4AF37]/35 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.9)] overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#D4AF37]/20">
              {/* Stat 1: 27+ Years (Rolling Number) */}
              <div
                className="group relative px-4 py-5 sm:px-6 sm:py-6 flex flex-col items-center justify-center min-w-0 border-r border-[#D4AF37]/20 lg:border-r-0 transition-colors duration-300 hover:bg-[#D4AF37]/[0.06]"
                title={`${t.hero.statYears}: ${t.hero.statYearsSub}`}
              >
                <span className="block font-serif text-2xl sm:text-3xl font-semibold text-[#F5D67B] leading-none tabular-nums tracking-tight drop-shadow-sm">
                  <AnimatedCounter target={27} suffix="+" durationMs={1300} active={loaderDone} />
                </span>
                <span className="font-small-label block text-[10.5px] sm:text-[11px] text-[#E5DAC8] uppercase tracking-[0.14em] mt-2 leading-tight whitespace-normal break-words">
                  {t.hero.statYearsSub}
                </span>
              </div>

              {/* Stat 2: 15,000+ Occasions (Rolling Number) */}
              <div
                className="group relative px-4 py-5 sm:px-6 sm:py-6 flex flex-col items-center justify-center min-w-0 transition-colors duration-300 hover:bg-[#D4AF37]/[0.06]"
                title={`${t.hero.statOccasions}: ${t.hero.statOccasionsSub}`}
              >
                <span className="block font-serif text-2xl sm:text-3xl font-semibold text-[#F5D67B] leading-none tabular-nums tracking-tight drop-shadow-sm">
                  <AnimatedCounter target={15000} suffix="+" formatLocale durationMs={1600} active={loaderDone} />
                </span>
                <span className="font-small-label block text-[10.5px] sm:text-[11px] text-[#E5DAC8] uppercase tracking-[0.14em] mt-2 leading-tight whitespace-normal break-words">
                  {t.hero.statOccasionsSub}
                </span>
              </div>

              {/* Stat 3: FSSAI Certified */}
              <div
                className="group relative px-4 py-5 sm:px-6 sm:py-6 flex flex-col items-center justify-center min-w-0 border-r border-[#D4AF37]/20 lg:border-r-0 transition-colors duration-300 hover:bg-[#D4AF37]/[0.06]"
                title={`${t.hero.statFssai}: ${t.hero.statFssaiSub}`}
              >
                <span className="block font-serif text-2xl sm:text-3xl font-semibold text-[#F5D67B] leading-none tracking-tight drop-shadow-sm">
                  {t.hero.statFssai}
                </span>
                <span className="font-small-label block text-[10.5px] sm:text-[11px] text-[#E5DAC8] uppercase tracking-[0.14em] mt-2 leading-tight whitespace-normal break-words">
                  {t.hero.statFssaiSub}
                </span>
              </div>

              {/* Stat 4: Worldwide Product is PARCEL available */}
              <div
                className="group relative px-4 py-5 sm:px-6 sm:py-6 flex flex-col items-center justify-center min-w-0 transition-colors duration-300 hover:bg-[#D4AF37]/[0.06]"
                title={`${t.hero.statExport} ${t.hero.statExportSub}`}
              >
                <span className="block font-serif text-2xl sm:text-3xl font-semibold text-[#F5D67B] leading-none tracking-tight drop-shadow-sm">
                  {t.hero.statExport}
                </span>
                <span className="font-small-label block text-[11px] sm:text-[12px] text-[#E5DAC8] tracking-[0.04em] mt-2 leading-tight whitespace-normal break-words">
                  {t.hero.statExportSub}
                </span>
              </div>
            </div>
          </div>

          {/* Full-Width Main Headline */}
          <h1 className="animate-hero-fade-2 w-full font-display-lg text-[clamp(2rem,4.6vw,4.15rem)] text-[#F7F1E5] tracking-tight leading-[1.12] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
            {t.hero.titlePart1}{' '}
            <span className="font-highlighted-heading text-[#F0CF70] italic">{t.hero.titleHighlight}</span>{' '}
            {t.hero.titlePart2}
          </h1>

          {/* Primary Action: Explore our products (Parcel Menu Redirect) */}
          <div className="animate-hero-fade-3 flex flex-col items-center gap-4 pt-1">
            <a
              href="/?page=worldwide-menu"
              className="font-btn btn-gold-shimmer inline-flex items-center gap-2.5 px-7 sm:px-9 py-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E5C158] to-[#C89B3C] hover:brightness-110 hover:-translate-y-0.5 text-[#141210] text-sm sm:text-base font-bold tracking-wide shadow-[0_12px_32px_-8px_rgba(212,175,55,0.5)] transition-all duration-200 active:scale-[0.98] cursor-pointer group"
            >
              <Package className="w-5 h-5 text-[#141210] group-hover:scale-110 transition-transform shrink-0" />
              <span>{EXPLORE_PRODUCTS_LABEL[currentLang]}</span>
              <ArrowRight className="w-4 h-4 text-[#141210] group-hover:translate-x-1 transition-transform shrink-0" />
            </a>

            {/* Client Reviews Link */}
            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F7DF94]/95 hover:text-[#F7DF94] hover:underline cursor-pointer group drop-shadow-sm"
            >
              <Star className="w-4 h-4 fill-current text-[#E5C158] group-hover:rotate-12 transition-transform shrink-0" />
              <span>{t.hero.reviewsLink}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
