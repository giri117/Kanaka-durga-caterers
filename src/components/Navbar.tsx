import React, { useState } from 'react';
import { Phone, Star, ShieldCheck, Globe, Menu, X, Calendar, Landmark, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

interface NavbarProps {
  currentLang: Language;
  activeSection: string;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  activeSection,
  onLanguageChange,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[currentLang];

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  const isQuoteActive = activeSection === 'quote-section';
  const isHomeActive = activeSection === 'hero';
  const isSpecialitiesActive = activeSection === 'specialities';
  const isExportActive = activeSection === 'worldwide-export';
  const isOccasionsActive = activeSection === 'occasions';
  const isFounderActive = activeSection === 'founder-story';

  return (
    <header className="w-full bg-[#FFF8F5] sticky top-0 z-50 border-b border-[#E9D7C9]/80 shadow-2xs">
      {/* Top Announcement Bar */}
      <div className="bg-[#FAF6EE] text-[#534436] text-[11px] sm:text-xs py-1.5 px-3 sm:px-6 border-b border-[#E9D7C9]/60">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-1 gap-x-4">
          {/* Left item - with mouseover title and no hidden text */}
          <div
            className="flex items-center gap-1.5 text-[#534436] font-medium"
            title={t.announcement.est}
          >
            <Landmark className="w-3.5 h-3.5 text-[#864F00] flex-shrink-0" />
            <span title={t.announcement.est}>{t.announcement.est}</span>
          </div>

          {/* Center items */}
          <div className="hidden lg:flex items-center gap-3.5 text-[#534436] font-medium">
            <span className="flex items-center gap-1" title={t.announcement.worldwide}>
              <Globe className="w-3.5 h-3.5 text-[#864F00]" />
              {t.announcement.worldwide}
            </span>
            <span className="text-[#D9C3B0]">•</span>
            <span className="flex items-center gap-1" title={t.announcement.fssai}>
              <ShieldCheck className="w-3.5 h-3.5 text-[#306948]" />
              {t.announcement.fssai}
            </span>
            <span className="text-[#D9C3B0]">•</span>
            <a
              href={`mailto:${CONTACTS.targetEmail}`}
              className="flex items-center gap-1 text-[#534436] hover:text-[#864F00] transition-colors cursor-pointer"
              title={`Official catering email: ${CONTACTS.targetEmail}`}
            >
              <Mail className="w-3.5 h-3.5 text-[#864F00]" />
              <span>kanakadurgacaterings@gmail.com</span>
            </a>
          </div>

          {/* Right contacts with cursor-pointer */}
          <div className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold">
            <a
              href={CONTACTS.primaryTelLink}
              className="text-[#231A11] hover:text-[#864F00] transition-colors flex items-center gap-1 cursor-pointer"
              title="Call primary hotline"
            >
              <Phone className="w-3 h-3 text-[#864F00]" />
              <span className="hidden md:inline font-normal text-[#867463]">Hotline:</span>
              <span>7416122442</span>
            </a>

            <span className="text-[#D9C3B0]">|</span>

            <a
              href={CONTACTS.dispatchTelLink}
              className="text-[#534436] hover:text-[#864F00] transition-colors hidden sm:inline cursor-pointer"
              title="Call alternative dispatch number"
            >
              <span className="font-normal text-[#867463]">Alt:</span> 8686865943
            </a>

            <span className="text-[#D9C3B0] hidden sm:inline">|</span>

            {/* Official WhatsApp Top link with cursor-pointer */}
            <a
              href={CONTACTS.whatsappPrimary()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1E5838] hover:text-[#25D366] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp 7416122442</span>
            </a>

            <span className="text-[#D9C3B0]">|</span>

            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#864F00] hover:underline flex items-center gap-1 font-bold cursor-pointer"
            >
              <Star className="w-3 h-3 fill-current text-amber-500" />
              <span>4.9★ Google Reviews</span>
            </a>

            {/* Language Switcher with cursor-pointer */}
            <div className="ml-1 pl-2 border-l border-[#D9C3B0] flex items-center gap-1">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold transition-all cursor-pointer ${
                  currentLang === 'en'
                    ? 'bg-[#864F00] text-white'
                    : 'text-[#867463] hover:text-[#231A11]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('te')}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  currentLang === 'te'
                    ? 'bg-[#864F00] text-white'
                    : 'text-[#867463] hover:text-[#231A11]'
                }`}
              >
                తెలుగు
              </button>
              <button
                onClick={() => onLanguageChange('hi')}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  currentLang === 'hi'
                    ? 'bg-[#864F00] text-white'
                    : 'text-[#867463] hover:text-[#231A11]'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
        {/* Brand Logo & Founder Credential with KDC Badge */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 text-left group focus:outline-none cursor-pointer"
        >
          <div className="w-11 h-11 rounded-lg bg-[#864F00] text-white flex items-center justify-center font-serif text-sm sm:text-base font-bold tracking-wider shadow-xs group-hover:bg-[#683C00] transition-colors flex-shrink-0 cursor-pointer">
            KDC
          </div>
          <div>
            <span className="font-headline-sm text-headline-sm text-primary tracking-tight leading-none">
              Kanaka Durga Caterers
            </span>
            <p className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-[#864F00] mt-0.5">
              FOUNDER: PARVATEESAM VISWANADHUNI
            </p>
          </div>
        </button>

        {/* Desktop Nav Items with active tab styling and cursor-pointer */}
        <nav className="hidden lg:flex items-center gap-6">
          <button
            onClick={() => handleNavClick('hero')}
            className={`text-[13.5px] transition-colors relative py-1 cursor-pointer ${
              isHomeActive
                ? 'font-bold text-[#864F00]'
                : 'font-medium text-[#534436] hover:text-[#864F00]'
            }`}
          >
            {t.nav.home}
            {isHomeActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#864F00] rounded-full" />
            )}
          </button>

          <button
            onClick={() => handleNavClick('specialities')}
            className={`text-[13.5px] transition-colors relative py-1 cursor-pointer ${
              isSpecialitiesActive
                ? 'font-bold text-[#864F00]'
                : 'font-medium text-[#534436] hover:text-[#864F00]'
            }`}
          >
            {t.nav.signatureSpecialities}
            {isSpecialitiesActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#864F00] rounded-full" />
            )}
          </button>

          <button
            onClick={() => handleNavClick('worldwide-export')}
            className={`text-[13.5px] transition-colors relative py-1 cursor-pointer ${
              isExportActive
                ? 'font-bold text-[#864F00]'
                : 'font-medium text-[#534436] hover:text-[#864F00]'
            }`}
          >
            {t.nav.worldwideExport}
            {isExportActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#864F00] rounded-full" />
            )}
          </button>

          <button
            onClick={() => handleNavClick('occasions')}
            className={`text-[13.5px] transition-colors relative py-1 cursor-pointer ${
              isOccasionsActive
                ? 'font-bold text-[#864F00]'
                : 'font-medium text-[#534436] hover:text-[#864F00]'
            }`}
          >
            {t.nav.allOccasions}
            {isOccasionsActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#864F00] rounded-full" />
            )}
          </button>

          <button
            onClick={() => handleNavClick('founder-story')}
            className={`text-[13.5px] transition-colors relative py-1 cursor-pointer ${
              isFounderActive
                ? 'font-bold text-[#864F00]'
                : 'font-medium text-[#534436] hover:text-[#864F00]'
            }`}
          >
            {t.nav.founderStory}
            {isFounderActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#864F00] rounded-full" />
            )}
          </button>

          {/* Official WhatsApp Pill Button */}
          <a
            href={CONTACTS.whatsappPrimary()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#EAF3ED] text-[#1E5838] border border-[#B1EEC3] hover:bg-[#306948] hover:text-white transition-all shadow-2xs cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
            <span>{t.nav.whatsApp}</span>
          </a>

          {/* Get Quote Button - active state updated on click & scroll */}
          <button
            onClick={() => handleNavClick('quote-section')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm ${
              isQuoteActive
                ? 'bg-[#683C00] text-white ring-2 ring-[#C97A08] shadow-md scale-[1.02]'
                : 'bg-[#864F00] hover:bg-[#683C00] text-white hover:shadow-md'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{t.nav.getQuote}</span>
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => handleNavClick('quote-section')}
            className={`px-3 py-1.5 rounded-lg text-white text-xs font-bold shadow-xs cursor-pointer transition-all ${
              isQuoteActive
                ? 'bg-[#683C00] ring-2 ring-[#C97A08]'
                : 'bg-[#864F00]'
            }`}
          >
            {t.nav.getQuote}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#231A11] hover:bg-[#F2DFD1] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#231A11]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFF8F5] border-t border-[#E9D7C9] px-4 py-4 space-y-3 shadow-xl">
          <button
            onClick={() => handleNavClick('hero')}
            className={`block w-full text-left py-2 font-semibold border-b border-[#F2DFD1] cursor-pointer ${
              isHomeActive ? 'text-[#864F00] font-bold' : 'text-[#534436]'
            }`}
          >
            {t.nav.home}
          </button>
          <button
            onClick={() => handleNavClick('specialities')}
            className={`block w-full text-left py-2 font-semibold border-b border-[#F2DFD1] cursor-pointer ${
              isSpecialitiesActive ? 'text-[#864F00] font-bold' : 'text-[#534436]'
            }`}
          >
            {t.nav.signatureSpecialities}
          </button>
          <button
            onClick={() => handleNavClick('worldwide-export')}
            className={`block w-full text-left py-2 font-semibold border-b border-[#F2DFD1] cursor-pointer ${
              isExportActive ? 'text-[#864F00] font-bold' : 'text-[#534436]'
            }`}
          >
            {t.nav.worldwideExport}
          </button>
          <button
            onClick={() => handleNavClick('occasions')}
            className={`block w-full text-left py-2 font-semibold border-b border-[#F2DFD1] cursor-pointer ${
              isOccasionsActive ? 'text-[#864F00] font-bold' : 'text-[#534436]'
            }`}
          >
            {t.nav.allOccasions}
          </button>
          <button
            onClick={() => handleNavClick('founder-story')}
            className={`block w-full text-left py-2 font-semibold border-b border-[#F2DFD1] cursor-pointer ${
              isFounderActive ? 'text-[#864F00] font-bold' : 'text-[#534436]'
            }`}
          >
            {t.nav.founderStory}
          </button>
          <button
            onClick={() => handleNavClick('quote-section')}
            className={`block w-full text-left py-2 font-semibold border-b border-[#F2DFD1] cursor-pointer ${
              isQuoteActive ? 'text-[#864F00] font-bold' : 'text-[#534436]'
            }`}
          >
            {t.nav.getQuote}
          </button>

          <div className="pt-2 flex flex-col gap-2">
            <a
              href={CONTACTS.whatsappPrimary()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#306948] text-white font-semibold text-sm cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              WhatsApp: 7416122442
            </a>
            <a
              href={CONTACTS.primaryTelLink}
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#864F00] text-white font-semibold text-sm cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              Call: 7416122442
            </a>
            <a
              href={CONTACTS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2 rounded-lg bg-[#F8E5D6] text-[#864F00] font-semibold text-xs border border-[#D9C3B0] cursor-pointer"
            >
              <Star className="w-4 h-4 fill-current text-amber-500" />
              View 4.9★ Google Reviews
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
