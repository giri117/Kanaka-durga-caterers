import React from 'react';
import { Plane, Phone, CheckCircle2, Globe } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface WorldwideExportProps {
  currentLang: Language;
}

export const WorldwideExport: React.FC<WorldwideExportProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const exportPillsRow1 = [
    'Boneless Chicken Pickle',
    'Spicy Mutton Pickle',
    'Coastal Prawns (Royyala) Pickle',
  ];

  const exportPillsRow2 = [
    'Traditional Guntur Avakaya / Uragaya',
    'Kaju Bobbattu & Sweets',
  ];

  return (
    <section id="worldwide-export" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      <div className="bg-[#FAF6EE] rounded-3xl border border-[#E9D7C9] p-6 sm:p-10 lg:p-12 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#1E5838] bg-[#EAF3ED] px-3 py-1 rounded-full border border-[#B1EEC3]">
              <Globe className="w-3.5 h-3.5 text-[#306948]" />
              {t.export.badge}
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#231A11] leading-tight">
              {t.export.title}
            </h2>

            <p className="text-xs sm:text-sm text-[#534436] leading-relaxed">
              {t.export.desc}
            </p>

            {/* Checkmark Pills matching screenshot rows */}
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap gap-2">
                {exportPillsRow1.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E9D7C9] text-xs font-semibold text-[#231A11] shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#306948]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {exportPillsRow2.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E9D7C9] text-xs font-semibold text-[#231A11] shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#306948]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Action Card matching screenshot */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-[#E9D7C9] p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-2 mb-2">
                <Plane className="w-5 h-5 text-[#864F00]" />
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#231A11]">
                  {t.export.cardTitle}
                </h3>
              </div>

              <p className="text-xs text-[#534436] leading-relaxed">
                {t.export.cardSub}
              </p>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                {/* Button 1: WhatsApp for Parcel Rates */}
                <a
                  href={CONTACTS.whatsappDispatch()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#306948] hover:bg-[#1E5838] text-white font-bold text-xs sm:text-sm shadow-xs transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{t.export.whatsappBtn}</span>
                </a>

                {/* Button 2: Call Dispatch Desk */}
                <a
                  href={CONTACTS.dispatchTelLink}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#FFF8F5] hover:bg-[#FAF6EE] text-[#534436] font-semibold text-xs border border-[#E9D7C9] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#864F00]" />
                  <span>{t.export.callBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
