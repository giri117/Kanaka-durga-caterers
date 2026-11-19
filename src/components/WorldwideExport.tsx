import React from 'react';
import { Plane, Phone, CheckCircle2, Globe } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';
import { StaggerCard } from './ScrollReveal';

interface WorldwideExportProps {
  currentLang: Language;
}

export const WorldwideExport: React.FC<WorldwideExportProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const exportItemsRow1 = t.export.items.slice(0, 3);
  const exportItemsRow2 = t.export.items.slice(3, 5);

  return (
    <section id="worldwide-export" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36">
      <div className="relative overflow-hidden bg-[#181613] rounded-3xl border border-[#332B1E] p-6 sm:p-10 lg:p-12 shadow-lg">
        {/* Ambient Export Glow */}
        <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-[#6EE7B7]/6 rounded-full blur-3xl pointer-events-none animate-orb-drift" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                  <StaggerCard key={idx} index={idx}>
                    <span
                      title={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#332B1E] hover:border-[#6EE7B7]/45 transition-colors text-xs font-semibold text-[#F7F1E5] break-words"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7] flex-shrink-0" />
                      <span>{item}</span>
                    </span>
                  </StaggerCard>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {exportItemsRow2.map((item, idx) => (
                  <StaggerCard key={idx} index={idx + 3}>
                    <span
                      title={item}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210] border border-[#332B1E] hover:border-[#6EE7B7]/45 transition-colors text-xs font-semibold text-[#F7F1E5] break-words"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#6EE7B7] flex-shrink-0" />
                      <span>{item}</span>
                    </span>
                  </StaggerCard>
                ))}
              </div>
            </div>
          </div>

          {/* Right Action Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#1C1915] rounded-2xl border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 p-6 sm:p-8 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(212,175,55,0.22)]">
              <div className="flex items-center gap-2 mb-2">
                <Plane className="w-5 h-5 text-[#D4AF37] animate-plane-glide" />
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
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#256D47] hover:bg-[#1E5838] hover:-translate-y-0.5 text-white font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-[0.98]"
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

