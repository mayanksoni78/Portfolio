'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/lib/animations';
import { ExternalLink, RefreshCw } from 'lucide-react';

export interface PlatformMetricTile {
  label: string;
  value: string;
}

interface PlatformDashboardCardProps {
  platform: string;
  username: string;
  profileUrl: string;
  icon: React.ReactNode;
  badgeText?: string | null;
  badgeClassName?: string;
  accentBorderHoverClass?: string;
  primaryLabel: string;
  primaryValue: string;
  metrics?: PlatformMetricTile[];
  statusText: string;
  isStale?: boolean;
  isSyncing?: boolean;
}

export default function PlatformDashboardCard({
  platform,
  username,
  profileUrl,
  icon,
  badgeText,
  badgeClassName = 'bg-[var(--color-accent)]/10 border-[var(--color-accent)]/30 text-[var(--color-accent)]',
  accentBorderHoverClass = 'hover:border-[var(--color-border-hover)]',
  primaryLabel,
  primaryValue,
  metrics = [],
  statusText,
  isStale = false,
  isSyncing = false,
}: PlatformDashboardCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.48, ease: MOTION_EASE }}
      className="h-full"
    >
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${platform} profile (${username})`}
        className="block w-full h-full group"
      >
        <div
          className={`h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-4 sm:gap-5 transition-all duration-300 hover:bg-[var(--color-card-hover)] hover:shadow-[var(--color-shadow-subtle)] cursor-pointer ${accentBorderHoverClass}`}
        >
          {/* Header: Logo + Platform/Handle + Rank/Star Badge */}
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--color-border-subtle)]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl border border-[var(--color-border)] bg-[var(--color-card-elevated)] flex items-center justify-center shrink-0">
                {icon}
              </div>
              <div className="flex flex-col text-left min-w-0">
                <h4 className="text-lg sm:text-xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] tracking-wide truncate">
                  {platform}
                </h4>
                <span className="text-xs font-mono text-[var(--color-text-tertiary)] truncate">
                  {`@${username}`}
                </span>
              </div>
            </div>

            {badgeText && (
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border shrink-0 ${badgeClassName}`}
              >
                {badgeText}
              </span>
            )}
          </div>

          {/* Primary Statistic */}
          <div className="flex flex-col text-left">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-tertiary)]">
              {primaryLabel}
            </div>
            <div
              className={`text-3xl sm:text-4xl font-bold text-[var(--color-heading)] tracking-tight mt-1 transition-opacity ${
                isSyncing ? 'opacity-70' : 'opacity-100'
              }`}
            >
              {primaryValue}
            </div>
          </div>

          {/* Secondary Metric Tiles (strictly Peak Rating & Unique Problems Solved where applicable) */}
          {metrics.length > 0 && (
            <div
              className={`grid gap-2.5 text-left ${
                metrics.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
              }`}
            >
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)] px-3 py-2.5 min-w-0"
                >
                  <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-tertiary)] truncate">
                    {metric.label}
                  </div>
                  <div className="text-base sm:text-lg font-semibold text-[var(--color-heading)] mt-0.5 truncate">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer: Last Sync / Stale Indicator + Profile Link */}
          <div className="pt-3 border-t border-[var(--color-border-subtle)] flex items-center justify-between gap-2 text-xs">
            <span
              className={`truncate inline-flex items-center gap-1.5 ${
                isStale ? 'text-amber-400/90' : 'text-[var(--color-text-secondary)]'
              }`}
            >
              {isSyncing && (
                <RefreshCw className="w-3 h-3 animate-spin text-[var(--color-accent)] shrink-0" />
              )}
              <span className="truncate">{statusText}</span>
            </span>

            <span className="inline-flex items-center gap-1 font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)] transition-colors shrink-0">
              <span>Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </a>
    </motion.div>
  );
}
