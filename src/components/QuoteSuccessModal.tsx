import React from 'react';
import { CheckCircle2, Phone, X, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { QuoteFormData } from './QuoteForm';
import { Language, translations } from '../data/translations';

interface QuoteSuccessModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
  data: QuoteFormData | null;
  quoteId: string;
}

export const QuoteSuccessModal: React.FC<QuoteSuccessModalProps> = ({
  currentLang,
  isOpen,
  onClose,
  data,
  quoteId,
}) => {
  if (!isOpen || !data) return null;

  const m = translations[currentLang].modal;
  const q = translations[currentLang].quote;
  const localizedOccasion =
    q.occasionsOptions.find((opt) => opt.value === data.occasion)?.label || data.occasion;
  const localizedStyle =
    data.cateringStyle === 'Pure Vegetarian'
      ? q.styleVeg
      : data.cateringStyle === 'Non-Veg'
      ? q.styleNonVeg
      : q.styleMixed;

  const handleWhatsAppSend = () => {
    const msg =
      `*Kanaka Durga Caterers - New Quote Submission*\n` +
      `• *Ref ID:* ${quoteId}\n` +
      `• *Client Name:* ${data.fullName}\n` +
      `• *Phone:* +91 ${data.mobileNumber}\n` +
      `• *Occasion:* ${data.occasion}\n` +
      `• *Event Date:* ${data.eventDate}\n` +
      `• *Guests:* ${data.guestCount}\n` +
      `• *Menu Style:* ${data.cateringStyle}\n` +
      `• *Location:* ${data.location || 'Guntur/Andhra'}\n` +
      (data.specialNotes ? `• *Notes:* ${data.specialNotes}\n` : '') +
      `Please provide formal menu quotation.`;

    window.open(CONTACTS.whatsappPrimary(msg), '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#1C1915] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-[#D4AF37]/70 relative overflow-hidden text-[#F7F1E5]">
        {/* Top Gold Ornament Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#8E6518] via-[#E5C158] to-[#8E6518]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#A89984] hover:text-[#F7F1E5] hover:bg-[#24211D] transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon & Header */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-16 h-16 rounded-full bg-[#162C21] border-2 border-[#2E7D52] text-[#6EE7B7] flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <span className="text-[11px] font-bold text-[#E5C158] uppercase tracking-widest block">
            {m.kicker}
          </span>

          <h3 className="font-serif text-2xl font-bold text-[#F7F1E5]">
            {m.title}
          </h3>

          <p className="text-xs text-[#D4C8B6]">
            {m.refCode} <strong className="font-mono text-[#E5C158]">{quoteId}</strong>
          </p>
        </div>

        {/* Dispatch Notification Card */}
        <div className="mt-5 p-3.5 rounded-xl bg-[#141210] border border-[#332B1E] text-xs text-[#D4C8B6] space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-[#6EE7B7]">
            <ShieldCheck className="w-4 h-4" />
            <span>{m.transmittedTitle}</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            {m.transmittedBeforeEmail}{' '}
            <strong className="text-[#E5C158]">{CONTACTS.targetEmail}</strong>
            {m.transmittedAfterEmail}
          </p>
        </div>

        {/* Submitted Data Summary */}
        <div className="mt-4 p-4 rounded-xl bg-[#141210] border border-[#332B1E] text-xs space-y-2">
          <div className="flex justify-between border-b border-[#2E271C] pb-1.5">
            <span className="text-[#A89984]">{m.clientLabel}</span>
            <span className="font-semibold text-[#F7F1E5]">{data.fullName} (+91 {data.mobileNumber})</span>
          </div>
          <div className="flex justify-between border-b border-[#2E271C] pb-1.5">
            <span className="text-[#A89984]">{m.occasionDateLabel}</span>
            <span className="font-semibold text-[#F7F1E5]">{localizedOccasion} • {data.eventDate}</span>
          </div>
          <div className="flex justify-between border-b border-[#2E271C] pb-1.5">
            <span className="text-[#A89984]">{m.guestsStyleLabel}</span>
            <span className="font-semibold text-[#F7F1E5]">{data.guestCount} {m.guestsWord} • {localizedStyle}</span>
          </div>
          {data.location && (
            <div className="flex justify-between">
              <span className="text-[#A89984]">{m.venueLabel}</span>
              <span className="font-semibold text-[#F7F1E5] truncate max-w-[200px]">{data.location}</span>
            </div>
          )}
        </div>

        {/* Instant Action Buttons */}
        <div className="mt-6 space-y-2.5">
          {/* Button 1: Send on WhatsApp directly */}
          <button
            onClick={handleWhatsAppSend}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#256D47] hover:bg-[#1E5838] text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.98] cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-white" />
            <span>{m.whatsappBtn}</span>
          </button>

          {/* Button 2: Call Founder Directly */}
          <a
            href={CONTACTS.primaryTelLink}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 text-[#141210]" />
            <span>{m.callBtn}</span>
          </a>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-xs font-semibold text-[#A89984] hover:text-[#F7F1E5] transition-colors cursor-pointer"
          >
            {m.doneBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
