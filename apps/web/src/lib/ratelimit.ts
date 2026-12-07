/**
 * Rate limit using Upstash Redis + Ratelimit.
 * Use on /api/rsvp and /api/checkout to prevent abuse.
 */
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;

/**
 * RSVP submission limit: 5 per minute per IP.
 */
export const rsvpLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, '1 m'),
      analytics: true,
      prefix: 'akarasa:rsvp',
    })
  : null;

/**
 * Checkout creation limit: 10 per hour per user.
 */
export const checkoutLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, '1 h'),
      analytics: true,
      prefix: 'akarasa:checkout',
    })
  : null;

/**
 * General API limit: 60 per minute per IP.
 */
export const apiLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(60, '1 m'),
      analytics: true,
      prefix: 'akarasa:api',
    })
  : null;

export async function checkRateLimit(
  limiter: Ratelimit | null,
  identifier: string,
): Promise<{ success: boolean; limit: number; remaining: number }> {
  if (!limiter) {
    // No Redis configured — allow all in dev
    return { success: true, limit: 0, remaining: 0 };
  }
  const result = await limiter.limit(identifier);
  return {
    success: result.success,
    limit: result.limit,
    remaining: result.remaining,
  };
}
