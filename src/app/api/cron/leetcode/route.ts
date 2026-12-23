import { NextResponse } from 'next/server';
import { refreshLeetCodeStats } from '@/lib/leetcode';
import { refreshCodeforcesStats } from '@/lib/codeforces';
import { refreshCodeChefStats } from '@/lib/codechef';
import { refreshGeeksforGeeksStats } from '@/lib/geeksforgeeks';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  const [leetcodeResult, codeforcesResult, codechefResult, gfgResult] = await Promise.all([
    refreshLeetCodeStats(),
    refreshCodeforcesStats(),
    refreshCodeChefStats(),
    refreshGeeksforGeeksStats(),
  ]);

  const anyOk =
    leetcodeResult.ok || codeforcesResult.ok || codechefResult.ok || gfgResult.ok;

  if (!anyOk) {
    return NextResponse.json(
      {
        ok: false,
        leetcode: { ok: false, error: leetcodeResult.error, stats: leetcodeResult.stats },
        codeforces: { ok: false, error: codeforcesResult.error, stats: codeforcesResult.stats },
        codechef: { ok: false, error: codechefResult.error, stats: codechefResult.stats },
        geeksforgeeks: { ok: false, error: gfgResult.error, stats: gfgResult.stats },
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    refreshedAt: new Date().toISOString(),
    leetcode: {
      ok: leetcodeResult.ok,
      source: leetcodeResult.stats.source,
      acceptedProblems: leetcodeResult.stats.acceptedProblems,
      contestRating: leetcodeResult.stats.contestRating,
    },
    codeforces: {
      ok: codeforcesResult.ok,
      source: codeforcesResult.stats.source,
      currentRating: codeforcesResult.stats.currentRating,
      peakRating: codeforcesResult.stats.peakRating,
      uniqueProblemsSolved: codeforcesResult.stats.uniqueProblemsSolved,
    },
    codechef: {
      ok: codechefResult.ok,
      source: codechefResult.stats.source,
      currentRating: codechefResult.stats.currentRating,
      peakRating: codechefResult.stats.peakRating,
      uniqueProblemsSolved: codechefResult.stats.uniqueProblemsSolved,
    },
    geeksforgeeks: {
      ok: gfgResult.ok,
      source: gfgResult.stats.source,
      uniqueProblemsSolved: gfgResult.stats.uniqueProblemsSolved,
    },
  });
}
