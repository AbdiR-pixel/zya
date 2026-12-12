import { createHash } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import Anthropic from '@anthropic-ai/sdk';
import { fromNodeHeaders, toNodeHandler } from 'better-auth/node';
import express, { type NextFunction, type Request, type Response } from 'express';
import { z } from 'zod';
import { AiEmptyError, AiRefusedError, type AiClient } from './ai/claude.ts';
import { AiService, QuotaExceededError } from './ai/service.ts';
import type { Auth } from './auth.ts';
import { clientIp, rateLimit, TokenBucket } from './lib/rate-limit.ts';

export type AppDeps = {
  db: DatabaseSync;
  auth: Auth;
  ai: AiClient | null;
  model: string;
  aiDailyLimit: number;
  now?: () => number;
  /** Appels par adresse IP : rafale et rythme par minute. */
  ipLimit?: { burst: number; perMinute: number };
  log?: (line: string) => void;
};

type SessionUser = { id: string; email: string; name: string };

const MAX_BACKUP_BYTES = 5 * 1024 * 1024;
const SLOW_MS = 200;

const CardsBody = z.object({
  text: z.string().trim().min(200, 'text_too_short').max(120_000, 'text_too_long'),
  language: z.enum(['fr', 'en']),
  count: z.number().int().min(1).max(30).default(20),
});
const ExplainBody = z.object({
  question: z.string().trim().min(1).max(2000),
  answer: z.string().trim().min(1).max(4000),
  language: z.enum(['fr', 'en']),
});
const BackupBody = z.object({ backup: z.record(z.string(), z.unknown()) });

/** Mesure chaque requête, l'annonce dans `Server-Timing` et signale celles qui dépassent 200 ms. */
function timing(log: (line: string) => void) {
  return (req: Request, res: Response, next: NextFunction) => {
    const start = performance.now();
    const writeHead = res.writeHead;
    res.writeHead = function patched(this: Response, ...args: unknown[]) {
      const duration = performance.now() - start;
      if (!res.headersSent) res.setHeader('Server-Timing', `app;dur=${duration.toFixed(1)}`);
      if (duration > SLOW_MS && !req.path.startsWith('/v1/ai')) {
        log(`lent: ${req.method} ${req.path} ${duration.toFixed(0)} ms`);
      }
      return (writeHead as (...a: unknown[]) => Response).apply(this, args);
    } as typeof res.writeHead;
    next();
  };
}

function etagOf(data: string): string {
  return `"${createHash('sha256').update(data).digest('base64url').slice(0, 27)}"`;
}

export function createApp(deps: AppDeps) {
  const { db, auth } = deps;
  const now = deps.now ?? Date.now;
  const log = deps.log ?? ((line: string) => console.warn(line));
  const aiService = deps.ai ? new AiService(db, deps.ai, deps.model, deps.aiDailyLimit, now) : null;

  const perIp = new TokenBucket(deps.ipLimit?.burst ?? 120, deps.ipLimit?.perMinute ?? 300, now);
  const aiPerUser = new TokenBucket(6, 6, now);
  const backupPerUser = new TokenBucket(10, 10, now);
  const sweeper = setInterval(() => [perIp, aiPerUser, backupPerUser].forEach((b) => b.sweep()), 60_000);
  sweeper.unref();

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(timing(log));
  app.use(rateLimit(perIp, (req) => clientIp(req)));

  // Better Auth lit lui-même le corps de la requête : à monter avant express.json().
  app.all('/api/auth/{*any}', toNodeHandler(auth));

  app.use(express.json({ limit: '6mb' }));

  app.get('/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, ai: aiService !== null });
  });

  const requireUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const session = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
      if (!session) {
        res.status(401).json({ error: 'unauthorized' });
        return;
      }
      res.locals.user = session.user satisfies SessionUser;
      next();
    } catch (error) {
      next(error);
    }
  };
  const userKey = (_req: Request, res: Response) => (res.locals.user as SessionUser).id;

  app.get('/v1/me', requireUser, (_req, res) => {
    const user = res.locals.user as SessionUser;
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      user: { id: user.id, email: user.email, name: user.name },
      ai: aiService ? { enabled: true, ...aiService.usage(user.id) } : { enabled: false, used: 0, limit: 0 },
    });
  });

  const requireAi = (_req: Request, res: Response, next: NextFunction) => {
    if (aiService) return next();
    res.status(503).json({ error: 'ai_unavailable' });
  };

  app.post('/v1/ai/cards', requireUser, requireAi, rateLimit(aiPerUser, userKey), async (req, res, next) => {
    try {
      const body = CardsBody.parse(req.body);
      const user = res.locals.user as SessionUser;
      res.json(await aiService!.cards(user.id, body));
    } catch (error) {
      next(error);
    }
  });

  app.post('/v1/ai/explain', requireUser, requireAi, rateLimit(aiPerUser, userKey), async (req, res, next) => {
    try {
      const body = ExplainBody.parse(req.body);
      const user = res.locals.user as SessionUser;
      res.json(await aiService!.explain(user.id, body));
    } catch (error) {
      next(error);
    }
  });

  app.get('/v1/backup', requireUser, (req, res) => {
    const user = res.locals.user as SessionUser;
    const row = db.prepare('SELECT data, etag, updated_at FROM backups WHERE user_id = ?').get(user.id) as
      | { data: string; etag: string; updated_at: number }
      | undefined;
    res.setHeader('Cache-Control', 'private, no-cache');
    if (!row) {
      res.status(404).json({ error: 'no_backup' });
      return;
    }
    res.setHeader('ETag', row.etag);
    if (req.headers['if-none-match'] === row.etag) {
      res.status(304).end();
      return;
    }
    res.type('application/json').send(`{"updatedAt":${row.updated_at},"backup":${row.data}}`);
  });

  app.put('/v1/backup', requireUser, rateLimit(backupPerUser, userKey), (req, res, next) => {
    try {
      const { backup } = BackupBody.parse(req.body);
      const user = res.locals.user as SessionUser;
      const data = JSON.stringify(backup);
      const size = Buffer.byteLength(data);
      if (size > MAX_BACKUP_BYTES) {
        res.status(413).json({ error: 'backup_too_large' });
        return;
      }
      const etag = etagOf(data);
      const updatedAt = now();
      db.prepare(
        `INSERT INTO backups (user_id, data, etag, size, updated_at) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT (user_id) DO UPDATE SET data = excluded.data, etag = excluded.etag,
           size = excluded.size, updated_at = excluded.updated_at`,
      ).run(user.id, data, etag, size, updatedAt);
      res.setHeader('ETag', etag);
      res.json({ etag, updatedAt, size });
    } catch (error) {
      next(error);
    }
  });

  app.use((_req, res) => {
    res.status(404).json({ error: 'not_found' });
  });

  // Codes d'erreur stables : l'app les traduit, aucun détail interne ne sort.
  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (error instanceof z.ZodError) {
      const message = error.issues[0]?.message ?? 'invalid';
      const code = message === 'text_too_short' || message === 'text_too_long' ? message : 'invalid_request';
      res.status(400).json({ error: code });
      return;
    }
    if (error instanceof QuotaExceededError) {
      res.status(429).json({ error: 'quota_exceeded', limit: error.limit });
      return;
    }
    if (error instanceof AiRefusedError) {
      res.status(422).json({ error: 'ai_refused' });
      return;
    }
    if (error instanceof AiEmptyError) {
      res.status(422).json({ error: 'ai_empty' });
      return;
    }
    if (error instanceof Anthropic.RateLimitError || error instanceof Anthropic.InternalServerError) {
      res.status(503).json({ error: 'ai_busy' });
      return;
    }
    if (error instanceof Anthropic.APIError) {
      log(`IA: ${error.status ?? '?'} ${error.message}`);
      res.status(502).json({ error: 'ai_failed' });
      return;
    }
    const status = (error as { status?: number }).status;
    if (status === 413) {
      res.status(413).json({ error: 'payload_too_large' });
      return;
    }
    if (status === 400) {
      res.status(400).json({ error: 'invalid_json' });
      return;
    }
    log(`erreur: ${error instanceof Error ? error.stack : String(error)}`);
    res.status(500).json({ error: 'internal' });
  });

  return app;
}
