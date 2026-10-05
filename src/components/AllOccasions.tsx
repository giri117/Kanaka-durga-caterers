import React from 'react';
import { HeartHandshake, Home, Baby, Sparkles, Utensils, Briefcase } from 'lucide-react';
import { occasionsList } from '../data/specialities';
import { Language } from '../data/translations';

interface AllOccasionsProps {
  currentLang: Language;
  onSelectOccasion: (occasionTitle: string) => void;
}

export const AllOccasions: React.FC<AllOccasionsProps> = ({ currentLang, onSelectOccasion }) => {
  return (
    <section id="occasions" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Centered Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#864F00] bg-[#FEEADC] px-3.5 py-1.5 rounded-full border border-[#D9C3B0] mb-3">
          END-TO-END HOSPITALITY
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#231A11] leading-tight">
          Catering for Every Life Milestone & Gathering
        </h2>
        <p className="mt-4 text-xs sm:text-sm text-[#534436] leading-relaxed max-w-2xl mx-auto">
          Equipped with mobile kitchens, head cooking masters, and disciplined service personnel to cater events from 50 to 10,000+ guests with effortless grace.
        </p>
      </div>

      {/* Occasions Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {occasionsList.map((occ) => (
          <div
            key={occ.id}
            onClick={() => onSelectOccasion(occ.title)}
            title={`${occ.title} (${occ.guests}): ${occ.desc}`}
            className="bg-white rounded-2xl border border-[#E9D7C9] p-6 shadow-2xs hover:shadow-xs hover:border-[#864F00] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#864F00] bg-[#FAF6EE] px-2.5 py-0.5 rounded border border-[#E9D7C9]">
                  {occ.guests}
                </span>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#231A11] group-hover:text-[#864F00] transition-colors">
                {occ.title}
              </h3>
              {occ.teluguTitle && (
                <p className="text-[11px] text-[#867463] mt-0.5">
                  {occ.teluguTitle}
                </p>
              )}

              <p className="mt-3 text-xs text-[#534436] leading-relaxed">
                {occ.desc}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#F2DFD1] flex items-center justify-between text-xs font-semibold text-[#864F00] group-hover:underline">
              <span>Plan Menu for this Gathering</span>
              <span>→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
