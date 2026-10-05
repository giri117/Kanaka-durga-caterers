import React, { useState } from 'react';
import { Star, ExternalLink, ShieldCheck, MapPin, ThumbsUp, Calendar, ArrowDownUp } from 'lucide-react';
import { googleReviewsData, GoogleReview } from '../data/reviews';
import { CONTACTS } from '../data/constants';
import { Language } from '../data/translations';

interface TestimonialsProps {
  currentLang: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = () => {
  const [filterRating, setFilterRating] = useState<'all' | '5.0' | '4.5-4.8' | '4.0-4.4'>('all');

  // Reviews are pre-sorted from high to low
  const filteredReviews = googleReviewsData.filter(rev => {
    if (filterRating === '5.0') return rev.rating === 5.0;
    if (filterRating === '4.5-4.8') return rev.rating >= 4.5 && rev.rating <= 4.8;
    if (filterRating === '4.0-4.4') return rev.rating >= 4.0 && rev.rating < 4.5;
    return true;
  });

  return (
    <section id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#864F00] bg-[#FEEADC] px-3.5 py-1.5 rounded-full border border-[#D9C3B0] mb-3"
          title="Verified Client Feedback from Google Business Profile"
        >
          <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
          <span>VERIFIED CLIENT REVIEWS ON GOOGLE</span>
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#231A11] leading-tight">
          Client Experiences & Honest Reviews
        </h2>

        <p className="mt-3 text-xs sm:text-sm text-[#534436] leading-relaxed max-w-2xl mx-auto">
          Read candid, detailed explanations from families, wedding hosts, and international parcel recipients. Reviews are presented sorted from highest to lower ratings for complete transparency.
        </p>

        {/* Aggregate Google Trust Banner */}
        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-4 bg-white border border-[#E9D7C9] px-5 py-3 rounded-2xl shadow-2xs">
          <div className="flex items-center gap-1.5" title="Google Verified 4.9 Stars Rating">
            <span className="font-serif text-2xl font-bold text-[#864F00]">4.9</span>
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </div>

          <span className="text-[#D9C3B0] hidden sm:inline">•</span>

          <span className="text-xs font-semibold text-[#534436]">
            Over 1,000+ Celebrations Served Since 2000
          </span>

          <span className="text-[#D9C3B0] hidden sm:inline">•</span>

          <a
            href={CONTACTS.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#864F00] hover:underline cursor-pointer"
            title="Open official Google Reviews search page in a new window"
          >
            <span>View All Reviews on Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Filter and Sort Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-8 bg-[#FAF6EE] p-3 rounded-xl border border-[#E9D7C9]">
        <div className="flex items-center gap-2 text-xs font-bold text-[#864F00]">
          <ArrowDownUp className="w-4 h-4 text-[#864F00]" />
          <span>Ratings Order: High to Low (5.0★ → 4.0★)</span>
        </div>

        {/* Filter Pills with tooltips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setFilterRating('all')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterRating === 'all'
                ? 'bg-[#864F00] text-white shadow-2xs'
                : 'bg-white text-[#534436] border border-[#E9D7C9] hover:bg-[#F2DFD1]'
            }`}
            title="Display all verified reviews sorted from high to low rating"
          >
            All Ratings ({googleReviewsData.length})
          </button>

          <button
            onClick={() => setFilterRating('5.0')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterRating === '5.0'
                ? 'bg-[#864F00] text-white shadow-2xs'
                : 'bg-white text-[#534436] border border-[#E9D7C9] hover:bg-[#F2DFD1]'
            }`}
            title="Display 5.0 Star top experiences"
          >
            5.0 ★ Only
          </button>

          <button
            onClick={() => setFilterRating('4.5-4.8')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterRating === '4.5-4.8'
                ? 'bg-[#864F00] text-white shadow-2xs'
                : 'bg-white text-[#534436] border border-[#E9D7C9] hover:bg-[#F2DFD1]'
            }`}
            title="Display 4.5 to 4.8 Star reviews with detailed experiences"
          >
            4.5★ - 4.8★
          </button>

          <button
            onClick={() => setFilterRating('4.0-4.4')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterRating === '4.0-4.4'
                ? 'bg-[#864F00] text-white shadow-2xs'
                : 'bg-white text-[#534436] border border-[#E9D7C9] hover:bg-[#F2DFD1]'
            }`}
            title="Display 4.0 to 4.4 Star reviews with constructive feedback"
          >
            4.0★ - 4.4★
          </button>
        </div>
      </div>

      {/* Reviews Cards Grid - Zero hidden or overlapped text */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReviews.map((rev: GoogleReview) => (
          <div
            key={rev.id}
            title={`${rev.author}: "${rev.headline}"`}
            className="bg-white rounded-2xl border border-[#E9D7C9] p-6 shadow-2xs hover:shadow-xs hover:border-[#864F00] transition-all flex flex-col justify-between"
          >
            <div>
              {/* Review Card Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#F2DFD1]">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${rev.avatarBg} text-white flex items-center justify-center font-bold text-xs shadow-2xs flex-shrink-0`}
                    title={`Reviewer: ${rev.author}`}
                  >
                    {rev.authorInitials}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm text-[#231A11] leading-tight">
                      {rev.author}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] text-[#867463] mt-0.5">
                      <MapPin className="w-3 h-3 text-[#864F00]" />
                      <span>{rev.location}</span>
                    </div>
                  </div>
                </div>

                {/* Star Rating Badge */}
                <div
                  className="flex items-center gap-1 bg-[#FAF6EE] px-2.5 py-1 rounded-full border border-[#E9D7C9] flex-shrink-0"
                  title={`${rev.rating} out of 5 stars`}
                >
                  <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                  <span className="text-xs font-bold text-[#864F00]">{rev.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Event Occasion & Time Tag */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 pb-2 text-[11px]">
                <span className="font-semibold text-[#864F00] flex items-center gap-1 bg-[#FFF1E7] px-2 py-0.5 rounded border border-[#E9D7C9]">
                  <Calendar className="w-3 h-3 text-[#864F00]" />
                  <span>{rev.event}</span>
                </span>
                <span className="text-[#867463]">{rev.timeAgo}</span>
              </div>

              {/* Review Headline */}
              <h4 className="font-serif font-bold text-sm sm:text-base text-[#231A11] mt-2 mb-2 leading-snug">
                "{rev.headline}"
              </h4>

              {/* Full Review Text - Fully visible with zero overflow clipping */}
              <p className="text-xs text-[#534436] leading-relaxed whitespace-normal break-words">
                {rev.text}
              </p>
            </div>

            {/* Bottom: Highlighted Specialties & Helpful Counter */}
            <div className="mt-5 pt-3 border-t border-[#F2DFD1] space-y-3">
              {rev.highlightedDishes.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {rev.highlightedDishes.map((dish, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-[#FAF6EE] border border-[#E9D7C9] text-[10.5px] font-medium text-[#534436]"
                      title={`Praised dish: ${dish}`}
                    >
                      {dish}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between text-[11px] text-[#867463] pt-1">
                <span className="flex items-center gap-1 text-[#306948] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#306948]" />
                  <span>Verified Google Review</span>
                </span>

                <span className="flex items-center gap-1" title={`${rev.helpfulCount} people found this review helpful`}>
                  <ThumbsUp className="w-3 h-3 text-[#867463]" />
                  <span>Helpful ({rev.helpfulCount})</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA to View Google Reviews */}
      <div className="mt-10 text-center">
        <a
          href={CONTACTS.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 py-3 px-6 rounded-xl bg-[#864F00] hover:bg-[#683C00] text-white font-bold text-xs sm:text-sm tracking-wide shadow-sm hover:shadow-md transition-all cursor-pointer"
          title="Open Google Search results and verified reviews for Kanaka Durga Caterers Guntur"
        >
          <Star className="w-4 h-4 fill-current text-amber-300" />
          <span>Read All Client Experiences on Google (4.9★)</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
