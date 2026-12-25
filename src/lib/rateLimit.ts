/**
 * Sliding-window limiter kept in memory. It is per server instance, so on a host that runs
 * many instances it slows abuse down rather than stopping it; use a shared store there.
 */
export function createRateLimit(limit: number, windowMs: number, maxKeys = 5000) {
  const hits = new Map<string, number[]>();
  /** Seconds until the caller may try again, or 0 when the request is allowed. */
  return (key: string, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) return Math.ceil((recent[0] + windowMs - now) / 1000);
    recent.push(now);
    // Re-inserting keeps the map ordered by last use, so the oldest key is dropped first.
    hits.delete(key);
    hits.set(key, recent);
    if (hits.size > maxKeys) hits.delete(hits.keys().next().value!);
    return 0;
  };
}
