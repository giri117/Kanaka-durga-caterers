import React, { useState, useEffect, useRef } from 'react';
import {
  Star,
  ExternalLink,
  ShieldCheck,
  MapPin,
  ThumbsUp,
  Calendar,
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { googleReviewsData, GoogleReview } from '../data/reviews';
import { CONTACTS } from '../data/constants';
import { Language } from '../data/translations';

interface TestimonialsProps {
  currentLang: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = () => {
  const [filterRating, setFilterRating] = useState<'all' | '5.0' | '4.5-4.8' | '4.0-4.4'>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [cardsPerView, setCardsPerView] = useState<number>(3);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);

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

  // Reviews are pre-sorted from high to low
  const filteredReviews = googleReviewsData.filter(rev => {
    if (filterRating === '5.0') return rev.rating === 5.0;
    if (filterRating === '4.5-4.8') return rev.rating >= 4.5 && rev.rating <= 4.8;
    if (filterRating === '4.0-4.4') return rev.rating >= 4.0 && rev.rating < 4.5;
    return true;
  });

  const visibleCount = Math.min(cardsPerView, Math.max(1, filteredReviews.length));
  const maxIndex = Math.max(0, filteredReviews.length - visibleCount);

  useEffect(() => {
    setCurrentIndex(0);
  }, [filterRating, filteredReviews.length, cardsPerView]);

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

  return (
    <section id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-36">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#E5C158] mb-2"
          title="Verified Client Feedback from Google Business Profile"
        >
          <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
          <span>VERIFIED CLIENT REVIEWS ON GOOGLE</span>
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#F7F1E5] leading-tight">
          Client Experiences & Honest Reviews
        </h2>

        <p className="mt-3 text-xs sm:text-sm text-[#D4C8B6] leading-relaxed max-w-2xl mx-auto">
          Read candid, detailed explanations from families, wedding hosts, and international parcel recipients. Reviews are presented sorted from highest to lower ratings for complete transparency.
        </p>

        {/* Aggregate Google Trust Banner */}
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-4 bg-[#1C1915] border border-[#332B1E] px-5 py-3 rounded-2xl shadow-sm">
          <div className="flex items-center gap-1.5" title="Google Verified 4.9 Stars Rating">
            <span className="font-serif text-2xl font-bold text-[#E5C158] tabular-nums">4.9</span>
            <div className="flex items-center text-[#E5C158]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </div>

          <span className="text-[#4A3E2C] hidden sm:inline">•</span>

          <span className="text-xs font-semibold text-[#D4C8B6]">
            Over 1,000+ Celebrations Served Since 2000
          </span>

          <span className="text-[#4A3E2C] hidden sm:inline">•</span>

          <a
            href={CONTACTS.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#E5C158] hover:underline cursor-pointer"
            title="Open official Google Reviews search page in a new window"
          >
            <span>View All Reviews on Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Filter and Sort Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-8 bg-[#181613] p-3 rounded-xl border border-[#332B1E]">
        <div className="flex items-center gap-2 text-xs font-bold text-[#E5C158]">
          <ArrowDownUp className="w-4 h-4 text-[#D4AF37]" />
          <span>Ratings Order: High to Low (5.0★ → 4.0★)</span>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setFilterRating('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterRating === 'all'
                ? 'bg-[#D4AF37] text-[#141210] shadow-xs'
                : 'bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/50'
            }`}
            title="Display all verified reviews sorted from high to low rating"
          >
            All Ratings ({googleReviewsData.length})
          </button>

          <button
            onClick={() => setFilterRating('5.0')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterRating === '5.0'
                ? 'bg-[#D4AF37] text-[#141210] shadow-xs'
                : 'bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/50'
            }`}
            title="Display 5.0 Star top experiences"
          >
            5.0 ★ Only
          </button>

          <button
            onClick={() => setFilterRating('4.5-4.8')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterRating === '4.5-4.8'
                ? 'bg-[#D4AF37] text-[#141210] shadow-xs'
                : 'bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/50'
            }`}
            title="Display 4.5 to 4.8 Star reviews with detailed experiences"
          >
            4.5★ - 4.8★
          </button>

          <button
            onClick={() => setFilterRating('4.0-4.4')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterRating === '4.0-4.4'
                ? 'bg-[#D4AF37] text-[#141210] shadow-xs'
                : 'bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/50'
            }`}
            title="Display 4.0 to 4.4 Star reviews with constructive feedback"
          >
            4.0★ - 4.4★
          </button>
        </div>
      </div>

      {/* Reviews Carousel */}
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
        aria-label="Client Experiences and Honest Reviews Carousel"
      >
        {/* Carousel Controls Bar */}
        {maxIndex > 0 && (
          <div className="flex items-center justify-between mb-4 px-1">
            <span className="text-xs font-semibold text-[#A89984] tabular-nums">
              Showing {currentIndex + 1}–{Math.min(currentIndex + visibleCount, filteredReviews.length)} of {filteredReviews.length} reviews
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
                className="p-2.5 rounded-full bg-[#1C1915] border border-[#D4AF37]/40 text-[#E5C158] hover:bg-[#D4AF37] hover:text-[#141210] transition-colors shadow-sm cursor-pointer"
                aria-label="Previous review"
                title="Previous review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleNextSlide}
                className="p-2.5 rounded-full bg-[#1C1915] border border-[#D4AF37]/40 text-[#E5C158] hover:bg-[#D4AF37] hover:text-[#141210] transition-colors shadow-sm cursor-pointer"
                aria-label="Next review"
                title="Next review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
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
            {filteredReviews.map((rev: GoogleReview) => (
              <div
                key={rev.id}
                className="px-2.5 flex-shrink-0"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <div
                  title={`${rev.author}: "${rev.headline}"`}
                  className="h-full bg-[#1C1915] rounded-2xl border border-[#332B1E] p-6 shadow-sm hover:border-[#D4AF37]/70 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Review Card Header */}
                    <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#2E271C]">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full ${rev.avatarBg} text-white flex items-center justify-center font-bold text-xs shadow-xs flex-shrink-0 border border-[#D4AF37]/40`}
                          title={`Reviewer: ${rev.author}`}
                        >
                          {rev.authorInitials}
                        </div>
                        <div>
                          <h3 className="font-serif font-bold text-sm text-[#F7F1E5] leading-tight">
                            {rev.author}
                          </h3>
                          <div className="flex items-center gap-1 text-[11px] text-[#A89984] mt-0.5">
                            <MapPin className="w-3 h-3 text-[#D4AF37]" />
                            <span>{rev.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Star Rating */}
                      <div
                        className="flex items-center gap-1 text-[#E5C158] flex-shrink-0 pt-0.5"
                        title={`${rev.rating} out of 5 stars`}
                      >
                        <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
                        <span className="text-xs font-bold tabular-nums">{rev.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    {/* Event Occasion & Time */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 pb-2 text-[11px]">
                      <span className="font-semibold text-[#E5C158] flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#D4AF37]" />
                        <span>{rev.event}</span>
                      </span>
                      <span className="text-[#A89984]">{rev.timeAgo}</span>
                    </div>

                    {/* Review Headline */}
                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#F7F1E5] mt-2 mb-2 leading-snug">
                      "{rev.headline}"
                    </h4>

                    {/* Full Review Text */}
                    <p className="text-xs text-[#D4C8B6] leading-relaxed whitespace-normal break-words">
                      {rev.text}
                    </p>
                  </div>

                  {/* Bottom: Highlighted Specialties & Helpful Counter */}
                  <div className="mt-5 pt-3 border-t border-[#2E271C] space-y-3">
                    {rev.highlightedDishes.length > 0 && (
                      <div className="text-[11px] text-[#C9BEB0] leading-relaxed">
                        <span className="text-[#A89984] font-semibold mr-1">Praised:</span>
                        {rev.highlightedDishes.join(' · ')}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[11px] text-[#A89984] pt-1">
                      <span className="flex items-center gap-1 text-[#6EE7B7] font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#6EE7B7]" />
                        <span>Verified Google Review</span>
                      </span>

                      <span className="flex items-center gap-1 tabular-nums" title={`${rev.helpfulCount} people found this review helpful`}>
                        <ThumbsUp className="w-3 h-3 text-[#A89984]" />
                        <span>Helpful ({rev.helpfulCount})</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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
                aria-label={`Go to review slide ${dotIdx + 1}`}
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

      {/* Bottom CTA to View Google Reviews */}
      <div className="mt-10 text-center">
        <a
          href={CONTACTS.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] font-bold text-xs sm:text-sm tracking-wide shadow-md transition-all cursor-pointer"
          title="Open Google Search results and verified reviews for Kanaka Durga Caterers Guntur"
        >
          <Star className="w-4 h-4 fill-current text-[#141210]" />
          <span>Read All Client Experiences on Google (4.9★)</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
