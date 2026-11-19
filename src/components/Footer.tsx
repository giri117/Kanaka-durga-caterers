import React from 'react';
import { Star, ShieldCheck, Phone, MapPin, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BrandLogo } from './BrandLogo';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface FooterProps {
  currentLang: Language;
  onNavigateDish: (dishName: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onNavigateDish, onNavigateSection }) => {
  const f = translations[currentLang].footer;

  return (
    <footer className="bg-[#0B0A09] text-[#D4C8B6] pt-14 pb-8 border-t border-[#D4AF37]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#2B2419]">
          {/* Column 1: Founder & Brand History with Official KDC Logo */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <h3 className="font-serif text-lg font-bold text-[#E5C158]">
                {f.aboutTitle}
              </h3>
            </div>

            <p className="text-xs text-[#D4C8B6] leading-relaxed">
              {f.aboutDesc}
            </p>

            <div className="space-y-1.5 pt-1 text-xs">
              <div className="flex items-center gap-1.5 text-[#E5C158] font-medium">
                <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
                <span>{f.felicitated}</span>
              </div>

              <button
                type="button"
                onClick={() => onNavigateSection('testimonials')}
                className="flex items-center gap-1.5 text-[#E5C158] hover:underline font-medium text-left cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
                <span>{f.clientRatingLink}</span>
              </button>

              <div className="flex items-center gap-1.5 text-[#6EE7B7]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{f.fssaiBadge}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Our Signature Dishes */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#F7F1E5]">
              {f.dishesTitle}
            </h4>
            <ul className="space-y-1.5 text-xs text-[#D4C8B6]">
              {f.dishes.map((dish, i) => (
                <li key={i}>
                  <button
                    onClick={() => {
                      onNavigateSection('specialities');
                      onNavigateDish(dish.key);
                    }}
                    className="hover:text-[#E5C158] transition-colors text-left cursor-pointer"
                  >
                    {dish.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Worldwide Parcel & Occasions */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#F7F1E5]">
              {f.parcelTitle}
            </h4>
            <div className="space-y-2 text-xs text-[#D4C8B6]">
              <div>
                <strong className="text-[#E5C158] block">{f.parcelSub}</strong>
              </div>

              <ul className="space-y-1 text-xs">
                {f.occasionsList.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Direct Booking Hotline */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#F7F1E5]">
              {f.contactTitle}
            </h4>

            <div className="space-y-2 text-xs text-[#D4C8B6]">
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={CONTACTS.primaryTelLink} className="hover:text-[#E5C158]">
                  {f.primaryLabel} <strong className="text-[#F7F1E5]">7416122442</strong>
                </a>
              </div>

              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={CONTACTS.dispatchTelLink} className="hover:text-[#E5C158]">
                  {f.altLabel} <strong className="text-[#F7F1E5]">8686865943</strong>
                </a>
              </div>

              {/* Official WhatsApp icon */}
              <div className="flex items-center gap-1.5">
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <a href={CONTACTS.whatsappPrimary()} target="_blank" rel="noopener noreferrer" className="hover:text-[#6EE7B7] cursor-pointer">
                  {f.whatsappLabel} <strong className="text-[#F7F1E5]">8686865943</strong>
                </a>
              </div>

              {/* Contact Email Address */}
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={`mailto:${CONTACTS.targetEmail}`} className="hover:text-[#E5C158] cursor-pointer break-all">
                  {f.emailLabel} <strong className="text-[#F7F1E5]">{CONTACTS.targetEmail}</strong>
                </a>
              </div>

              <div className="flex items-start gap-1.5 text-[11px] pt-1 text-[#A89984]">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span>{f.hqAddress}</span>
              </div>

              {/* View Client Reviews Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateSection('testimonials')}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] font-bold text-xs shadow-xs transition-all cursor-pointer"
                >
                  <Star className="w-3.5 h-3.5 fill-current text-[#141210]" />
                  <span>{f.viewReviewsBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-[#A89984]">
          <p>{f.copyright}</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateSection('testimonials')}
              className="hover:text-[#E5C158] cursor-pointer"
            >
              {f.bottomRating}
            </button>
            <span>•</span>
            <a href={CONTACTS.primaryTelLink} className="hover:text-[#E5C158]">
              {f.bottomHotline}
            </a>
            <span className="flex items-center gap-1">
              <WhatsAppIcon className="w-3 h-3 text-[#25D366]" />
              <a href={CONTACTS.whatsappPrimary()} target="_blank" rel="noopener noreferrer" className="hover:text-[#6EE7B7]">
                {f.bottomWhatsapp}
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
