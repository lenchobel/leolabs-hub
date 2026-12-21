import { Download } from 'lucide-react';
import { formatDownloads, useReleaseDownloads } from '../lib/downloads';

export function DownloadBadge({
  repo,
  tag,
  variant = 'light',
  className = '',
}: {
  repo: string;
  tag: string;
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const count = useReleaseDownloads(repo, tag);
  if (count === null) return null;

  const styles =
    variant === 'dark'
      ? 'border-paper/35 bg-paper/10 text-mustard'
      : 'border-ink bg-mustard text-ink';

  return (
    <span
      title="Total downloads across GitHub releases"
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.08em] sm:text-[10px] ${styles} ${className}`}
    >
      <Download size={11} strokeWidth={2.4} aria-hidden="true" />
      {formatDownloads(count)} downloads
    </span>
  );
}
