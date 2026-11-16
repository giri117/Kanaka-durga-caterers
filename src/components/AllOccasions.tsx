import React from 'react';
import { occasionsList } from '../data/specialities';
import { Language } from '../data/translations';

interface AllOccasionsProps {
  currentLang: Language;
  onSelectOccasion: (occasionTitle: string) => void;
}

export const AllOccasions: React.FC<AllOccasionsProps> = ({ onSelectOccasion }) => {
  return (
    <section id="occasions" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Centered Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#E5C158] mb-2">
          END-TO-END HOSPITALITY
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#F7F1E5] leading-tight">
          Catering for Every Life Milestone & Gathering
        </h2>
        <p className="mt-4 text-xs sm:text-sm text-[#D4C8B6] leading-relaxed max-w-2xl mx-auto">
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
            className="bg-[#1C1915] rounded-2xl border border-[#332B1E] p-6 shadow-sm hover:border-[#D4AF37]/70 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5C158] tabular-nums">
                  {occ.guests}
                </span>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#F7F1E5] group-hover:text-[#E5C158] transition-colors">
                {occ.title}
              </h3>
              {occ.teluguTitle && (
                <p className="text-[11px] text-[#A89984] mt-0.5">
                  {occ.teluguTitle}
                </p>
              )}

              <p className="mt-3 text-xs text-[#D4C8B6] leading-relaxed">
                {occ.desc}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#2E271C] flex items-center justify-between text-xs font-semibold text-[#E5C158] group-hover:underline">
              <span>Plan Menu for this Gathering</span>
              <span>→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
