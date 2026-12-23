import type { LeetCodeStats } from '@/types';

function isNonNegativeInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

function isNullableNonNegativeNumber(value: unknown): value is number | null {
  return (
    value === null ||
    (typeof value === 'number' && Number.isFinite(value) && value >= 0)
  );
}

/**
 * Runtime guard validating that a LeetCode stats payload is structurally sound
 * and obeys submission/accepted-problem invariants before caching or rendering.
 */
export function isValidLeetCodeStats(data: unknown): data is LeetCodeStats {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Record<string, unknown>;

  if (typeof candidate.username !== 'string' || candidate.username.trim().length === 0) {
    return false;
  }
  if (
    typeof candidate.profileUrl !== 'string' ||
    !candidate.profileUrl.startsWith('https://leetcode.com/')
  ) {
    return false;
  }

  const accepted = candidate.acceptedProblems as Record<string, unknown> | undefined;
  if (!accepted || typeof accepted !== 'object') return false;
  if (
    !isNonNegativeInt(accepted.total) ||
    !isNonNegativeInt(accepted.easy) ||
    !isNonNegativeInt(accepted.medium) ||
    !isNonNegativeInt(accepted.hard)
  ) {
    return false;
  }
  if (accepted.easy + accepted.medium + accepted.hard !== accepted.total) {
    return false;
  }

  if (
    !isNonNegativeInt(candidate.acceptedSubmissions) ||
    !isNonNegativeInt(candidate.uniqueAttemptedProblems) ||
    !isNonNegativeInt(candidate.totalSubmissions)
  ) {
    return false;
  }

  // Accepted unique problems cannot exceed unique attempted problems or total submissions
  if (
    candidate.uniqueAttemptedProblems < accepted.total ||
    candidate.totalSubmissions < candidate.uniqueAttemptedProblems ||
    candidate.acceptedSubmissions < accepted.total
  ) {
    return false;
  }

  if (
    !isNullableNonNegativeNumber(candidate.contestRating) ||
    !isNullableNonNegativeNumber(candidate.peakContestRating) ||
    !isNullableNonNegativeNumber(candidate.contestGlobalRanking) ||
    !isNullableNonNegativeNumber(candidate.totalContestParticipants) ||
    !isNullableNonNegativeNumber(candidate.topPercentage) ||
    !isNullableNonNegativeNumber(candidate.contestsAttended) ||
    !isNullableNonNegativeNumber(candidate.profileRanking)
  ) {
    return false;
  }

  if (typeof candidate.fetchedAt !== 'string' || Number.isNaN(Date.parse(candidate.fetchedAt))) {
    return false;
  }

  if (
    candidate.source !== 'live' &&
    candidate.source !== 'cache' &&
    candidate.source !== 'fallback'
  ) {
    return false;
  }

  return true;
}
