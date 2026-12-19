import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Github, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Apps', href: '#applications', index: '01' },
  { label: 'Stack', href: '#stack', index: '02' },
  { label: 'Terminal', href: '#terminal', index: '03' },
  { label: 'About', href: '#about', index: '04' },
  { label: 'Contact', href: '#contact', index: '05' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-[80] border-b-2 border-ink bg-paper">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            aria-label="Leo Labs home"
            className="flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-full"
            onClick={closeMenu}
          >
            <img
              src="/icons/icon.svg"
              alt=""
              className="h-9 w-9 rounded-[10px]"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.45rem] leading-none tracking-[-0.02em]">
                Leo Labs
              </span>
              <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
                leolabs.com.et
              </span>
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center rounded-full px-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors hover:bg-mustard"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/lenchobel"
              target="_blank"
              rel="noreferrer"
              aria-label="Leo on GitHub"
              className="btn-icon hidden lg:inline-flex"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="btn-print hidden bg-vermilion-deep text-paper sm:inline-flex"
            >
              Get in touch
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="btn-icon md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X size={19} aria-hidden="true" />
              ) : (
                <Menu size={19} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-[60] cursor-default bg-ink/60 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closeMenu}
            />

            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 top-[76px] z-[70] max-h-[calc(100dvh-92px)] overflow-y-auto overscroll-contain rounded-[22px] border-2 border-ink bg-paper p-4 shadow-[6px_6px_0_0_#1B1714] md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-[58px] items-center justify-between gap-3 border-b-2 border-ink py-3 font-display text-[1.65rem] leading-none transition-colors last:border-b-0 hover:text-cobalt"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-ink-soft">
                      {link.index}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="btn-print flex-1 bg-vermilion-deep text-paper"
                >
                  Start a conversation
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/lenchobel"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Leo on GitHub"
                  className="btn-icon"
                >
                  <Github size={18} aria-hidden="true" />
                </a>
              </div>

              <p className="mt-3.5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.13em] text-ink-soft">
                Addis Ababa · UTC+3 · Remote friendly
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
