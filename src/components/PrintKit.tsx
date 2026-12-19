import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({
  index,
  label,
  inverted = false,
}: {
  index: string;
  label: string;
  inverted?: boolean;
}) {
  const tone = inverted
    ? 'border-paper bg-ink text-paper'
    : 'border-ink bg-mustard text-ink';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.17em] sm:text-[11px] ${tone}`}
    >
      <span aria-hidden="true">{index}</span>
      <span aria-hidden="true">/</span>
      <span>{label}</span>
    </span>
  );
}

export function RegMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16 2v28M2 16h28"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StarMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3 5.3 18.7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Ticker({ items }: { items: string[] }) {
  return (
    <div className="marquee overflow-hidden border-y-2 border-ink bg-ink py-3 text-paper">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="inline-flex items-center gap-5 whitespace-nowrap px-5 font-mono text-[11px] uppercase tracking-[0.18em] sm:text-xs"
              >
                <StarMark className="h-3 w-3 shrink-0 text-mustard" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
