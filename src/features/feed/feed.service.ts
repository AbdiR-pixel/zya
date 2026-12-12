import { shuffle } from '@/lib/shuffle';
import type { Card } from '@/types';

/**
 * Fil façon Instagram : les cartes des cours défilent une par une, plein écran,
 * avec un « quiz flash » toutes les quelques cartes pour vérifier que ça rentre.
 */

/** Tout, un cours (id de matière), les favoris ou ce qui est « À revoir ». */
export type FeedFilter = 'all' | 'fav' | 'flagged' | { subjectId: string };

export const QUIZ_EVERY = 4;

export type FeedItem = { key: string; card: Card };

export function matchesFilter(card: Card, filter: FeedFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'fav') return Boolean(card.favorite);
  if (filter === 'flagged') return Boolean(card.flagged);
  return card.subjectId === filter.subjectId;
}

/**
 * Ordre du fil : cartes mélangées, un QCM après chaque série de `QUIZ_EVERY` cartes.
 * Favoris : les cartes seulement. « À revoir » : cartes et QCM ratés, mélangés.
 * Les cartes pas encore vues passent en premier, pour avancer dans le cours.
 */
export function buildFeed(cards: Card[], filter: FeedFilter, random: () => number = Math.random): FeedItem[] {
  const pool = cards.filter((card) => matchesFilter(card, filter));
  const toItem = (card: Card): FeedItem => ({ key: card.id, card });

  if (filter === 'flagged') return shuffle(pool, random).map(toItem);

  const notions = pool.filter((card) => card.type === 'flashcard');
  const fresh = shuffle(notions.filter((card) => !card.seenAt), random);
  const seen = shuffle(notions.filter((card) => card.seenAt), random);
  if (filter === 'fav') return [...fresh, ...seen].map(toItem);

  const quizzes = shuffle(pool.filter((card) => card.type === 'mcq'), random);
  const out: FeedItem[] = [];
  [...fresh, ...seen].forEach((card, index) => {
    out.push(toItem(card));
    if ((index + 1) % QUIZ_EVERY === 0) {
      const quiz = quizzes.pop();
      if (quiz) out.push(toItem(quiz));
    }
  });
  return out;
}

/** Une notion est une correction des notes de cours si son titre commence par « Attention ». */
export const isCorrectionCard = (card: Pick<Card, 'type' | 'question'>) =>
  card.type === 'flashcard' && card.question.startsWith('Attention');
