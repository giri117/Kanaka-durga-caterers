import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Star, Award, Phone, Play, Pause } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { AnimatedCounter } from './AnimatedCounter';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';
import lavishGuestsTopImg from '../assets/images/lavish_copper_guests_top_v2_1796824204365.jpg';

interface HeroSectionProps {
  currentLang: Language;
  onPlanBudgetClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLang, onPlanBudgetClick }) => {
  const t = translations[currentLang];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [videoError, setVideoError] = useState<boolean>(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || videoError) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      videoEl.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [videoError]);

  const handleToggleVideo = () => {
    const videoEl = videoRef.current;
    if (!videoEl || videoError) return;

    if (videoEl.paused) {
      videoEl
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#11100E] border-b border-[#2E271C]/60"
    >
      {/* Subtle Burnished Gold Ambient Glow Behind Left Text */}
      <div className="absolute -top-6 left-1/4 w-[28rem] h-[28rem] bg-[#D4AF37]/8 rounded-full blur-3xl pointer-events-none z-0 animate-orb-drift" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#E5C158]/5 rounded-full blur-3xl pointer-events-none z-0 animate-orb-drift" />

      <div className="pt-10 pb-14 lg:pt-12 lg:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Clean Obsidian Background for Text, CTAs & Stats */}
          <div className="lg:col-span-7 space-y-6 relative z-10">
            {/* Established Line */}
            <div className="animate-hero-fade-1 inline-flex items-center gap-2 text-[#E5C158] text-xs font-semibold tracking-wider uppercase">
              <Award className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span>{t.hero.estBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="animate-hero-fade-2 font-display-lg text-display-lg text-[#F7F1E5] tracking-tight">
              {t.hero.titlePart1}{' '}
              <span className="text-[#E5C158] italic font-serif">{t.hero.titleHighlight}</span>{' '}
              {t.hero.titlePart2}
            </h1>

            {/* Description */}
            <p className="animate-hero-fade-3 text-base sm:text-lg text-[#D4C8B6] leading-relaxed max-w-2xl">
              {t.hero.desc}
            </p>

            {/* CTA Action Buttons */}
            <div className="animate-hero-fade-4 flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onPlanBudgetClick}
                className="btn-gold-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 hover:-translate-y-0.5 text-[#141210] font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-[#D4AF37]/25 transition-all active:scale-[0.98] cursor-pointer group"
              >
                <Calendar className="w-5 h-5 text-[#141210] group-hover:rotate-6 transition-transform" />
                <span>{t.hero.planBudget}</span>
              </button>

              {/* Official WhatsApp Button */}
              <a
                href={CONTACTS.whatsappPrimary()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1E5838] hover:bg-[#256D47] hover:-translate-y-0.5 text-white border border-[#2E7D52]/70 font-bold text-sm sm:text-base tracking-wide shadow-md transition-all active:scale-[0.98] cursor-pointer group"
              >
                <WhatsAppIcon className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                <span>{t.hero.whatsappDirect}</span>
              </a>
            </div>

            {/* Client Reviews Link */}
            <div className="animate-hero-fade-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#E5C158] hover:underline cursor-pointer group"
              >
                <Star className="w-4 h-4 fill-current text-[#E5C158] group-hover:rotate-12 transition-transform" />
                <span>{t.hero.reviewsLink}</span>
              </button>
            </div>

            {/* 5 Stat / Trust Pillars */}
            <div className="animate-hero-fade-5 pt-6 grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 border-t border-[#2E271C]">
              {/* Stat 1 */}
              <div
                className="bg-[#1C1915] border border-[#332B1E] rounded-lg p-2.5 sm:p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_10px_24px_-10px_rgba(212,175,55,0.28)] flex flex-col justify-center min-w-0"
                title={`${t.hero.statYears}: ${t.hero.statYearsSub}`}
              >
                <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-bold text-[#E5C158] leading-tight tabular-nums">
                  {currentLang === 'en' ? <AnimatedCounter target={26} suffix="+" /> : t.hero.statYears}
                </span>
                <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#A89984] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                  {t.hero.statYearsSub}
                </span>
              </div>

              {/* Stat 2 */}
              <div
                className="bg-[#1C1915] border border-[#332B1E] rounded-lg p-2.5 sm:p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_10px_24px_-10px_rgba(212,175,55,0.28)] flex flex-col justify-center min-w-0"
                title={`${t.hero.statOccasions}: ${t.hero.statOccasionsSub}`}
              >
                <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-bold text-[#E5C158] leading-tight tabular-nums">
                  {currentLang === 'en' ? <AnimatedCounter target={1000} suffix="+" formatLocale /> : t.hero.statOccasions}
                </span>
                <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#A89984] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                  {t.hero.statOccasionsSub}
                </span>
              </div>

              {/* Stat 3 */}
              <div
                className="bg-[#1C1915] border border-[#332B1E] rounded-lg p-2.5 sm:p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#4ADE80]/50 hover:shadow-[0_10px_24px_-10px_rgba(74,222,128,0.22)] flex flex-col justify-center min-w-0"
                title={`${t.hero.statPure}: ${t.hero.statPureSub}`}
              >
                <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-bold text-[#6EE7B7] leading-tight">
                  {t.hero.statPure}
                </span>
                <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#A89984] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                  {t.hero.statPureSub}
                </span>
              </div>

              {/* Stat 4 */}
              <div
                className="bg-[#1C1915] border border-[#332B1E] rounded-lg p-2.5 sm:p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_10px_24px_-10px_rgba(212,175,55,0.28)] flex flex-col justify-center min-w-0"
                title={`${t.hero.statFssai}: ${t.hero.statFssaiSub}`}
              >
                <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-bold text-[#E5C158] leading-tight">
                  {t.hero.statFssai}
                </span>
                <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#A89984] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                  {t.hero.statFssaiSub}
                </span>
              </div>

              {/* Stat 5 */}
              <div
                className="col-span-2 sm:col-span-1 bg-[#1C1915] border border-[#332B1E] rounded-lg p-2.5 sm:p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 hover:shadow-[0_10px_24px_-10px_rgba(212,175,55,0.28)] flex flex-col justify-center min-w-0"
                title={`${t.hero.statExport}: ${t.hero.statExportSub}`}
              >
                <span className="block font-serif text-base sm:text-lg md:text-[17px] lg:text-[18px] xl:text-[20px] font-bold text-[#E5C158] leading-tight tracking-tight">
                  {t.hero.statExport}
                </span>
                <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#A89984] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                  {t.hero.statExportSub}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Banana-Leaf Feast Video Strictly on Right Side Below Direct Desk */}
          {/* Note: No transform/animation class on this wrapper so lg:static allows absolute video child to anchor to #hero */}
          <div className="lg:col-span-5 relative lg:static flex flex-col justify-between gap-3.5 lg:gap-4 lg:min-h-full">
            {/* Top Bar: Direct Desk & Video Play/Pause Control */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 animate-hero-card">
              <div className="flex-1 min-w-[230px] flex items-center justify-between bg-[#141210]/88 backdrop-blur-md px-3.5 py-2.5 rounded-xl text-[#F7F1E5] text-xs border border-[#D4AF37]/40 shadow-lg">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[#D4C8B6] font-medium">{t.hero.directDesk}</span>
                </div>
                <div className="flex items-center gap-1.5 font-bold font-mono tabular-nums">
                  <a
                    href={CONTACTS.primaryTelLink}
                    className="text-[#E5C158] hover:text-[#F7DF94] transition-colors cursor-pointer"
                  >
                    7416122442
                  </a>
                  <span className="text-[#A89984]">/</span>
                  <a
                    href={CONTACTS.dispatchTelLink}
                    className="text-[#E5C158] hover:text-[#F7DF94] transition-colors cursor-pointer"
                  >
                    8686865943
                  </a>
                </div>
              </div>

              {!videoError && (
                <button
                  type="button"
                  onClick={handleToggleVideo}
                  aria-label={isPlaying ? t.hero.pauseVideo : t.hero.playVideo}
                  title={isPlaying ? t.hero.pauseVideo : t.hero.playVideo}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#141210]/88 backdrop-blur-md border border-[#D4AF37]/40 text-[#E5C158] hover:text-[#F7DF94] hover:border-[#E5C158] transition-colors cursor-pointer shadow-lg"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              )}
            </div>

            {/* Video Layer: Dedicated 16:9 frame above Royal Pelli Bhojanam on mobile/tablet; right-side backdrop on desktop */}
            <div className="relative lg:absolute lg:left-[53%] lg:right-0 lg:top-[100px] lg:bottom-[145px] z-0 pointer-events-none select-none overflow-hidden bg-[#11100E] flex items-center justify-center rounded-2xl lg:rounded-none border border-[#D4AF37]/35 lg:border-0 shadow-xl lg:shadow-none">
              <div className="relative w-full aspect-video overflow-hidden">
                {!videoError ? (
                  <video
                    ref={videoRef}
                    src="/assets/hero_feast_bg.mp4"
                    poster={lavishGuestsTopImg}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onError={() => setVideoError(true)}
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <img
                    src={lavishGuestsTopImg}
                    alt="South Indian wedding banquet guests dining on lavish banana leaf feasts with copper water glasses on the left, sweets, curries, curd pot, killi, and nut-topped ice cream"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center animate-ken-burns"
                  />
                )}

                {/* Soft Edge Feathering into #11100E Obsidian */}
                <div className="hidden lg:block absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#11100E]/90 via-[#11100E]/35 to-transparent" />
                <div className="hidden lg:block absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#11100E]/95 via-[#11100E]/45 to-transparent" />
                <div className="hidden lg:block absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#11100E] via-[#11100E]/50 to-transparent" />
              </div>
            </div>

            {/* Desktop Middle Open Spacer: Leaves Right-Side Feast Video Clearly Visible */}
            <div className="hidden lg:block lg:flex-1 lg:min-h-[340px]" aria-hidden="true" />

            {/* Royal Pelli Bhojanam Section (Placed below the video on mobile/tablet) */}
            <div className="relative z-10 rounded-2xl overflow-hidden border border-[#D4AF37]/45 bg-[#141210]/92 lg:bg-[#141210]/88 backdrop-blur-md shadow-2xl animate-hero-card">
              <div className="px-4 py-3 border-b border-[#332B1E]/80">
                <div className="inline-block px-2.5 py-0.5 rounded bg-[#D4AF37] text-[#141210] text-[10px] font-bold uppercase tracking-wider mb-1 shadow">
                  {t.hero.heroCardTitle}
                </div>
                <p className="font-serif text-sm sm:text-base font-semibold text-[#F7F1E5] leading-snug">
                  {t.hero.heroCardSub}
                </p>
              </div>
              <div className="p-2.5 grid grid-cols-3 divide-x divide-[#332B1E] text-center text-[11px] text-[#D4C8B6]">
                <div className="px-2">
                  <span className="text-[#E5C158] font-bold block">{t.hero.feat1Title}</span>
                  <span>{t.hero.feat1Sub}</span>
                </div>
                <div className="px-2">
                  <span className="text-[#6EE7B7] font-bold block">{t.hero.feat2Title}</span>
                  <span>{t.hero.feat2Sub}</span>
                </div>
                <div className="px-2">
                  <span className="text-[#E5C158] font-bold block">{t.hero.feat3Title}</span>
                  <span>{t.hero.feat3Sub}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
