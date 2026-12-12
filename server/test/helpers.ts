import type { AddressInfo } from 'node:net';
import type { AiCard, AiClient } from '../src/ai/claude.ts';
import { createApp } from '../src/app.ts';
import { createAuth, migrateAuth } from '../src/auth.ts';
import { openDatabase } from '../src/db.ts';
import type { Env } from '../src/env.ts';

export const COURSE =
  'La photosynthèse est le processus par lequel les plantes fabriquent leur matière organique à partir de la lumière. ' +
  'Elle se déroule dans les chloroplastes et libère du dioxygène. La respiration cellulaire est le processus inverse. ' +
  'Elle consomme du dioxygène et libère du dioxyde de carbone.';

export function fakeAi(delayMs = 0) {
  const calls = { cards: 0, explain: 0 };
  const card: AiCard = {
    type: 'mcq',
    question: 'Où se déroule la photosynthèse ?',
    answer: 'Dans les chloroplastes',
    choices: ['Dans les chloroplastes', 'Dans le noyau', 'Dans les racines', 'Dans le sang'],
    correctIndex: 0,
    difficulty: 'easy',
    explanation: 'Les chloroplastes captent la lumière.',
  };
  const client: AiClient = {
    async generateCards() {
      calls.cards += 1;
      if (delayMs) await new Promise((resolve) => setTimeout(resolve, delayMs));
      return [card];
    },
    async explain() {
      calls.explain += 1;
      return 'Imagine une usine solaire.';
    },
  };
  return { client, calls };
}

export async function startServer(options: {
  ai?: AiClient | null;
  aiDailyLimit?: number;
  now?: () => number;
  ipLimit?: { burst: number; perMinute: number };
} = {}) {
  const db = openDatabase(':memory:');
  const env = {
    isProduction: false,
    port: 0,
    baseURL: 'http://localhost:3999',
    secret: 'test-secret-test-secret-test-secret-1234',
    databasePath: ':memory:',
    anthropicKey: '',
    aiModel: 'test-model',
    aiEffort: 'low',
    aiDailyLimit: options.aiDailyLimit ?? 40,
    signUpPerMinute: 50,
    googleClientId: '',
    googleClientSecret: '',
    appScheme: 'revision',
  } satisfies Env;
  const auth = createAuth(db, env);
  await migrateAuth(auth);
  const logs: string[] = [];
  const app = createApp({
    db,
    auth,
    ai: options.ai === undefined ? fakeAi().client : options.ai,
    model: env.aiModel,
    aiDailyLimit: env.aiDailyLimit,
    now: options.now,
    ipLimit: options.ipLimit,
    log: (line) => logs.push(line),
  });
  const server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', () => resolve()));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  return {
    url,
    db,
    logs,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

/** Crée un compte et renvoie l'en-tête Cookie à joindre, comme le fait l'app Expo. */
export async function signUp(url: string, email: string): Promise<string> {
  const response = await fetch(`${url}/api/auth/sign-up/email`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'revision://' },
    body: JSON.stringify({ email, password: 'motdepasse-solide', name: 'Test' }),
  });
  if (!response.ok) throw new Error(`sign-up ${response.status}: ${await response.text()}`);
  const cookies = response.headers.getSetCookie().map((cookie) => cookie.split(';')[0]);
  return cookies.join('; ');
}

export function json(cookie: string, body?: unknown, extra: Record<string, string> = {}): RequestInit {
  return {
    method: body === undefined ? 'GET' : 'POST',
    headers: { 'content-type': 'application/json', cookie, ...extra },
    body: body === undefined ? undefined : JSON.stringify(body),
  };
}
