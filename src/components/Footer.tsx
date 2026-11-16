import React from 'react';
import { Star, ShieldCheck, Phone, MapPin, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BrandLogo } from './BrandLogo';
import { CONTACTS } from '../data/constants';
import { Language } from '../data/translations';

interface FooterProps {
  currentLang: Language;
  onNavigateDish: (dishName: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateDish, onNavigateSection }) => {
  const signatureDishesList = [
    'Panasakaya Palav (Jackfruit)',
    'Avakaya & Usirikaya Palav',
    'Pure Colostrum Junnu',
    'Melt-in-Mouth Kaju Bobbattu',
    'Guntur Dum Mutton Biryani',
    'Traditional Pallerutu Bhojanam',
    'Konda Perugu (Thick Earthen Curd)',
    'Stone-ground Gongura & Roti Pachallu',
  ];

  return (
    <footer className="bg-[#0B0A09] text-[#D4C8B6] pt-14 pb-8 border-t border-[#D4AF37]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#2B2419]">
          {/* Column 1: Founder & Brand History with Official KDC Logo */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <h3 className="font-serif text-lg font-bold text-[#E5C158]">
                Kanaka Durga Caterers
              </h3>
            </div>

            <p className="text-xs text-[#D4C8B6] leading-relaxed">
              Founded on <strong className="text-[#F7F1E5]">January 1, 2000 in Guntur</strong> by <strong className="text-[#F7F1E5]">Mr. Parvateesam Viswanadhuni</strong>. Serving 1000's of satisfied families across India over 26+ glorious years with authentic heritage recipes, self-ground masalas, sun-dried pounded Guntur chillies, and 100% pure ghee.
            </p>

            <div className="space-y-1.5 pt-1 text-xs">
              <div className="flex items-center gap-1.5 text-[#E5C158] font-medium">
                <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
                <span>Felicitated by People of Paamuru</span>
              </div>

              <a
                href={CONTACTS.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#E5C158] hover:underline font-medium"
              >
                <Star className="w-3.5 h-3.5 fill-current text-[#E5C158]" />
                <span>Rated 4.9/5.0 on Google Reviews (Click to view)</span>
              </a>

              <div className="flex items-center gap-1.5 text-[#6EE7B7]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>FSSAI Licensed Kitchen & Food Safety Standards Compliant</span>
              </div>
            </div>
          </div>

          {/* Column 2: Our Signature Dishes */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#F7F1E5]">
              Our Signature Dishes
            </h4>
            <ul className="space-y-1.5 text-xs text-[#D4C8B6]">
              {signatureDishesList.map((dish, i) => (
                <li key={i}>
                  <button
                    onClick={() => {
                      onNavigateSection('specialities');
                      onNavigateDish(dish.split(' (')[0]);
                    }}
                    className="hover:text-[#E5C158] transition-colors text-left cursor-pointer"
                  >
                    {dish}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Worldwide Parcel & Occasions */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#F7F1E5]">
              Worldwide Parcel & Occasions
            </h4>
            <div className="space-y-2 text-xs text-[#D4C8B6]">
              <div>
                <strong className="text-[#E5C158] block">Global Pickle & Sweet Export</strong>
              </div>

              <ul className="space-y-1 text-xs">
                <li>Chicken, Mutton & Prawn Pickles</li>
                <li>Marriages & Reception Banquets</li>
                <li>Gruhapravesam & House Pujas</li>
                <li>Annadanam & Solemn Memorials</li>
                <li>Political Rallies & Conventions</li>
              </ul>
            </div>
          </div>

          {/* Column 4: Direct Booking Hotline */}
          <div className="space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#F7F1E5]">
              Direct Booking Hotline
            </h4>

            <div className="space-y-2 text-xs text-[#D4C8B6]">
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={CONTACTS.primaryTelLink} className="hover:text-[#E5C158]">
                  Primary: <strong className="text-[#F7F1E5]">7416122442</strong>
                </a>
              </div>

              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={CONTACTS.dispatchTelLink} className="hover:text-[#E5C158]">
                  Alternative: <strong className="text-[#F7F1E5]">8686865943</strong>
                </a>
              </div>

              {/* Official WhatsApp icon */}
              <div className="flex items-center gap-1.5">
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <a href={CONTACTS.whatsappPrimary()} target="_blank" rel="noopener noreferrer" className="hover:text-[#6EE7B7] cursor-pointer">
                  WhatsApp: <strong className="text-[#F7F1E5]">8686865943</strong>
                </a>
              </div>

              {/* Contact Email Address */}
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={`mailto:${CONTACTS.targetEmail}`} className="hover:text-[#E5C158] cursor-pointer break-all">
                  Email: <strong className="text-[#F7F1E5]">{CONTACTS.targetEmail}</strong>
                </a>
              </div>

              <div className="flex items-start gap-1.5 text-[11px] pt-1 text-[#A89984]">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span>Guntur (Headquarters), Andhra Pradesh. Pan-India mobile catering service.</span>
              </div>

              {/* View Google Reviews Button */}
              <div className="pt-2">
                <a
                  href={CONTACTS.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] font-bold text-xs shadow-xs transition-all"
                >
                  <Star className="w-3.5 h-3.5 fill-current text-[#141210]" />
                  <span>★ View Our Google Reviews</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-[#A89984]">
          <p>© 2000 - 2026 Kanaka Durga Caterers (Guntur). All rights reserved. Founder: Mr. Parvateesam Viswanadhuni.</p>
          <div className="flex items-center gap-3">
            <a href={CONTACTS.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#E5C158]">
              Google 4.9★ Rating
            </a>
            <span>•</span>
            <a href={CONTACTS.primaryTelLink} className="hover:text-[#E5C158]">
              Hotline 7416122442
            </a>
            <span className="flex items-center gap-1">
              <WhatsAppIcon className="w-3 h-3 text-[#25D366]" />
              <a href={CONTACTS.whatsappPrimary()} target="_blank" rel="noopener noreferrer" className="hover:text-[#6EE7B7]">
                WhatsApp Desk
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
