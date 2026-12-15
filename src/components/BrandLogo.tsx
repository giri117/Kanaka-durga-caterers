import React, { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 'md' }) => {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    sm: 'w-11 h-11',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  }[size];

  if (imgError) {
    return (
      <div
        className={`${sizeClasses} rounded-xl bg-[#181613] text-[#E5C158] border border-[#D4AF37]/70 flex items-center justify-center font-serif text-sm sm:text-base font-bold tracking-wider shadow-sm flex-shrink-0 ${className}`}
      >
        KDC
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses} rounded-xl overflow-hidden bg-[#161513] border border-[#D4AF37]/60 shadow-[0_0_15px_rgba(212,175,55,0.18)] flex items-center justify-center flex-shrink-0 ${className}`}
    >
      <img
        src="/assets/aistudio/finalFrontSideLogo.webp"
        alt="Kanaka Durga Caterers Official Gold Emblem Logo"
        referrerPolicy="no-referrer"
        loading="eager"
        decoding="async"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover scale-105"
      />
    </div>
  );
};
