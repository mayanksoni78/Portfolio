import { createPlatformStatsCache } from '@/lib/platform-cache';
import {
  countUniqueCodeforcesSolved,
  isValidCodeforcesStats,
  type CodeforcesSubmission,
} from '@/lib/codeforces-validation';
import type { CodeforcesStats } from '@/types';

const CODEFORCES_USERNAME = 'mayanksoni78';

const FALLBACK_CODEFORCES_STATS: CodeforcesStats = {
  username: CODEFORCES_USERNAME,
  profileUrl: `https://codeforces.com/profile/${CODEFORCES_USERNAME}`,
  currentRating: 1219,
  peakRating: 1219,
  currentRank: 'Pupil',
  uniqueProblemsSolved: 198,
  fetchedAt: '2026-12-02T12:20:00.000Z',
  source: 'stale',
};

function getConfiguredHandle(): string {
  const envHandle = process.env.CODEFORCES_USERNAME?.trim();
  return envHandle && envHandle.length > 0 ? envHandle : CODEFORCES_USERNAME;
}

function formatRankTitle(rank?: string): string {
  if (!rank || !rank.trim()) return 'Unrated';
  return rank
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

interface CodeforcesUserInfoResponse {
  status?: string;
  comment?: string;
  result?: Array<{
    handle?: string;
    rating?: number;
    maxRating?: number;
    rank?: string;
  }>;
}

interface CodeforcesUserStatusResponse {
  status?: string;
  comment?: string;
  result?: CodeforcesSubmission[];
}

/**
 * Fetches live rating, peak rating, rank, and deduplicated unique accepted problems
 * from the official Codeforces API strictly server-side.
 */
export async function fetchLiveCodeforcesStats(
  handle = getConfiguredHandle()
): Promise<CodeforcesStats> {
  const encoded = encodeURIComponent(handle);
  const [infoRes, statusRes] = await Promise.all([
    fetch(`https://codeforces.com/api/user.info?handles=${encoded}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    }),
    fetch(`https://codeforces.com/api/user.status?handle=${encoded}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    }),
  ]);

  if (!infoRes.ok) {
    throw new Error(`Codeforces user.info failed with HTTP ${infoRes.status}`);
  }
  if (!statusRes.ok) {
    throw new Error(`Codeforces user.status failed with HTTP ${statusRes.status}`);
  }

  const infoJson = (await infoRes.json()) as CodeforcesUserInfoResponse;
  if (infoJson.status !== 'OK' || !infoJson.result?.[0]) {
    throw new Error(infoJson.comment || `Codeforces user "${handle}" not found`);
  }

  const statusJson = (await statusRes.json()) as CodeforcesUserStatusResponse;
  if (statusJson.status !== 'OK' || !Array.isArray(statusJson.result)) {
    throw new Error(statusJson.comment || `Codeforces submissions unavailable for "${handle}"`);
  }

  const user = infoJson.result[0];
  const resolvedHandle = user.handle || handle;
  const uniqueProblemsSolved = countUniqueCodeforcesSolved(statusJson.result);

  const normalized: CodeforcesStats = {
    username: resolvedHandle,
    profileUrl: `https://codeforces.com/profile/${resolvedHandle}`,
    currentRating:
      typeof user.rating === 'number' && Number.isFinite(user.rating)
        ? Math.round(user.rating)
        : null,
    peakRating:
      typeof user.maxRating === 'number' && Number.isFinite(user.maxRating)
        ? Math.round(user.maxRating)
        : typeof user.rating === 'number' && Number.isFinite(user.rating)
          ? Math.round(user.rating)
          : null,
    currentRank: formatRankTitle(user.rank),
    uniqueProblemsSolved,
    fetchedAt: new Date().toISOString(),
    source: 'live',
  };

  if (!isValidCodeforcesStats(normalized)) {
    throw new Error('Fetched Codeforces payload failed validation');
  }

  return normalized;
}

const codeforcesCache = createPlatformStatsCache<CodeforcesStats>({
  label: 'Codeforces',
  filePrefix: 'portfolio-cf-v2',
  isValid: isValidCodeforcesStats,
  matchesKey: (record, key) => record.username.toLowerCase() === key.toLowerCase(),
  fetchLive: fetchLiveCodeforcesStats,
  createFallback: (handle) => ({
    ...FALLBACK_CODEFORCES_STATS,
    username: handle,
    profileUrl: `https://codeforces.com/profile/${handle}`,
  }),
  staleSource: 'stale',
});

export async function getCodeforcesStats(options?: {
  forceRefresh?: boolean;
}): Promise<CodeforcesStats> {
  return codeforcesCache.getStats(getConfiguredHandle(), options);
}

export async function refreshCodeforcesStats(): Promise<{
  ok: boolean;
  stats: CodeforcesStats;
  error?: string;
}> {
  return codeforcesCache.refreshStats(getConfiguredHandle());
}
