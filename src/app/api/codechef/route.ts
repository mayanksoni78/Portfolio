import { NextResponse } from 'next/server';
import { getCodeChefStats } from '@/lib/codechef';

export const dynamic = 'force-dynamic';

export async function GET(request?: Request) {
  try {
    const searchParams = request ? new URL(request.url).searchParams : null;
    const forceRefresh =
      searchParams?.get('refresh') === '1' || searchParams?.get('refresh') === 'true';
    const stats = await getCodeChefStats({ forceRefresh });
    return NextResponse.json(stats, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('[API /api/codechef] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Unable to retrieve CodeChef statistics at this time.' },
      { status: 500 }
    );
  }
}
