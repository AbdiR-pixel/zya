import { createHash } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { InFlight, LruCache } from '../lib/cache.ts';
import type { AiCard, AiClient, Language } from './claude.ts';

const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export class QuotaExceededError extends Error {
  constructor(readonly limit: number) {
    super('quota');
  }
}

/** Même texte, mêmes réglages : même clé, quelles que soient les espaces en trop. */
export function cacheKey(kind: string, model: string, parts: (string | number)[]): string {
  const normalized = parts.map((part) => String(part).replace(/\s+/g, ' ').trim()).join('\u0000');
  return createHash('sha256').update(`${kind}\u0000${model}\u0000${normalized}`).digest('base64url');
}

export function dayKey(now: number): string {
  return new Date(now).toISOString().slice(0, 10);
}

/**
 * Tout ce qui entoure l'appel à l'IA : cache à deux niveaux (mémoire puis SQLite),
 * regroupement des appels identiques, et quota quotidien par compte.
 * Une réponse déjà en cache ne coûte rien et ne compte pas dans le quota.
 */
export class AiService {
  private readonly memory: LruCache<string>;
  private readonly inFlight = new InFlight<{ value: string; cached: boolean }>();

  constructor(
    private readonly db: DatabaseSync,
    private readonly client: AiClient,
    private readonly model: string,
    readonly dailyLimit: number,
    private readonly now: () => number = Date.now,
  ) {
    this.memory = new LruCache<string>(1000, CACHE_TTL_MS, now);
  }

  usage(userId: string): { used: number; limit: number } {
    const row = this.db
      .prepare('SELECT count FROM ai_usage WHERE user_id = ? AND day = ?')
      .get(userId, dayKey(this.now())) as { count: number } | undefined;
    return { used: row?.count ?? 0, limit: this.dailyLimit };
  }

  async cards(userId: string, input: { text: string; language: Language; count: number }) {
    const key = cacheKey('cards', this.model, [input.language, input.count, input.text]);
    const result = await this.cached(userId, key, 'cards', async () =>
      JSON.stringify(await this.client.generateCards(input)),
    );
    return { cards: JSON.parse(result.value) as AiCard[], cached: result.cached };
  }

  async explain(userId: string, input: { question: string; answer: string; language: Language }) {
    const key = cacheKey('explain', this.model, [input.language, input.question, input.answer]);
    const result = await this.cached(userId, key, 'explain', () => this.client.explain(input));
    return { text: result.value, cached: result.cached };
  }

  private read(key: string): string | undefined {
    const hit = this.memory.get(key);
    if (hit !== undefined) return hit;
    const row = this.db
      .prepare('SELECT value, created_at FROM ai_cache WHERE key = ?')
      .get(key) as { value: string; created_at: number } | undefined;
    if (!row || this.now() - row.created_at > CACHE_TTL_MS) return undefined;
    this.memory.set(key, row.value);
    return row.value;
  }

  private async cached(userId: string, key: string, kind: string, produce: () => Promise<string>) {
    const hit = this.read(key);
    if (hit !== undefined) return { value: hit, cached: true };

    return this.inFlight.run(key, async () => {
      const { used } = this.usage(userId);
      if (used >= this.dailyLimit) throw new QuotaExceededError(this.dailyLimit);
      const value = await produce();
      this.memory.set(key, value);
      this.db
        .prepare('INSERT OR REPLACE INTO ai_cache (key, kind, value, created_at) VALUES (?, ?, ?, ?)')
        .run(key, kind, value, this.now());
      this.db
        .prepare(
          `INSERT INTO ai_usage (user_id, day, count) VALUES (?, ?, 1)
           ON CONFLICT (user_id, day) DO UPDATE SET count = count + 1`,
        )
        .run(userId, dayKey(this.now()));
      return { value, cached: false };
    });
  }
}
