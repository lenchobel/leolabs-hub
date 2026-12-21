import { useEffect, useState } from 'react';

const CACHE_TTL_MS = 5 * 60 * 1000;

type CachedCount = {
  count: number;
  storedAt: number;
};

function readCachedCount(key: string): CachedCount | null {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedCount>;
    if (typeof parsed.count !== 'number' || typeof parsed.storedAt !== 'number') {
      return null;
    }
    return { count: parsed.count, storedAt: parsed.storedAt };
  } catch {
    return null;
  }
}

function writeCachedCount(key: string, value: CachedCount) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private browsing. The count still loads.
  }
}

export function useReleaseDownloads(repo?: string, tag?: string): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!repo) {
      setCount(null);
      return;
    }

    const cacheKey = `leolabs:downloads:${repo}:all`;
    const cached = readCachedCount(cacheKey);
    if (cached) setCount(cached.count);
    if (cached && Date.now() - cached.storedAt < CACHE_TTL_MS) return;

    const controller = new AbortController();
    let active = true;

    async function load() {
      try {
        const response = await fetch(
          `https://api.github.com/repos/${repo}/releases?per_page=100`,
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          },
        );
        if (!response.ok) return;

        const releases = (await response.json()) as Array<{
          assets?: Array<{ download_count?: number }>;
        }>;
        const total = releases.reduce(
          (repoSum, release) =>
            repoSum +
            (release.assets ?? []).reduce(
              (sum, asset) => sum + (asset.download_count ?? 0),
              0,
            ),
          0,
        );

        if (!active) return;
        setCount(total);
        writeCachedCount(cacheKey, { count: total, storedAt: Date.now() });
      } catch {
        // Keep a cached count if one exists. Otherwise leave the badge hidden.
      }
    }

    void load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [repo, tag]);

  return count;
}

export function formatDownloads(count: number): string {
  return new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(count);
}
