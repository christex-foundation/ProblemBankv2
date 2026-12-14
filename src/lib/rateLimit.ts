export interface RateLimitOptions {
  /** Logical bucket namespace, e.g. 'suggestions' or 'report-subscriptions'. */
  scope: string;
  /** Maximum number of requests allowed within `windowMs` per client IP. */
  limit: number;
  /** Fixed window duration in milliseconds. */
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
}

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const MAX_MEMORY_BUCKETS = 5000;
const MEMORY_SWEEP_INTERVAL_MS = 60_000;
const UPSTASH_TIMEOUT_MS = 2_000;

const RATE_LIMIT_LUA = [
  "local current = redis.call('INCR', KEYS[1])",
  "if current == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end",
  "local pttl = redis.call('PTTL', KEYS[1])",
  "if pttl < 0 then redis.call('PEXPIRE', KEYS[1], ARGV[1]); pttl = tonumber(ARGV[1]) end",
  'return {current, pttl}',
].join('\n');

const GLOBAL_STORE_KEY = Symbol.for('problembank.rateLimitStore');

interface GlobalRateLimitStore {
  buckets: Map<string, MemoryBucket>;
  nextSweepAt: number;
}

function getMemoryStore(): GlobalRateLimitStore {
  const g = globalThis as Record<symbol, GlobalRateLimitStore | undefined>;
  if (!g[GLOBAL_STORE_KEY]) {
    g[GLOBAL_STORE_KEY] = {
      buckets: new Map<string, MemoryBucket>(),
      nextSweepAt: Date.now() + MEMORY_SWEEP_INTERVAL_MS,
    };
  }
  return g[GLOBAL_STORE_KEY];
}

function normalizeIpCandidate(raw: string | null): string | null {
  if (!raw) return null;
  const first = raw.split(',')[0]?.trim();
  if (!first) return null;

  // Handle bracketed IPv6 like "[2001:db8::1]:443" or IPv4 with port "203.0.113.5:12345".
  let candidate = first;
  if (candidate.startsWith('[')) {
    const closeBracket = candidate.indexOf(']');
    if (closeBracket === -1) return null;
    candidate = candidate.slice(1, closeBracket);
  } else if (/^\d{1,3}(?:\.\d{1,3}){3}:\d+$/.test(candidate)) {
    candidate = candidate.slice(0, candidate.lastIndexOf(':'));
  }

  if (!/^[0-9a-fA-F:.]{2,64}$/.test(candidate)) {
    return null;
  }
  return candidate.toLowerCase();
}

/**
 * Resolve the client IP address using platform-injected proxy headers first
 * (Vercel / Cloudflare / reverse-proxy real IP) before falling back to
 * `x-forwarded-for`. Never trusts malformed or unbounded header values.
 */
export function getClientIp(request: Request): string {
  const candidates = [
    request.headers.get('x-vercel-forwarded-for'),
    request.headers.get('cf-connecting-ip'),
    request.headers.get('x-real-ip'),
    request.headers.get('x-forwarded-for'),
  ];
  for (const raw of candidates) {
    const normalized = normalizeIpCandidate(raw);
    if (normalized) return normalized;
  }
  return 'unknown';
}

function buildResult(
  count: number,
  limit: number,
  resetAt: number,
  now: number,
): RateLimitResult {
  const allowed = count <= limit;
  const remaining = Math.max(0, limit - count);
  const retryAfterSeconds = allowed
    ? 0
    : Math.max(1, Math.ceil((resetAt - now) / 1000));
  return {
    allowed,
    limit,
    remaining,
    resetAt,
    retryAfterSeconds,
  };
}

function checkInMemoryRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const store = getMemoryStore();
  const now = Date.now();

  if (now >= store.nextSweepAt) {
    for (const [bucketKey, bucket] of store.buckets) {
      if (bucket.resetAt <= now) {
        store.buckets.delete(bucketKey);
      }
    }
    store.nextSweepAt = now + MEMORY_SWEEP_INTERVAL_MS;
  }

  const existing = store.buckets.get(key);
  if (existing && existing.resetAt > now) {
    existing.count += 1;
    return buildResult(existing.count, limit, existing.resetAt, now);
  }

  if (existing) {
    store.buckets.delete(key);
  }

  if (store.buckets.size >= MAX_MEMORY_BUCKETS) {
    for (const [bucketKey, bucket] of store.buckets) {
      if (bucket.resetAt <= now) {
        store.buckets.delete(bucketKey);
      }
    }
    while (store.buckets.size >= MAX_MEMORY_BUCKETS) {
      const oldestKey = store.buckets.keys().next().value;
      if (oldestKey === undefined) break;
      store.buckets.delete(oldestKey);
    }
  }

  const resetAt = now + windowMs;
  store.buckets.set(key, { count: 1, resetAt });
  return buildResult(1, limit, resetAt, now);
}

async function checkUpstashRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  restUrl: string,
  restToken: string,
): Promise<RateLimitResult | null> {
  if (!restUrl.startsWith('https://')) {
    console.error('[rate-limit] Ignoring non-HTTPS UPSTASH_REDIS_REST_URL');
    return null;
  }

  try {
    const response = await fetch(restUrl, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(UPSTASH_TIMEOUT_MS),
      headers: {
        Authorization: `Bearer ${restToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(['EVAL', RATE_LIMIT_LUA, '1', key, String(windowMs)]),
    });

    if (!response.ok) {
      console.error('[rate-limit] Distributed store returned non-OK status', {
        status: response.status,
      });
      return null;
    }

    const payload: unknown = await response.json();
    if (
      !payload ||
      typeof payload !== 'object' ||
      !('result' in payload) ||
      !Array.isArray((payload as { result: unknown }).result)
    ) {
      console.error('[rate-limit] Distributed store returned unexpected payload');
      return null;
    }

    const [rawCount, rawPttl] = (payload as { result: unknown[] }).result;
    const count = Number(rawCount);
    const pttl = Number(rawPttl);
    if (!Number.isFinite(count) || count < 1 || !Number.isFinite(pttl) || pttl < 0) {
      console.error('[rate-limit] Distributed store returned invalid counters');
      return null;
    }

    const now = Date.now();
    const resetAt = now + (pttl > 0 ? pttl : windowMs);
    return buildResult(count, limit, resetAt, now);
  } catch (err) {
    console.error('[rate-limit] Distributed store request failed, using in-memory fallback', {
      name: err instanceof Error ? err.name : 'UnknownError',
    });
    return null;
  }
}

/**
 * Enforce a per-IP fixed-window rate limit.
 *
 * Uses Upstash Redis REST when `UPSTASH_REDIS_REST_URL` and
 * `UPSTASH_REDIS_REST_TOKEN` are configured (shared across serverless
 * instances), and falls back to a bounded in-memory limiter otherwise.
 */
export async function checkRateLimit(
  request: Request,
  options: RateLimitOptions,
): Promise<RateLimitResult> {
  const ip = getClientIp(request);
  const key = `pb:rl:${options.scope}:${ip}`;

  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (upstashUrl && upstashToken) {
    const distributed = await checkUpstashRateLimit(
      key,
      options.limit,
      options.windowMs,
      upstashUrl,
      upstashToken,
    );
    if (distributed) return distributed;
  }

  return checkInMemoryRateLimit(key, options.limit, options.windowMs);
}

/**
 * Build standard rate-limit response headers (including `Retry-After` when
 * blocked) plus `Cache-Control: no-store`.
 */
export function rateLimitHeaders(result: RateLimitResult): Record<string, string> {
  const headers: Record<string, string> = {
    'Cache-Control': 'no-store',
    'X-RateLimit-Limit': String(result.limit),
    'X-RateLimit-Remaining': String(result.remaining),
    'X-RateLimit-Reset': String(Math.ceil(result.resetAt / 1000)),
  };
  if (!result.allowed) {
    headers['Retry-After'] = String(result.retryAfterSeconds);
  }
  return headers;
}
