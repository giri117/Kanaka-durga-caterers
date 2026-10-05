/**
 * Kanaka Durga Caterers - Official Single Page Web Application
 * Authentic Guntur Catering & Worldwide Export by Mr. Parvateesam Viswanadhuni
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FounderStory } from './components/FounderStory';
import { SignatureSpecialities } from './components/SignatureSpecialities';
import { AllOccasions } from './components/AllOccasions';
import { WorldwideExport } from './components/WorldwideExport';
import { MenuAdvisory } from './components/MenuAdvisory';
import { Testimonials } from './components/Testimonials';
import { QuoteForm, QuoteFormData } from './components/QuoteForm';
import { ReserveDatesBanner } from './components/ReserveDatesBanner';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { QuoteSuccessModal } from './components/QuoteSuccessModal';
import { Language } from './data/translations';
import { CONTACTS } from './data/constants';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('Marriages & Reception Banquets');
  
  // Quote modal state
  const [submittedQuote, setSubmittedQuote] = useState<{
    data: QuoteFormData;
    quoteId: string;
  } | null>(null);

  // Scroll listener to update active tab dynamically
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 160;
      // Ordered from bottom to top so that we match the current section accurately
      const sections = [
        { id: 'quote-section', navId: 'quote-section' },
        { id: 'menu-help', navId: 'quote-section' },
        { id: 'occasions', navId: 'occasions' },
        { id: 'worldwide-export', navId: 'worldwide-export' },
        { id: 'specialities', navId: 'specialities' },
        { id: 'founder-story', navId: 'founder-story' },
        { id: 'hero', navId: 'hero' },
      ];

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(sec.navId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleDish = (dishName: string) => {
    setSelectedDishes(prev =>
      prev.includes(dishName) ? prev.filter(d => d !== dishName) : [...prev, dishName]
    );
  };

  const handleInquireDish = (dishName: string) => {
    window.open(
      CONTACTS.whatsappPrimary(
        `Hello Kanaka Durga Caterers, I would like to inquire about including "${dishName}" in our menu.`
      ),
      '_blank'
    );
  };

  const handleSelectOccasion = (occasionTitle: string) => {
    setSelectedOccasion(occasionTitle);
    scrollToSection('quote-section');
  };

  const handleQuoteSubmitSuccess = (data: QuoteFormData, quoteId: string) => {
    setSubmittedQuote({ data, quoteId });
  };

  return (
    <div className="min-h-screen bg-[#FFF8F5] text-[#231A11] flex flex-col relative selection:bg-[#FCD8A5] selection:text-[#864F00]">
      {/* Navigation Header with active tab tracking and cursor pointer */}
      <Navbar
        currentLang={currentLang}
        activeSection={activeSection}
        onLanguageChange={setCurrentLang}
        onNavigate={scrollToSection}
      />

      {/* Main Single Page Sections in Scroll */}
      <main className="flex-1">
        {/* Screen 1: Hero Section */}
        <HeroSection
          currentLang={currentLang}
          onPlanBudgetClick={() => scrollToSection('quote-section')}
        />

        {/* Screen 3: Founder Story & Purity */}
        <FounderStory currentLang={currentLang} />

        {/* Screen 4: Signature Specialities */}
        <SignatureSpecialities
          currentLang={currentLang}
          selectedDishes={selectedDishes}
          onToggleDish={handleToggleDish}
          onInquireDish={handleInquireDish}
        />

        {/* Screen 6: Worldwide Sweet & Pickle Export */}
        <WorldwideExport currentLang={currentLang} />

        {/* Screen 5: All Occasions */}
        <AllOccasions
          currentLang={currentLang}
          onSelectOccasion={handleSelectOccasion}
        />

        {/* Screen 7: Dedicated Menu Advisory */}
        <MenuAdvisory currentLang={currentLang} />

        {/* Verified Google Reviews Testimonials (High to Low with detailed explanations) */}
        <Testimonials currentLang={currentLang} />

        {/* Screen 8: Tailored Quote Form & Live Estimator */}
        <QuoteForm
          currentLang={currentLang}
          selectedDishes={selectedDishes}
          initialOccasion={selectedOccasion}
          onSubmitSuccess={handleQuoteSubmitSuccess}
        />

        {/* Screen 9: Reserve Auspicious Dates Early Banner */}
        <ReserveDatesBanner />
      </main>

      {/* Screen 10: Rich 4-Column Footer */}
      <Footer
        currentLang={currentLang}
        onNavigateDish={(dish) => {
          if (!selectedDishes.includes(dish)) {
            setSelectedDishes(prev => [...prev, dish]);
          }
        }}
        onNavigateSection={scrollToSection}
      />

      {/* Floating Action Buttons (Quote button always available everywhere) */}
      <FloatingActions onQuoteClick={() => scrollToSection('quote-section')} />

      {/* Success Confirmation Modal */}
      <QuoteSuccessModal
        isOpen={!!submittedQuote}
        onClose={() => setSubmittedQuote(null)}
        data={submittedQuote?.data || null}
        quoteId={submittedQuote?.quoteId || ''}
      />
    </div>
  );
}
