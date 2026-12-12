import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { sanitizeCards, type AiCard } from '../src/ai/claude.ts';
import { cacheKey } from '../src/ai/service.ts';
import { LruCache } from '../src/lib/cache.ts';
import { TokenBucket } from '../src/lib/rate-limit.ts';

const base: AiCard = {
  type: 'mcq',
  question: 'Q',
  answer: 'A',
  choices: ['A', 'B', 'C', 'D'],
  correctIndex: 1,
  difficulty: 'easy',
  explanation: '',
};

describe('sanitizeCards', () => {
  it('garde un QCM valide', () => {
    assert.equal(sanitizeCards([base], 10)[0]?.type, 'mcq');
  });
  it('transforme en fiche un QCM sans 4 propositions distinctes', () => {
    const cards = sanitizeCards(
      [
        { ...base, choices: ['A', 'B', 'C'] },
        { ...base, choices: ['A', 'A', 'C', 'D'] },
        { ...base, correctIndex: 4 },
      ],
      10,
    );
    assert.deepEqual(
      cards.map((card) => [card.type, card.choices.length, card.correctIndex]),
      [
        ['flashcard', 0, -1],
        ['flashcard', 0, -1],
        ['flashcard', 0, -1],
      ],
    );
  });
  it('écarte les cartes vides et respecte le maximum', () => {
    const cards = sanitizeCards([{ ...base, question: '  ' }, base, base, base], 2);
    assert.equal(cards.length, 2);
  });
});

describe('LruCache', () => {
  it('expire et évince la plus ancienne', () => {
    let now = 0;
    const cache = new LruCache<number>(2, 100, () => now);
    cache.set('a', 1);
    cache.set('b', 2);
    cache.get('a');
    cache.set('c', 3);
    assert.equal(cache.get('b'), undefined);
    assert.equal(cache.get('a'), 1);
    now = 200;
    assert.equal(cache.get('a'), undefined);
  });
});

describe('TokenBucket', () => {
  it('se remplit avec le temps', () => {
    let now = 0;
    const bucket = new TokenBucket(2, 60, () => now);
    assert.equal(bucket.take('k').ok, true);
    assert.equal(bucket.take('k').ok, true);
    const blocked = bucket.take('k');
    assert.equal(blocked.ok, false);
    assert.equal(blocked.retryAfterSeconds, 1);
    now = 1000;
    assert.equal(bucket.take('k').ok, true);
    assert.equal(bucket.take('other').ok, true);
  });
});

describe('cacheKey', () => {
  it('ignore les espaces mais pas la langue', () => {
    assert.equal(cacheKey('cards', 'm', ['fr', 'a  b ']), cacheKey('cards', 'm', ['fr', ' a b']));
    assert.notEqual(cacheKey('cards', 'm', ['fr', 'a b']), cacheKey('cards', 'm', ['en', 'a b']));
  });
});
