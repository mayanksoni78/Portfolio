import { createPlatformStatsCache } from '@/lib/platform-cache';
import { isValidCodeChefStats, parseCodeChefProfileHtml } from '@/lib/codechef-validation';
import type { CodeChefStats } from '@/types';

const CODECHEF_USERNAME = 'mayanksoni78';

const FALLBACK_CODECHEF_STATS: CodeChefStats = {
  username: CODECHEF_USERNAME,
  profileUrl: `https://www.codechef.com/users/${CODECHEF_USERNAME}`,
  currentRating: 1530,
  peakRating: 1530,
  starRating: '2-Star',
  uniqueProblemsSolved: 103,
  fetchedAt: '2026-12-02T12:20:00.000Z',
  source: 'stale',
};

function getConfiguredUsername(): string {
  const envUser = process.env.CODECHEF_USERNAME?.trim();
  return envUser && envUser.length > 0 ? envUser : CODECHEF_USERNAME;
}

/**
 * Fetches CodeChef public profile HTML server-side, parses current rating,
 * peak rating, star tier, and total unique problems solved, and validates.
 */
export async function fetchLiveCodeChefStats(
  username = getConfiguredUsername()
): Promise<CodeChefStats> {
  const url = `https://www.codechef.com/users/${encodeURIComponent(username)}`;
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; PortfolioSync/1.0)',
      Accept: 'text/html',
    },
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`CodeChef profile responded with HTTP ${response.status}`);
  }

  const html = await response.text();
  return parseCodeChefProfileHtml(html, username);
}

const codechefCache = createPlatformStatsCache<CodeChefStats>({
  label: 'CodeChef',
  filePrefix: 'portfolio-codechef',
  isValid: isValidCodeChefStats,
  matchesKey: (record, key) => record.username.toLowerCase() === key.toLowerCase(),
  fetchLive: fetchLiveCodeChefStats,
  createFallback: (username) => ({
    ...FALLBACK_CODECHEF_STATS,
    username,
    profileUrl: `https://www.codechef.com/users/${username}`,
  }),
  staleSource: 'stale',
});

export async function getCodeChefStats(options?: {
  forceRefresh?: boolean;
}): Promise<CodeChefStats> {
  return codechefCache.getStats(getConfiguredUsername(), options);
}

export async function refreshCodeChefStats(): Promise<{
  ok: boolean;
  stats: CodeChefStats;
  error?: string;
}> {
  return codechefCache.refreshStats(getConfiguredUsername());
}
