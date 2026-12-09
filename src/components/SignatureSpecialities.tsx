import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Utensils,
  Check,
  Plus,
  Cake,
  Leaf,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { signatureSpecialities, SpecialityItem, getLocalizedSpeciality } from '../data/specialities';
import { Language, translations } from '../data/translations';

interface SignatureSpecialitiesProps {
  currentLang: Language;
  selectedDishes: string[];
  onToggleDish: (dishName: string) => void;
  onInquireDish: (dishName: string) => void;
}

interface FlattenedSpeciality extends SpecialityItem {
  canonicalName: string;
  categoryId: string;
  categoryTitle: string;
}

export const SignatureSpecialities: React.FC<SignatureSpecialitiesProps> = ({
  currentLang,
  selectedDishes,
  onToggleDish,
}) => {
  const t = translations[currentLang];

  const [activeCategory, setActiveCategory] = useState<'all' | string>('all');
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'nonveg'>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [cardsPerView, setCardsPerView] = useState<number>(3);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);

  const allDishes: FlattenedSpeciality[] = useMemo(() => {
    return signatureSpecialities.flatMap(category =>
      category.items.map(item => {
        const localized = getLocalizedSpeciality(item, category.id, category.title, currentLang);
        return {
          ...localized,
          canonicalName: item.name,
          categoryId: category.id,
        };
      })
    );
  }, [currentLang]);

  const filteredDishes = useMemo(() => {
    return allDishes.filter(item => {
      const catMatch = activeCategory === 'all' || item.categoryId === activeCategory;
      if (!catMatch) return false;
      if (dietFilter === 'veg') return item.isVeg;
      if (dietFilter === 'nonveg') return !item.isVeg;
      return true;
    });
  }, [activeCategory, dietFilter, allDishes]);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const visibleCount = Math.min(cardsPerView, Math.max(1, filteredDishes.length));
  const maxIndex = Math.max(0, filteredDishes.length - visibleCount);

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory, dietFilter, filteredDishes.length, cardsPerView]);

  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handlePrevSlide = () => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null) {
      const diff = touchStartXRef.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          handleNextSlide();
        } else {
          handlePrevSlide();
        }
      }
      touchStartXRef.current = null;
    }
    setIsPaused(false);
  };

  const getCategoryIcon = (categoryId: string) => {
    if (categoryId === 'sweets-desserts') {
      return <Cake className="w-3.5 h-3.5 text-[#D4AF37]" />;
    }
    if (categoryId === 'pelli-bhojanam') {
      return <Leaf className="w-3.5 h-3.5 text-[#6EE7B7]" />;
    }
    return <Utensils className="w-3.5 h-3.5 text-[#D4AF37]" />;
  };

  return (
    <section id="specialities" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36">
      {/* Centered Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#E5C158] mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{t.specialities.badge}</span>
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#F7F1E5] leading-tight">
          {t.specialities.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#D4C8B6]">
          {t.specialities.sub}
        </p>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-8 bg-[#181613] p-3 rounded-xl border border-[#332B1E]">
        <div className="flex items-center gap-2 text-xs font-bold text-[#E5C158] px-1">
          <Utensils className="w-4 h-4 text-[#D4AF37]" />
          <span>
            {t.specialities.exploreLabel} ({filteredDishes.length} {t.specialities.dishesWord})
            {selectedDishes.length > 0 && (
              <span className="text-[#6EE7B7] font-semibold ml-2">
                · {selectedDishes.length} {t.specialities.selectedForQuote}
              </span>
            )}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Pure Veg / Non-Veg Filter */}
          <div className="inline-flex items-center p-0.5 rounded-lg bg-[#11100E] border border-[#2B2419] mr-1">
            <button
              type="button"
              onClick={() => {
                setDietFilter('all');
                setActiveCategory('all');
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer outline-none ${
                dietFilter === 'all'
                  ? 'bg-[#D4AF37] text-[#141210]'
                  : 'text-[#D4C8B6] hover:text-[#F7DF94]'
              }`}
            >
              {t.menuList.allDiet}
            </button>
            <button
              type="button"
              onClick={() => {
                setDietFilter('veg');
                setActiveCategory('all');
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer outline-none ${
                dietFilter === 'veg'
                  ? 'bg-[#256D47] text-white'
                  : 'text-[#D4C8B6] hover:text-[#6EE7B7]'
              }`}
            >
              {t.specialities.pureVeg}
            </button>
            <button
              type="button"
              onClick={() => {
                setDietFilter('nonveg');
                setActiveCategory('all');
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer outline-none ${
                dietFilter === 'nonveg'
                  ? 'bg-[#A14B1A] text-white'
                  : 'text-[#D4C8B6] hover:text-[#E5C158]'
              }`}
            >
              {t.specialities.nonVeg}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#D4AF37] text-[#141210] shadow-xs'
                : 'bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/50'
            }`}
          >
            {t.specialities.allTab} ({allDishes.filter(d => dietFilter === 'all' ? true : dietFilter === 'veg' ? d.isVeg : !d.isVeg).length})
          </button>

          {signatureSpecialities
            .filter(cat =>
              cat.items.some(i =>
                dietFilter === 'all' ? true : dietFilter === 'veg' ? i.isVeg : !i.isVeg
              )
            )
            .map(cat => {
              const countInCat = cat.items.filter(i =>
                dietFilter === 'all' ? true : dietFilter === 'veg' ? i.isVeg : !i.isVeg
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#D4AF37] text-[#141210] shadow-xs'
                      : 'bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/50'
                  }`}
                >
                  <span>
                    {cat.id === 'palavs-biryani'
                      ? t.specialities.palavsTab
                      : cat.id === 'sweets-desserts'
                      ? t.specialities.sweetsTab
                      : t.specialities.bhojanamTab}
                  </span>
                  <span className="opacity-75">({countInCat})</span>
                </button>
              );
            })}
        </div>
      </div>

      {/* Specialities Carousel */}
      <div
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="Signature Specialities Carousel"
      >
        {/* Carousel Controls Bar */}
        {maxIndex > 0 && (
          <div className="mb-4 px-1 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#A89984] tabular-nums">
                {t.specialities.showingWord} {currentIndex + 1}–{Math.min(currentIndex + visibleCount, filteredDishes.length)} {t.specialities.ofWord} {filteredDishes.length} {t.specialities.signatureDishesWord}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused(prev => !prev)}
                  className="p-2 rounded-full bg-[#1C1915] border border-[#332B1E] text-[#D4C8B6] hover:text-[#E5C158] hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
                  aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
                  title={isPaused ? 'Resume carousel' : 'Pause carousel'}
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="p-2.5 rounded-full bg-[#1C1915] border border-[#D4AF37]/40 text-[#E5C158] hover:bg-[#D4AF37] hover:text-[#141210] transition-all active:scale-95 shadow-sm cursor-pointer"
                  aria-label="Previous speciality"
                  title="Previous speciality"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="p-2.5 rounded-full bg-[#1C1915] border border-[#D4AF37]/40 text-[#E5C158] hover:bg-[#D4AF37] hover:text-[#141210] transition-all active:scale-95 shadow-sm cursor-pointer"
                  aria-label="Next speciality"
                  title="Next speciality"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Live Auto-Advance Timer Bar */}
            <div className="h-[2px] w-full bg-[#2B2419] rounded-full overflow-hidden" aria-hidden="true">
              <div
                key={`${currentIndex}-${activeCategory}-${maxIndex}`}
                className="h-full bg-gradient-to-r from-[#C89B3C] via-[#F7DF94] to-[#D4AF37] animate-carousel-progress"
                style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
              />
            </div>
          </div>
        )}

        {/* Carousel Viewport & Sliding Track */}
        <div className="overflow-hidden -mx-2.5 py-1">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
            }}
          >
            {filteredDishes.map(item => {
              const isSelected = selectedDishes.includes(item.canonicalName);

              return (
                <div
                  key={item.id}
                  className="px-2.5 flex-shrink-0"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <div
                    title={`${item.name} (${item.badge}): ${item.description}`}
                    className={`h-full bg-[#1C1915] rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:-translate-y-1 hover:shadow-[0_16px_34px_-14px_rgba(212,175,55,0.25)] ${
                      isSelected
                        ? 'border-[#D4AF37] ring-1 ring-[#D4AF37] bg-[#241F17]'
                        : 'border-[#332B1E] hover:border-[#D4AF37]/75'
                    }`}
                  >
                    <div>
                      {/* Category Meta & Dietary Indicator */}
                      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#2E271C]">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C9BEB0]">
                          {getCategoryIcon(item.categoryId)}
                          <span>{item.categoryTitle}</span>
                        </span>

                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 flex-shrink-0 ${
                            item.isVeg ? 'text-[#6EE7B7]' : 'text-[#E5C158]'
                          }`}
                        >
                          <span
                            className={`inline-block w-1.5 h-1.5 rounded-full ${
                              item.isVeg ? 'bg-[#34D399]' : 'bg-[#D4AF37]'
                            }`}
                          />
                          {item.isVeg ? t.specialities.pureVeg : t.specialities.nonVeg}
                        </span>
                      </div>

                      {/* Title & Signature Badge */}
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <h3 className="font-serif text-lg font-bold text-[#F7F1E5] leading-snug">
                          {item.name}
                        </h3>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5C158] flex-shrink-0 pt-1">
                          {item.badge}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-[#D4C8B6] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Card Footer: Tag & Select Action */}
                    <div className="pt-4 mt-5 border-t border-[#2E271C] flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#A89984]">
                        {item.tag}
                      </span>

                      <button
                        type="button"
                        onClick={() => onToggleDish(item.canonicalName)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#256D47] text-white shadow-sm'
                            : 'bg-[#28221A] text-[#E5C158] border border-[#D4AF37]/30 hover:bg-[#D4AF37] hover:text-[#141210]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>{t.specialities.addedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>{t.specialities.selectBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        {maxIndex > 0 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setCurrentIndex(dotIdx)}
                aria-label={`Go to speciality slide ${dotIdx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentIndex === dotIdx
                    ? 'w-7 bg-[#D4AF37]'
                    : 'w-2 bg-[#3B3224] hover:bg-[#D4AF37]/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

