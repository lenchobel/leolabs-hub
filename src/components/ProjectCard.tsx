import { ArrowUpRight, Download, FileText, Github } from 'lucide-react';
import type { Project } from '../types';
import {
  getProjectPrimaryAction,
  getProjectTone,
  statusLabel,
} from '../lib/project';
import { DownloadBadge } from './DownloadBadge';
import { ProjectArtwork } from './ProjectArtwork';

export function ProjectCard({
  project,
  onInspect,
  className = '',
}: {
  project: Project;
  onInspect: (project: Project) => void;
  className?: string;
}) {
  const tone = getProjectTone(project);
  const primary = getProjectPrimaryAction(project);

  return (
    <article
      className={`group flex min-w-0 flex-col overflow-hidden rounded-[22px] border-2 border-ink bg-paper shadow-[6px_6px_0_0_#1B1714] transition-transform duration-200 hover:-translate-y-1 ${className}`}
    >
      <ProjectArtwork project={project} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] sm:text-[10px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper-deep px-2.5 py-1">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full border border-ink ${tone.dot}`}
            />
            {project.categoryLabel}
          </span>
          <span className="rounded-full border border-ink px-2.5 py-1 text-ink-soft">
            {statusLabel(project.status)}
          </span>
          {project.releaseVersion && (
            <span className="font-medium text-ink-soft">
              {project.releaseVersion}
            </span>
          )}
          {project.downloadStats && (
            <DownloadBadge
              repo={project.downloadStats.repo}
              tag={project.downloadStats.tag}
            />
          )}
        </div>

        <h3 className="mt-3 font-display text-[clamp(2rem,4vw,2.75rem)] leading-[0.95] tracking-[-0.03em]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-pretty text-base font-bold leading-snug sm:text-lg">
          {project.tagline}
        </p>

        <p className="mt-2.5 text-pretty text-sm leading-relaxed text-ink-soft sm:text-[15px]">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-ink bg-paper-deep px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.05em]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-full border border-dashed border-ink px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.05em] text-ink-soft">
              +{project.techStack.length - 4} more
            </span>
          )}
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t-2 border-dashed border-ink pt-4">
          {project.metrics.slice(0, 2).map((metric) => (
            <div key={metric.label} className="min-w-0">
              <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">
                {metric.label}
              </dt>
              <dd className="mt-0.5 break-words font-display text-lg leading-tight sm:text-xl">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
          <a
            href={primary.href}
            {...(primary.isDownload ? { download: '' } : {})}
            {...(primary.isExternal
              ? { target: '_blank', rel: 'noreferrer' }
              : {})}
            className={`btn-print w-full sm:w-auto ${tone.button}`}
          >
            {primary.isDownload ? (
              <Download size={15} strokeWidth={2.4} aria-hidden="true" />
            ) : (
              <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
            )}
            {primary.label}
          </a>

          <button
            type="button"
            onClick={() => onInspect(project)}
            className="btn-print flex-1 bg-paper text-ink sm:flex-none"
          >
            <FileText size={15} strokeWidth={2.2} aria-hidden="true" />
            Details
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} source on GitHub`}
            className="btn-icon"
          >
            <Github size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
