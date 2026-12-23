'use client';

import React, { useEffect, useState } from 'react';
import { SiGeeksforgeeks } from 'react-icons/si';
import PlatformDashboardCard from '@/components/ui/PlatformDashboardCard';
import { geeksforGeeksConfig } from '@/lib/data';
import { formatCount, formatUtcDateLabel } from '@/lib/format';
import { isValidGeeksforGeeksStats } from '@/lib/geeksforgeeks-validation';
import type { GeeksforGeeksStats } from '@/types';

const LOCAL_CACHE_KEY = `gfg_stats_v1_${geeksforGeeksConfig.username}`;

const INITIAL_FALLBACK_STATS: GeeksforGeeksStats = {
  username: geeksforGeeksConfig.username,
  profileUrl: geeksforGeeksConfig.profileUrl,
  uniqueProblemsSolved: 281,
  fetchedAt: '2026-12-03T08:00:00.000Z',
  source: 'stale',
};

interface GeeksforGeeksStatCardProps {
  onSolvedChange?: (count: number) => void;
}

export default function GeeksforGeeksStatCard({
  onSolvedChange,
}: GeeksforGeeksStatCardProps) {
  const [stats, setStats] = useState<GeeksforGeeksStats>(INITIAL_FALLBACK_STATS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isStale, setIsStale] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      try {
        const response = await fetch('/api/geeksforgeeks', {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload: unknown = await response.json();
        if (!isValidGeeksforGeeksStats(payload)) {
          throw new Error('Invalid GeeksforGeeks response payload');
        }
        if (!cancelled) {
          setStats(payload);
          setIsStale(payload.source === 'stale');
          try {
            window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(payload));
          } catch {
            // Ignore storage quota errors
          }
        }
      } catch {
        if (!cancelled) {
          try {
            const stored = window.localStorage.getItem(LOCAL_CACHE_KEY);
            if (stored) {
              const parsed: unknown = JSON.parse(stored);
              if (isValidGeeksforGeeksStats(parsed)) {
                setStats({ ...parsed, source: 'stale' });
              }
            }
          } catch {
            // Ignore storage access failures
          }
          setIsStale(true);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadStats();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    onSolvedChange?.(stats.uniqueProblemsSolved);
  }, [stats.uniqueProblemsSolved, onSolvedChange]);

  const statusText = isLoading
    ? 'Syncing GeeksforGeeks...'
    : isStale
      ? `Cached (stale) · ${formatUtcDateLabel(stats.fetchedAt)}`
      : `Auto-synced · ${formatUtcDateLabel(stats.fetchedAt)}`;

  return (
    <PlatformDashboardCard
      platform="GeeksforGeeks"
      username={stats.username}
      profileUrl={stats.profileUrl}
      icon={<SiGeeksforgeeks className="w-6 h-6 text-emerald-400" />}
      accentBorderHoverClass="hover:border-emerald-400/50"
      primaryLabel="Problems Solved"
      primaryValue={formatCount(stats.uniqueProblemsSolved)}
      metrics={[
        {
          label: 'Total Unique Solved',
          value: formatCount(stats.uniqueProblemsSolved),
        },
      ]}
      statusText={statusText}
      isStale={isStale}
      isSyncing={isLoading}
    />
  );
}
