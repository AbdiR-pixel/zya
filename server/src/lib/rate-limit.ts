import type { NextFunction, Request, Response } from 'express';

type Bucket = { tokens: number; updatedAt: number };

/**
 * Seau à jetons : `capacity` appels d'un coup, puis `refillPerMinute` par minute.
 * Mémoire du processus : suffisant pour un seul serveur. À plusieurs instances, passer à Redis.
 */
export class TokenBucket {
  private readonly buckets = new Map<string, Bucket>();

  constructor(
    readonly capacity: number,
    readonly refillPerMinute: number,
    private readonly now: () => number = Date.now,
  ) {}

  take(key: string): { ok: boolean; remaining: number; retryAfterSeconds: number } {
    const now = this.now();
    const bucket = this.buckets.get(key) ?? { tokens: this.capacity, updatedAt: now };
    const refill = ((now - bucket.updatedAt) / 60_000) * this.refillPerMinute;
    bucket.tokens = Math.min(this.capacity, bucket.tokens + refill);
    bucket.updatedAt = now;
    this.buckets.set(key, bucket);
    if (bucket.tokens >= 1) {
      bucket.tokens -= 1;
      return { ok: true, remaining: Math.floor(bucket.tokens), retryAfterSeconds: 0 };
    }
    const missing = 1 - bucket.tokens;
    return { ok: false, remaining: 0, retryAfterSeconds: Math.ceil((missing / this.refillPerMinute) * 60) };
  }

  /** Oublie les seaux inactifs depuis 10 minutes (déjà pleins), pour que la mémoire ne grossisse pas. */
  sweep(): void {
    const now = this.now();
    for (const [key, bucket] of this.buckets) {
      if (now - bucket.updatedAt > 10 * 60_000) this.buckets.delete(key);
    }
  }
}

export function rateLimit(bucket: TokenBucket, keyOf: (req: Request, res: Response) => string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = bucket.take(keyOf(req, res));
    res.setHeader('RateLimit-Limit', String(bucket.capacity));
    res.setHeader('RateLimit-Remaining', String(result.remaining));
    if (result.ok) return next();
    res.setHeader('Retry-After', String(result.retryAfterSeconds));
    res.status(429).json({ error: 'rate_limited', retryAfter: result.retryAfterSeconds });
  };
}

export function clientIp(req: Request): string {
  return req.ip ?? req.socket.remoteAddress ?? 'unknown';
}
