import React from 'react';
import { Phone, Star, ShieldCheck, Flame, Sparkles, Scale, Award, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface FounderStoryProps {
  currentLang: Language;
}

export const FounderStory: React.FC<FounderStoryProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="founder-story" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#864F00] bg-[#FEEADC] px-3.5 py-1.5 rounded-full border border-[#D9C3B0] mb-3">
          {t.founder.badge}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#231A11] leading-tight">
          {t.founder.title}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#534436] leading-relaxed">
          {t.founder.desc}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Visionary Craftsman Profile Card */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E9D7C9] p-6 sm:p-8 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FEEADC]/60 rounded-full blur-2xl pointer-events-none" />

          {/* Profile Header */}
          <div className="flex items-center gap-4 pb-6 border-b border-[#F2DFD1]">
            <div className="w-16 h-16 rounded-xl bg-[#864F00] text-white flex items-center justify-center font-serif text-xl font-bold tracking-wider border-2 border-[#C97A08] shadow flex-shrink-0">
              KDC
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#864F00]">
                {t.founder.visionary}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#231A11]">
                {t.founder.founderName}
              </h3>
              <p className="text-xs text-[#867463] font-medium mt-0.5">
                {t.founder.founderSub}
              </p>
            </div>
          </div>

          {/* Civic Felicitations Card */}
          <div className="mt-6 bg-[#FFF1E7] border border-[#E9D7C9] rounded-xl p-4" title={t.founder.civicDesc}>
            <div className="flex items-center gap-2 text-[#864F00] font-serif font-bold text-sm mb-1.5">
              <Award className="w-4 h-4 text-[#C97A08]" />
              <span>{t.founder.civicTitle}</span>
            </div>
            <p className="text-xs text-[#534436] leading-relaxed">
              {t.founder.civicDesc}
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="bg-[#FAF6EE] border border-[#E9D7C9] rounded-xl p-3 text-center" title="26+ Years of Culinary Mastery and Taste Purity">
              <span className="block font-serif text-2xl font-bold text-[#864F00]">26+</span>
              <span className="text-[11px] text-[#867463] font-semibold uppercase">Years of Purity</span>
            </div>
            <div className="bg-[#FAF6EE] border border-[#E9D7C9] rounded-xl p-3 text-center" title="Thousands of grand auspicious celebrations and wedding banquets delivered">
              <span className="block font-serif text-2xl font-bold text-[#864F00]">1000's</span>
              <span className="text-[11px] text-[#867463] font-semibold uppercase">Mega Feasts Delivered</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 space-y-3">
            <a
              href={CONTACTS.primaryTelLink}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#864F00] hover:bg-[#683C00] text-white font-bold text-sm transition-all shadow-sm active:scale-[0.98] cursor-pointer"
              title="Speak directly with Mr. Parvateesam Viswanadhuni: 7416122442"
            >
              <Phone className="w-4 h-4" />
              <span>{t.founder.speakBtn}</span>
            </a>

            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#FFF8F5] hover:bg-[#FEEADC] text-[#864F00] font-semibold text-xs border border-[#D9C3B0] transition-colors cursor-pointer"
              title="Read verified client experiences on Google Reviews (4.9 rating)"
            >
              <Star className="w-4 h-4 fill-current text-amber-500" />
              <span>{t.founder.reviewsBtn}</span>
            </a>
          </div>
        </div>

        {/* Right Column: 4 Culinary Pillars + FSSAI Certified Banner */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Card 1: Self-Prepared Masalas */}
            <div className="bg-white rounded-xl border border-[#E9D7C9] p-5 shadow-xs hover:border-[#C97A08] transition-colors">
              <h4 className="font-serif font-bold text-base text-[#231A11] mb-2">
                {t.founder.masalaTitle}
              </h4>
              <p className="text-xs sm:text-[13px] text-[#534436] leading-relaxed">
                {t.founder.masalaDesc}
              </p>
            </div>

            {/* Card 2: Sun-Dried Pounded Guntur Chillies */}
            <div className="bg-white rounded-xl border border-[#E9D7C9] p-5 shadow-xs hover:border-[#C97A08] transition-colors">
              <h4 className="font-serif font-bold text-base text-[#231A11] mb-2">
                {t.founder.chilliesTitle}
              </h4>
              <p className="text-xs sm:text-[13px] text-[#534436] leading-relaxed">
                {t.founder.chilliesDesc}
              </p>
            </div>

            {/* Card 3: 100% Authenticated Pure Ghee */}
            <div className="bg-white rounded-xl border border-[#E9D7C9] p-5 shadow-xs hover:border-[#C97A08] transition-colors">
              <h4 className="font-serif font-bold text-base text-[#231A11] mb-2">
                {t.founder.gheeTitle}
              </h4>
              <p className="text-xs sm:text-[13px] text-[#534436] leading-relaxed">
                {t.founder.gheeDesc}
              </p>
            </div>

            {/* Card 4: Honest Medium-Class Pricing */}
            <div className="bg-white rounded-xl border border-[#E9D7C9] p-5 shadow-xs hover:border-[#C97A08] transition-colors">
              <h4 className="font-serif font-bold text-base text-[#231A11] mb-2">
                {t.founder.pricingTitle}
              </h4>
              <p className="text-xs sm:text-[13px] text-[#534436] leading-relaxed">
                {t.founder.pricingDesc}
              </p>
            </div>
          </div>

          {/* FSSAI Licensed & Certified Kitchen Banner */}
          <div className="bg-[#FAF6EE] rounded-xl border-2 border-[#B1EEC3] p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#EAF3ED] text-[#1E5838] flex items-center justify-center flex-shrink-0 border border-[#B1EEC3]">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-serif font-bold text-base text-[#1E5838]">
                  {t.founder.fssaiTitle}
                </h4>
                <span className="px-2 py-0.5 rounded bg-[#306948] text-white text-[10px] font-bold uppercase tracking-wider">
                  GOVT APPROVED
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-[#534436] mt-1 leading-relaxed">
                {t.founder.fssaiDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
