import React from 'react';
import { CheckCircle2, Phone, X, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { QuoteFormData } from './QuoteForm';

interface QuoteSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: QuoteFormData | null;
  quoteId: string;
}

export const QuoteSuccessModal: React.FC<QuoteSuccessModalProps> = ({
  isOpen,
  onClose,
  data,
  quoteId,
}) => {
  if (!isOpen || !data) return null;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-[#C97A08] relative overflow-hidden">
        {/* Top Gold Ornament Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#864F00] via-[#C97A08] to-[#864F00]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-[#867463] hover:text-[#231A11] hover:bg-[#FAF6EE] transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon & Header */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-16 h-16 rounded-full bg-[#EAF3ED] border-2 border-[#B1EEC3] text-[#1E5838] flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <span className="text-[11px] font-bold text-[#864F00] uppercase tracking-widest block">
            శ్రీరస్తు • శుభమస్తు • AUSPICIOUS CELEBRATIONS
          </span>

          <h3 className="font-serif text-2xl font-bold text-[#231A11]">
            Quote Request Scheduled!
          </h3>

          <p className="text-xs text-[#534436]">
            Reference Code: <strong className="font-mono text-[#864F00]">{quoteId}</strong>
          </p>
        </div>

        {/* Dispatch Notification Card */}
        <div className="mt-5 p-3.5 rounded-xl bg-[#FAF6EE] border border-[#E9D7C9] text-xs text-[#534436] space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-[#1E5838]">
            <ShieldCheck className="w-4 h-4" />
            <span>Transmitted to Founder's Desk</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            Your event inquiry has been registered and queued for notification to{' '}
            <strong className="text-[#864F00]">{CONTACTS.targetEmail}</strong>. Mr. Parvateesam Viswanadhuni and team will review your menu requirements.
          </p>
        </div>

        {/* Submitted Data Summary */}
        <div className="mt-4 p-4 rounded-xl bg-white border border-[#E9D7C9] text-xs space-y-2">
          <div className="flex justify-between border-b border-[#F2DFD1] pb-1.5">
            <span className="text-[#867463]">Client:</span>
            <span className="font-semibold text-[#231A11]">{data.fullName} (+91 {data.mobileNumber})</span>
          </div>
          <div className="flex justify-between border-b border-[#F2DFD1] pb-1.5">
            <span className="text-[#867463]">Occasion & Date:</span>
            <span className="font-semibold text-[#231A11]">{data.occasion} • {data.eventDate}</span>
          </div>
          <div className="flex justify-between border-b border-[#F2DFD1] pb-1.5">
            <span className="text-[#867463]">Guests & Style:</span>
            <span className="font-semibold text-[#231A11]">{data.guestCount} Guests • {data.cateringStyle}</span>
          </div>
          {data.location && (
            <div className="flex justify-between">
              <span className="text-[#867463]">Venue / City:</span>
              <span className="font-semibold text-[#231A11] truncate max-w-[200px]">{data.location}</span>
            </div>
          )}
        </div>

        {/* Instant Action Buttons */}
        <div className="mt-6 space-y-2.5">
          {/* Button 1: Send on WhatsApp directly */}
          <button
            onClick={handleWhatsAppSend}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#306948] hover:bg-[#1E5838] text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.98]"
          >
            <WhatsAppIcon className="w-4 h-4 text-white" />
            <span>Send Details via WhatsApp to Mr. Parvateesam</span>
          </button>

          {/* Button 2: Call Founder Directly */}
          <a
            href={CONTACTS.primaryTelLink}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#864F00] hover:bg-[#683C00] text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 text-amber-300" />
            <span>Call Founder Directly: 7416122442</span>
          </a>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-xs font-semibold text-[#867463] hover:text-[#231A11] transition-colors"
          >
            Done / Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
