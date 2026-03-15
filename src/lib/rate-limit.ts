/**
 * Simple in-memory rate limiter.
 * In production, replace with @upstash/ratelimit + Redis for distributed deployments.
 */

interface RateLimitEntry {
  count: number
  resetAt: number
}

const store = new Map<string, RateLimitEntry>()

// Periodic cleanup to prevent memory leaks
setInterval(() => {
  const now = Date.now()
  for (const [key, entry] of store) {
    if (now > entry.resetAt) {
      store.delete(key)
    }
  }
}, 60_000)

interface RateLimitConfig {
  /** Maximum requests allowed in the window */
  limit: number
  /** Window duration in seconds */
  windowSeconds: number
}

interface RateLimitResult {
  success: boolean
  remaining: number
  reset: number
}

export function rateLimit(
  identifier: string,
  config: RateLimitConfig
): RateLimitResult {
  const now = Date.now()
  const key = identifier
  const entry = store.get(key)

  if (!entry || now > entry.resetAt) {
    // Fresh window
    store.set(key, { count: 1, resetAt: now + config.windowSeconds * 1000 })
    return { success: true, remaining: config.limit - 1, reset: now + config.windowSeconds * 1000 }
  }

  if (entry.count >= config.limit) {
    return { success: false, remaining: 0, reset: entry.resetAt }
  }

  entry.count++
  return { success: true, remaining: config.limit - entry.count, reset: entry.resetAt }
}

// Pre-configured limiters for different endpoints
export const rateLimiters = {
  login: (ip: string) => rateLimit(`login:${ip}`, { limit: 5, windowSeconds: 60 }),
  search: (ip: string) => rateLimit(`search:${ip}`, { limit: 30, windowSeconds: 60 }),
  api: (ip: string) => rateLimit(`api:${ip}`, { limit: 60, windowSeconds: 60 }),
  checkout: (ip: string) => rateLimit(`checkout:${ip}`, { limit: 10, windowSeconds: 60 }),
}

export function rateLimitResponse(reset: number): Response {
  return Response.json(
    { error: 'Too many requests. Please try again later.' },
    {
      status: 429,
      headers: {
        'Retry-After': Math.ceil((reset - Date.now()) / 1000).toString(),
        'X-RateLimit-Reset': new Date(reset).toISOString(),
      },
    }
  )
}
