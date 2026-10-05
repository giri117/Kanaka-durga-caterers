import React from 'react';
import { Phone, Star, ShieldCheck, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';

export const ReserveDatesBanner: React.FC = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#2C2219] text-white rounded-3xl p-8 sm:p-12 shadow-xl border-2 border-[#864F00] relative overflow-hidden">
        {/* Decorative gold ambient accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C97A08]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text */}
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#864F00] text-[#FFDCBD] text-[10px] sm:text-xs font-bold uppercase tracking-widest border border-[#C97A08]">
              RESERVE AUSPICIOUS DATES EARLY
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#FFF8F5] leading-tight">
              Kanaka Durga Caterers — Authentic Flavors from Guntur to All Across India
            </h2>

            <p className="text-xs sm:text-sm text-[#D9C3B0] leading-relaxed max-w-2xl">
              Led by founder Mr. Parvateesam Viswanadhuni since 2000. Contact our direct hotlines or send a message on WhatsApp for immediate date verification and sample menu delivery.
            </p>

            {/* Quick Hotline tags */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#FFDCBD]">
              <a
                href={CONTACTS.primaryTelLink}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C97A08]" />
                <span>Primary: <strong>7416122442</strong></span>
              </a>

              <span className="text-[#867463]">•</span>

              <a
                href={CONTACTS.dispatchTelLink}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C97A08]" />
                <span>Alternative: <strong>8686865943</strong></span>
              </a>

              <span className="text-[#867463]">•</span>

              <span className="flex items-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Worldwide Sweet & Pickle Parcels</span>
              </span>

              <span className="text-[#867463]">•</span>

              <a
                href={`mailto:${CONTACTS.targetEmail}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer text-[#FFDCBD]"
              >
                <Mail className="w-3.5 h-3.5 text-[#C97A08]" />
                <span>Email: <strong>{CONTACTS.targetEmail}</strong></span>
              </a>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {/* Right Action Buttons matching screenshot */}
            <a
              href={CONTACTS.primaryTelLink}
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#864F00] hover:bg-[#683C00] text-white font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              <span>Call: 7416122442</span>
            </a>

            <a
              href={CONTACTS.whatsappPrimary("Hello Kanaka Durga Caterers, I would like to reserve catering dates for our upcoming function.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#306948] hover:bg-[#1E5838] text-white font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>WhatsApp Chat</span>
            </a>

            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-white/10 hover:bg-white/15 text-[#FFB86C] font-semibold text-xs border border-white/15 transition-colors"
            >
              <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
              <span>4.9★ Google Reviews Page</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
