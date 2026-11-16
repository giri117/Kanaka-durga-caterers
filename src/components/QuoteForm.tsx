import React, { useState, useEffect, useRef } from 'react';
import {
  Calendar,
  Phone,
  User,
  Clock,
  ShieldCheck,
  Compass,
  CheckCircle2,
  Lock,
  Info,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACTS } from '../data/constants';
import { Language, translations } from '../data/translations';

export interface QuoteFormData {
  fullName: string;
  mobileNumber: string;
  email: string;
  occasion: string;
  eventDate: string;
  cateringStyle: 'Pure Vegetarian' | 'Non-Veg' | 'Veg and Non Veg Mixed';
  guestCount: number;
  location: string;
  callbackDate: string;
  callbackTime: string;
  specialNotes: string;
}

interface QuoteFormProps {
  currentLang: Language;
  selectedDishes: string[];
  initialOccasion?: string;
  onSubmitSuccess: (data: QuoteFormData, quoteId: string) => void;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({
  currentLang,
  selectedDishes,
  initialOccasion,
  onSubmitSuccess,
}) => {
  const t = translations[currentLang];
  const todayString = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    mobileNumber: '',
    email: '',
    occasion: initialOccasion || 'Marriages & Reception Banquets',
    eventDate: '',
    cateringStyle: 'Pure Vegetarian',
    guestCount: 250,
    location: '',
    callbackDate: '',
    callbackTime: 'Immediate / Any Time',
    specialNotes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Invisible Bot & Spam Identification Telemetry
  const [honeypot, setHoneypot] = useState('');
  const formMountTime = useRef<number>(Date.now());
  const interactionEventsRef = useRef<number>(0);
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);

  const registerUserInteraction = () => {
    interactionEventsRef.current += 1;
  };

  useEffect(() => {
    if (initialOccasion) {
      let matched = initialOccasion;
      if (initialOccasion.includes('Marriage')) matched = 'Marriages & Reception Banquets';
      else if (initialOccasion.includes('Gruhapravesam')) matched = 'Gruhapravesam & Housewarming';
      else if (initialOccasion.includes('Sreemantham')) matched = 'Sreemantham & Cradle Ceremony';
      else if (initialOccasion.includes('Upanayanam')) matched = 'Upanayanam & Dhoti / Half-Saree';
      else if (initialOccasion.includes('Annadanam')) matched = 'Annadanam & Sacred Mahotsavam';
      else if (initialOccasion.includes('Corporate')) matched = 'Corporate & Political Conclave';
      else if (initialOccasion.includes('Other')) matched = 'Other';
      setFormData(prev => ({ ...prev, occasion: matched }));
    }
  }, [initialOccasion]);

  const guestCountPresets = [50, 100, 250, 500, 1000];

  const handleGuestPreset = (count: number) => {
    setFormData(prev => ({ ...prev, guestCount: count }));
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setFormError('Geolocation is not supported by your browser. Please type your city/venue name manually.');
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=14&addressdetails=1`
          );
          if (res.ok) {
            const data = await res.json();
            const city =
              data.address?.city ||
              data.address?.town ||
              data.address?.suburb ||
              data.address?.state_district ||
              '';
            const state = data.address?.state || '';
            const locationStr = [city, state].filter(Boolean).join(', ');
            setFormData(prev => ({
              ...prev,
              location: locationStr ? `${locationStr} (Auto-detected)` : `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
            }));
          } else {
            setFormData(prev => ({
              ...prev,
              location: `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
            }));
          }
        } catch {
          setFormData(prev => ({
            ...prev,
            location: `GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
          }));
        } finally {
          setGpsLoading(false);
        }
      },
      () => {
        setGpsLoading(false);
        setFormError('Could not retrieve location. Please type your city/venue name manually.');
      },
      { timeout: 10000 }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }

    if (!formData.mobileNumber.trim() || formData.mobileNumber.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!formData.eventDate) {
      setFormError('Please select the date of your celebration.');
      return;
    }

    // Validation: Date of event should be in future, past dates cannot be selected
    if (formData.eventDate < todayString) {
      setFormError('Date of event must be in the future. Past dates cannot be selected.');
      return;
    }

    // 1. Silent Honeypot Check
    if (honeypot && honeypot.trim().length > 0) {
      console.warn('Bot detection: honeypot field filled');
      setFormError('Security validation failed. Please refresh and try again.');
      return;
    }

    // 2. Behavioral Human Interaction Check (mouse moves, touch, clicks, typing)
    if (interactionEventsRef.current < 2) {
      console.warn('Bot detection: zero human interaction telemetry');
      setFormError('Please review your inputs before submitting the quote request.');
      return;
    }

    // 3. Fast Submit Heuristic (submitting under 1.8 seconds)
    const timeSpentMs = Date.now() - formMountTime.current;
    if (timeSpentMs < 1800) {
      setFormError('Submission was received unusually fast. Please take a moment to confirm your details.');
      return;
    }

    // 4. Cooldown Rate-Limit Check
    const now = Date.now();
    if (lastSubmitTime && now - lastSubmitTime < 8000) {
      setFormError('Please wait a few seconds before submitting another request.');
      return;
    }

    // 5. Phone format & repeated digit spam check
    const rawPhone = formData.mobileNumber.replace(/\D/g, '');
    const isRepeatedDigits = /^(\d)\1{9}$/.test(rawPhone) || rawPhone === '1234567890' || rawPhone === '9876543210';
    if (isRepeatedDigits) {
      setFormError('Please enter a genuine 10-digit mobile number for Mr. Parvateesam to call you.');
      return;
    }

    // 6. Promotional Link / URL Spam Check
    const spamKeywordsRegex = /(https?:\/\/|www\.|\.com\/|\.ru|\.xyz|casino|viagra|cryptocurrency|telegram:|bit\.ly)/i;
    if (
      spamKeywordsRegex.test(formData.fullName) ||
      spamKeywordsRegex.test(formData.specialNotes) ||
      spamKeywordsRegex.test(formData.location)
    ) {
      setFormError('Promotional messages and links are not permitted.');
      return;
    }

    setIsSubmitting(true);
    setLastSubmitTime(now);

    const quoteId = `KDC-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

    const fullNotes = [
      formData.specialNotes,
      selectedDishes.length > 0 ? `Selected Specialities: ${selectedDishes.join(', ')}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const payload = {
      ...formData,
      specialNotes: fullNotes,
      quoteId,
      botProtection: {
        honeypot,
        timeSpentMs,
        interactionScore: interactionEventsRef.current,
      },
    };

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        if (errorData?.error) {
          setFormError(errorData.error);
          setIsSubmitting(false);
          return;
        }
      }
    } catch (err) {
      console.warn('API submission saved locally:', err);
    }

    const saved = JSON.parse(localStorage.getItem('kdc_quotes') || '[]');
    saved.unshift({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem('kdc_quotes', JSON.stringify(saved));

    setIsSubmitting(false);
    onSubmitSuccess(payload, quoteId);
  };

  const handleSendWhatsAppDirect = () => {
    const fullNotes = [
      formData.specialNotes,
      selectedDishes.length > 0 ? `Selected Specialities: ${selectedDishes.join(', ')}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const msg =
      `*Kanaka Durga Caterers - Event Quote Request*\n` +
      `• *Name:* ${formData.fullName || 'Guest'}\n` +
      `• *Mobile:* +91 ${formData.mobileNumber || 'Not provided'}\n` +
      `• *Occasion:* ${formData.occasion}\n` +
      `• *Date:* ${formData.eventDate || 'TBD'}\n` +
      `• *Guests:* ${formData.guestCount}\n` +
      `• *Menu Style:* ${formData.cateringStyle}\n` +
      `• *Venue / Town:* ${formData.location || 'Guntur/Andhra'}\n` +
      `• *Preferred Call Slot:* ${formData.callbackTime}\n` +
      (fullNotes ? `• *Special Wishes:* ${fullNotes}\n` : '') +
      `Please provide formal catering quotation and confirm auspicious date availability.`;

    window.open(CONTACTS.whatsappPrimary(msg), '_blank');
  };

  return (
    <section id="quote-section" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#241E14] via-[#1C1915] to-[#241E14] text-[#F7F1E5] rounded-2xl p-6 sm:p-8 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-[#D4AF37]/45 shadow-lg">
        <div>
          <span className="inline-block text-[10.5px] font-bold uppercase tracking-widest text-[#E5C158] mb-1">
            {t.quote.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#F7F1E5]">
            {t.quote.title}
          </h2>
          <p className="text-xs text-[#D4C8B6] mt-1 max-w-2xl">
            {t.quote.sub}
          </p>
        </div>

        <div className="flex-shrink-0 flex items-center gap-2.5 text-[#F7F1E5]">
          <Phone className="w-4 h-4 text-[#D4AF37]" />
          <div className="text-right">
            <span className="block text-[9.5px] text-[#A89984] uppercase font-bold tracking-wider">
              DIRECT HELPLINE
            </span>
            <a
              href={CONTACTS.primaryTelLink}
              className="text-sm font-bold font-mono text-[#E5C158] hover:text-[#F7DF94] transition-colors cursor-pointer tabular-nums"
            >
              7416122442
            </a>
          </div>
        </div>
      </div>

      {/* Grid: Form on Left (Col 8) & Highlights Card on Right (Col 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Container */}
        <div className="lg:col-span-8 bg-[#181613] rounded-2xl border border-[#332B1E] p-6 sm:p-8 shadow-md">
          <form
            onSubmit={handleSubmit}
            onMouseMove={registerUserInteraction}
            onKeyDown={registerUserInteraction}
            onTouchStart={registerUserInteraction}
            onFocusCapture={registerUserInteraction}
            className="space-y-8"
          >
            {formError && (
              <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs font-medium flex items-center gap-2">
                <Info className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* 1. Contact Details */}
            <div className="bg-[#1C1915] rounded-xl p-5 border border-[#332B1E] space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#2E271C]">
                <User className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="font-serif text-base font-bold text-[#F7F1E5]">
                  1. Contact Details
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    Mobile Number <span className="text-red-400">*</span>
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-[#3B3224] bg-[#24201A] text-xs font-bold text-[#E5C158]">
                      IN +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.mobileNumber}
                      onChange={e =>
                        setFormData({
                          ...formData,
                          mobileNumber: e.target.value.replace(/\D/g, ''),
                        })
                      }
                      placeholder="10-digit number"
                      className="w-full px-3.5 py-2.5 rounded-r-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] tabular-nums"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    Email Address <span className="text-[#A89984] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Event Details */}
            <div className="bg-[#1C1915] rounded-xl p-5 border border-[#332B1E] space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#2E271C]">
                <Calendar className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="font-serif text-base font-bold text-[#F7F1E5]">
                  2. Event Details
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Event Occasion */}
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    Event Occasion <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={formData.occasion}
                    onChange={e => setFormData({ ...formData, occasion: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] cursor-pointer"
                  >
                    <option value="Marriages & Reception Banquets">Marriages & Reception Banquets</option>
                    <option value="Gruhapravesam & Housewarming">Gruhapravesam & Housewarming</option>
                    <option value="Sreemantham & Cradle Ceremony">Sreemantham & Cradle Ceremony</option>
                    <option value="Upanayanam & Dhoti / Half-Saree">Upanayanam & Dhoti / Half-Saree</option>
                    <option value="Birthday & Engagement">Birthday & Engagement</option>
                    <option value="Annadanam & Sacred Mahotsavam">Annadanam & Sacred Mahotsavam</option>
                    <option value="Corporate & Political Conclave">Corporate & Political Conclave</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Date of Event - Enforce future dates only */}
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    Date of Event <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={todayString}
                    value={formData.eventDate}
                    onChange={e => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] cursor-pointer"
                  />
                  <span className="text-[10px] text-[#A89984] mt-0.5 block">
                    Please select an upcoming event date.
                  </span>
                </div>

                {/* Catering Menu Style */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-2">
                    Catering Menu Style
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'Pure Vegetarian', label: 'Pure Vegetarian' },
                      { id: 'Non-Veg', label: 'Non-Veg' },
                      { id: 'Veg and Non Veg Mixed', label: 'Veg and Non Veg Mixed' },
                    ].map(style => (
                      <label
                        key={style.id}
                        className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer text-xs font-semibold transition-all ${
                          formData.cateringStyle === style.id
                            ? 'border-[#D4AF37] bg-[#28221A] text-[#E5C158]'
                            : 'border-[#332B1E] bg-[#141210] text-[#D4C8B6] hover:border-[#D4AF37]/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="cateringStyle"
                          value={style.id}
                          checked={formData.cateringStyle === style.id}
                          onChange={() =>
                            setFormData({
                              ...formData,
                              cateringStyle: style.id as any,
                            })
                          }
                          className="accent-[#D4AF37] cursor-pointer"
                        />
                        <span>{style.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Expected Guests Count */}
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#F7F1E5]">
                      Expected Guests Count <span className="text-red-400">*</span>
                    </label>
                    <span className="text-[11px] text-[#A89984]">Tap quick size or type</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="number"
                      min={25}
                      max={50000}
                      value={formData.guestCount}
                      onChange={e =>
                        setFormData({
                          ...formData,
                          guestCount: Math.max(1, parseInt(e.target.value) || 0),
                        })
                      }
                      className="w-28 px-3 py-2 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm font-bold text-[#F7F1E5] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] tabular-nums"
                    />

                    {guestCountPresets.map(preset => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleGuestPreset(preset)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                          formData.guestCount === preset
                            ? 'bg-[#D4AF37] text-[#141210]'
                            : 'bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#D4AF37]/50'
                        }`}
                      >
                        {preset}{preset === 1000 ? '+' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Event Location / Venue Address */}
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#F7F1E5]">
                      Event Location / Venue Address
                    </label>
                    <button
                      type="button"
                      onClick={handleGetLocation}
                      disabled={gpsLoading}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6EE7B7] hover:text-[#34D399] cursor-pointer"
                    >
                      <Compass className={`w-3.5 h-3.5 ${gpsLoading ? 'animate-spin' : ''}`} />
                      <span>{gpsLoading ? 'Locating...' : 'Use Current Location / GPS'}</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Type city, town, kalyanamandapam, or venue..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                  />
                  <span className="text-[10.5px] text-[#A89984] mt-1 block">
                    One-tap GPS or type your town/venue address (Guntur, Vijayawada, Hyderabad, or Pan-India).
                  </span>
                </div>
              </div>
            </div>

            {/* 3. When should our team call you */}
            <div className="bg-[#1C1915] rounded-xl p-5 border border-[#332B1E] space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#2E271C]">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="font-serif text-base font-bold text-[#F7F1E5]">
                  3. When should our team call you to discuss your menu?
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Callback Date */}
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    Preferred Callback Date
                  </label>
                  <input
                    type="date"
                    min={todayString}
                    value={formData.callbackDate}
                    onChange={e => setFormData({ ...formData, callbackDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] cursor-pointer"
                  />
                </div>

                {/* Call Time Slot */}
                <div>
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    Preferred Call Time Slot
                  </label>
                  <select
                    value={formData.callbackTime}
                    onChange={e => setFormData({ ...formData, callbackTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] cursor-pointer"
                  >
                    <option value="Immediate / Any Time">Immediate / Any Time</option>
                    <option value="Morning (9:00 AM - 12:00 PM)">Morning (9:00 AM - 12:00 PM)</option>
                    <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12:00 PM - 4:00 PM)</option>
                    <option value="Evening (4:00 PM - 8:30 PM)">Evening (4:00 PM - 8:30 PM)</option>
                  </select>
                </div>

                {/* Special Notes / Menu Preferences */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#F7F1E5] mb-1">
                    Special Notes / Menu Preferences <span className="text-[#A89984] font-normal">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={formData.specialNotes}
                    onChange={e => setFormData({ ...formData, specialNotes: e.target.value })}
                    placeholder="Any specific dishes like Panasakaya Palav, Kaju Bobbattu, Avakaya Palav, or dietary requests?"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#3B3224] bg-[#141210] text-xs sm:text-sm text-[#F7F1E5] placeholder:text-[#7D705E] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] resize-none"
                  />
                  {selectedDishes.length > 0 && (
                    <div className="mt-2 p-2.5 rounded-lg bg-[#141210] border border-[#D4AF37]/30 text-xs">
                      <span className="font-bold text-[#E5C158]">Included from Specialities: </span>
                      <span className="text-[#F7F1E5]">{selectedDishes.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Invisible Honeypot input without any visible or overlapping text */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="company_security_fax">Do not fill this field</label>
              <input
                type="text"
                id="company_security_fax"
                name="company_security_fax"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={e => setHoneypot(e.target.value)}
              />
            </div>

            {/* Mobile Submit buttons */}
            <div className="lg:hidden pt-2 space-y-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] font-bold text-xs sm:text-sm tracking-wide shadow-sm cursor-pointer"
                title="Submit Quote Request & Schedule Call with Mr. Parvateesam"
              >
                <span>{isSubmitting ? 'Submitting Quote...' : t.quote.submitBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleSendWhatsAppDirect}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#162C21] text-[#6EE7B7] border border-[#2E7D52]/60 font-bold text-xs cursor-pointer"
                title="Send event details directly to Mr. Parvateesam on WhatsApp"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>{t.quote.whatsappSendBtn}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Side Card: What Happens Next? */}
        <div className="lg:col-span-4 bg-[#1C1915] rounded-2xl border border-[#332B1E] p-6 shadow-md space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-[#2E271C]">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
            <div>
              <h4 className="font-serif font-bold text-base text-[#F7F1E5]">
                What Happens Next?
              </h4>
              <span className="text-[9.5px] text-[#6EE7B7] font-bold uppercase tracking-wider block">
                INSTANT RESPONSE GUARANTEE
              </span>
            </div>
          </div>

          <ul className="space-y-4 text-xs text-[#D4C8B6]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#F7F1E5] block font-semibold">
                  Direct Founder Consultation:
                </strong>
                <span>Mr. Parvateesam Viswanadhuni personally reviews your requirements.</span>
              </div>
            </li>

            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#F7F1E5] block font-semibold">
                  Transparent Itemized Pricing:
                </strong>
                <span>Detailed per-plate breakdown with zero hidden hotel commissions.</span>
              </div>
            </li>

            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#F7F1E5] block font-semibold">
                  100% Pure Ghee & Spices:
                </strong>
                <span>Ground masalas and certified pure churned ghee cooked live for every feast.</span>
              </div>
            </li>
          </ul>

          {/* Desktop Submit Button */}
          <div className="hidden lg:block pt-3 space-y-2.5">
            <button
              type="button"
              onClick={e => handleSubmit(e as any)}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#C89B3C] via-[#E2BD6B] to-[#C89B3C] hover:brightness-110 text-[#141210] font-bold text-xs sm:text-sm tracking-wide shadow-sm transition-all cursor-pointer"
              title="Submit Quote Request & Schedule Call with Mr. Parvateesam"
            >
              <span>{isSubmitting ? 'Submitting...' : 'Submit Quote Request & Schedule Call'}</span>
              <span>→</span>
            </button>

            <button
              type="button"
              onClick={handleSendWhatsAppDirect}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141210] text-[#D4C8B6] border border-[#332B1E] hover:border-[#2E7D52] hover:text-[#6EE7B7] font-medium text-xs transition-colors cursor-pointer"
              title="Send event details directly to Mr. Parvateesam on WhatsApp"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Send Details via WhatsApp (8686865943)</span>
            </button>
          </div>

          {/* Lock Privacy note */}
          <div className="pt-2 border-t border-[#2E271C] flex items-center justify-center gap-1.5 text-[10px] text-[#A89984]">
            <Lock className="w-3 h-3 text-[#D4AF37]" />
            <span>FSSAI Licensed & Certified Kitchen. No spam, only respectful culinary guidance.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
