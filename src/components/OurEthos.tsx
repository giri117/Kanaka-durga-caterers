import React from 'react';
import { Language, translations } from '../data/translations';

interface OurEthosProps {
  currentLang: Language;
}

export const OurEthos: React.FC<OurEthosProps> = ({ currentLang }) => {
  const ethos = translations[currentLang].ethos;

  return (
    <section
      id="our-ethos"
      aria-labelledby="our-ethos-heading"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-36"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#17120C] via-[#120E09] to-[#17120C] border border-[#D4AF37]/35 px-6 py-12 sm:px-12 sm:py-16 shadow-2xl">
        {/* Subtle Warm Antique Gold Ambient Glow */}
        <div
          className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_70%)] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          {/* Section Title */}
          <div className="space-y-2">
            <h2
              id="our-ethos-heading"
              className="font-section-heading text-3xl sm:text-4xl lg:text-[42px] text-[#F7F1E5] leading-tight"
            >
              {ethos.title}
            </h2>
          </div>

          {/* Sacred Shloka Block — Kept Verbatim Regardless of Site Language */}
          <div
            className="rounded-2xl bg-[#0D0A07]/90 border border-[#D4AF37]/30 px-5 py-8 sm:px-10 sm:py-10 space-y-4 shadow-inner"
            lang="sa"
          >
            {/* Line 1: Sanskrit — Noto Serif Devanagari, Antique Gold */}
            <p className="font-shloka-sanskrit text-xl sm:text-2xl lg:text-[28px] text-[#D4AF37] leading-relaxed tracking-wide">
              ब्रह्मार्पणं ब्रह्म हविर्ब्रह्माग्नौ ब्रह्मणा हुतम् ।
            </p>

            {/* Line 2: Telugu — Noto Serif Telugu, Antique Gold */}
            <p
              className="font-shloka-telugu text-lg sm:text-2xl lg:text-[26px] text-[#D4AF37] leading-relaxed tracking-wide"
              lang="te"
            >
              బ్రహ్మార్పణం బ్రహ్మ హవిర్బ్రహ్మాగ్నౌ బ్రహ్మణా హుతమ్ ॥
            </p>

            {/* Line 3: Transliteration — Playfair Display Italic, Antique Gold */}
            <p
              className="font-shloka-translit text-base sm:text-xl lg:text-[22px] text-[#D4AF37] leading-relaxed pt-1"
              lang="en"
            >
              Brahmārpaṇaṃ brahma havir brahmāgnau brahmaṇā hutam
            </p>

            {/* Tamil Script & Translation (appended only when Tamil is selected, preserving all 3 original lines above) */}
            {currentLang === 'ta' && (
              <div className="pt-3 mt-3 border-t border-[#D4AF37]/20 space-y-1.5" lang="ta">
                <p className="font-shloka-tamil text-base sm:text-xl lg:text-[22px] text-[#D4AF37] leading-relaxed">
                  பிரஹ்மார்ப்பணம் பிரஹ்ம ஹவிர் பிரஹ்மாக்னௌ பிரஹ்மணா ஹுதம் ॥
                </p>
                <p className="font-body text-xs sm:text-sm text-[#E5C158]/90 leading-relaxed max-w-2xl mx-auto">
                  படைப்பும் பிரம்மம், அர்ப்பணிக்கப்படும் உணவும் பிரம்மம், பிரம்மமாகிய அக்னியில் பிரம்மத்தால் சமர்ப்பிக்கப்படுகிறது.
                </p>
              </div>
            )}

            {/* Malayalam Script & Translation (appended only when Malayalam is selected, preserving all 3 original lines above) */}
            {currentLang === 'ml' && (
              <div className="pt-3 mt-3 border-t border-[#D4AF37]/20 space-y-1.5" lang="ml">
                <p className="font-shloka-malayalam text-base sm:text-xl lg:text-[22px] text-[#D4AF37] leading-relaxed">
                  ബ്രഹ്മാർപ്പണം ബ്രഹ്മ ഹവിർ ബ്രഹ്മാഗ്നൗ ബ്രഹ്മണാ ഹുതം ॥
                </p>
                <p className="font-body text-xs sm:text-sm text-[#E5C158]/90 leading-relaxed max-w-2xl mx-auto">
                  സമർപ്പണവും ബ്രഹ്മം, നിവേദ്യവും (ഹവിസ്സും) ബ്രഹ്മം, ബ്രഹ്മമാകുന്ന അഗ്നിയിൽ ബ്രഹ്മത്താൽ സമർപ്പിക്കപ്പെടുന്നു.
                </p>
              </div>
            )}

            {/* Kannada Script & Translation (appended only when Kannada is selected, preserving all 3 original lines above) */}
            {currentLang === 'kn' && (
              <div className="pt-3 mt-3 border-t border-[#D4AF37]/20 space-y-1.5" lang="kn">
                <p className="font-shloka-kannada text-base sm:text-xl lg:text-[22px] text-[#D4AF37] leading-relaxed">
                  ಬ್ರಹ್ಮಾರ್ಪಣಂ ಬ್ರಹ್ಮ ಹವಿರ್ಬ್ರಹ್ಮಾಗ್ನೌ ಬ್ರಹ್ಮಣಾ ಹುತಮ್ ॥
                </p>
                <p className="font-body text-xs sm:text-sm text-[#E5C158]/90 leading-relaxed max-w-2xl mx-auto">
                  ಸಮರ್ಪಣೆಯೂ ಬ್ರಹ್ಮ, ಅರ್ಪಿಸುವ ಆಹಾರವೂ ಬ್ರಹ್ಮ, ಬ್ರಹ್ಮರೂಪದ ಅಗ್ನಿಯಲ್ಲಿ ಬ್ರಹ್ಮನಿಂದಲೇ ಸಮರ್ಪಿಸಲ್ಪಡುತ್ತದೆ.
                </p>
              </div>
            )}
          </div>

          {/* Hairline Antique Gold Separator */}
          <div className="flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
            <span className="w-2 h-2 rotate-45 border border-[#D4AF37]" />
            <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
          </div>

          {/* Sacred Philosophy Prose */}
          <div className="space-y-5 text-sm sm:text-base text-[#E2D6C3] leading-relaxed sm:leading-loose max-w-3xl mx-auto text-center">
            <p className="font-body">{ethos.para2}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
