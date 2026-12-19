import type { Project } from '../types';

export type ProjectTone = {
  button: string;
  dot: string;
};

const TONES: Record<Project['category'], ProjectTone> = {
  mobile: { button: 'bg-vermilion-deep text-paper', dot: 'bg-vermilion' },
  ai: { button: 'bg-cobalt text-paper', dot: 'bg-cobalt' },
  web: { button: 'bg-mustard text-ink', dot: 'bg-mustard' },
  cli: { button: 'bg-ink text-paper', dot: 'bg-ink' },
};

export function getProjectTone(project: Project): ProjectTone {
  return TONES[project.category];
}

export function getProjectPrimaryAction(project: Project): {
  href: string;
  label: string;
  isDownload: boolean;
  isExternal: boolean;
} {
  if (project.hasDownloadRelease && project.releaseUrl) {
    return {
      href: project.releaseUrl,
      label: `Download ${project.releaseVersion ?? 'release'}`,
      isDownload: project.releaseUrl.startsWith('/'),
      isExternal: !project.releaseUrl.startsWith('/'),
    };
  }

  if (project.liveDemoUrl.includes('github.com')) {
    return {
      href: project.liveDemoUrl,
      label: 'View repo',
      isDownload: false,
      isExternal: true,
    };
  }

  return {
    href: project.liveDemoUrl,
    label: 'Open live app',
    isDownload: false,
    isExternal: true,
  };
}

export function statusLabel(status: Project['status']): string {
  if (status === 'production') return 'Live';
  if (status === 'stable') return 'Stable';
  return 'Beta';
}
