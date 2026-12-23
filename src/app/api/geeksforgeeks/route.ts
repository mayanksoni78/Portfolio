import { NextResponse } from 'next/server';
import { getGeeksforGeeksStats } from '@/lib/geeksforgeeks';

export const dynamic = 'force-dynamic';

export async function GET(request?: Request) {
  try {
    const searchParams = request ? new URL(request.url).searchParams : null;
    const forceRefresh =
      searchParams?.get('refresh') === '1' || searchParams?.get('refresh') === 'true';
    const stats = await getGeeksforGeeksStats({ forceRefresh });
    return NextResponse.json(stats, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('[API /api/geeksforgeeks] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Unable to retrieve GeeksforGeeks statistics at this time.' },
      { status: 500 }
    );
  }
}
