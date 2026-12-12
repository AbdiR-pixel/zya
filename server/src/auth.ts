import type { DatabaseSync } from 'node:sqlite';
import { expo } from '@better-auth/expo';
import { betterAuth } from 'better-auth';
import { getMigrations } from 'better-auth/db/migration';
import { deleteUserData } from './db.ts';
import type { Env } from './env.ts';

export function createAuth(db: DatabaseSync, env: Env) {
  const google =
    env.googleClientId && env.googleClientSecret
      ? { google: { clientId: env.googleClientId, clientSecret: env.googleClientSecret } }
      : undefined;

  return betterAuth({
    database: db,
    baseURL: env.baseURL,
    secret: env.secret,
    plugins: [expo()],
    emailAndPassword: { enabled: true, minPasswordLength: 8 },
    socialProviders: google,
    trustedOrigins: [`${env.appScheme}://`, ...(env.isProduction ? [] : ['exp://'])],
    session: {
      // La session signée voyage dans un cookie : pas de lecture en base à chaque requête.
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    user: {
      deleteUser: {
        enabled: true,
        afterDelete: async (user) => deleteUserData(db, user.id),
      },
    },
    rateLimit: {
      enabled: true,
      // En base : chaque serveur a ses compteurs, et ils survivent à un redémarrage.
      storage: 'database',
      window: 60,
      max: 60,
      // Connexion et inscription : peu d'essais, contre les attaques par force brute.
      customRules: {
        '/sign-in/email': { window: 60, max: 5 },
        '/sign-up/email': { window: 60, max: env.signUpPerMinute },
        // Lecture de session : appelée souvent par l'app, et toute une classe peut partager une IP.
        // La limite par IP de l'API (300/min) la couvre déjà.
        '/get-session': false,
      },
    },
    telemetry: { enabled: false },
  });
}

export type Auth = ReturnType<typeof createAuth>;

/** Crée ou met à jour les tables de Better Auth (user, session, account, verification). */
export async function migrateAuth(auth: Auth): Promise<void> {
  const { runMigrations } = await getMigrations(auth.options);
  await runMigrations();
}
