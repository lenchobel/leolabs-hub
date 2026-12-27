import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Globe,
  Package,
  X,
} from 'lucide-react';
import type { Project } from '../types';
import { copyText } from '../lib/clipboard';
import {
  getProjectPrimaryAction,
  getProjectTone,
  statusLabel,
} from '../lib/project';
import { DownloadBadge } from './DownloadBadge';
import { ScreenshotGallery } from './ScreenshotGallery';

type DetailTab = 'flow' | 'benchmarks' | 'deployment';

const TABS: Array<{ id: DetailTab; label: string }> = [
  { id: 'flow', label: 'System flow' },
  { id: 'benchmarks', label: 'Benchmarks' },
  { id: 'deployment', label: 'Deployment' },
];

const METRIC_ACCENTS = ['bg-vermilion', 'bg-cobalt', 'bg-mustard', 'bg-ink'];

export function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<DetailTab>('flow');
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleClose = () => {
    setTab('flow');
    setCopied(false);
    onClose();
  };

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setTab('flow');
        setCopied(false);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-details"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
        >
          <button
            type="button"
            aria-label="Close project details"
            onClick={handleClose}
            className="absolute inset-0 cursor-default bg-ink/70"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 22, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[22px] border-2 border-ink bg-paper shadow-[5px_5px_0_0_#1B1714] sm:shadow-[8px_8px_0_0_#1B1714]"
          >
            <ModalContent
              project={project}
              tab={tab}
              setTab={setTab}
              copied={copied}
              setCopied={setCopied}
              closeButtonRef={closeButtonRef}
              handleClose={handleClose}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ModalContent({
  project,
  tab,
  setTab,
  copied,
  setCopied,
  closeButtonRef,
  handleClose,
}: {
  project: Project;
  tab: DetailTab;
  setTab: (tab: DetailTab) => void;
  copied: boolean;
  setCopied: (copied: boolean) => void;
  closeButtonRef: React.RefObject<HTMLButtonElement | null>;
  handleClose: () => void;
}) {
  const tone = getProjectTone(project);
  const primary = getProjectPrimaryAction(project);
  const cloneCommand = `git clone ${project.githubUrl.replace(/\.git$/, '')}.git`;
  const isGithubEndpoint = project.liveDemoUrl.includes('github.com');
  const metricGrid =
    project.metrics.length >= 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : project.metrics.length === 3
        ? 'grid-cols-2 sm:grid-cols-3'
        : 'grid-cols-2';

  const handleCopy = async () => {
    const ok = await copyText(cloneCommand);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <>
      <div className="on-dark relative shrink-0 border-b-2 border-ink bg-ink px-5 pb-5 pt-5 text-paper sm:px-7 sm:pb-6 sm:pt-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pr-12 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/75">
          <span>Project dossier</span>
          <span aria-hidden="true">·</span>
          <span>{project.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{statusLabel(project.status)}</span>
          {project.releaseVersion && (
            <>
              <span aria-hidden="true">·</span>
              <span>{project.releaseVersion}</span>
            </>
          )}
          {project.downloadStats && (
            <DownloadBadge
              repo={project.downloadStats.repo}
              tag={project.downloadStats.tag}
              variant="dark"
            />
          )}
        </div>

        <h2
          id="project-modal-title"
          className="mt-2 break-words pr-10 font-display text-[clamp(2.2rem,6vw,3.6rem)] leading-[0.92] tracking-[-0.03em] text-paper"
        >
          {project.title}
        </h2>

        <p className="mt-2 inline-flex max-w-full items-center gap-2 break-all font-mono text-[10px] uppercase tracking-[0.1em] text-mustard sm:text-[11px]">
          {project.category === 'mobile' ? (
            <Package size={14} aria-hidden="true" />
          ) : (
            <Globe size={14} aria-hidden="true" />
          )}
          {project.subdomain}
        </p>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          aria-label="Close project details"
          className="btn-icon absolute right-4 top-4"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6">
        <p className="text-pretty text-lg font-bold leading-snug sm:text-xl">
          {project.tagline}
        </p>
        <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink-soft sm:text-base">
          {project.description}
        </p>

        <div className="mt-6">
          <ScreenshotGallery screenshots={project.screenshots} />
        </div>

        <div className="mt-5 rounded-[16px] border-2 border-ink bg-paper-deep p-4 shadow-[3px_3px_0_0_#1B1714]">
          <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
            What it fixes
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed sm:text-[15px]">
            {project.problemSolved}
          </p>
        </div>

        <div className={`mt-6 grid gap-3 ${metricGrid}`}>
          {project.metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="min-w-0 rounded-[14px] border-2 border-ink bg-paper p-3"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 w-8 rounded-full ${
                  METRIC_ACCENTS[index % METRIC_ACCENTS.length]
                }`}
              />
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">
                {metric.label}
              </p>
              <p className="mt-1 break-words font-display text-xl leading-tight sm:text-2xl">
                {metric.value}
              </p>
              {metric.detail && (
                <p className="mt-1 text-xs leading-snug text-ink-soft">
                  {metric.detail}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
            Stack
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-ink bg-paper-deep px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.04em]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
              Clone / source
            </h3>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 font-mono text-[10px] uppercase tracking-[0.09em] shadow-[2px_2px_0_0_#1B1714] transition-colors hover:bg-mustard"
            >
              {copied ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              {copied ? 'Copied' : 'Copy command'}
            </button>
          </div>
          <code className="mt-2 block whitespace-pre-wrap break-all rounded-[12px] border-2 border-ink bg-ink p-3.5 font-mono text-[11px] leading-relaxed text-paper sm:text-xs">
            {cloneCommand}
          </code>
        </div>

        <div className="mt-7">
          <div
            role="tablist"
            aria-label="Project dossier details"
            className="flex flex-wrap gap-2 border-b-2 border-ink pb-3"
          >
            {TABS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  id={`project-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`project-panel-${item.id}`}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex min-h-[44px] items-center rounded-full border-2 border-ink px-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.09em] transition-colors ${
                    active
                      ? 'bg-ink text-paper'
                      : 'bg-paper text-ink hover:bg-mustard'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            id={`project-panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`project-tab-${tab}`}
            className="pt-5"
          >
            {tab === 'flow' && <FlowPanel project={project} />}
            {tab === 'benchmarks' && <BenchmarksPanel project={project} />}
            {tab === 'deployment' && (
              <DeploymentPanel
                project={project}
                isGithubEndpoint={isGithubEndpoint}
              />
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2.5 border-t-2 border-ink bg-paper px-4 py-4 sm:px-6">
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
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-print flex-1 bg-paper text-ink sm:flex-none"
        >
          <Github size={15} aria-hidden="true" />
          Source code
        </a>
        <button
          type="button"
          onClick={handleClose}
          className="btn-print flex-1 bg-paper text-ink sm:ml-auto sm:flex-none"
        >
          Close
        </button>
      </div>
    </>
  );
}

function FlowPanel({ project }: { project: Project }) {
  return (
    <div>
      <p className="text-sm leading-relaxed text-ink-soft sm:text-[15px]">
        {project.architectureDetails.overview}
      </p>
      <ol className="mt-4 space-y-3">
        {project.architectureDetails.flow.map((step, index) => (
          <li
            key={step.title}
            className="flex gap-3 rounded-[16px] border-2 border-ink bg-paper p-4"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-mustard font-mono text-[11px] font-medium">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <h4 className="font-display text-xl leading-tight">
                {step.title}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {step.description}
              </p>
              <p className="mt-2 inline-block break-words rounded-full border border-ink bg-paper-deep px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.05em]">
                {step.tech}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function BenchmarksPanel({ project }: { project: Project }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="min-w-0 rounded-[16px] border-2 border-ink bg-paper p-4">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
          Concurrency model
        </h4>
        <p className="mt-2 text-sm leading-relaxed">
          {project.architectureDetails.concurrencyModel}
        </p>
      </div>
      <div className="min-w-0 rounded-[16px] border-2 border-ink bg-paper-deep p-4 shadow-[3px_3px_0_0_#1B1714]">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
          Proof / benchmark
        </h4>
        <p className="mt-2 text-sm leading-relaxed">
          {project.architectureDetails.throughputBenchmark}
        </p>
      </div>
    </div>
  );
}

function DeploymentPanel({
  project,
  isGithubEndpoint,
}: {
  project: Project;
  isGithubEndpoint: boolean;
}) {
  const endpointLabel =
    project.category === 'mobile'
      ? 'Android package'
      : isGithubEndpoint
        ? 'Repository'
        : 'Live endpoint';

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="min-w-0 rounded-[16px] border-2 border-ink bg-paper p-4">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
          {endpointLabel}
        </p>
        <p className="mt-2 break-all font-mono text-xs leading-relaxed">
          {project.subdomain}
        </p>
      </div>

      <div className="min-w-0 rounded-[16px] border-2 border-ink bg-paper p-4">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-soft">
          {isGithubEndpoint ? 'Source link' : 'Shareable link'}
        </p>
        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 break-all font-mono text-xs underline decoration-2 underline-offset-4 hover:text-cobalt"
        >
          {project.liveDemoUrl}
          <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
        </a>
      </div>

      {project.category === 'mobile' && (
        <div className="rounded-[16px] border-2 border-ink bg-mustard p-4 sm:col-span-2">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]">
            Distribution
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Signed release APK, {project.releaseVersion ?? 'latest version'}.
            Android 10+ (API 29–36). Local-only: no internet permission and no
            trackers.
          </p>
        </div>
      )}
    </div>
  );
}
