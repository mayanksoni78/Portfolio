'use client';

import React, { useEffect, useState } from 'react';
import { SiCodeforces } from 'react-icons/si';
import PlatformDashboardCard from '@/components/ui/PlatformDashboardCard';
import { codeforcesConfig } from '@/lib/data';
import { formatCount, formatUtcDateLabel } from '@/lib/format';
import { isValidCodeforcesStats } from '@/lib/codeforces-validation';
import type { CodeforcesStats } from '@/types';

const LOCAL_CACHE_KEY = `codeforces_stats_v2_${codeforcesConfig.username}`;

const INITIAL_FALLBACK_STATS: CodeforcesStats = {
  username: codeforcesConfig.username,
  profileUrl: codeforcesConfig.profileUrl,
  currentRating: 1219,
  peakRating: 1219,
  currentRank: 'Pupil',
  uniqueProblemsSolved: 198,
  fetchedAt: '2026-12-02T12:20:00.000Z',
  source: 'stale',
};

interface CodeforcesStatCardProps {
  onSolvedChange?: (count: number) => void;
}

export default function CodeforcesStatCard({ onSolvedChange }: CodeforcesStatCardProps) {
  const [stats, setStats] = useState<CodeforcesStats>(INITIAL_FALLBACK_STATS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isStale, setIsStale] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      try {
        const response = await fetch('/api/codeforces', {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload: unknown = await response.json();
        if (!isValidCodeforcesStats(payload)) {
          throw new Error('Invalid Codeforces response payload');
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
              if (isValidCodeforcesStats(parsed)) {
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
    ? 'Syncing Codeforces...'
    : isStale
      ? `Cached (stale) · ${formatUtcDateLabel(stats.fetchedAt)}`
      : `Auto-synced · ${formatUtcDateLabel(stats.fetchedAt)}`;

  return (
    <PlatformDashboardCard
      platform="Codeforces"
      username={stats.username}
      profileUrl={stats.profileUrl}
      icon={<SiCodeforces className="w-6 h-6 text-[#3B82F6]" />}
      badgeText={stats.currentRank}
      badgeClassName="bg-blue-500/10 border-blue-400/30 text-blue-400"
      accentBorderHoverClass="hover:border-blue-400/50"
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
