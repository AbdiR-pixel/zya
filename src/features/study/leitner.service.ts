import { DAY_MS } from '@/lib/dates';
import type { Card, ReviewResult } from '@/types';

/**
 * Répétition espacée (§18) — service pur, sans React ni SQLite, donc testable seul.
 *
 * Boxes 0 → 3. Réussite = +1 box. Erreur = retour box 0.
 * Box 3 = carte maîtrisée : elle revient rarement, mais elle revient.
 */
export const MAX_BOX = 3;

/** Intervalle avant la prochaine présentation, par box. */
export const BOX_INTERVALS_MS: readonly number[] = [0, 1 * DAY_MS, 3 * DAY_MS, 7 * DAY_MS];

/**
 * Niveau de maîtrise affiché (§17) :
 * 0 Découverte · 1 Compréhension · 2 Rappel · 3 Application · 4 Maîtrise.
 */
export function levelFromBox(box: number, everReviewed: boolean): number {
  if (!everReviewed) return 0;
  if (box >= MAX_BOX) return 4;
  return Math.min(4, box + 1);
}

export function isMastered(card: Pick<Card, 'box'>): boolean {
  return card.box >= MAX_BOX;
}

export type SchedulingOutcome = Pick<Card, 'box' | 'level' | 'nextReviewAt' | 'lastReviewedAt'> & {
  promoted: boolean;
  masteredNow: boolean;
};

/** Applique une réponse à une carte et renvoie son nouvel état de planification. */
export function schedule(card: Card, correct: boolean, now: number = Date.now()): SchedulingOutcome {
  const previousBox = card.box;
  const box = correct ? Math.min(MAX_BOX, card.box + 1) : 0;
  const interval = BOX_INTERVALS_MS[box] ?? 0;
  // Une carte ratée revient dans la même session : on la remet à « maintenant ».
  const nextReviewAt = now + interval;
  return {
    box,
    level: levelFromBox(box, true),
    nextReviewAt,
    lastReviewedAt: now,
    promoted: box > previousBox,
    masteredNow: box >= MAX_BOX && previousBox < MAX_BOX,
  };
}

/** Résultat normalisé enregistré dans `reviews` (§30). */
export function resultFor(correct: boolean, difficulty: Card['difficulty']): ReviewResult {
  if (!correct) return 'again';
  if (difficulty === 'hard') return 'hard';
  if (difficulty === 'easy') return 'easy';
  return 'good';
}
