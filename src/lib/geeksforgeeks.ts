import { createPlatformStatsCache } from '@/lib/platform-cache';
import {
  isValidGeeksforGeeksStats,
  parseGeeksforGeeksProfileHtml,
} from '@/lib/geeksforgeeks-validation';
import type { GeeksforGeeksStats } from '@/types';

const GFG_USERNAME = 'mayanksoni78';

const FALLBACK_GFG_STATS: GeeksforGeeksStats = {
  username: GFG_USERNAME,
  profileUrl: `https://www.geeksforgeeks.org/user/${GFG_USERNAME}/`,
  uniqueProblemsSolved: 281,
  fetchedAt: '2026-12-03T08:00:00.000Z',
  source: 'stale',
};

function getConfiguredUsername(): string {
  const envUser = process.env.GFG_USERNAME?.trim();
  return envUser && envUser.length > 0 ? envUser : GFG_USERNAME;
}

interface GfgAuthApiResponse {
  message?: string;
  data?: {
    total_problems_solved?: number;
  };
}

/**
 * Retrieves total problems solved from GeeksforGeeks' public profile endpoint,
 * falling back to parsing the public profile HTML if needed.
 */
export async function fetchLiveGeeksforGeeksStats(
  username = getConfiguredUsername()
): Promise<GeeksforGeeksStats> {
  const encoded = encodeURIComponent(username);
  const profileUrl = `https://www.geeksforgeeks.org/user/${username}/`;

  try {
    const apiRes = await fetch(
      `https://authapi.geeksforgeeks.org/api-get/user-profile-info/?handle=${encoded}`,
      {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PortfolioSync/1.0)' },
        cache: 'no-store',
        signal: AbortSignal.timeout(8000),
      }
    );

    if (apiRes.ok) {
      const json = (await apiRes.json()) as GfgAuthApiResponse;
      const solved = json.data?.total_problems_solved;
      if (typeof solved === 'number' && Number.isInteger(solved) && solved >= 0) {
        const result: GeeksforGeeksStats = {
          username,
          profileUrl,
          uniqueProblemsSolved: solved,
          fetchedAt: new Date().toISOString(),
          source: 'live',
        };
        if (isValidGeeksforGeeksStats(result)) {
          return result;
        }
      }
    }
  } catch {
    // Fall through to public HTML extraction
  }

  const pageRes = await fetch(profileUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PortfolioSync/1.0)' },
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  });

  if (!pageRes.ok) {
    throw new Error(`GeeksforGeeks profile responded with HTTP ${pageRes.status}`);
  }

  const html = await pageRes.text();
  return parseGeeksforGeeksProfileHtml(html, username);
}

const gfgCache = createPlatformStatsCache<GeeksforGeeksStats>({
  label: 'GFG',
  filePrefix: 'portfolio-gfg',
  isValid: isValidGeeksforGeeksStats,
  matchesKey: (record, key) => record.username.toLowerCase() === key.toLowerCase(),
  fetchLive: fetchLiveGeeksforGeeksStats,
  createFallback: (username) => ({
    ...FALLBACK_GFG_STATS,
    username,
    profileUrl: `https://www.geeksforgeeks.org/user/${username}/`,
  }),
  staleSource: 'stale',
});

export async function getGeeksforGeeksStats(options?: {
  forceRefresh?: boolean;
}): Promise<GeeksforGeeksStats> {
  return gfgCache.getStats(getConfiguredUsername(), options);
}

export async function refreshGeeksforGeeksStats(): Promise<{
  ok: boolean;
  stats: GeeksforGeeksStats;
  error?: string;
}> {
  return gfgCache.refreshStats(getConfiguredUsername());
}
