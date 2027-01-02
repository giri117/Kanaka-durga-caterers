import React from 'react';
import { Lock, MapPin, ExternalLink } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InstagramIcon } from './InstagramIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface FooterProps {
  currentLang: Language;
}

export const Footer: React.FC<FooterProps> = ({ currentLang }) => {
  const f = translations[currentLang].footer;

  return (
    <footer id="site-footer" className="bg-[#0B0A09] text-[#D4C8B6] pt-9 pb-16 sm:pb-14 border-t border-[#D4AF37]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Address & Google Maps Location */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#141210] border border-[#2E271C]">
          <div className="flex items-start gap-3 min-w-0">
            <MapPin className="w-5 h-5 text-[#E5C158] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="min-w-0 space-y-1">
              <span className="font-small-label block text-[11px] uppercase tracking-widest text-[#E5C158]">
                Visit Us • Guntur
              </span>
              <p className="text-xs sm:text-sm text-[#E5DAC8] leading-relaxed break-words">
                {CONTACTS.address}
              </p>
            </div>
          </div>

          <a
            href={CONTACTS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D1914] hover:bg-[#D4AF37] text-[#F7DF94] hover:text-[#141210] border border-[#D4AF37]/45 text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-[#A89984] pt-2 border-t border-[#241F17]">
          <p className="text-center sm:text-left break-words">{f.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E5C158] cursor-pointer"
            >
              {f.bottomRating}
            </a>
            <span>•</span>
            <a href={CONTACTS.primaryTelLink} className="hover:text-[#E5C158]">
              {f.bottomHotline}
            </a>
            <span>•</span>
            <span className="flex items-center gap-1">
              <WhatsAppIcon className="w-3 h-3 text-[#25D366]" />
              <a href={CONTACTS.whatsappPrimary()} target="_blank" rel="noopener noreferrer" className="hover:text-[#6EE7B7]">
                {f.bottomWhatsapp}
              </a>
            </span>
            <span>•</span>
            <a
              href={CONTACTS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E5C158] hover:text-[#F472B6] transition-colors cursor-pointer"
              aria-label="Follow Kanaka Durga Caterers on Instagram"
              title="Follow @kanakadurgafoods on Instagram"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Instagram: {CONTACTS.instagramHandle}</span>
            </a>
            <span>•</span>
            <a
              href="/?page=admin"
              className="inline-flex items-center gap-1 text-[#8C7F6B] hover:text-[#E5C158] transition-colors"
              aria-label="Owner Enquiries Portal"
              title="Owner Enquiries Portal"
            >
              <Lock className="w-3 h-3" />
              <span>Owner</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
