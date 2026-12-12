/**
 * Mesure le temps de réponse des routes sans IA, avec 20 clients en parallèle.
 * Objectif : p95 sous 200 ms. Usage : npm run bench
 */
import { json, signUp, startServer } from '../test/helpers.ts';

const CLIENTS = 20;
const REQUESTS_PER_CLIENT = 50;

function percentile(sorted: number[], p: number): number {
  return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))] ?? 0;
}

// Tous les clients simulés partagent une IP : la limite par IP est levée pour la mesure.
const server = await startServer({ ipLimit: { burst: 1e6, perMinute: 1e6 } });
const cookies: string[] = [];
for (let i = 0; i < CLIENTS; i += 1) {
  const cookie = await signUp(server.url, `bench${i}@test.dev`);
  await fetch(`${server.url}/v1/backup`, { ...json(cookie, { backup: { subjects: Array.from({ length: 50 }, (_, n) => ({ n })) } }), method: 'PUT' });
  cookies.push(cookie);
}

const routes: Record<string, (cookie: string) => Promise<Response>> = {
  'GET /health': () => fetch(`${server.url}/health`),
  'GET /v1/me': (cookie) => fetch(`${server.url}/v1/me`, json(cookie)),
  'GET /v1/backup': (cookie) => fetch(`${server.url}/v1/backup`, json(cookie)),
  'GET /api/auth/get-session': (cookie) => fetch(`${server.url}/api/auth/get-session`, json(cookie)),
};

let failed = false;
for (const [name, call] of Object.entries(routes)) {
  const times: number[] = [];
  await Promise.all(
    cookies.map(async (cookie) => {
      for (let i = 0; i < REQUESTS_PER_CLIENT; i += 1) {
        const start = performance.now();
        const response = await call(cookie);
        await response.arrayBuffer();
        if (response.status !== 200) throw new Error(`${name} a répondu ${response.status}`);
        times.push(performance.now() - start);
      }
    }),
  );
  times.sort((a, b) => a - b);
  const p95 = percentile(times, 95);
  if (p95 > 200) failed = true;
  console.log(
    `${name.padEnd(26)} n=${times.length}  p50=${percentile(times, 50).toFixed(1)} ms  p95=${p95.toFixed(1)} ms  p99=${percentile(times, 99).toFixed(1)} ms`,
  );
}

await server.close();
console.log(failed ? 'Au moins une route dépasse 200 ms au p95.' : 'Toutes les routes restent sous 200 ms au p95.');
process.exit(failed ? 1 : 0);
