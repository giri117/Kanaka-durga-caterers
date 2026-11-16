import React from 'react';
import { Phone, Star, ShieldCheck, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';

export const ReserveDatesBanner: React.FC = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-gradient-to-br from-[#1C1915] via-[#181511] to-[#231D14] text-[#F7F1E5] rounded-3xl p-8 sm:p-12 shadow-2xl border border-[#D4AF37]/50 relative overflow-hidden">
        {/* Decorative gold ambient accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text */}
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#E5C158]">
              RESERVE AUSPICIOUS DATES EARLY
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#F7F1E5] leading-tight">
              Kanaka Durga Caterers — Authentic Flavors from Guntur to All Across India
            </h2>

            <p className="text-xs sm:text-sm text-[#D4C8B6] leading-relaxed max-w-2xl">
              Led by founder Mr. Parvateesam Viswanadhuni since 2000. Contact our direct hotlines or send a message on WhatsApp for immediate date verification and sample menu delivery.
            </p>

            {/* Quick Hotline links */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#D4C8B6]">
              <a
                href={CONTACTS.primaryTelLink}
                className="flex items-center gap-1.5 hover:text-[#E5C158] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Primary: <strong className="text-[#F7F1E5]">7416122442</strong></span>
              </a>

              <span className="text-[#4A3E2C]">•</span>

              <a
                href={CONTACTS.dispatchTelLink}
                className="flex items-center gap-1.5 hover:text-[#E5C158] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Alternative: <strong className="text-[#F7F1E5]">8686865943</strong></span>
              </a>

              <span className="text-[#4A3E2C]">•</span>

              <span className="flex items-center gap-1.5 text-[#6EE7B7]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Worldwide Sweet & Pickle Parcels</span>
              </span>

              <span className="text-[#4A3E2C]">•</span>

              <a
                href={`mailto:${CONTACTS.targetEmail}`}
                className="flex items-center gap-1.5 hover:text-[#E5C158] transition-colors cursor-pointer text-[#D4C8B6]"
              >
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Email: <strong className="text-[#F7F1E5]">{CONTACTS.targetEmail}</strong></span>
              </a>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <a
              href={CONTACTS.primaryTelLink}
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#141210]" />
              <span>Call: 7416122442</span>
            </a>

            <a
              href={CONTACTS.whatsappPrimary("Hello Kanaka Durga Caterers, I would like to reserve catering dates for our upcoming function.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#256D47] hover:bg-[#1E5838] text-white font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>WhatsApp Chat</span>
            </a>

            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-[#141210] hover:bg-[#24211D] text-[#E5C158] font-semibold text-xs border border-[#D4AF37]/35 transition-colors"
            >
              <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
              <span>4.9★ Google Reviews Page</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
