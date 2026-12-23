'use client';

import React, { useEffect, useState } from 'react';
import { SiCodechef } from 'react-icons/si';
import PlatformDashboardCard from '@/components/ui/PlatformDashboardCard';
import { codechefConfig } from '@/lib/data';
import { formatCount, formatUtcDateLabel } from '@/lib/format';
import { isValidCodeChefStats } from '@/lib/codechef-validation';
import type { CodeChefStats } from '@/types';

const LOCAL_CACHE_KEY = `codechef_stats_v1_${codechefConfig.username}`;

const INITIAL_FALLBACK_STATS: CodeChefStats = {
  username: codechefConfig.username,
  profileUrl: codechefConfig.profileUrl,
  currentRating: 1530,
  peakRating: 1530,
  starRating: '2-Star',
  uniqueProblemsSolved: 103,
  fetchedAt: '2026-12-02T12:20:00.000Z',
  source: 'stale',
};

interface CodeChefStatCardProps {
  onSolvedChange?: (count: number) => void;
}

export default function CodeChefStatCard({ onSolvedChange }: CodeChefStatCardProps) {
  const [stats, setStats] = useState<CodeChefStats>(INITIAL_FALLBACK_STATS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isStale, setIsStale] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      try {
        const response = await fetch('/api/codechef', {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload: unknown = await response.json();
        if (!isValidCodeChefStats(payload)) {
          throw new Error('Invalid CodeChef response payload');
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
              if (isValidCodeChefStats(parsed)) {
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
    ? 'Syncing CodeChef...'
    : isStale
      ? `Cached (stale) · ${formatUtcDateLabel(stats.fetchedAt)}`
      : `Auto-synced · ${formatUtcDateLabel(stats.fetchedAt)}`;

  return (
    <PlatformDashboardCard
      platform="CodeChef"
      username={stats.username}
      profileUrl={stats.profileUrl}
      icon={<SiCodechef className="w-6 h-6 text-orange-400" />}
      badgeText={stats.starRating}
      badgeClassName="bg-orange-500/10 border-orange-400/30 text-orange-400"
      accentBorderHoverClass="hover:border-orange-400/50"
      primaryLabel="Current Rating"
      primaryValue={stats.currentRating !== null ? stats.currentRating.toString() : 'Unrated'}
      metrics={[
        {
          label: 'Peak Rating',
          value: stats.peakRating !== null ? stats.peakRating.toString() : '—',
        },
        {
          label: 'Problems Solved',
          value: formatCount(stats.uniqueProblemsSolved),
        },
      ]}
      statusText={statusText}
      isStale={isStale}
      isSyncing={isLoading}
    />
  );
}
