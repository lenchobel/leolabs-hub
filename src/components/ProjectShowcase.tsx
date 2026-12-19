import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, SearchX, X } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '../data/projects';
import type { Project, ProjectCategory } from '../types';
import { Reveal, SectionLabel } from './PrintKit';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

function gridSpan(project: Project, index: number, count: number): string {
  if (count === 1) return 'lg:col-span-12 lg:mx-auto lg:w-full lg:max-w-3xl';
  if (count === 2) return 'lg:col-span-6';
  if (count === 3 && index === 2) return 'lg:col-span-12';
  if (project.id === 'beatveil' || project.id === 'whywrong') {
    return 'lg:col-span-7';
  }
  return 'lg:col-span-5';
}

export function ProjectShowcase() {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [query, setQuery] = useState('');
  const [inspecting, setInspecting] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        category === 'all' || project.category === category;
      if (!matchesCategory) return false;
      if (!term) return true;
      const haystack = [
        project.title,
        project.tagline,
        project.description,
        project.categoryLabel,
        project.subdomain,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [category, query]);

  const closeModal = useCallback(() => setInspecting(null), []);

  const resetFilters = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <section
      id="applications"
      className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <SectionLabel index="01" label="Selected apps" />
              <h2 className="mt-4 font-display text-[clamp(2.6rem,6.5vw,5rem)] leading-[0.92] tracking-[-0.035em]">
                Built to be used.
                <br />
                <span className="text-cobalt">Not to be ignored.</span>
              </h2>
            </div>
            <p className="max-w-sm shrink-0 border-l-2 border-ink pl-4 text-sm leading-relaxed text-ink-soft sm:text-base lg:mb-1.5">
              Four working projects, one rule: useful first. Download BeatVeil
              or open a live tool. Every link goes somewhere real.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-8 flex flex-col gap-4 border-y-2 border-ink py-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((item) => {
                const count =
                  item.id === 'all'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === item.id).length;
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item.id)}
                    className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-ink px-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.09em] transition-colors ${
                      active
                        ? 'bg-ink text-paper shadow-[2px_2px_0_0_#F0B323]'
                        : 'bg-paper text-ink hover:bg-mustard'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[9px] leading-none ${
                        active
                          ? 'bg-paper text-ink'
                          : 'bg-paper-deep text-ink-soft'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-[270px]">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search apps, stacks..."
                aria-label="Search apps"
                className="print-input min-h-[44px] rounded-full py-2 pl-10 pr-11 text-base sm:text-sm [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:bg-mustard"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <p
            aria-live="polite"
            className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft"
          >
            Showing {filtered.length} of {PROJECTS.length} projects
          </p>
        </Reveal>

        {filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className={`min-w-0 ${gridSpan(project, index, filtered.length)}`}
                >
                  <ProjectCard
                    project={project}
                    onInspect={setInspecting}
                    className="h-full"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-6 rounded-[22px] border-2 border-dashed border-ink bg-paper-deep px-6 py-14 text-center">
            <SearchX
              size={38}
              strokeWidth={1.6}
              aria-hidden="true"
              className="mx-auto text-ink-soft"
            />
            <h3 className="mt-4 font-display text-3xl leading-tight">
              Nothing in that drawer.
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
              Try a different word or reset the filters to see all four
              projects.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-print mt-5 bg-mustard text-ink"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      <ProjectDetailModal project={inspecting} onClose={closeModal} />
    </section>
  );
}
