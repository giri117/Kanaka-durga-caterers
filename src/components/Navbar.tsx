import React, { useState, useEffect } from 'react';
import { Phone, Star, ShieldCheck, Globe, Menu, X, Calendar, Landmark, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BrandLogo } from './BrandLogo';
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
  const [scrollProgress, setScrollProgress] = useState(0);
  const t = translations[currentLang];

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const handleNavClick = (sectionId: string, e?: React.MouseEvent<HTMLElement>) => {
    e?.currentTarget.blur();
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  const isQuoteActive = activeSection === 'quote-section';
  const isHomeActive = activeSection === 'hero';
  const isSpecialitiesActive = activeSection === 'specialities';
  const isMenuListActive = activeSection === 'menu-list';
  const isExportActive = activeSection === 'worldwide-export';
  const isTestimonialsActive = activeSection === 'testimonials';
  const isOccasionsActive = activeSection === 'occasions';
  const isFounderActive = activeSection === 'founder-story';

  const getNavLinkClass = (isActive: boolean) =>
    `text-[11.5px] xl:text-[13px] transition-colors relative py-1 whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 decoration-2 outline-none focus:outline-none focus-visible:outline-none ${
      isActive
        ? 'font-bold text-[#F7DF94] underline decoration-[#D4AF37]'
        : 'font-medium text-[#D4C8B6] hover:text-[#F7DF94] hover:underline hover:decoration-[#D4AF37]/75'
    }`;

  const getMobileNavLinkClass = (isActive: boolean) =>
    `block w-full text-left py-2.5 border-b border-[#2B2419] transition-colors cursor-pointer underline-offset-4 decoration-2 outline-none focus:outline-none focus-visible:outline-none ${
      isActive
        ? 'text-[#F7DF94] font-bold underline decoration-[#D4AF37]'
        : 'font-semibold text-[#D4C8B6] hover:text-[#F7DF94] hover:underline hover:decoration-[#D4AF37]/75'
    }`;

  return (
    <header className="w-full bg-[#141210]/95 backdrop-blur-md sticky top-0 z-50 border-b border-[#D4AF37]/25 shadow-md">
      {/* Top Announcement Bar */}
      <div className="bg-[#0B0A09] text-[#D4C8B6] text-[11px] sm:text-xs py-1.5 px-3 sm:px-6 border-b border-[#2B2419]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-1 gap-x-4">
          {/* Left item - with mouseover title and no hidden text */}
          <div
            className="flex items-center gap-1.5 text-[#D4C8B6] font-medium"
            title={t.announcement.est}
          >
            <Landmark className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
            <span title={t.announcement.est}>{t.announcement.est}</span>
          </div>

          {/* Center items */}
          <div className="hidden lg:flex items-center gap-3.5 text-[#D4C8B6] font-medium">
            <span className="flex items-center gap-1" title={t.announcement.worldwide}>
              <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
              {t.announcement.worldwide}
            </span>
            <span className="text-[#4A3E2C]">•</span>
            <span className="flex items-center gap-1" title={t.announcement.fssai}>
              <ShieldCheck className="w-3.5 h-3.5 text-[#4ADE80]" />
              {t.announcement.fssai}
            </span>
            <span className="text-[#4A3E2C]">•</span>
            <a
              href={`mailto:${CONTACTS.targetEmail}`}
              className="flex items-center gap-1 text-[#D4C8B6] hover:text-[#E5C158] transition-colors cursor-pointer"
              title={`Official catering email: ${CONTACTS.targetEmail}`}
            >
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>kanakadurgacaterings@gmail.com</span>
            </a>
          </div>

          {/* Right contacts with cursor-pointer */}
          <div className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold">
            <a
              href={CONTACTS.primaryTelLink}
              className="text-[#F7F1E5] hover:text-[#E5C158] transition-colors flex items-center gap-1 cursor-pointer"
              title="Call primary hotline"
            >
              <Phone className="w-3 h-3 text-[#D4AF37]" />
              <span className="hidden md:inline font-normal text-[#A89984]">{t.announcement.hotlineLabel}</span>
              <span>7416122442</span>
            </a>

            <span className="text-[#4A3E2C]">|</span>

            <a
              href={CONTACTS.dispatchTelLink}
              className="text-[#D4C8B6] hover:text-[#E5C158] transition-colors hidden sm:inline cursor-pointer"
              title="Call alternative dispatch number"
            >
              <span className="font-normal text-[#A89984]">{t.announcement.altLabel}</span> 8686865943
            </a>

            <span className="text-[#4A3E2C] hidden sm:inline">|</span>

            {/* Official WhatsApp Top link with cursor-pointer */}
            <a
              href={CONTACTS.whatsappPrimary()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6EE7B7] hover:text-[#34D399] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>{t.nav.whatsApp} 8686865943</span>
            </a>

            <span className="text-[#4A3E2C]">|</span>

            <button
              type="button"
              onClick={() => handleNavClick('testimonials')}
              className="text-[#E5C158] hover:underline flex items-center gap-1 font-bold cursor-pointer"
            >
              <Star className="w-3 h-3 fill-current text-[#E5C158]" />
              <span>{t.announcement.reviews}</span>
            </button>

            {/* Language Switcher with cursor-pointer */}
            <div className="ml-1 pl-2 border-l border-[#382F21] flex items-center gap-1">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold transition-all cursor-pointer ${
                  currentLang === 'en'
                    ? 'bg-[#D4AF37] text-[#141210]'
                    : 'text-[#A89984] hover:text-[#F7F1E5]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('te')}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  currentLang === 'te'
                    ? 'bg-[#D4AF37] text-[#141210]'
                    : 'text-[#A89984] hover:text-[#F7F1E5]'
                }`}
              >
                తెలుగు
              </button>
              <button
                onClick={() => onLanguageChange('hi')}
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  currentLang === 'hi'
                    ? 'bg-[#D4AF37] text-[#141210]'
                    : 'text-[#A89984] hover:text-[#F7F1E5]'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo & Founder Credential with Official KDC Emblem */}
        <button
          onClick={e => handleNavClick('hero', e)}
          className="flex items-center gap-3 text-left group outline-none focus:outline-none focus-visible:outline-none cursor-pointer shrink-0"
        >
          <BrandLogo size="md" className="group-hover:border-[#E5C158] group-hover:scale-105 transition-all duration-300 animate-halo-breath" />
          <div>
            <span className="font-headline-sm text-headline-sm text-[#E5C158] tracking-tight leading-none block whitespace-nowrap">
              {t.brand.name}
            </span>
            <p className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-[#C9BEB0] mt-1 whitespace-nowrap">
              {t.brand.founderLine}
            </p>
          </div>
        </button>

        {/* Desktop Nav Items + WhatsApp followed by Get Quote button */}
        <nav className="hidden lg:flex items-center gap-2.5 xl:gap-3.5" aria-label="Main navigation">
          <ul className="flex items-center gap-2.5 xl:gap-3.5 list-none m-0 p-0">
            {/* 1. Home */}
            <li className="shrink-0">
              <button
                onClick={e => handleNavClick('hero', e)}
                className={getNavLinkClass(isHomeActive)}
              >
                {t.nav.home}
              </button>
            </li>

            {/* 2. Signature Specialities */}
            <li className="shrink-0">
              <button
                onClick={e => handleNavClick('specialities', e)}
                className={getNavLinkClass(isSpecialitiesActive)}
              >
                {t.nav.signatureSpecialities}
              </button>
            </li>

            {/* 3. Full Menu */}
            <li className="shrink-0">
              <button
                onClick={e => handleNavClick('menu-list', e)}
                className={getNavLinkClass(isMenuListActive)}
              >
                {t.nav.menuList}
              </button>
            </li>

            {/* 3. Worldwide Exports */}
            <li className="shrink-0">
              <button
                onClick={e => handleNavClick('worldwide-export', e)}
                className={getNavLinkClass(isExportActive)}
              >
                {t.nav.worldwideExport}
              </button>
            </li>

            {/* 4. Testimonials */}
            <li className="shrink-0">
              <button
                onClick={e => handleNavClick('testimonials', e)}
                className={getNavLinkClass(isTestimonialsActive)}
              >
                {t.nav.testimonials}
              </button>
            </li>

            {/* 5. All Occasions */}
            <li className="shrink-0">
              <button
                onClick={e => handleNavClick('occasions', e)}
                className={getNavLinkClass(isOccasionsActive)}
              >
                {t.nav.allOccasions}
              </button>
            </li>

            {/* 6. Founder Story */}
            <li className="shrink-0">
              <button
                onClick={e => handleNavClick('founder-story', e)}
                className={getNavLinkClass(isFounderActive)}
              >
                {t.nav.founderStory}
              </button>
            </li>
          </ul>

          {/* Official WhatsApp Button */}
          <a
            href={CONTACTS.whatsappPrimary()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#162C21] text-[#6EE7B7] border border-[#2E7D52]/60 hover:bg-[#1E5838] hover:text-white transition-all shadow-xs whitespace-nowrap shrink-0 cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
            title="Chat with us on WhatsApp"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
            <span className="hidden xl:inline">{t.nav.whatsApp}</span>
          </a>

          {/* Get Quote Button placed AFTER WhatsApp button */}
          <button
            onClick={e => handleNavClick('quote-section', e)}
            className={`inline-flex items-center gap-1.5 px-3 xl:px-4 py-1.5 rounded-lg text-[11.5px] xl:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm whitespace-nowrap shrink-0 outline-none focus:outline-none focus-visible:outline-none ${
              isQuoteActive
                ? 'bg-[#E5C158] text-[#141210] ring-2 ring-[#F7DF94] underline decoration-[#141210] underline-offset-4 shadow-md scale-[1.02]'
                : 'bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 hover:underline hover:decoration-[#141210] hover:underline-offset-4 text-[#141210]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-[#141210]" />
            <span>{t.nav.getQuote}</span>
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={e => handleNavClick('quote-section', e)}
            className={`px-3 py-1.5 rounded-lg text-[#141210] text-xs font-bold shadow-xs cursor-pointer transition-all whitespace-nowrap outline-none focus:outline-none focus-visible:outline-none ${
              isQuoteActive
                ? 'bg-[#E5C158] ring-2 ring-[#F7DF94] underline decoration-[#141210] underline-offset-4'
                : 'bg-[#D4AF37]'
            }`}
          >
            {t.nav.getQuote}
          </button>

          <button
            onClick={e => {
              e.currentTarget.blur();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="p-2 rounded-lg text-[#F7F1E5] hover:bg-[#24211D] transition-colors cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#E5C158]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#181613] border-t border-[#332B1E] px-4 py-4 space-y-3 shadow-2xl">
          <ul className="list-none m-0 p-0 space-y-1">
            <li>
              <button
                onClick={() => handleNavClick('hero')}
                className={getMobileNavLinkClass(isHomeActive)}
              >
                {t.nav.home}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick('specialities')}
                className={getMobileNavLinkClass(isSpecialitiesActive)}
              >
                {t.nav.signatureSpecialities}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick('menu-list')}
                className={getMobileNavLinkClass(isMenuListActive)}
              >
                {t.nav.menuList}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick('worldwide-export')}
                className={getMobileNavLinkClass(isExportActive)}
              >
                {t.nav.worldwideExport}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick('testimonials')}
                className={getMobileNavLinkClass(isTestimonialsActive)}
              >
                {t.nav.testimonials}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick('occasions')}
                className={getMobileNavLinkClass(isOccasionsActive)}
              >
                {t.nav.allOccasions}
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick('founder-story')}
                className={getMobileNavLinkClass(isFounderActive)}
              >
                {t.nav.founderStory}
              </button>
            </li>
          </ul>

          <div className="pt-2 flex flex-col gap-2">
            <a
              href={CONTACTS.whatsappPrimary()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#256D47] hover:bg-[#1E5838] text-white font-semibold text-sm cursor-pointer transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              {t.nav.whatsApp}: 8686865943
            </a>
            {/* Get Quote button placed AFTER WhatsApp */}
            <button
              onClick={() => handleNavClick('quote-section')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#141210] font-bold text-sm cursor-pointer transition-colors ${
                isQuoteActive ? 'ring-2 ring-[#F7DF94] underline decoration-[#141210] underline-offset-4' : ''
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>{t.nav.getQuote}</span>
            </button>
            <a
              href={CONTACTS.primaryTelLink}
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1C1915] text-[#E5C158] border border-[#D4AF37]/40 hover:bg-[#24211D] font-bold text-sm cursor-pointer transition-colors"
            >
              <Phone className="w-4 h-4" />
              {t.nav.callLabel} 7416122442
            </a>
            <button
              type="button"
              onClick={() => handleNavClick('testimonials')}
              className="flex items-center justify-center gap-2 py-2 rounded-lg bg-[#24211D] text-[#E5C158] font-semibold text-xs border border-[#D4AF37]/30 cursor-pointer"
            >
              <Star className="w-4 h-4 fill-current text-[#E5C158]" />
              {t.nav.viewReviewsMobile}
            </button>
          </div>
        </div>
      )}
      {/* Live Scroll Progress Gold Hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2B2419]/60 pointer-events-none" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#C89B3C] via-[#F7DF94] to-[#D4AF37] transition-transform duration-75 ease-out origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
};
