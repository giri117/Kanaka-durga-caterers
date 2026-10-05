import React from 'react';
import { Utensils, Sparkles, Check, Plus, MessageCircle, Cake, Leaf } from 'lucide-react';
import { signatureSpecialities } from '../data/specialities';
import { Language, translations } from '../data/translations';
import { CONTACTS } from '../data/constants';

interface SignatureSpecialitiesProps {
  currentLang: Language;
  selectedDishes: string[];
  onToggleDish: (dishName: string) => void;
  onInquireDish: (dishName: string) => void;
}

export const SignatureSpecialities: React.FC<SignatureSpecialitiesProps> = ({
  currentLang,
  selectedDishes,
  onToggleDish,
  onInquireDish,
}) => {
  const t = translations[currentLang];

  const biryaniCategory = signatureSpecialities.find(c => c.id === 'palavs-biryani');
  const sweetsCategory = signatureSpecialities.find(c => c.id === 'sweets-desserts');
  const feastCategory = signatureSpecialities.find(c => c.id === 'pelli-bhojanam');

  return (
    <section id="specialities" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Centered Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#864F00] bg-[#FEEADC] px-3.5 py-1.5 rounded-full border border-[#D9C3B0] mb-3">
          {t.specialities.badge}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#231A11] leading-tight">
          {t.specialities.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#534436]">
          {t.specialities.sub}
        </p>
      </div>

      {/* Part 1: Specialty Palavs & Dum Biryanis */}
      {biryaniCategory && (
        <div className="space-y-6 mb-12">
          {/* Category Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[#D9C3B0] pb-2 gap-1">
            <div className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#864F00]" />
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#231A11]">
                {biryaniCategory.title}
              </h3>
            </div>
            <span className="text-xs sm:text-sm font-medium text-[#864F00]">
              {biryaniCategory.subtitle}
            </span>
          </div>

          {/* 3x2 Grid of 6 Biryani & Palav cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {biryaniCategory.items.map((item) => {
              const isSelected = selectedDishes.includes(item.name);

              return (
                <div
                  key={item.id}
                  title={`${item.name} (${item.badge}): ${item.description}`}
                  className={`bg-white rounded-xl border p-5 flex flex-col justify-between transition-all duration-200 shadow-2xs hover:shadow-xs ${
                    isSelected
                      ? 'border-[#864F00] ring-1 ring-[#864F00] bg-[#FFF8F5]'
                      : 'border-[#E9D7C9] hover:border-[#864F00]'
                  }`}
                >
                  <div>
                    {/* Header: Title & Pill badge */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-serif text-base sm:text-lg font-bold text-[#231A11] leading-snug">
                        {item.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full bg-[#FAF6EE] border border-[#E9D7C9] text-[#864F00] text-[10px] font-bold uppercase tracking-wider flex-shrink-0">
                        {item.badge}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-[#534436] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Footer: Tag & Actions */}
                  <div className="pt-4 mt-4 border-t border-[#F2DFD1] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#867463]">
                      {item.tag}
                    </span>

                    <button
                      onClick={() => onToggleDish(item.name)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1E5838] text-white'
                          : 'bg-[#FFF1E7] text-[#864F00] hover:bg-[#FEEADC]'
                      }`}
                      title={isSelected ? 'Remove from event quote' : 'Add to event quote'}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3 h-3" />
                          <span>Select</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Part 2: Two Columns Side-by-Side (Sweets on Left, Pelli Bhojanam on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Signature Sweets & Desserts */}
        {sweetsCategory && (
          <div className="bg-[#FAF6EE] rounded-2xl border border-[#E9D7C9] p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E9D7C9] pb-3">
              <Cake className="w-5 h-5 text-[#864F00]" />
              <h3 className="font-serif text-xl font-bold text-[#231A11]">
                {sweetsCategory.title}
              </h3>
            </div>

            <div className="space-y-4">
              {sweetsCategory.items.map((item) => {
                const isSelected = selectedDishes.includes(item.name);

                return (
                  <div
                    key={item.id}
                    title={`${item.name} (${item.badge}): ${item.description}`}
                    className={`bg-white rounded-xl border p-4.5 transition-all shadow-2xs ${
                      isSelected
                        ? 'border-[#864F00] ring-1 ring-[#864F00]'
                        : 'border-[#E9D7C9]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="font-serif text-base font-bold text-[#231A11]">
                        {item.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full bg-[#FAF6EE] border border-[#E9D7C9] text-[#864F00] text-[10px] font-bold uppercase tracking-wider flex-shrink-0">
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xs text-[#534436] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-3 mt-3 border-t border-[#F2DFD1] flex items-center justify-between">
                      <span className="text-[11px] text-[#867463]">
                        {item.tag}
                      </span>

                      <button
                        onClick={() => onToggleDish(item.name)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#1E5838] text-white'
                            : 'bg-[#FFF1E7] text-[#864F00] hover:bg-[#FEEADC]'
                        }`}
                      >
                        {isSelected ? '✓ Added' : '+ Add'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Right Column: Pelli Bhojanam & Stone-Ground Podulu */}
        {feastCategory && (
          <div className="bg-[#FAF6EE] rounded-2xl border border-[#E9D7C9] p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E9D7C9] pb-3">
              <Leaf className="w-5 h-5 text-[#1E5838]" />
              <h3 className="font-serif text-xl font-bold text-[#231A11]">
                {feastCategory.title}
              </h3>
            </div>

            <div className="space-y-4">
              {feastCategory.items.map((item) => {
                const isSelected = selectedDishes.includes(item.name);

                return (
                  <div
                    key={item.id}
                    title={`${item.name} (${item.badge}): ${item.description}`}
                    className={`bg-white rounded-xl border p-4.5 transition-all shadow-2xs ${
                      isSelected
                        ? 'border-[#864F00] ring-1 ring-[#864F00]'
                        : 'border-[#E9D7C9]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="font-serif text-base font-bold text-[#231A11]">
                        {item.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full bg-[#FAF6EE] border border-[#E9D7C9] text-[#1E5838] text-[10px] font-bold uppercase tracking-wider flex-shrink-0">
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xs text-[#534436] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-3 mt-3 border-t border-[#F2DFD1] flex items-center justify-between">
                      <span className="text-[11px] text-[#867463]">
                        {item.tag}
                      </span>

                      <button
                        onClick={() => onToggleDish(item.name)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#1E5838] text-white'
                            : 'bg-[#FFF1E7] text-[#864F00] hover:bg-[#FEEADC]'
                        }`}
                      >
                        {isSelected ? '✓ Added' : '+ Add'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
