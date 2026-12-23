import type { CodeforcesStats } from '@/types';

export interface CodeforcesSubmission {
  verdict?: string;
  problem?: {
    contestId?: number;
    problemsetName?: string;
    index?: string;
    name?: string;
  };
}

/**
 * Counts unique accepted problems (verdict === 'OK') identified by
 * contestId + index or problemsetName + index.
 */
export function countUniqueCodeforcesSolved(submissions: CodeforcesSubmission[]): number {
  const uniqueProblems = new Set<string>();

  for (const sub of submissions) {
    if (sub.verdict !== 'OK' || !sub.problem) continue;
    const scope =
      typeof sub.problem.contestId === 'number'
        ? String(sub.problem.contestId)
        : (sub.problem.problemsetName?.trim() || 'problemset');
    const problemKey = sub.problem.index?.trim() || sub.problem.name?.trim();
    if (!problemKey) continue;
    uniqueProblems.add(`${scope}:${problemKey}`);
  }

  return uniqueProblems.size;
}

function isNonNegativeInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

function isNullableNonNegativeInt(value: unknown): value is number | null {
  return value === null || isNonNegativeInt(value);
}

/**
 * Runtime guard validating a CodeforcesStats payload before caching or rendering.
 */
export function isValidCodeforcesStats(data: unknown): data is CodeforcesStats {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Record<string, unknown>;

  if (typeof candidate.username !== 'string' || candidate.username.trim().length === 0) {
    return false;
  }
  if (
    typeof candidate.profileUrl !== 'string' ||
    !candidate.profileUrl.startsWith('https://codeforces.com/')
  ) {
    return false;
  }
  if (
    !isNullableNonNegativeInt(candidate.currentRating) ||
    !isNullableNonNegativeInt(candidate.peakRating)
  ) {
    return false;
  }
  if (typeof candidate.currentRank !== 'string' || candidate.currentRank.trim().length === 0) {
    return false;
  }
  if (!isNonNegativeInt(candidate.uniqueProblemsSolved)) {
    return false;
  }
  if (typeof candidate.fetchedAt !== 'string' || Number.isNaN(Date.parse(candidate.fetchedAt))) {
    return false;
  }
  if (
    candidate.source !== 'live' &&
    candidate.source !== 'cache' &&
    candidate.source !== 'stale'
  ) {
    return false;
  }

  return true;
}
