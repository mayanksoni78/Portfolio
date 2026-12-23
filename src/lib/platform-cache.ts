import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const DEFAULT_TTL_SECONDS = 300; // 5 minutes

function getStatsCacheTtlMs(): number {
  const raw = process.env.STATS_CACHE_TTL_SECONDS;
  if (raw) {
    const parsed = Number.parseInt(raw, 10);
    if (Number.isFinite(parsed) && parsed > 0) {
      return parsed * 1000;
    }
  }
  return DEFAULT_TTL_SECONDS * 1000;
}

export interface PlatformStatsRecord {
  fetchedAt: string;
  source: string;
}

export interface PlatformStatsCacheConfig<T extends PlatformStatsRecord> {
  label: string;
  filePrefix: string;
  isValid: (data: unknown) => data is T;
  matchesKey: (record: T, key: string) => boolean;
  fetchLive: (key: string) => Promise<T>;
  createFallback: (key: string) => T;
  staleSource: T['source'];
}

/**
 * Shared server-side TTL + last-known-good cache with in-flight request deduplication.
 * Ensures expired snapshots fetch fresh live data synchronously (no stale-while-revalidate lag)
 * while preserving the last valid cached values on upstream errors.
 */
export function createPlatformStatsCache<T extends PlatformStatsRecord>(
  config: PlatformStatsCacheConfig<T>
) {
  const memoryCache = new Map<string, T>();
  const inflight = new Map<string, Promise<T>>();

  function normalizeKey(key: string): string {
    return key.trim().toLowerCase();
  }

  function getCacheFilePath(key: string): string {
    const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '');
    return path.join(os.tmpdir(), `${config.filePrefix}-${safeKey}.json`);
  }

  async function readLastKnownGood(key: string): Promise<T | null> {
    const normKey = normalizeKey(key);
    const inMemory = memoryCache.get(normKey);
    if (inMemory && config.matchesKey(inMemory, key)) {
      return inMemory;
    }

    try {
      const raw = await fs.readFile(getCacheFilePath(key), 'utf-8');
      const parsed: unknown = JSON.parse(raw);
      if (config.isValid(parsed) && config.matchesKey(parsed, key)) {
        memoryCache.set(normKey, parsed);
        return parsed;
      }
    } catch {
      // Cache file may not exist yet on cold start
    }

    return null;
  }

  async function persistLastKnownGood(key: string, stats: T): Promise<void> {
    memoryCache.set(normalizeKey(key), stats);
    try {
      await fs.writeFile(getCacheFilePath(key), JSON.stringify(stats), 'utf-8');
    } catch {
      // Non-fatal on read-only filesystems
    }
  }

  function isFresh(record: T): boolean {
    if (record.source !== 'live') return false;
    const parsedTime = Date.parse(record.fetchedAt);
    if (Number.isNaN(parsedTime)) return false;
    return Date.now() - parsedTime < getStatsCacheTtlMs();
  }

  async function runLiveFetch(key: string): Promise<T> {
    const normKey = normalizeKey(key);
    const existing = inflight.get(normKey);
    if (existing) {
      return existing;
    }

    const promise = (async () => {
      const live = await config.fetchLive(key);
      if (!config.isValid(live)) {
        throw new Error(`Fetched ${config.label} payload failed validation`);
      }
      await persistLastKnownGood(key, live);
      return live;
    })();

    inflight.set(normKey, promise);
    try {
      return await promise;
    } finally {
      inflight.delete(normKey);
    }
  }

  async function getStats(key: string, options?: { forceRefresh?: boolean }): Promise<T> {
    const cached = await readLastKnownGood(key);
    if (!options?.forceRefresh && cached && isFresh(cached)) {
      return cached;
    }

    try {
      return await runLiveFetch(key);
    } catch (error) {
      console.error(`[${config.label}] Live fetch failed, preserving last valid cache:`, error);
      if (cached) {
        return { ...cached, source: config.staleSource };
      }
      return config.createFallback(key);
    }
  }

  async function refreshStats(
    key: string
  ): Promise<{ ok: boolean; stats: T; error?: string }> {
    try {
      const fresh = await runLiveFetch(key);
      return { ok: true, stats: fresh };
    } catch (error) {
      const message = error instanceof Error ? error.message : `Unknown ${config.label} error`;
      console.error(`[${config.label} Cron] Refresh failed:`, message);
      const cached = await readLastKnownGood(key);
      return {
        ok: false,
        stats: cached
          ? { ...cached, source: config.staleSource }
          : config.createFallback(key),
        error: message,
      };
    }
  }

  return {
    getStats,
    refreshStats,
    persistLastKnownGood,
    readLastKnownGood,
  };
}
