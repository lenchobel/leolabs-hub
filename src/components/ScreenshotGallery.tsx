import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { ProjectScreenshot } from '../types';

export function ScreenshotGallery({
  screenshots,
}: {
  screenshots?: ProjectScreenshot[];
}) {
  const shots = screenshots ?? [];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();
  const isOpen = activeIndex !== null;
  const activeShot = activeIndex !== null ? shots[activeIndex] : null;

  const restoreTriggerFocus = () => {
    const trigger = lastTriggerRef.current;
    window.requestAnimationFrame(() => trigger?.focus());
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    restoreTriggerFocus();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        setActiveIndex(null);
        restoreTriggerFocus();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        event.stopPropagation();
        setActiveIndex((index) =>
          index === null ? index : (index + 1) % shots.length,
        );
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        event.stopPropagation();
        setActiveIndex((index) =>
          index === null ? index : (index - 1 + shots.length) % shots.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    const frame = window.requestAnimationFrame(() =>
      closeButtonRef.current?.focus(),
    );

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen, shots.length]);

  if (shots.length === 0) return null;

  const openLightbox = (
    index: number,
    trigger: HTMLButtonElement | null,
  ) => {
    lastTriggerRef.current = trigger;
    setActiveIndex(index);
  };

  return (
    <>
      <section aria-labelledby="project-screens-heading">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
              Screens
            </p>
            <h3
              id="project-screens-heading"
              className="mt-1 font-display text-2xl leading-none tracking-[-0.02em] sm:text-[1.7rem]"
            >
              A look inside.
            </h3>
          </div>
          <span className="shrink-0 rounded-full border-2 border-ink bg-mustard px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em]">
            {shots.length} shots
          </span>
        </div>

        <div className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-2">
          {shots.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              onClick={(event) =>
                openLightbox(index, event.currentTarget)
              }
              aria-label={`Open screenshot: ${shot.caption ?? shot.alt}`}
              aria-haspopup="dialog"
              className="group w-[64%] min-w-[205px] max-w-[252px] flex-none snap-start overflow-hidden rounded-[16px] border-2 border-ink bg-paper-deep text-left shadow-[4px_4px_0_0_#1B1714] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <div className="overflow-hidden border-b-2 border-ink bg-ink">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={1080}
                  height={1350}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <span className="min-w-0 truncate font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink">
                  {String(index + 1).padStart(2, '0')} / {shot.caption ?? 'Screen'}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink bg-paper"
                >
                  <Expand size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {createPortal(
        <AnimatePresence>
          {isOpen && activeShot && activeIndex !== null && (
            <motion.div
              key="screenshot-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
              className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6"
            >
              <button
                type="button"
                aria-label="Close screenshot viewer"
                onClick={closeLightbox}
                className="absolute inset-0 cursor-default bg-ink/90"
              />

              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Screenshot viewer: ${activeShot.caption ?? activeShot.alt}`}
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.985 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 flex max-h-[94dvh] w-full max-w-3xl flex-col items-center gap-3"
              >
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close screenshot viewer"
                  className="btn-icon absolute -top-2 right-0 z-20 shadow-[3px_3px_0_0_#F0B323] sm:-right-4"
                >
                  <X size={18} aria-hidden="true" />
                </button>

                <div className="flex min-h-0 max-h-[78dvh] items-center justify-center overflow-hidden rounded-[18px] border-2 border-ink bg-ink shadow-[6px_6px_0_0_#F0B323]">
                  <img
                    src={activeShot.src}
                    alt={activeShot.alt}
                    width={1080}
                    height={1350}
                    decoding="async"
                    className="block h-auto max-h-[78dvh] w-auto max-w-full object-contain"
                  />
                </div>

                <div className="flex w-full max-w-[520px] items-center justify-between gap-2 rounded-full border-2 border-ink bg-paper px-2 py-1.5 shadow-[3px_3px_0_0_#1B1714]">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((index) =>
                        index === null
                          ? index
                          : (index - 1 + shots.length) % shots.length,
                      )
                    }
                    aria-label="Previous screenshot"
                    className="btn-icon h-10 w-10"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <p
                    aria-live="polite"
                    className="min-w-0 truncate text-center font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink"
                  >
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(shots.length).padStart(2, '0')} -{' '}
                    {activeShot.caption ?? 'Screenshot'}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((index) =>
                        index === null ? index : (index + 1) % shots.length,
                      )
                    }
                    aria-label="Next screenshot"
                    className="btn-icon h-10 w-10"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
