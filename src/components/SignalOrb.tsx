import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const BAR_COUNT = 56;

const BARS = Array.from({ length: BAR_COUNT }, (_, index) => ({
  angle: (360 / BAR_COUNT) * index,
  length:
    26 +
    Math.round(Math.abs(Math.sin(index * 0.62)) * 16) +
    (index % 6 === 0 ? 10 : 0),
  delay: (index % 14) * 70,
  duration: 1.35 + (index % 5) * 0.16,
}));

export function SignalOrb() {
  const [muted, setMuted] = useState(false);
  const reduce = useReducedMotion();
  const animatedBars = !muted && !reduce;

  return (
    <div>
      <div className="relative overflow-hidden border-b-2 border-ink bg-paper-deep px-3 pb-3 pt-4 sm:px-5 sm:pb-4">
        <div className="pointer-events-none absolute inset-x-4 top-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft sm:text-[10px]">
          <span>FIG. 01 — Quiet dial</span>
          <span>{muted ? '00 bars live' : '56 bars live'}</span>
        </div>

        <button
          type="button"
          onClick={() => setMuted((value) => !value)}
          aria-pressed={muted}
          aria-label={muted ? 'Wake the signal dial' : 'Quiet the signal dial'}
          className="mx-auto mt-4 block w-full max-w-[350px] cursor-pointer rounded-full p-1 transition-transform duration-200 hover:scale-[1.015] active:scale-[0.99] sm:max-w-[400px]"
        >
          <svg
            viewBox="0 0 400 400"
            aria-hidden="true"
            className="h-auto w-full overflow-visible"
          >
            <g className={muted ? 'orb-muted' : undefined}>
              {BARS.map((bar, index) => (
                <g key={index} transform={`rotate(${bar.angle} 200 200)`}>
                  <g
                    className={animatedBars ? 'orb-bar' : undefined}
                    style={
                      animatedBars
                        ? {
                            animationDelay: `${bar.delay}ms`,
                            animationDuration: `${bar.duration}s`,
                          }
                        : undefined
                    }
                  >
                    <line
                      x1="200"
                      y1="96"
                      x2="200"
                      y2={96 - bar.length}
                      stroke={
                        muted ? 'var(--color-cobalt)' : 'var(--color-ink)'
                      }
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              ))}
            </g>

            <motion.circle
              cx="182"
              cy="194"
              r="78"
              fill="var(--color-vermilion)"
              animate={
                reduce
                  ? { x: 0, y: 0 }
                  : { x: muted ? 10 : 0, y: muted ? -5 : 0 }
              }
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            />
            <motion.circle
              cx="220"
              cy="204"
              r="74"
              fill="var(--color-cobalt)"
              style={{ mixBlendMode: 'multiply' }}
              animate={
                reduce
                  ? { x: 0, y: 0 }
                  : { x: muted ? -8 : 0, y: muted ? 4 : 0 }
              }
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            />
            <circle
              cx="200"
              cy="200"
              r="17"
              fill="var(--color-paper)"
              stroke="var(--color-ink)"
              strokeWidth="5"
            />
          </svg>
        </button>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.13em] text-ink-soft">
          <span>Tap the dial</span>
          <span className="font-medium text-ink">
            {muted ? 'Muted / flat bars' : 'On air / dancing bars'}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-paper px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em]">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 rounded-full border border-ink ${
              muted ? 'bg-cobalt' : 'bg-vermilion'
            }`}
          />
          {muted ? 'Quiet mode' : 'Sound on'}
        </span>
        <span className="text-ink-soft">56 bars / 0 trackers</span>
      </div>
    </div>
  );
}
