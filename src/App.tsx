/**
 * Kanaka Durga Caterers - Official Single Page Web Application
 * Authentic Guntur Catering & Worldwide Export by Mr. Parvateesam Viswanadhuni
 */

import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FounderStory } from './components/FounderStory';
import { SignatureSpecialities } from './components/SignatureSpecialities';
import { FullMenuList } from './components/FullMenuList';
import { AllOccasions } from './components/AllOccasions';
import { WorldwideExport } from './components/WorldwideExport';
import { MenuAdvisory } from './components/MenuAdvisory';
import { Testimonials } from './components/Testimonials';
import { QuoteForm, QuoteFormData } from './components/QuoteForm';
import { ReserveDatesBanner } from './components/ReserveDatesBanner';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { QuoteSuccessModal } from './components/QuoteSuccessModal';
import { ScrollReveal } from './components/ScrollReveal';
import { Language } from './data/translations';
import { CONTACTS } from './data/constants';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [activeMenuCategoryId, setActiveMenuCategoryId] = useState<string>('beverages');
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('Marriages & Reception Banquets');

  // Quote modal state
  const [submittedQuote, setSubmittedQuote] = useState<{
    data: QuoteFormData;
    quoteId: string;
  } | null>(null);

  const manualScrollUntilRef = useRef<number>(0);

  // Scroll listener to update active tab dynamically in matching section order
  useEffect(() => {
    const handleScroll = () => {
      if (Date.now() < manualScrollUntilRef.current) {
        return;
      }

      // Always default to Home when at the top of the page
      if (window.scrollY < 40) {
        setActiveSection('hero');
        return;
      }

      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 120;

      // Only trigger bottom-of-page fallback when user has scrolled down substantially
      const docHeight = document.documentElement.scrollHeight;
      const nearBottom =
        docHeight > window.innerHeight + 200 &&
        window.scrollY > 200 &&
        window.innerHeight + window.scrollY >= docHeight - 24;

      if (nearBottom) {
        setActiveSection('founder-story');
        return;
      }

      const activationLine = headerHeight + 100;

      // Ordered from bottom to top of the page
      const sections = [
        { id: 'founder-story', navId: 'founder-story' },
        { id: 'quote-section', navId: 'quote-section' },
        { id: 'menu-help', navId: 'quote-section' },
        { id: 'occasions', navId: 'occasions' },
        { id: 'testimonials', navId: 'testimonials' },
        { id: 'worldwide-export', navId: 'worldwide-export' },
        { id: 'menu-list', navId: 'menu-list' },
        { id: 'specialities', navId: 'specialities' },
        { id: 'hero', navId: 'hero' },
      ];

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const measureEl = el.closest('[data-reveal-root]') || el;
          const rect = measureEl.getBoundingClientRect();
          if (rect.top <= activationLine && rect.bottom > headerHeight + 20) {
            setActiveSection(sec.navId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run after layout settles on initial load
    const timer = window.setTimeout(handleScroll, 50);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(timer);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    manualScrollUntilRef.current = Date.now() + 1400;
    setActiveSection(sectionId);

    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      const measureEl = el.closest('[data-reveal-root]') || el;
      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 120;
      const targetTop =
        measureEl.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      });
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
    <div className="min-h-screen bg-[#11100E] text-[#F7F1E5] flex flex-col relative selection:bg-[#D4AF37]/30 selection:text-[#F7DF94]">
      {/* Navigation Header with active tab tracking and cursor pointer */}
      <Navbar
        currentLang={currentLang}
        activeSection={activeSection}
        onLanguageChange={setCurrentLang}
        onNavigate={scrollToSection}
      />

      {/* Main Single Page Sections in requested order with bi-directional ScrollReveal */}
      <main className="flex-1 overflow-x-clip">
        {/* 1. Home / Hero Section */}
        <ScrollReveal immediate>
          <HeroSection
            currentLang={currentLang}
            onPlanBudgetClick={() => scrollToSection('quote-section')}
          />
        </ScrollReveal>

        {/* 2. Signature Specialities */}
        <ScrollReveal>
          <SignatureSpecialities
            currentLang={currentLang}
            selectedDishes={selectedDishes}
            onToggleDish={handleToggleDish}
            onInquireDish={handleInquireDish}
          />
        </ScrollReveal>

        {/* Full Catering Menu List */}
        <FullMenuList
          currentLang={currentLang}
          selectedDishes={selectedDishes}
          onToggleDish={handleToggleDish}
          activeCategoryId={activeMenuCategoryId}
          onSelectCategoryId={setActiveMenuCategoryId}
          onExitMenu={() => scrollToSection('worldwide-export')}
        />

        {/* 3. Worldwide Exports */}
        <ScrollReveal>
          <WorldwideExport currentLang={currentLang} />
        </ScrollReveal>

        {/* 4. Testimonials: Client Experiences & Honest Reviews */}
        <ScrollReveal>
          <Testimonials currentLang={currentLang} />
        </ScrollReveal>

        {/* 5. All Occasions */}
        <ScrollReveal>
          <AllOccasions
            currentLang={currentLang}
            onSelectOccasion={handleSelectOccasion}
          />
        </ScrollReveal>

        {/* Dedicated Menu Advisory leading into Get Quote */}
        <ScrollReveal>
          <MenuAdvisory currentLang={currentLang} />
        </ScrollReveal>

        {/* 6. Get Quote: Tailored Quote Form */}
        <ScrollReveal>
          <QuoteForm
            currentLang={currentLang}
            selectedDishes={selectedDishes}
            initialOccasion={selectedOccasion}
            onSubmitSuccess={handleQuoteSubmitSuccess}
          />
        </ScrollReveal>

        {/* 7. Founder Story (shifted after Get Quote) */}
        <ScrollReveal>
          <FounderStory currentLang={currentLang} />
        </ScrollReveal>

        {/* Reserve Auspicious Dates Early Banner */}
        <ScrollReveal>
          <ReserveDatesBanner currentLang={currentLang} />
        </ScrollReveal>
      </main>

      {/* Rich 4-Column Footer */}
      <ScrollReveal>
        <Footer
          currentLang={currentLang}
          onNavigateDish={(dish) => {
            if (!selectedDishes.includes(dish)) {
              setSelectedDishes(prev => [...prev, dish]);
            }
          }}
          onNavigateSection={scrollToSection}
        />
      </ScrollReveal>

      {/* Floating Action Buttons (Quote button always available everywhere) */}
      <FloatingActions currentLang={currentLang} onQuoteClick={() => scrollToSection('quote-section')} />

      {/* Success Confirmation Modal */}
      <QuoteSuccessModal
        currentLang={currentLang}
        isOpen={!!submittedQuote}
        onClose={() => setSubmittedQuote(null)}
        data={submittedQuote?.data || null}
        quoteId={submittedQuote?.quoteId || ''}
      />
    </div>
  );
}
