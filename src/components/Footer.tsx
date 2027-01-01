import { ArrowUp, Github, Linkedin, Send } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Apps', href: '#applications' },
  { label: 'Stack', href: '#stack' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink py-10 text-paper sm:py-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 border-b-2 border-paper/20 pb-7 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mustard">
              Leo Labs / leolabs.com.et
            </p>
            <p className="mt-2 max-w-md font-display text-[clamp(2rem,5vw,3.2rem)] leading-[0.92] tracking-[-0.03em]">
              Small tools.
              <br />
              Careful edges.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://github.com/lenchobel"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-paper/35 px-3.5 font-mono text-[11px] uppercase tracking-[0.09em] transition-colors hover:border-mustard hover:bg-mustard hover:text-ink"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/lencho-belay-a47a70402"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-paper/35 px-3.5 font-mono text-[11px] uppercase tracking-[0.09em] transition-colors hover:border-mustard hover:bg-mustard hover:text-ink"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href="https://t.me/Leolabscom"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-paper/35 px-3.5 font-mono text-[11px] uppercase tracking-[0.09em] transition-colors hover:border-mustard hover:bg-mustard hover:text-ink"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Telegram
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-6 md:flex-row md:items-center md:justify-between">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-1 gap-y-1"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center rounded-full px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-paper/80 transition-colors hover:bg-mustard hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-paper/60">
              &copy; 2026 Lencho Belay / Leo Labs
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top of page"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-paper/35 transition-colors hover:border-mustard hover:bg-mustard hover:text-ink"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
