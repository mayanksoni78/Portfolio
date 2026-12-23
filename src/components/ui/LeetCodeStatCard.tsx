'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/lib/animations';
import { SiLeetcode } from 'react-icons/si';
import { ExternalLink, RefreshCw } from 'lucide-react';
import { leetcodeConfig } from '@/lib/data';
import { formatCount, formatUtcDateLabel } from '@/lib/format';
import { isValidLeetCodeStats } from '@/lib/leetcode-validation';
import type { LeetCodeStats } from '@/types';

const LOCAL_CACHE_KEY = `leetcode_stats_cache_${leetcodeConfig.username}`;

const INITIAL_FALLBACK_STATS: LeetCodeStats = {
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

interface LeetCodeStatCardProps {
  onSolvedChange?: (count: number) => void;
}

export default function LeetCodeStatCard({ onSolvedChange }: LeetCodeStatCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stats, setStats] = useState<LeetCodeStats>(INITIAL_FALLBACK_STATS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    async function loadStats() {
      try {
        const response = await fetch('/api/leetcode', {
          method: 'GET',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload: unknown = await response.json();
        if (!isValidLeetCodeStats(payload)) {
          throw new Error('Invalid LeetCode response payload');
        }
        if (!cancelled) {
          setStats(payload);
          setHasError(payload.source === 'fallback');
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
              if (isValidLeetCodeStats(parsed)) {
                setStats({ ...parsed, source: 'cache' });
              }
            }
          } catch {
            // Ignore storage access failures
          }
          setHasError(true);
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
    onSolvedChange?.(stats.acceptedProblems.total);
  }, [stats.acceptedProblems.total, onSolvedChange]);

  const { acceptedProblems } = stats;
  const totalSolved = Math.max(acceptedProblems.total, 1);
  const easyPct = (acceptedProblems.easy / totalSolved) * 100;
  const mediumPct = (acceptedProblems.medium / totalSolved) * 100;
  const hardPct = (acceptedProblems.hard / totalSolved) * 100;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.48, ease: MOTION_EASE }}
      className="w-full"
    >
      <a
        href={stats.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`LeetCode profile (${stats.username})`}
        className="block w-full group"
      >
        <div
          className="p-4 sm:p-6 lg:p-7 bg-[var(--color-card)] border border-[var(--color-border)] hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)] hover:shadow-[var(--color-shadow-subtle)] transition-all duration-300 rounded-2xl cursor-pointer"
        >
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--color-border-subtle)]">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl border border-[var(--color-border)] bg-[var(--color-card-elevated)] flex items-center justify-center shrink-0">
                <SiLeetcode className="w-6 h-6 text-[#FFA116]" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl sm:text-2xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] tracking-wide">
                    LeetCode
                  </h3>
                  <span className="text-xs font-mono text-[var(--color-text-tertiary)]">
                    @{stats.username}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {isLoading ? (
                    <span className="inline-flex items-center gap-1.5">
                      <RefreshCw className="w-3 h-3 animate-spin text-[var(--color-accent)]" />
                      Syncing profile statistics...
                    </span>
                  ) : hasError ? (
                    `Showing cached snapshot (${formatUtcDateLabel(stats.fetchedAt)})`
                  ) : (
                    `Auto-synced · Updated ${formatUtcDateLabel(stats.fetchedAt)}`
                  )}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--color-card-secondary)] border border-[var(--color-border)] text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)] group-hover:border-[var(--color-border-hover)] transition-colors">
              <span>View Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Main Grid: Solved Breakdown + Contest & Submission Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-center">
            {/* Left: Accepted Problems & Easy/Medium/Hard */}
            <div className="lg:col-span-6 flex flex-col gap-4 text-left">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider font-mono text-[var(--color-text-tertiary)]">
                    Accepted Problems Solved
                  </div>
                  <div
                    className={`text-3xl sm:text-4xl font-bold text-[var(--color-heading)] mt-1 transition-opacity ${
                      isLoading ? 'opacity-70' : 'opacity-100'
                    }`}
                  >
                    {formatCount(acceptedProblems.total)}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs uppercase tracking-wider font-mono text-[var(--color-text-tertiary)]">
                    Global Problem Rank
                  </div>
                  <div className="text-lg sm:text-xl font-semibold text-[var(--color-heading)] mt-1">
                    {stats.profileRanking ? `#${formatCount(stats.profileRanking)}` : '—'}
                  </div>
                </div>
              </div>

              {/* Proportional Difficulty Bar */}
              <div className="w-full h-2.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden flex border border-[var(--color-border-subtle)]">
                <div
                  className="h-full bg-emerald-400/90 transition-all duration-500"
                  style={{ width: `${easyPct}%` }}
                  title={`Easy: ${acceptedProblems.easy}`}
                />
                <div
                  className="h-full bg-amber-400/90 transition-all duration-500"
                  style={{ width: `${mediumPct}%` }}
                  title={`Medium: ${acceptedProblems.medium}`}
                />
                <div
                  className="h-full bg-rose-400/90 transition-all duration-500"
                  style={{ width: `${hardPct}%` }}
                  title={`Hard: ${acceptedProblems.hard}`}
                />
              </div>

              {/* Difficulty Breakdown Pills */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)] px-3 py-2.5 text-center">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">
                    Easy
                  </div>
                  <div className="text-lg font-bold text-[var(--color-heading)] mt-0.5">
                    {acceptedProblems.easy}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)] px-3 py-2.5 text-center">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                    Medium
                  </div>
                  <div className="text-lg font-bold text-[var(--color-heading)] mt-0.5">
                    {acceptedProblems.medium}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)] px-3 py-2.5 text-center">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-rose-400">
                    Hard
                  </div>
                  <div className="text-lg font-bold text-[var(--color-heading)] mt-0.5">
                    {acceptedProblems.hard}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contest Rating, Global Rank, Contests, Submissions */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-3 text-left">
              <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)] p-3.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-tertiary)]">
                  Contest Rating
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-2xl font-bold text-[var(--color-heading)]">
                    {stats.contestRating ?? '—'}
                  </span>
                  {stats.peakContestRating &&
                    stats.contestRating &&
                    stats.peakContestRating > stats.contestRating && (
                      <span className="text-xs text-[var(--color-accent)] font-medium">
                        Peak {stats.peakContestRating}
                      </span>
                    )}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)] p-3.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-tertiary)]">
                  Contest Global Rank
                </div>
                <div className="flex items-baseline gap-2 mt-1 flex-wrap">
                  <span className="text-xl sm:text-2xl font-bold text-[var(--color-heading)]">
                    {stats.contestGlobalRanking
                      ? `#${formatCount(stats.contestGlobalRanking)}`
                      : '—'}
                  </span>
                  {stats.topPercentage !== null && (
                    <span className="text-xs text-[var(--color-accent)] font-medium">
                      Top {stats.topPercentage}%
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)] p-3.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-tertiary)]">
                  Contests Attended
                </div>
                <div className="text-2xl font-bold text-[var(--color-heading)] mt-1">
                  {stats.contestsAttended ?? '—'}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)] p-3.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-tertiary)]">
                  Total Submissions
                </div>
                <div className="flex items-baseline gap-2 mt-1 flex-wrap">
                  <span className="text-2xl font-bold text-[var(--color-heading)]">
                    {formatCount(stats.totalSubmissions)}
                  </span>
                  <span className="text-[11px] text-[var(--color-text-secondary)]">
                    ({stats.uniqueAttemptedProblems} attempted)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </a>
    </motion.div>
  );
}
