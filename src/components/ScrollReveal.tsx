import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  immediate = false,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(immediate);
  const [entryDirection, setEntryDirection] = useState<'up' | 'down'>('down');

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else {
            if (entry.boundingClientRect.top < 0) {
              setEntryDirection('up');
            } else {
              setEntryDirection('down');
            }
            setIsVisible(false);
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: '-10px 0px -10px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    entryDirection === 'down'
      ? 'opacity-0 translate-y-8 scale-[0.985]'
      : 'opacity-0 -translate-y-8 scale-[0.985]';

  return (
    <div ref={outerRef} data-reveal-root="true" className={className}>
      <div
        className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
          isVisible ? 'opacity-100 translate-y-0 scale-100' : hiddenTransform
        }`}
      >
        {children}
      </div>
    </div>
  );
};
