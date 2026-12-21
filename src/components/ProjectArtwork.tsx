import { Search } from 'lucide-react';
import type { Project } from '../types';

export function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div aria-hidden="true" className="select-none">
      {project.id === 'beatveil' && <BeatVeilArtwork />}
      {project.id === 'regulatordigest2' && <RegDigestArtwork />}
      {project.id === 'xampiest' && <XampiestArtwork />}
      {project.id === 'whywrong' && <WhyWrongArtwork />}
      {!['beatveil', 'regulatordigest2', 'xampiest', 'whywrong'].includes(
        project.id,
      ) && <FallbackArtwork project={project} />}
    </div>
  );
}

function BeatVeilArtwork() {
  return (
    <div className="relative overflow-hidden border-b-2 border-ink bg-cobalt p-4 text-paper sm:p-5">
      <div className="pointer-events-none absolute -right-14 -top-16 h-52 w-52 rounded-full border-2 border-paper/20" />
      <div className="pointer-events-none absolute -bottom-20 -left-14 h-48 w-48 rounded-full bg-vermilion/85 mix-blend-multiply" />

      <div className="relative flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-paper/85 sm:text-[10px]">
        <span>Android / v1.0.3</span>
        <span className="rounded-full border border-paper/60 px-2.5 py-1">
          No internet
        </span>
      </div>

      <div className="relative mt-4 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="font-display text-[clamp(2.7rem,8vw,4.7rem)] leading-[0.86] tracking-[-0.04em] text-paper">
            Beat
            <br />
            Veil
          </p>
          <p className="mt-3 max-w-[12rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.13em] text-paper/85 sm:text-[10px]">
            Ads fade out.
            <br />
            The song keeps playing.
          </p>
        </div>

        <div className="w-[102px] shrink-0 rotate-[4deg] rounded-[20px] border-2 border-ink bg-paper p-1.5 text-ink shadow-[4px_4px_0_0_#1B1714] sm:w-[116px]">
          <div className="rounded-[13px] border-2 border-ink bg-paper-deep p-2">
            <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.1em]">
              <span>BeatVeil</span>
              <span className="h-1.5 w-1.5 rounded-full border border-ink bg-vermilion" />
            </div>

            <div className="relative mx-auto my-2 h-16 w-16 sm:h-[72px] sm:w-[72px]">
              <div className="absolute left-0.5 top-0.5 h-12 w-12 rounded-full border-2 border-ink bg-vermilion sm:h-14 sm:w-14" />
              <div className="absolute bottom-0.5 right-0.5 h-11 w-11 rounded-full border-2 border-ink bg-cobalt mix-blend-multiply sm:h-12 sm:w-12" />
              <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-paper" />
            </div>

            <p className="text-center font-mono text-[7px] uppercase tracking-[0.07em]">
              Listening for ads.
            </p>
            <div className="mt-2 flex items-end justify-center gap-1">
              {[8, 14, 10, 17, 9, 12, 7].map((height, index) => (
                <span
                  key={index}
                  style={{ height }}
                  className="w-1 rounded-full bg-ink"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RegDigestArtwork() {
  return (
    <div className="relative overflow-hidden border-b-2 border-ink bg-mustard p-4 text-ink sm:p-5">
      <div className="pointer-events-none absolute -right-16 top-16 h-52 w-52 rounded-full border-2 border-ink/15" />
      <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-vermilion/80" />

      <div className="relative flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.14em] sm:text-[10px]">
        <span>AI / Production</span>
        <span className="rounded-full border-2 border-ink bg-paper px-2.5 py-1">
          regdigest.et
        </span>
      </div>

      <div className="relative mt-4">
        <p className="font-display text-[clamp(2.4rem,7.4vw,4.3rem)] leading-[0.88] tracking-[-0.04em]">
          Reg<span className="text-cobalt">Digest</span>
        </p>
        <p className="mt-2 max-w-[20rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] sm:text-[10px]">
          Ethiopian regulation, indexed and answerable.
        </p>
      </div>

      <div className="relative mt-4 rounded-[16px] border-2 border-ink bg-paper p-3 shadow-[4px_4px_0_0_#1B1714]">
        <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[8px] uppercase tracking-[0.1em] text-ink-soft">
          <span>Ask the archive</span>
          <span>vector + full-text + trigram</span>
        </div>
        <div className="mt-2 flex min-w-0 items-center gap-2 rounded-full border-2 border-ink bg-paper-deep px-3 py-2 font-mono text-[9px] sm:text-[10px]">
          <Search size={13} strokeWidth={2.4} className="shrink-0" />
          <span className="truncate">
            new business licence directive...
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[8px] uppercase tracking-[0.08em]">
          <span className="rounded-full border border-ink bg-cobalt px-2 py-0.5 text-paper">
            768-dim
          </span>
          <span className="rounded-full border border-ink bg-paper px-2 py-0.5">
            Groq Q&amp;A
          </span>
          <span className="rounded-full border border-ink bg-paper px-2 py-0.5">
            5 min alerts
          </span>
        </div>
      </div>
    </div>
  );
}

function XampiestArtwork() {
  return (
    <div className="relative overflow-hidden border-b-2 border-ink bg-vermilion p-4 text-ink sm:p-5">
      <div className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full border-2 border-ink/25" />
      <div className="pointer-events-none absolute right-12 top-8 h-5 w-5 rounded-full bg-cobalt" />

      <div className="relative flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.14em] sm:text-[10px]">
        <span>Web / Stable</span>
        <span className="rounded-full border-2 border-ink bg-paper px-2.5 py-1">
          Vercel
        </span>
      </div>

      <p className="relative mt-4 font-display text-[clamp(2.5rem,7.4vw,4.3rem)] leading-[0.88] tracking-[-0.04em]">
        Xam
        <br />
        piest.
      </p>

      <div className="relative mt-4 overflow-hidden rounded-[14px] border-2 border-ink bg-paper shadow-[4px_4px_0_0_#1B1714]">
        <div className="flex items-center gap-2 border-b-2 border-ink bg-paper-deep px-3 py-2">
          <span className="h-2 w-2 rounded-full border border-ink bg-vermilion" />
          <span className="h-2 w-2 rounded-full border border-ink bg-mustard" />
          <span className="h-2 w-2 rounded-full border border-ink bg-cobalt" />
          <span className="ml-1 min-w-0 flex-1 truncate font-mono text-[9px] text-ink-soft">
            xampiest.vercel.app
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 px-3 py-2.5 font-mono text-[8px] uppercase tracking-[0.1em]">
          <span>Static front end</span>
          <span className="rounded-full border border-ink bg-mustard px-2 py-0.5">
            TypeScript + React
          </span>
        </div>
      </div>
    </div>
  );
}

function WhyWrongArtwork() {
  return (
    <div className="relative overflow-hidden border-b-2 border-ink bg-ink p-4 text-paper sm:p-5">
      <span className="pointer-events-none absolute -right-1 top-1 select-none font-display text-[10rem] leading-none text-mustard/20 sm:text-[12rem]">
        ?
      </span>

      <div className="relative flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-paper/75 sm:text-[10px]">
        <span>CLI / Beta</span>
        <span className="rounded-full border border-paper/50 px-2.5 py-1 text-paper">
          Node.js
        </span>
      </div>

      <p className="relative mt-4 font-display text-[clamp(2.5rem,7.4vw,4.2rem)] leading-[0.88] tracking-[-0.04em]">
        why<span className="text-mustard">wrong</span>
      </p>

      <div className="relative mt-4 rounded-[14px] border-2 border-paper/60 bg-ink p-3 font-mono text-[9px] leading-relaxed text-paper sm:text-[10px]">
        <p>
          <span className="text-mustard">$</span> whywrong ./stuck-build
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5 text-[8px] uppercase tracking-[0.08em]">
          <span className="rounded-full border border-paper/50 px-2 py-1">
            01 Probe
          </span>
          <span className="rounded-full border border-paper/50 px-2 py-1">
            02 Isolate
          </span>
          <span className="rounded-full border border-paper/50 px-2 py-1">
            03 Name it
          </span>
        </div>
      </div>
    </div>
  );
}

function FallbackArtwork({ project }: { project: Project }) {
  return (
    <div className="relative overflow-hidden border-b-2 border-ink bg-cobalt p-5 text-paper">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/80">
        {project.categoryLabel}
      </p>
      <p className="mt-3 font-display text-4xl leading-none tracking-[-0.03em]">
        {project.title}
      </p>
    </div>
  );
}
