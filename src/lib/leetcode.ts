import { createPlatformStatsCache } from '@/lib/platform-cache';
import { leetcodeConfig } from '@/lib/data';
import { isValidLeetCodeStats } from '@/lib/leetcode-validation';
import type { LeetCodeStats } from '@/types';

const LEETCODE_GRAPHQL_ENDPOINT = 'https://leetcode.com/graphql';

const LEETCODE_PROFILE_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
        totalSubmissionNum {
          difficulty
          count
          submissions
        }
      }
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
      globalRanking
      totalParticipants
      topPercentage
    }
    userContestRankingHistory(username: $username) {
      attended
      rating
    }
  }
`;

/**
 * Validated last-known baseline used only when neither live LeetCode
 * nor a persisted cache file is available (e.g. cold serverless boot during an outage).
 */
export const FALLBACK_LEETCODE_STATS: LeetCodeStats = {
  username: leetcodeConfig.username,
  profileUrl: leetcodeConfig.profileUrl,
  acceptedProblems: {
    total: 636,
    easy: 178,
    medium: 411,
    hard: 47,
  },
  acceptedSubmissions: 753,
  uniqueAttemptedProblems: 658,
  totalSubmissions: 1341,
  contestRating: 1646,
  peakContestRating: 1654,
  contestGlobalRanking: 168303,
  totalContestParticipants: 894294,
  topPercentage: 19.1,
  contestsAttended: 20,
  profileRanking: 129675,
  fetchedAt: '2026-12-01T13:44:00.000Z',
  source: 'fallback',
};

function getConfiguredUsername(): string {
  const envUser = process.env.LEETCODE_USERNAME?.trim();
  return envUser && envUser.length > 0 ? envUser : leetcodeConfig.username;
}

interface RawDifficultyEntry {
  difficulty?: string;
  count?: number;
  submissions?: number;
}

interface RawLeetCodeGraphQLResponse {
  data?: {
    matchedUser?: {
      username?: string;
      profile?: {
        ranking?: number | null;
      } | null;
      submitStatsGlobal?: {
        acSubmissionNum?: RawDifficultyEntry[];
        totalSubmissionNum?: RawDifficultyEntry[];
      } | null;
    } | null;
    userContestRanking?: {
      attendedContestsCount?: number | null;
      rating?: number | null;
      globalRanking?: number | null;
      totalParticipants?: number | null;
      topPercentage?: number | null;
    } | null;
    userContestRankingHistory?: Array<{
      attended?: boolean;
      rating?: number | null;
    }> | null;
  };
  errors?: Array<{ message?: string }>;
}

function findDifficultyEntry(
  entries: RawDifficultyEntry[] | undefined,
  difficulty: 'All' | 'Easy' | 'Medium' | 'Hard'
): RawDifficultyEntry | undefined {
  return entries?.find((entry) => entry.difficulty === difficulty);
}

/**
 * Queries LeetCode's public GraphQL endpoint strictly from the server,
 * validates the returned data, and separates unique accepted problems from
 * unique attempted problems and total submission counts.
 */
export async function fetchLiveLeetCodeStats(
  username = getConfiguredUsername()
): Promise<LeetCodeStats> {
  const response = await fetch(LEETCODE_GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: 'https://leetcode.com',
      'User-Agent': 'Portfolio-LeetCode-Sync/1.0',
    },
    body: JSON.stringify({
      query: LEETCODE_PROFILE_QUERY,
      variables: { username },
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`LeetCode GraphQL responded with status ${response.status}`);
  }

  const payload = (await response.json()) as RawLeetCodeGraphQLResponse;
  if (payload.errors?.length) {
    throw new Error(payload.errors[0]?.message || 'LeetCode GraphQL returned errors');
  }

  const user = payload.data?.matchedUser;
  if (!user?.submitStatsGlobal) {
    throw new Error(`LeetCode user "${username}" not found or missing stats`);
  }

  const acEntries = user.submitStatsGlobal.acSubmissionNum;
  const totalEntries = user.submitStatsGlobal.totalSubmissionNum;

  const acAll = findDifficultyEntry(acEntries, 'All');
  const acEasy = findDifficultyEntry(acEntries, 'Easy');
  const acMedium = findDifficultyEntry(acEntries, 'Medium');
  const acHard = findDifficultyEntry(acEntries, 'Hard');
  const totalAll = findDifficultyEntry(totalEntries, 'All');

  const contest = payload.data?.userContestRanking;
  const history = payload.data?.userContestRankingHistory;

  const attendedHistoryRatings = (history ?? [])
    .filter((item) => item?.attended && typeof item.rating === 'number' && Number.isFinite(item.rating))
    .map((item) => Math.round(item.rating as number));

  const currentContestRating =
    typeof contest?.rating === 'number' && Number.isFinite(contest.rating)
      ? Math.round(contest.rating)
      : null;

  const peakContestRating =
    attendedHistoryRatings.length > 0
      ? Math.max(...attendedHistoryRatings, currentContestRating ?? 0)
      : currentContestRating;

  const normalized: LeetCodeStats = {
    username: user.username || username,
    profileUrl: `https://leetcode.com/u/${user.username || username}/`,
    acceptedProblems: {
      total: acAll?.count ?? 0,
      easy: acEasy?.count ?? 0,
      medium: acMedium?.count ?? 0,
      hard: acHard?.count ?? 0,
    },
    acceptedSubmissions: acAll?.submissions ?? 0,
    uniqueAttemptedProblems: totalAll?.count ?? 0,
    totalSubmissions: totalAll?.submissions ?? 0,
    contestRating: currentContestRating,
    peakContestRating,
    contestGlobalRanking:
      typeof contest?.globalRanking === 'number' && Number.isFinite(contest.globalRanking)
        ? Math.round(contest.globalRanking)
        : null,
    totalContestParticipants:
      typeof contest?.totalParticipants === 'number' && Number.isFinite(contest.totalParticipants)
        ? Math.round(contest.totalParticipants)
        : null,
    topPercentage:
      typeof contest?.topPercentage === 'number' && Number.isFinite(contest.topPercentage)
        ? Number(contest.topPercentage.toFixed(1))
        : null,
    contestsAttended:
      typeof contest?.attendedContestsCount === 'number' &&
      Number.isFinite(contest.attendedContestsCount)
        ? Math.round(contest.attendedContestsCount)
        : null,
    profileRanking:
      typeof user.profile?.ranking === 'number' && Number.isFinite(user.profile.ranking)
        ? Math.round(user.profile.ranking)
        : null,
    fetchedAt: new Date().toISOString(),
    source: 'live',
  };

  if (!isValidLeetCodeStats(normalized)) {
    throw new Error('Fetched LeetCode payload failed validation');
  }

  return normalized;
}

const leetcodeCache = createPlatformStatsCache<LeetCodeStats>({
  label: 'LeetCode',
  filePrefix: 'portfolio-leetcode',
  isValid: isValidLeetCodeStats,
  matchesKey: (record, key) => record.username.toLowerCase() === key.toLowerCase(),
  fetchLive: fetchLiveLeetCodeStats,
  createFallback: (username) => ({
    ...FALLBACK_LEETCODE_STATS,
    username,
    profileUrl: `https://leetcode.com/u/${username}/`,
  }),
  staleSource: 'cache',
});

/**
 * Returns cached LeetCode statistics with automatic live refresh when expired
 * and automatic fallback to the last valid snapshot if LeetCode is unavailable.
 */
export async function getLeetCodeStats(options?: {
  forceRefresh?: boolean;
}): Promise<LeetCodeStats> {
  return leetcodeCache.getStats(getConfiguredUsername(), options);
}

/**
 * Forces a fresh server-side pull from LeetCode (used by the Vercel Cron handler),
 * validates and persists it cleanly.
 */
export async function refreshLeetCodeStats(): Promise<{
  ok: boolean;
  stats: LeetCodeStats;
  error?: string;
}> {
  return leetcodeCache.refreshStats(getConfiguredUsername());
}
