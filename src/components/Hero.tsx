import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Terminal,
} from 'lucide-react';
import { RegMark, Reveal, Ticker } from './PrintKit';
import { SignalOrb } from './SignalOrb';

const TICKER_ITEMS = [
  'BeatVeil · Android 10+ · v1.0.2',
  'Local-only ad muting',
  'RegDigest · Search + alerts',
  'FastAPI · pgvector · Postgres',
  'Built in Addis Ababa',
];

export function Hero({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  return (
    <>
      <section
        id="top"
        className="relative overflow-hidden border-b-2 border-ink bg-paper"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full border-2 border-cobalt/20 sm:h-80 sm:w-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-mustard/35 sm:h-96 sm:w-96"
        />

        <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-4 pb-14 pt-9 sm:px-6 sm:pb-16 sm:pt-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="min-w-0">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-mustard px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] shadow-[2px_2px_0_0_#1B1714] sm:text-[11px]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full border border-ink bg-vermilion"
                  />
                  Independent software maker
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft sm:text-[11px]">
                  Addis Ababa / UTC+3 / Remote
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-5 font-display text-[clamp(2.9rem,10.5vw,6.5rem)] leading-[0.88] tracking-[-0.04em] text-ink">
                Quiet
                <br />
                <span className="text-cobalt">software.</span>
                <br />
                Sharp tools.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[35rem] text-pretty text-base leading-relaxed text-ink-soft sm:text-lg lg:text-xl">
                I&apos;m Leo, a systems-minded maker in Addis Ababa. I build
                software that does one job properly:{' '}
                <strong className="font-bold text-ink">BeatVeil</strong> mutes
                Android ads only on your phone, with no internet permission.{' '}
                <strong className="font-bold text-ink">RegDigest</strong> turns
                Ethiopian regulations into searchable answers. Small surfaces,
                careful edges, no dark patterns.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-3.5">
                <a
                  href="/downloads/beatveil-1.0.2.apk"
                  download
                  className="btn-print w-full bg-vermilion-deep text-paper sm:w-auto"
                >
                  <Download size={16} strokeWidth={2.4} aria-hidden="true" />
                  Download BeatVeil v1.0.2
                </a>
                <a
                  href="#applications"
                  className="btn-print flex-1 bg-paper text-ink sm:flex-none"
                >
                  Explore apps
                  <ArrowDown size={15} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] underline decoration-2 underline-offset-4 transition-colors hover:text-cobalt"
                >
                  <Terminal size={15} aria-hidden="true" />
                  Open terminal
                </button>
              </div>

              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.11em] text-ink-soft sm:text-[11px]">
                <span>Android 10+</span>
                <span aria-hidden="true">·</span>
                <span>MIT license</span>
                <span aria-hidden="true">·</span>
                <span>No internet permission</span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="relative min-w-0">
            <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
              <div className="absolute -right-1 -top-3 z-10 rotate-[4deg] rounded-full border-2 border-ink bg-mustard px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.13em] shadow-[3px_3px_0_0_#1B1714] sm:-right-2">
                Made on-device
              </div>

              <div className="overflow-hidden rounded-[24px] border-2 border-ink bg-paper shadow-[7px_7px_0_0_#1B1714] sm:shadow-[9px_9px_0_0_#1B1714]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-cobalt px-4 py-3 text-paper">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/85">
                    Signal / 01
                  </span>
                  <span className="rounded-full border border-paper/60 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em]">
                    BeatVeil
                  </span>
                </div>

                <SignalOrb />
              </div>

              <div className="mt-4 flex flex-wrap items-start justify-between gap-4 px-1">
                <div className="flex items-start gap-2">
                  <RegMark className="mt-0.5 h-5 w-5 shrink-0 text-ink-soft" />
                  <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-ink-soft sm:text-[11px]">
                    Two-ink print. Local-first apps.
                    <br />
                    No feed, no tracking, no noise.
                  </p>
                </div>
                <a
                  href="#applications"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] underline decoration-2 underline-offset-4 hover:text-cobalt sm:text-[11px]"
                >
                  More work below
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Ticker items={TICKER_ITEMS} />
    </>
  );
}
