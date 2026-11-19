import React from 'react';
import { Calendar, Star, Award, Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { AnimatedCounter } from './AnimatedCounter';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';
import royalPelliBhojanamImg from '../assets/images/royal_pelli_bhojanam_1791140453765.jpg';

interface HeroSectionProps {
  currentLang: Language;
  onPlanBudgetClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLang, onPlanBudgetClick }) => {
  const t = translations[currentLang];

  return (
    <section id="hero" className="relative pt-10 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative Burnished Gold Ambient Glow */}
      <div className="absolute -top-6 right-1/4 w-[28rem] h-[28rem] bg-[#D4AF37]/12 rounded-full blur-3xl pointer-events-none -z-10 animate-orb-drift" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#E5C158]/6 rounded-full blur-3xl pointer-events-none -z-10 animate-orb-drift" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Core Narrative & Action */}
        <div className="lg:col-span-7 space-y-6">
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
              className="btn-gold-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 hover:-translate-y-0.5 text-[#141210] font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-[#D4AF37]/20 transition-all active:scale-[0.98] cursor-pointer group"
            >
              <Calendar className="w-5 h-5 text-[#141210] group-hover:rotate-6 transition-transform" />
              <span>{t.hero.planBudget}</span>
            </button>

            {/* Official WhatsApp Button */}
            <a
              href={CONTACTS.whatsappPrimary()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1E5838] hover:bg-[#256D47] hover:-translate-y-0.5 text-white border border-[#2E7D52]/60 font-bold text-sm sm:text-base tracking-wide shadow-md transition-all active:scale-[0.98] cursor-pointer group"
            >
              <WhatsAppIcon className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
              <span>{t.hero.whatsappDirect}</span>
            </a>
          </div>

          {/* Client Reviews Link */}
          <div className="animate-hero-fade-4 pt-1">
            <button
              type="button"
              onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#E5C158] hover:underline cursor-pointer group"
            >
              <Star className="w-4 h-4 fill-current text-[#E5C158] group-hover:rotate-12 transition-transform" />
              <span>{t.hero.reviewsLink}</span>
            </button>
          </div>

          {/* 5 Stat / Trust Pillars - Zero text hidden or cut off with mouseover titles */}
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

        {/* Right Column: Hero Visual Card with Authenticated South Indian Wedding Food on Banana Leaf */}
        <div className="lg:col-span-5 relative space-y-2.5 animate-hero-card">
          {/* Direct Dial Header shifted ABOVE the image */}
          <div className="flex items-center justify-between bg-[#1C1915] px-4 py-2.5 rounded-xl text-[#F7F1E5] text-xs border border-[#D4AF37]/35 shadow-md">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
              </span>
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[#D4C8B6] font-medium">{t.hero.directDesk}</span>
            </div>
            <div className="flex items-center gap-1.5 font-bold font-mono tabular-nums">
              <a href={CONTACTS.primaryTelLink} className="text-[#E5C158] hover:text-[#F7DF94] transition-colors cursor-pointer">
                7416122442
              </a>
              <span className="text-[#A89984]">/</span>
              <a href={CONTACTS.dispatchTelLink} className="text-[#E5C158] hover:text-[#F7DF94] transition-colors cursor-pointer">
                8686865943
              </a>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF37]/45 bg-[#181613] group hover:border-[#E5C158]/75 transition-colors duration-500">
            {/* Authenticated South Indian Wedding Feast on Banana Leaf Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={royalPelliBhojanamImg}
                alt="Kanaka Durga Caterers Royal Pelli Bhojanam - Authentic South Indian Wedding Feast on Banana Leaf"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center animate-ken-burns group-hover:scale-105 transition-transform duration-700"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

              {/* Bottom Overlays */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="inline-block px-3 py-1 rounded bg-[#D4AF37] text-[#141210] text-[10.5px] font-bold uppercase tracking-wider mb-1.5 shadow">
                  {t.hero.heroCardTitle}
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#F7F1E5] drop-shadow">
                  {t.hero.heroCardSub}
                </h3>
              </div>
            </div>

            {/* Quick Feature Highlights bar below image */}
            <div className="bg-[#141210] p-3 grid grid-cols-3 divide-x divide-[#332B1E] text-center text-[11px] text-[#D4C8B6]">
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
    </section>
  );
};

