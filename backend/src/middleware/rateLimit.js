import { Ratelimit } from "@upstash/ratelimit";
import { isUpstashAvailable, tcpRedis, upstashRedis } from "../lib/redis.js";

const MAX_MEMORY_BUCKETS = 5000;

const RATE_LIMIT_LUA = `
  local count = redis.call("INCR", KEYS[1])
  if count == 1 then
    redis.call("EXPIRE", KEYS[1], tonumber(ARGV[1]))
  end
  local ttl = redis.call("TTL", KEYS[1])
  return { count, ttl }
`;

function consumeMemoryLimit(buckets, key, windowSeconds, now) {
  const existing = buckets.get(key);
  if (!existing || now >= existing.resetAt) {
    if (buckets.size >= MAX_MEMORY_BUCKETS) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey !== undefined) {
        buckets.delete(oldestKey);
      }
    }

    const entry = { count: 1, resetAt: now + windowSeconds * 1000 };
    buckets.set(key, entry);
    return { count: 1, retryAfterSeconds: windowSeconds };
  }

  existing.count += 1;
  const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  return { count: existing.count, retryAfterSeconds };
}

/**
 * Creates a rate limiter using @upstash/ratelimit when Upstash is configured,
 * falling back cleanly to TCP Redis or an in-memory fixed window.
 */
export function createRateLimiter({
  prefix,
  windowSeconds,
  maxRequests,
  message = "Too many requests. Please try again later.",
}) {
  const memoryBuckets = new Map();
  const ephemeralCache = new Map();

  const upstashLimiter = upstashRedis
    ? new Ratelimit({
        redis: upstashRedis,
        limiter: Ratelimit.slidingWindow(maxRequests, `${windowSeconds} s`),
        prefix: `ratelimit:${prefix}`,
        ephemeralCache,
        timeout: 2000,
      })
    : null;

  return async function rateLimitMiddleware(req, res, next) {
    const identifier = req.user?._id?.toString() || req.ip || "anonymous";

    if (upstashLimiter && isUpstashAvailable()) {
      try {
        const { success, limit, remaining, reset, reason } = await upstashLimiter.limit(
          identifier
        );

        if (reason !== "timeout") {
          const retryAfterSeconds = Math.max(1, Math.ceil((reset - Date.now()) / 1000));

          res.setHeader("X-RateLimit-Limit", String(limit));
          res.setHeader("X-RateLimit-Remaining", String(remaining));

          if (!success) {
            res.setHeader("Retry-After", String(retryAfterSeconds));
            return res.status(429).json({ message });
          }

          return next();
        }
      } catch (error) {
        console.error("Upstash rate limit error:", error.message);
      }
    }

    const key = `ratelimit:${prefix}:${identifier}`;
    let count;
    let retryAfterSeconds = windowSeconds;

    if (tcpRedis?.isReady) {
      try {
        const result = await tcpRedis.eval(RATE_LIMIT_LUA, {
          keys: [key],
          arguments: [String(windowSeconds)],
        });
        count = Number(result?.[0]);
        const ttl = Number(result?.[1]);
        retryAfterSeconds = ttl > 0 ? ttl : windowSeconds;
      } catch (error) {
        console.error("Rate limit Redis error:", error.message);
      }
    }

    if (!Number.isFinite(count)) {
      const fallback = consumeMemoryLimit(memoryBuckets, key, windowSeconds, Date.now());
      count = fallback.count;
      retryAfterSeconds = fallback.retryAfterSeconds;
    }

    res.setHeader("X-RateLimit-Limit", String(maxRequests));
    res.setHeader("X-RateLimit-Remaining", String(Math.max(0, maxRequests - count)));

    if (count > maxRequests) {
      res.setHeader("Retry-After", String(retryAfterSeconds));
      return res.status(429).json({ message });
    }

    return next();
  };
}

export const codeExecuteRateLimit = createRateLimiter({
  prefix: "code-execute",
  windowSeconds: 60,
  maxRequests: 20,
  message: "Too many code execution requests. Please wait a minute before running again.",
});

export const sessionJoinRateLimit = createRateLimiter({
  prefix: "session-join",
  windowSeconds: 60,
  maxRequests: 15,
  message: "Too many session join attempts. Please wait a minute and try again.",
});
