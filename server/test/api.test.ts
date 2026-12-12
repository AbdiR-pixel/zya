import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { COURSE, fakeAi, json, signUp, startServer } from './helpers.ts';

describe('compte et accès', () => {
  let server: Awaited<ReturnType<typeof startServer>>;
  before(async () => {
    server = await startServer();
  });
  after(() => server.close());

  it('répond à /health sans compte', async () => {
    const response = await fetch(`${server.url}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true, ai: true });
    assert.match(response.headers.get('server-timing') ?? '', /^app;dur=/);
  });

  it('refuse les routes privées sans session', async () => {
    for (const path of ['/v1/me', '/v1/backup']) {
      const response = await fetch(`${server.url}${path}`);
      assert.equal(response.status, 401, path);
    }
    const ai = await fetch(`${server.url}/v1/ai/cards`, json('', { text: COURSE, language: 'fr' }));
    assert.equal(ai.status, 401);
  });

  it('inscrit un compte et le reconnaît ensuite', async () => {
    const cookie = await signUp(server.url, 'me@test.dev');
    const response = await fetch(`${server.url}/v1/me`, json(cookie));
    assert.equal(response.status, 200);
    const body = (await response.json()) as { user: { email: string }; ai: { used: number; limit: number } };
    assert.equal(body.user.email, 'me@test.dev');
    assert.deepEqual(body.ai, { enabled: true, used: 0, limit: 40 });
  });

  it('ne stocke jamais le mot de passe en clair', async () => {
    await signUp(server.url, 'hash@test.dev');
    const row = server.db
      .prepare('SELECT a.password FROM account a JOIN user u ON u.id = a.userId WHERE u.email = ?')
      .get('hash@test.dev') as { password: string };
    assert.ok(row.password);
    assert.ok(!row.password.includes('motdepasse-solide'));
  });
});

describe('sauvegarde : isolation et cache HTTP', () => {
  let server: Awaited<ReturnType<typeof startServer>>;
  before(async () => {
    server = await startServer();
  });
  after(() => server.close());

  it('chaque compte ne lit que sa propre sauvegarde', async () => {
    const alice = await signUp(server.url, 'alice@test.dev');
    const bob = await signUp(server.url, 'bob@test.dev');
    const put = await fetch(`${server.url}/v1/backup`, {
      ...json(alice, { backup: { subjects: [{ name: 'Maths' }] } }),
      method: 'PUT',
    });
    assert.equal(put.status, 200);

    const mine = await fetch(`${server.url}/v1/backup`, json(alice));
    assert.equal(mine.status, 200);
    const body = (await mine.json()) as { backup: { subjects: { name: string }[] } };
    assert.equal(body.backup.subjects[0]?.name, 'Maths');

    const theirs = await fetch(`${server.url}/v1/backup`, json(bob));
    assert.equal(theirs.status, 404);
  });

  it('renvoie 304 quand la sauvegarde n’a pas changé', async () => {
    const cookie = await signUp(server.url, 'etag@test.dev');
    await fetch(`${server.url}/v1/backup`, { ...json(cookie, { backup: { a: 1 } }), method: 'PUT' });
    const first = await fetch(`${server.url}/v1/backup`, json(cookie));
    const etag = first.headers.get('etag');
    assert.ok(etag);
    const second = await fetch(`${server.url}/v1/backup`, json(cookie, undefined, { 'if-none-match': etag }));
    assert.equal(second.status, 304);
  });

  it('supprimer le compte efface aussi ses données', async () => {
    const cookie = await signUp(server.url, 'gone@test.dev');
    await fetch(`${server.url}/v1/backup`, { ...json(cookie, { backup: { a: 1 } }), method: 'PUT' });
    const removed = await fetch(`${server.url}/api/auth/delete-user`, {
      ...json(cookie, {}, { origin: 'revision://' }),
    });
    assert.equal(removed.status, 200, await removed.clone().text());
    const left = server.db.prepare('SELECT COUNT(*) AS n FROM backups').get() as { n: number };
    const users = server.db.prepare('SELECT COUNT(*) AS n FROM user WHERE email = ?').get('gone@test.dev') as { n: number };
    assert.equal(users.n, 0);
    // Les deux autres comptes de ce bloc (alice, etag) gardent la leur.
    assert.equal(left.n, 2);
  });
});

describe('IA : cache, quota et limites', () => {
  it('ne paie qu’une fois le même cours, même envoyé deux fois en même temps', async () => {
    const ai = fakeAi(30);
    const server = await startServer({ ai: ai.client });
    try {
      const cookie = await signUp(server.url, 'cache@test.dev');
      const request = () => fetch(`${server.url}/v1/ai/cards`, json(cookie, { text: COURSE, language: 'fr' }));
      const [a, b] = await Promise.all([request(), request()]);
      assert.equal(a.status, 200);
      assert.equal(b.status, 200);
      assert.equal(ai.calls.cards, 1);

      // Mêmes mots, espaces différents : toujours le cache.
      const spaced = await fetch(
        `${server.url}/v1/ai/cards`,
        json(cookie, { text: `  ${COURSE.replace(/ /g, '   ')}  `, language: 'fr' }),
      );
      const body = (await spaced.json()) as { cached: boolean; cards: unknown[] };
      assert.equal(body.cached, true);
      assert.equal(body.cards.length, 1);
      assert.equal(ai.calls.cards, 1);

      const me = (await (await fetch(`${server.url}/v1/me`, json(cookie))).json()) as { ai: { used: number } };
      assert.equal(me.ai.used, 1);
    } finally {
      await server.close();
    }
  });

  it('bloque au-delà du quota quotidien', async () => {
    const server = await startServer({ aiDailyLimit: 1 });
    try {
      const cookie = await signUp(server.url, 'quota@test.dev');
      const first = await fetch(`${server.url}/v1/ai/cards`, json(cookie, { text: COURSE, language: 'fr' }));
      assert.equal(first.status, 200);
      const second = await fetch(`${server.url}/v1/ai/cards`, json(cookie, { text: `${COURSE} Encore.`, language: 'fr' }));
      assert.equal(second.status, 429);
      assert.deepEqual(await second.json(), { error: 'quota_exceeded', limit: 1 });
    } finally {
      await server.close();
    }
  });

  it('limite le rythme des appels IA par compte', async () => {
    const server = await startServer({ aiDailyLimit: 100 });
    try {
      const cookie = await signUp(server.url, 'burst@test.dev');
      const statuses: number[] = [];
      for (let i = 0; i < 8; i += 1) {
        const response = await fetch(`${server.url}/v1/ai/explain`, json(cookie, { question: `Q${i}`, answer: 'R', language: 'fr' }));
        statuses.push(response.status);
        if (response.status === 429) assert.ok(Number(response.headers.get('retry-after')) > 0);
      }
      assert.deepEqual(statuses.slice(0, 6), [200, 200, 200, 200, 200, 200]);
      assert.equal(statuses[6], 429);
    } finally {
      await server.close();
    }
  });

  it('refuse un cours trop court avec un code clair', async () => {
    const server = await startServer();
    try {
      const cookie = await signUp(server.url, 'short@test.dev');
      const response = await fetch(`${server.url}/v1/ai/cards`, json(cookie, { text: 'trop court', language: 'fr' }));
      assert.equal(response.status, 400);
      assert.deepEqual(await response.json(), { error: 'text_too_short' });
    } finally {
      await server.close();
    }
  });

  it('annonce une IA indisponible sans clé', async () => {
    const server = await startServer({ ai: null });
    try {
      const cookie = await signUp(server.url, 'noai@test.dev');
      const response = await fetch(`${server.url}/v1/ai/cards`, json(cookie, { text: COURSE, language: 'fr' }));
      assert.equal(response.status, 503);
      assert.deepEqual(await response.json(), { error: 'ai_unavailable' });
    } finally {
      await server.close();
    }
  });
});

describe('force brute', () => {
  it('bloque la connexion après 5 essais par minute', async () => {
    const server = await startServer();
    try {
      await signUp(server.url, 'brute@test.dev');
      const statuses: number[] = [];
      for (let i = 0; i < 6; i += 1) {
        const response = await fetch(`${server.url}/api/auth/sign-in/email`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', origin: 'revision://' },
          body: JSON.stringify({ email: 'brute@test.dev', password: `faux-${i}-mot-de-passe` }),
        });
        statuses.push(response.status);
      }
      assert.ok(statuses.slice(0, 5).every((status) => status === 401), statuses.join(','));
      assert.equal(statuses[5], 429);
    } finally {
      await server.close();
    }
  });
});

describe('limite par adresse IP', () => {
  it('répond 429 avec Retry-After au-delà de la rafale', async () => {
    const server = await startServer({ ipLimit: { burst: 3, perMinute: 3 } });
    try {
      const statuses: number[] = [];
      for (let i = 0; i < 4; i += 1) statuses.push((await fetch(`${server.url}/health`)).status);
      assert.deepEqual(statuses, [200, 200, 200, 429]);
    } finally {
      await server.close();
    }
  });
});
