import { env } from './env.ts';
import { createClaudeClient } from './ai/claude.ts';
import { createApp } from './app.ts';
import { createAuth, migrateAuth } from './auth.ts';
import { openDatabase } from './db.ts';

const db = openDatabase(env.databasePath);
const auth = createAuth(db, env);
await migrateAuth(auth);

const ai = env.anthropicKey
  ? createClaudeClient({ apiKey: env.anthropicKey, model: env.aiModel, effort: env.aiEffort })
  : null;

const app = createApp({ db, auth, ai, model: env.aiModel, aiDailyLimit: env.aiDailyLimit });

const server = app.listen(env.port, '0.0.0.0', () => {
  console.log(`ASH API sur ${env.baseURL} (port ${env.port}) · IA ${ai ? `active (${env.aiModel})` : 'désactivée : ANTHROPIC_API_KEY absente'}`);
});
server.keepAliveTimeout = 65_000;

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
