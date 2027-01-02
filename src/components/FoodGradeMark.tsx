import React from 'react';

interface FoodGradeMarkProps {
  isVeg: boolean;
  label?: string;
  showText?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Standard Indian food-grading Veg / Non-Veg symbol:
 * - Pure Veg: crisp white square with green border and solid green dot.
 * - Non-Veg: crisp white square with red border and solid red dot.
 */
export const FoodGradeMark: React.FC<FoodGradeMarkProps> = ({
  isVeg,
  label,
  showText = false,
  size = 'md',
  className = '',
}) => {
  const defaultLabel = isVeg ? 'Veg' : 'Non-Veg';
  const ariaLabel = label || defaultLabel;

  const boxSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const dotSize = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  const symbol = (
    <span
      className={`${boxSize} rounded-[3px] bg-white border-[1.5px] inline-flex items-center justify-center shrink-0 shadow-sm ${
        isVeg ? 'border-[#15803D]' : 'border-[#B91C1C]'
      }`}
      aria-hidden="true"
    >
      <span
        className={`${dotSize} rounded-full ${
          isVeg ? 'bg-[#16A34A]' : 'bg-[#DC2626]'
        }`}
      />
    </span>
  );

  if (showText) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2 py-1 rounded bg-[#11100E]/90 border shadow-sm pointer-events-none ${
          isVeg ? 'border-[#16A34A]/50' : 'border-[#DC2626]/55'
        } ${className}`}
        title={ariaLabel}
        aria-label={ariaLabel}
      >
        {symbol}
        <span
          className={`text-[10px] font-bold tracking-wide uppercase leading-none whitespace-nowrap ${
            isVeg ? 'text-[#86EFAC]' : 'text-[#FCA5A5]'
          }`}
        >
          {ariaLabel}
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      title={ariaLabel}
      aria-label={ariaLabel}
      role="img"
    >
      {symbol}
    </span>
  );
};
