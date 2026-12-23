import type { GeeksforGeeksStats } from '@/types';

function isNonNegativeInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

export function isValidGeeksforGeeksStats(data: unknown): data is GeeksforGeeksStats {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Record<string, unknown>;

  if (typeof candidate.username !== 'string' || candidate.username.trim().length === 0) {
    return false;
  }
  if (
    typeof candidate.profileUrl !== 'string' ||
    !candidate.profileUrl.startsWith('https://www.geeksforgeeks.org/')
  ) {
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

/**
 * Fallback extractor for GeeksforGeeks public profile HTML in case the
 * profile JSON API is temporarily unavailable.
 */
export function parseGeeksforGeeksProfileHtml(html: string, username: string): GeeksforGeeksStats {
  const match = html.match(/\\?"total_problems_solved\\?"\s*:\s*(\d+)/);
  if (!match) {
    throw new Error(`Unable to extract total_problems_solved for GFG user "${username}"`);
  }

  const parsed: GeeksforGeeksStats = {
    username,
    profileUrl: `https://www.geeksforgeeks.org/user/${username}/`,
    uniqueProblemsSolved: Number.parseInt(match[1], 10),
    fetchedAt: new Date().toISOString(),
    source: 'live',
  };

  if (!isValidGeeksforGeeksStats(parsed)) {
    throw new Error('Parsed GFG profile failed validation');
  }

  return parsed;
}
