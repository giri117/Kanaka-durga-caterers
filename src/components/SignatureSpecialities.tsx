import React from 'react';
import { Utensils, Check, Plus, Cake, Leaf } from 'lucide-react';
import { signatureSpecialities } from '../data/specialities';
import { Language, translations } from '../data/translations';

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
}) => {
  const t = translations[currentLang];

  const biryaniCategory = signatureSpecialities.find(c => c.id === 'palavs-biryani');
  const sweetsCategory = signatureSpecialities.find(c => c.id === 'sweets-desserts');
  const feastCategory = signatureSpecialities.find(c => c.id === 'pelli-bhojanam');

  return (
    <section id="specialities" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Centered Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#E5C158] mb-2">
          {t.specialities.badge}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#F7F1E5] leading-tight">
          {t.specialities.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#D4C8B6]">
          {t.specialities.sub}
        </p>
      </div>

      {/* Part 1: Specialty Palavs & Dum Biryanis */}
      {biryaniCategory && (
        <div className="space-y-6 mb-12">
          {/* Category Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-[#332B1E] pb-2.5 gap-1">
            <div className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#F7F1E5]">
                {biryaniCategory.title}
              </h3>
            </div>
            <span className="text-xs sm:text-sm font-medium text-[#E5C158]">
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
                  className={`bg-[#1C1915] rounded-xl border p-5 flex flex-col justify-between transition-all duration-200 shadow-sm ${
                    isSelected
                      ? 'border-[#D4AF37] ring-1 ring-[#D4AF37] bg-[#241F17]'
                      : 'border-[#332B1E] hover:border-[#D4AF37]/60'
                  }`}
                >
                  <div>
                    {/* Header: Title & Clean Metadata Label */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-serif text-base sm:text-lg font-bold text-[#F7F1E5] leading-snug">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C158] flex-shrink-0 pt-1">
                        {item.badge}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-[#D4C8B6] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Footer: Tag & Actions */}
                  <div className="pt-4 mt-4 border-t border-[#2E271C] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#A89984]">
                      {item.tag}
                    </span>

                    <button
                      onClick={() => onToggleDish(item.name)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#256D47] text-white'
                          : 'bg-[#28221A] text-[#E5C158] border border-[#D4AF37]/30 hover:bg-[#D4AF37] hover:text-[#141210]'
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
          <div className="bg-[#181613] rounded-2xl border border-[#332B1E] p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-[#2E271C] pb-3">
              <Cake className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-serif text-xl font-bold text-[#F7F1E5]">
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
                    className={`bg-[#1C1915] rounded-xl border p-4.5 transition-all ${
                      isSelected
                        ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
                        : 'border-[#332B1E] hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="font-serif text-base font-bold text-[#F7F1E5]">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C158] flex-shrink-0 pt-0.5">
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xs text-[#D4C8B6] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-3 mt-3 border-t border-[#2E271C] flex items-center justify-between">
                      <span className="text-[11px] text-[#A89984]">
                        {item.tag}
                      </span>

                      <button
                        onClick={() => onToggleDish(item.name)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#256D47] text-white'
                            : 'bg-[#28221A] text-[#E5C158] border border-[#D4AF37]/30 hover:bg-[#D4AF37] hover:text-[#141210]'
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
          <div className="bg-[#181613] rounded-2xl border border-[#332B1E] p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-[#2E271C] pb-3">
              <Leaf className="w-5 h-5 text-[#6EE7B7]" />
              <h3 className="font-serif text-xl font-bold text-[#F7F1E5]">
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
                    className={`bg-[#1C1915] rounded-xl border p-4.5 transition-all ${
                      isSelected
                        ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
                        : 'border-[#332B1E] hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="font-serif text-base font-bold text-[#F7F1E5]">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7] flex-shrink-0 pt-0.5">
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-xs text-[#D4C8B6] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-3 mt-3 border-t border-[#2E271C] flex items-center justify-between">
                      <span className="text-[11px] text-[#A89984]">
                        {item.tag}
                      </span>

                      <button
                        onClick={() => onToggleDish(item.name)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#256D47] text-white'
                            : 'bg-[#28221A] text-[#E5C158] border border-[#D4AF37]/30 hover:bg-[#D4AF37] hover:text-[#141210]'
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
