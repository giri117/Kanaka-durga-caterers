import React from 'react';
import { Calendar, Star, ExternalLink, Award } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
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
    <section id="hero" className="relative pt-8 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FFEADC]/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Core Narrative & Action */}
        <div className="lg:col-span-7 space-y-6">
          {/* Established Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEEADC] border border-[#D9C3B0] text-[#864F00] text-xs font-semibold tracking-wide shadow-xs">
            <Award className="w-4 h-4 text-[#C97A08]" />
            <span>{t.hero.estBadge}</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display-lg text-display-lg text-on-surface tracking-tight">
            Grand Celebrations, <span className="text-primary italic font-serif">Authentic Flavors,</span> Honest Pricing.
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#534436] leading-relaxed max-w-2xl">
            {t.hero.desc}
          </p>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onPlanBudgetClick}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#864F00] hover:bg-[#683C00] text-white font-bold text-sm sm:text-base tracking-wide shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
              <Calendar className="w-5 h-5 text-[#FFDCBD]" />
              <span>{t.hero.planBudget}</span>
            </button>

            {/* Official WhatsApp Button */}
            <a
              href={CONTACTS.whatsappPrimary()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#306948] hover:bg-[#1E5838] text-white font-bold text-sm sm:text-base tracking-wide shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>{t.hero.whatsappDirect}</span>
            </a>
          </div>

          {/* Google Reviews Link */}
          <div className="pt-1">
            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#864F00] hover:underline"
            >
              <Star className="w-4 h-4 fill-current text-amber-500" />
              <span>{t.hero.reviewsLink}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* 5 Stat / Trust Pillars - Zero text hidden or cut off with mouseover titles */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 border-t border-[#E9D7C9]">
            {/* Stat 1 */}
            <div
              className="bg-[#FFF1E7] border border-[#E9D7C9] rounded-lg p-2.5 sm:p-3 text-center transition-transform hover:-translate-y-0.5 flex flex-col justify-center min-w-0"
              title={`${t.hero.statYears}: ${t.hero.statYearsSub}`}
            >
              <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-bold text-[#864F00] leading-tight">
                {t.hero.statYears}
              </span>
              <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#867463] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                {t.hero.statYearsSub}
              </span>
            </div>

            {/* Stat 2 */}
            <div
              className="bg-[#FFF1E7] border border-[#E9D7C9] rounded-lg p-2.5 sm:p-3 text-center transition-transform hover:-translate-y-0.5 flex flex-col justify-center min-w-0"
              title={`${t.hero.statOccasions}: ${t.hero.statOccasionsSub}`}
            >
              <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-bold text-[#864F00] leading-tight">
                {t.hero.statOccasions}
              </span>
              <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#867463] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                {t.hero.statOccasionsSub}
              </span>
            </div>

            {/* Stat 3 */}
            <div
              className="bg-[#FFF1E7] border border-[#E9D7C9] rounded-lg p-2.5 sm:p-3 text-center transition-transform hover:-translate-y-0.5 flex flex-col justify-center min-w-0"
              title={`${t.hero.statPure}: ${t.hero.statPureSub}`}
            >
              <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-bold text-[#306948] leading-tight">
                {t.hero.statPure}
              </span>
              <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#867463] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                {t.hero.statPureSub}
              </span>
            </div>

            {/* Stat 4 */}
            <div
              className="bg-[#FFF1E7] border border-[#E9D7C9] rounded-lg p-2.5 sm:p-3 text-center transition-transform hover:-translate-y-0.5 flex flex-col justify-center min-w-0"
              title={`${t.hero.statFssai}: ${t.hero.statFssaiSub}`}
            >
              <span className="block font-serif text-lg sm:text-xl lg:text-[22px] font-bold text-[#864F00] leading-tight">
                {t.hero.statFssai}
              </span>
              <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#867463] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                {t.hero.statFssaiSub}
              </span>
            </div>

            {/* Stat 5 */}
            <div
              className="col-span-2 sm:col-span-1 bg-[#FFF1E7] border border-[#E9D7C9] rounded-lg p-2.5 sm:p-3 text-center transition-transform hover:-translate-y-0.5 flex flex-col justify-center min-w-0"
              title={`${t.hero.statExport}: ${t.hero.statExportSub}`}
            >
              <span className="block font-serif text-base sm:text-lg md:text-[17px] lg:text-[18px] xl:text-[20px] font-bold text-[#864F00] leading-tight tracking-tight">
                {t.hero.statExport}
              </span>
              <span className="block text-[9.5px] sm:text-[10px] font-bold text-[#867463] uppercase tracking-wider mt-1 whitespace-normal break-words leading-tight">
                {t.hero.statExportSub}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Card with Authenticated South Indian Wedding Food on Banana Leaf */}
        <div className="lg:col-span-5 relative space-y-2.5">
          {/* Direct Dial Header shifted ABOVE the image */}
          <div className="flex items-center justify-between bg-[#2C2219] px-4 py-2.5 rounded-xl text-white text-xs border border-[#864F00]/50 shadow-md">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-[#FFDCBD] font-medium">Direct:</span>
            </div>
            <div className="flex items-center gap-1.5 font-bold font-mono">
              <a href={CONTACTS.primaryTelLink} className="hover:text-amber-400 transition-colors cursor-pointer">
                7416122442
              </a>
              <span className="text-white/40">/</span>
              <a href={CONTACTS.dispatchTelLink} className="hover:text-amber-400 transition-colors cursor-pointer">
                8686865943
              </a>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-[#2C2219]">
            {/* Authenticated South Indian Wedding Feast on Banana Leaf Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={royalPelliBhojanamImg}
                alt="Kanaka Durga Caterers Royal Pelli Bhojanam - Authentic South Indian Wedding Feast on Banana Leaf"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

              {/* Bottom Overlays matching screenshot */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="inline-block px-3 py-1 rounded bg-[#C97A08] text-white text-[10.5px] font-bold uppercase tracking-wider mb-1.5 shadow">
                  {t.hero.heroCardTitle}
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-white drop-shadow">
                  {t.hero.heroCardSub}
                </h3>
              </div>
            </div>

            {/* Quick Feature Badges bar below image */}
            <div className="bg-[#231A11] p-3 grid grid-cols-3 divide-x divide-white/10 text-center text-[11px] text-[#F2DFD1]">
              <div className="px-2">
                <span className="text-amber-400 font-bold block">100% Ghee</span>
                <span>Desi Cow Churned</span>
              </div>
              <div className="px-2">
                <span className="text-emerald-400 font-bold block">Live Counters</span>
                <span>Hot Bobbattu & Junnu</span>
              </div>
              <div className="px-2">
                <span className="text-amber-400 font-bold block">FSSAI Certified</span>
                <span>Hygiene Inspected</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
