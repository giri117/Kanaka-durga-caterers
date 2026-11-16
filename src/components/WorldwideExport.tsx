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

  const exportItemsRow1 = [
    'Boneless Chicken Pickle',
    'Spicy Mutton Pickle',
    'Coastal Prawns (Royyala) Pickle',
  ];

  const exportItemsRow2 = [
    'Traditional Guntur Avakaya / Uragaya',
    'Kaju Bobbattu & Sweets',
  ];

  return (
    <section id="worldwide-export" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      <div className="bg-[#181613] rounded-3xl border border-[#332B1E] p-6 sm:p-10 lg:p-12 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#6EE7B7]">
              <Globe className="w-3.5 h-3.5 text-[#6EE7B7]" />
              {t.export.badge}
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#F7F1E5] leading-tight">
              {t.export.title}
            </h2>

            <p className="text-xs sm:text-sm text-[#D4C8B6] leading-relaxed">
              {t.export.desc}
            </p>

            {/* Export Specialties List */}
            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap gap-2.5">
                {exportItemsRow1.map((item, idx) => (
                  <span
                    key={idx}
                    title={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#332B1E] text-xs font-semibold text-[#F7F1E5] break-words"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7] flex-shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {exportItemsRow2.map((item, idx) => (
                  <span
                    key={idx}
                    title={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#332B1E] text-xs font-semibold text-[#F7F1E5] break-words"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7] flex-shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Action Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#1C1915] rounded-2xl border border-[#D4AF37]/30 p-6 sm:p-8 shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <Plane className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#F7F1E5]">
                  {t.export.cardTitle}
                </h3>
              </div>

              <p className="text-xs text-[#D4C8B6] leading-relaxed">
                {t.export.cardSub}
              </p>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                {/* Button 1: WhatsApp for Parcel Rates */}
                <a
                  href={CONTACTS.whatsappDispatch()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#256D47] hover:bg-[#1E5838] text-white font-bold text-xs sm:text-sm shadow-xs transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>{t.export.whatsappBtn}</span>
                </a>

                {/* Button 2: Call Dispatch Desk */}
                <a
                  href={CONTACTS.dispatchTelLink}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141210] hover:bg-[#24211D] text-[#E5C158] font-semibold text-xs border border-[#D4AF37]/35 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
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
