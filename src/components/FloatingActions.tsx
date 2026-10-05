import React, { useState, useEffect } from 'react';
import { Calendar, Phone, ArrowUp } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';

interface FloatingActionsProps {
  onQuoteClick: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onQuoteClick }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-full bg-white/90 hover:bg-white text-[#534436] shadow-md border border-[#E9D7C9] transition-transform hover:scale-110 active:scale-95"
          title="Scroll to top"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Quick Direct Call Button */}
      <a
        href={CONTACTS.primaryTelLink}
        className="hidden sm:flex items-center gap-2 py-2 px-3.5 rounded-full bg-[#864F00] hover:bg-[#683C00] text-white shadow-lg text-xs font-bold transition-transform hover:scale-105 active:scale-95"
        title="Direct Hotline: 7416122442"
      >
        <Phone className="w-3.5 h-3.5 text-amber-300" />
        <span>7416122442</span>
      </a>

      {/* Floating Official WhatsApp Action Button */}
      <a
        href={CONTACTS.whatsappPrimary("Hello Kanaka Durga Caterers, I would like to inquire about event catering.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 py-2 px-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg text-xs font-bold transition-transform hover:scale-105 active:scale-95"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon className="w-4 h-4 text-white" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Always Visible Persistent Get Quote Button */}
      <button
        onClick={onQuoteClick}
        className="flex items-center gap-2.5 py-3 px-5 rounded-full bg-gradient-to-r from-[#864F00] to-[#C97A08] hover:from-[#683C00] hover:to-[#A86500] text-white font-bold text-xs sm:text-sm tracking-wide shadow-xl border-2 border-amber-300/40 transition-transform hover:scale-105 active:scale-95 group animate-bounce duration-1000"
        title="Get Event Quote & Budget Plan"
      >
        <Calendar className="w-4 h-4 text-amber-200 group-hover:rotate-12 transition-transform" />
        <span className="font-serif">Get Event Quote</span>
      </button>
    </div>
  );
};

