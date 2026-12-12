import type { Card } from '@/types';

export type GivenAnswer =
  /** Proposition choisie dans un QCM ou un vrai/faux. */
  | { kind: 'choice'; index: number }
  /** Auto-évaluation d'une fiche : « Je savais » ou « À revoir ». */
  | { kind: 'self'; knew: boolean };

/** Seul endroit qui décide si une réponse est correcte (FR5). */
export function checkAnswer(card: Pick<Card, 'correctIndex'>, answer: GivenAnswer): boolean {
  if (answer.kind === 'self') return answer.knew;
  return answer.index === card.correctIndex;
}
