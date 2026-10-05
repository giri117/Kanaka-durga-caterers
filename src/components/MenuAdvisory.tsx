import React from 'react';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface MenuAdvisoryProps {
  currentLang: Language;
}

export const MenuAdvisory: React.FC<MenuAdvisoryProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="menu-help" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      <div className="bg-[#FAF6EE] rounded-3xl border border-[#E9D7C9] p-6 sm:p-10 lg:p-12 shadow-2xs">
        {/* Top Header & Quote Row */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-[#E9D7C9]">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#864F00] bg-[#FFF1E7] px-3 py-1 rounded-full border border-[#D9C3B0]">
              {t.menuHelp.badge}
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[38px] font-bold text-[#231A11] leading-tight">
              Confused in Curating Your Menu?{' '}
              <em className="font-serif italic font-normal text-[#864F00]">
                Don't Worry, We Are Here to Help You Out.
              </em>
            </h2>

            {/* Auspicious Quote Box */}
            <div className="bg-[#F4EEDF]/60 rounded-xl p-4 border border-[#E9D7C9]">
              <p className="font-serif italic text-xs sm:text-sm font-semibold text-[#231A11] leading-relaxed">
                {t.menuHelp.quote}
              </p>
            </div>

            <p className="text-xs sm:text-[13px] text-[#534436] leading-relaxed">
              {t.menuHelp.desc}
            </p>
          </div>

          {/* Right Action Callouts matching screenshot */}
          <div className="lg:w-72 flex-shrink-0 flex flex-col gap-2.5 justify-center">
            {/* WhatsApp Menu Help */}
            <a
              href={CONTACTS.whatsappPrimary(
                "Hello Mr. Parvateesam, I need expert guidance for curating our event menu."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#306948] hover:bg-[#1E5838] text-white font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{t.menuHelp.whatsappBtn}</span>
            </a>

            {/* Call: 7416122442 */}
            <a
              href={CONTACTS.primaryTelLink}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#FFF8F5] hover:bg-[#FAF6EE] text-[#534436] font-semibold text-xs border border-[#E9D7C9] transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#864F00]" />
              <span>{t.menuHelp.callBtn}</span>
            </a>
          </div>
        </div>

        {/* 3 Cards Row without w-9 h-9 rounded-lg elements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          {/* Card 1 */}
          <div className="bg-white rounded-xl border border-[#E9D7C9] p-5 shadow-2xs">
            <h3 className="font-serif font-bold text-base text-[#231A11] mb-2">
              {t.menuHelp.card1Title}
            </h3>
            <p className="text-xs text-[#534436] leading-relaxed">
              {t.menuHelp.card1Desc}
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl border border-[#E9D7C9] p-5 shadow-2xs">
            <h3 className="font-serif font-bold text-base text-[#231A11] mb-2">
              {t.menuHelp.card2Title}
            </h3>
            <p className="text-xs text-[#534436] leading-relaxed">
              {t.menuHelp.card2Desc}
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl border border-[#E9D7C9] p-5 shadow-2xs">
            <h3 className="font-serif font-bold text-base text-[#231A11] mb-2">
              {t.menuHelp.card3Title}
            </h3>
            <p className="text-xs text-[#534436] leading-relaxed">
              {t.menuHelp.card3Desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
