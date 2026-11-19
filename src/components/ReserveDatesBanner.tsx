import React from 'react';
import { Phone, Star, ShieldCheck, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface ReserveDatesBannerProps {
  currentLang: Language;
}

export const ReserveDatesBanner: React.FC<ReserveDatesBannerProps> = ({ currentLang }) => {
  const t = translations[currentLang].reserveBanner;

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-gradient-to-br from-[#1C1915] via-[#181511] to-[#231D14] text-[#F7F1E5] rounded-3xl p-8 sm:p-12 shadow-2xl border border-[#D4AF37]/50 relative overflow-hidden">
        {/* Decorative gold ambient accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/12 rounded-full blur-3xl pointer-events-none animate-orb-drift" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text */}
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#E5C158]">
              {t.badge}
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#F7F1E5] leading-tight">
              {t.title}
            </h2>

            <p className="text-xs sm:text-sm text-[#D4C8B6] leading-relaxed max-w-2xl">
              {t.desc}
            </p>

            {/* Quick Hotline links */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#D4C8B6]">
              <a
                href={CONTACTS.primaryTelLink}
                className="flex items-center gap-1.5 hover:text-[#E5C158] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t.primaryLabel} <strong className="text-[#F7F1E5]">7416122442</strong></span>
              </a>

              <span className="text-[#4A3E2C]">•</span>

              <a
                href={CONTACTS.dispatchTelLink}
                className="flex items-center gap-1.5 hover:text-[#E5C158] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t.altLabel} <strong className="text-[#F7F1E5]">8686865943</strong></span>
              </a>

              <span className="text-[#4A3E2C]">•</span>

              <span className="flex items-center gap-1.5 text-[#6EE7B7]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t.exportLabel}</span>
              </span>

              <span className="text-[#4A3E2C]">•</span>

              <a
                href={`mailto:${CONTACTS.targetEmail}`}
                className="flex items-center gap-1.5 hover:text-[#E5C158] transition-colors cursor-pointer text-[#D4C8B6]"
              >
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t.emailLabel} <strong className="text-[#F7F1E5]">{CONTACTS.targetEmail}</strong></span>
              </a>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <a
              href={CONTACTS.primaryTelLink}
              className="btn-gold-shimmer w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 hover:-translate-y-0.5 text-[#141210] font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-all active:scale-[0.98]"
            >
              <Phone className="w-3.5 h-3.5 text-[#141210]" />
              <span>{t.callBtn}</span>
            </a>

            <a
              href={CONTACTS.whatsappPrimary("Hello Kanaka Durga Caterers, I would like to reserve catering dates for our upcoming function.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#256D47] hover:bg-[#1E5838] text-white font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{t.whatsappBtn}</span>
            </a>

            <button
              type="button"
              onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-[#141210] hover:bg-[#24211D] text-[#E5C158] font-semibold text-xs border border-[#D4AF37]/35 transition-colors cursor-pointer"
            >
              <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
              <span>{t.reviewsBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
