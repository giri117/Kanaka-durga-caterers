import React, { useEffect, useState } from 'react';
import { useRevealVisible } from './ScrollReveal';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  formatLocale?: boolean;
  durationMs?: number;
  /** Optional explicit trigger (e.g. loaderDone on Hero); falls back to ScrollReveal visibility */
  active?: boolean;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

interface RollingDigitProps {
  digit: number;
  rolled: boolean;
  delayMs: number;
  durationMs: number;
  /** Extra full 0-9 spins so rolling feels rich and deliberate */
  spins: number;
}

const CELL_HEIGHT_EM = 1.1;

const RollingDigit: React.FC<RollingDigitProps> = ({
  digit,
  rolled,
  delayMs,
  durationMs,
  spins,
}) => {
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!rolled) {
      setSettled(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setSettled(true);
    }, delayMs + durationMs + 60);
    return () => window.clearTimeout(timer);
  }, [rolled, delayMs, durationMs]);

  if (settled) {
    return (
      <span
        className="inline-block tabular-nums leading-none align-baseline"
        aria-hidden="true"
      >
        {digit}
      </span>
    );
  }

  const stripDigits: number[] = [];
  for (let s = 0; s < spins; s++) {
    stripDigits.push(...DIGITS);
  }
  stripDigits.push(...DIGITS);

  const finalIndex = spins * 10 + digit;

  return (
    <span
      className="relative inline-block overflow-hidden align-baseline"
      style={{ height: `${CELL_HEIGHT_EM}em`, lineHeight: `${CELL_HEIGHT_EM}em` }}
      aria-hidden="true"
    >
      {/* Invisible digit reserves exact width with tabular numerals */}
      <span className="invisible block tabular-nums">{digit}</span>
      <span
        className="absolute left-0 top-0 flex flex-col items-center will-change-transform"
        style={{
          transform: rolled
            ? `translate3d(0, -${finalIndex * CELL_HEIGHT_EM}em, 0)`
            : 'translate3d(0, 0, 0)',
          transitionProperty: 'transform',
          transitionDuration: `${durationMs}ms`,
          transitionDelay: `${delayMs}ms`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {stripDigits.map((d, idx) => (
          <span
            key={idx}
            className="block tabular-nums text-center"
            style={{ height: `${CELL_HEIGHT_EM}em`, lineHeight: `${CELL_HEIGHT_EM}em` }}
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
};

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  formatLocale = false,
  durationMs = 1500,
  active,
}) => {
  const revealVisible = useRevealVisible();
  const shouldStart = active !== undefined ? active : revealVisible;
  const [rolled, setRolled] = useState(false);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) {
      setRolled(true);
      return;
    }

    if (!shouldStart) {
      setRolled(false);
      return;
    }

    // Trigger on next animation frame so the browser paints the initial 0 position first
    const raf = window.requestAnimationFrame(() => {
      const inner = window.requestAnimationFrame(() => {
        setRolled(true);
      });
      return () => window.cancelAnimationFrame(inner);
    });

    return () => window.cancelAnimationFrame(raf);
  }, [shouldStart, target, prefersReducedMotion]);

  const formatted = formatLocale
    ? target.toLocaleString('en-IN')
    : String(target);

  if (prefersReducedMotion) {
    return (
      <span className="tabular-nums">
        {formatted}
        {suffix}
      </span>
    );
  }

  const chars = formatted.split('');
  let digitOrder = 0;

  return (
    <span
      className="inline-flex items-baseline tabular-nums"
      aria-label={`${formatted}${suffix}`}
    >
      {chars.map((char, idx) => {
        if (char >= '0' && char <= '9') {
          const order = digitOrder++;
          // Leftmost digits spin fewer times & settle first; rightmost digits spin longer like an odometer
          const spins = Math.min(2, order === 0 ? 1 : order < 3 ? 1 : 2);
          const delayMs = order * 95;
          const colDuration = durationMs + order * 110;
          return (
            <RollingDigit
              key={`${idx}-${target}`}
              digit={parseInt(char, 10)}
              rolled={rolled}
              delayMs={delayMs}
              durationMs={colDuration}
              spins={spins}
            />
          );
        }
        return (
          <span
            key={`${idx}-sep`}
            className="inline-block h-[1.08em] leading-[1.08em] align-bottom"
            aria-hidden="true"
          >
            {char}
          </span>
        );
      })}
      {suffix && (
        <span
          className="inline-block h-[1.08em] leading-[1.08em] align-bottom"
          aria-hidden="true"
        >
          {suffix}
        </span>
      )}
    </span>
  );
};
