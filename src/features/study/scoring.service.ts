import type { Card } from '@/types';

/**
 * Points (§23.1). Une mauvaise réponse rapporte quand même quelque chose :
 * on récompense le fait de s'être présentée, pas seulement d'avoir eu juste.
 */
export const POINTS = {
  flashcardKnown: 5,
  flashcardUnknown: 1,
  quizCorrect: 10,
  quizIncorrect: 2,
  problemSolved: 20,
  problemMissed: 3,
} as const;

export function pointsFor(card: Pick<Card, 'type'>, correct: boolean): number {
  if (card.type === 'problem') return correct ? POINTS.problemSolved : POINTS.problemMissed;
  const isQuiz = card.type === 'mcq' || card.type === 'true_false';
  if (isQuiz) return correct ? POINTS.quizCorrect : POINTS.quizIncorrect;
  return correct ? POINTS.flashcardKnown : POINTS.flashcardUnknown;
}

/** Message de feedback (§22) : utile, court, jamais infantilisant. */
export function feedbackMessage(correct: boolean, promoted: boolean): string {
  if (correct && promoted) return 'Cette notion passe au niveau suivant.';
  if (correct) return 'Bien joué.';
  return 'Pas grave. On la reverra.';
}
