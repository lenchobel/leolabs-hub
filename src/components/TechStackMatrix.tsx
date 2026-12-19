import { useState } from 'react';
import {
  ArrowUpRight,
  Code,
  Cpu,
  Database,
  Download,
  Server,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { TECH_CATEGORIES, TECH_STACK } from '../data/techStack';
import type { TechItem } from '../types';
import { Reveal, SectionLabel } from './PrintKit';

function categoryIcon(category: TechItem['category']) {
  if (category === 'languages') {
    return <Code className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  if (category === 'databases_ai') {
    return <Database className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  if (category === 'infra') {
    return <Server className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  return <Cpu className="h-4 w-4 shrink-0" aria-hidden="true" />;
}

function projectsForTech(tech: TechItem) {
  return PROJECTS.filter((project) =>
    tech.associatedProjects.includes(project.id),
  );
}

export function TechStackMatrix() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTech, setActiveTech] = useState<TechItem>(TECH_STACK[0]);

  const filteredTech = TECH_STACK.filter(
    (item) =>
      selectedCategory === 'all' || item.category === selectedCategory,
  );
  const associatedProjects = projectsForTech(activeTech);

  return (
    <section
      id="stack"
      className="scroll-mt-20 border-b-2 border-ink bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <SectionLabel index="02" label="Stack ledger" />
              <h2 className="mt-4 font-display text-[clamp(2.6rem,6.5vw,5rem)] leading-[0.92] tracking-[-0.035em]">
                Tools worn smooth.
                <br />
                <span className="text-vermilion">No shelf trophies.</span>
              </h2>
            </div>
            <p className="max-w-sm border-l-2 border-ink pl-4 text-base leading-relaxed text-ink-soft sm:text-lg lg:mb-1.5">
              The stack behind the work: backend services, retrieval, and
              delivery tools I use to ship small things properly.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div
            role="group"
            aria-label="Filter technologies by category"
            className="mt-8 flex flex-wrap gap-2 border-y-2 border-ink py-4"
          >
            {TECH_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`inline-flex min-h-[44px] items-center rounded-full border-2 border-ink px-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.09em] transition-colors sm:text-[11px] ${
                    active
                      ? 'bg-ink text-paper shadow-[2px_2px_0_0_#F0B323]'
                      : 'bg-paper text-ink hover:bg-mustard'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filteredTech.map((tech, index) => {
                const selected = activeTech.name === tech.name;
                const linkedCount = projectsForTech(tech).length;
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => setActiveTech(tech)}
                    aria-pressed={selected}
                    className={`group flex min-h-[124px] min-w-0 flex-col justify-between border-2 border-ink p-4 text-left transition-all duration-150 ${
                      selected
                        ? '-translate-y-0.5 bg-ink text-paper shadow-[4px_4px_0_0_#E5432A]'
                        : 'bg-paper text-ink shadow-[3px_3px_0_0_#1B1714] hover:-translate-y-0.5 hover:bg-paper-deep active:translate-y-0 active:shadow-none'
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-2">
                        {categoryIcon(tech.category)}
                        <span className="break-words text-[15px] font-bold leading-tight">
                          {tech.name}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] ${
                          selected
                            ? 'border-paper/60 text-mustard'
                            : tech.level === 'Expert'
                              ? 'border-ink bg-mustard text-ink'
                              : 'border-ink text-ink-soft'
                        }`}
                      >
                        {tech.level}
                      </span>
                    </div>

                    <p
                      className={`mt-2.5 line-clamp-2 break-words text-sm leading-snug ${
                        selected ? 'text-paper/80' : 'text-ink-soft'
                      }`}
                    >
                      {tech.highlight}
                    </p>

                    <div
                      className={`mt-3 flex w-full items-center justify-between gap-2 border-t border-dashed pt-2.5 font-mono text-[9px] uppercase tracking-[0.1em] ${
                        selected
                          ? 'border-paper/35 text-paper/75'
                          : 'border-ink/40 text-ink-soft'
                      }`}
                    >
                      <span>
                        {String(index + 1).padStart(2, '0')} /{' '}
                        {tech.experienceYears}+ yrs
                      </span>
                      <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                        {linkedCount} {linkedCount === 1 ? 'app' : 'apps'}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
            <div className="border-2 border-ink bg-paper shadow-[6px_6px_0_0_#1B1714]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-ink px-4 py-3 text-paper">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em]">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full border border-paper bg-vermilion"
                  />
                  Stack inspector
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-mustard">
                  {activeTech.experienceYears}+ years
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                  Selected tool
                </p>
                <div className="mt-1 flex min-w-0 items-start gap-3">
                  <span className="mt-1 text-cobalt">
                    {categoryIcon(activeTech.category)}
                  </span>
                  <h3 className="min-w-0 break-words font-display text-[clamp(2rem,4vw,2.8rem)] leading-none tracking-[-0.03em]">
                    {activeTech.name}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border-2 border-ink bg-mustard px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                    {activeTech.level}
                  </span>
                  <span className="rounded-full border-2 border-ink bg-paper-deep px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                    {activeTech.experienceYears}+ yrs
                  </span>
                </div>

                <div className="mt-5 border-l-4 border-vermilion bg-paper-deep p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                    In practice
                  </p>
                  <p className="mt-2 text-base leading-relaxed">
                    {activeTech.highlight}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                    Shows up in
                  </p>
                  {associatedProjects.length > 0 ? (
                    <ul className="mt-2.5 space-y-2">
                      {associatedProjects.map((project) => {
                        const isDownload =
                          project.hasDownloadRelease && project.releaseUrl;
                        const href = isDownload
                          ? project.releaseUrl!
                          : project.liveDemoUrl;
                        const isExternal = !href.startsWith('/');
                        return (
                          <li key={project.id}>
                            <a
                              href={href}
                              {...(isDownload ? { download: '' } : {})}
                              {...(isExternal
                                ? { target: '_blank', rel: 'noreferrer' }
                                : {})}
                              className="flex min-h-[52px] items-center justify-between gap-3 border-2 border-ink bg-paper px-3 py-2.5 transition-colors hover:bg-mustard"
                            >
                              <span className="min-w-0">
                                <span className="block break-words text-sm font-bold leading-tight">
                                  {project.title}
                                </span>
                                <span className="mt-0.5 block break-all font-mono text-[10px] text-ink-soft">
                                  {project.subdomain}
                                </span>
                              </span>
                              {isDownload ? (
                                <Download
                                  className="h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />
                              ) : (
                                <ArrowUpRight
                                  className="h-4 w-4 shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="mt-2 border border-dashed border-ink p-3 text-sm leading-relaxed text-ink-soft">
                      Used in private builds and experiments. No public
                      project link on file yet.
                    </p>
                  )}
                </div>
              </div>

              <div className="border-t-2 border-ink bg-paper-deep px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                {filteredTech.length} tools in this drawer / click a tile to
                inspect
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
