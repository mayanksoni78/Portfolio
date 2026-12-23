import type { CodeChefStats } from '@/types';

function isNonNegativeInt(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

function isNullableNonNegativeInt(value: unknown): value is number | null {
  return value === null || isNonNegativeInt(value);
}

/**
 * Extracts CodeChef current rating, peak rating, star tier, and total unique
 * problems solved from the public CodeChef profile HTML.
 */
export function parseCodeChefProfileHtml(html: string, username: string): CodeChefStats {
  if (!html || html.length < 500) {
    throw new Error('CodeChef profile HTML response was empty or truncated');
  }

  const currentMatch = html.match(/<div class="rating-number">\s*(\d+)\s*<\/div>/i);
  const highestMatch = html.match(/Highest Rating\s*(\d+)/i);
  const starBlockMatch = html.match(/<div class="rating-star">([\s\S]*?)<\/div>/i);
  const solvedMatch = html.match(/Total Problems Solved:\s*(\d+)/i);

  if (!solvedMatch) {
    throw new Error(`Unable to locate solved problem count for CodeChef user "${username}"`);
  }

  const currentRating = currentMatch ? Number.parseInt(currentMatch[1], 10) : null;
  const peakRating = highestMatch
    ? Number.parseInt(highestMatch[1], 10)
    : currentRating;
  const uniqueProblemsSolved = Number.parseInt(solvedMatch[1], 10);

  const starCount = starBlockMatch
    ? (starBlockMatch[1].match(/&#9733;|★/g) ?? []).length
    : 0;

  const parsed: CodeChefStats = {
    username,
    profileUrl: `https://www.codechef.com/users/${username}`,
    currentRating,
    peakRating,
    starRating: starCount > 0 ? `${starCount}-Star` : null,
    uniqueProblemsSolved,
    fetchedAt: new Date().toISOString(),
    source: 'live',
  };

  if (!isValidCodeChefStats(parsed)) {
    throw new Error('Parsed CodeChef profile failed validation');
  }

  return parsed;
}

export function isValidCodeChefStats(data: unknown): data is CodeChefStats {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Record<string, unknown>;

  if (typeof candidate.username !== 'string' || candidate.username.trim().length === 0) {
    return false;
  }
  if (
    typeof candidate.profileUrl !== 'string' ||
    !candidate.profileUrl.startsWith('https://www.codechef.com/')
  ) {
    return false;
  }
  if (
    !isNullableNonNegativeInt(candidate.currentRating) ||
    !isNullableNonNegativeInt(candidate.peakRating)
  ) {
    return false;
  }
  if (candidate.starRating !== null && typeof candidate.starRating !== 'string') {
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
