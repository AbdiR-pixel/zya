import { existsSync } from 'node:fs';

if (process.env.NODE_ENV !== 'test' && existsSync('.env')) process.loadEnvFile('.env');

function int(name: string, fallback: number): number {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

const isProduction = process.env.NODE_ENV === 'production';
const secret = process.env.BETTER_AUTH_SECRET ?? '';
if (isProduction && secret.length < 32) {
  throw new Error('BETTER_AUTH_SECRET doit faire au moins 32 caractères en production.');
}

const effort = process.env.AI_EFFORT;

export const env = {
  isProduction,
  port: int('PORT', 3000),
  baseURL: process.env.BETTER_AUTH_URL || `http://localhost:${int('PORT', 3000)}`,
  // Valeur de développement seulement : refusée plus haut en production.
  secret: secret || 'dev-secret-not-for-production-0123456789abcdef',
  databasePath: process.env.DATABASE_PATH || './data/ash.db',
  anthropicKey: process.env.ANTHROPIC_API_KEY ?? '',
  aiModel: process.env.AI_MODEL || 'claude-opus-5-5',
  aiEffort: (effort === 'medium' || effort === 'high' ? effort : 'low') as 'low' | 'medium' | 'high',
  aiDailyLimit: int('AI_DAILY_LIMIT', 40),
  signUpPerMinute: int('AUTH_SIGNUP_PER_MINUTE', 5),
  googleClientId: process.env.GOOGLE_CLIENT_ID ?? '',
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
  appScheme: process.env.APP_SCHEME || 'revision',
};

export type Env = typeof env;
