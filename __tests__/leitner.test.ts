import { levelFromBox, MAX_BOX, resultFor, schedule } from '@/features/study/leitner.service';
import { feedbackMessage, pointsFor } from '@/features/study/scoring.service';
import type { Card } from '@/types';

const NOW = 1_700_000_000_000;

const card = (overrides: Partial<Card> = {}): Card => ({
  id: 'c1',
  subjectId: 's1',
  type: 'flashcard',
  question: 'Question',
  answer: 'Réponse',
  difficulty: 'medium',
  level: 0,
  box: 0,
  nextReviewAt: 0,
  createdAt: 0,
  ...overrides,
});

describe('répétition espacée', () => {
  it('monte d’une box à chaque réussite', () => {
    expect(schedule(card({ box: 0 }), true, NOW).box).toBe(1);
    expect(schedule(card({ box: 1 }), true, NOW).box).toBe(2);
  });

  it('marque la maîtrise en atteignant la dernière box', () => {
    const outcome = schedule(card({ box: 2 }), true, NOW);
    expect(outcome.box).toBe(MAX_BOX);
    expect(outcome.masteredNow).toBe(true);
    expect(outcome.level).toBe(4);
  });

  it('ne compte pas deux fois une carte déjà maîtrisée', () => {
    expect(schedule(card({ box: 3 }), true, NOW).masteredNow).toBe(false);
  });

  it('renvoie une erreur en box 0, révisable immédiatement', () => {
    const outcome = schedule(card({ box: 2 }), false, NOW);
    expect(outcome.box).toBe(0);
    expect(outcome.nextReviewAt).toBe(NOW);
  });

  it('laisse une carte jamais vue au niveau Découverte', () => {
    expect(levelFromBox(0, false)).toBe(0);
  });

  it('normalise le résultat enregistré', () => {
    expect(resultFor(false, 'easy')).toBe('again');
    expect(resultFor(true, 'hard')).toBe('hard');
    expect(resultFor(true, 'medium')).toBe('good');
  });
});

describe('points', () => {
  it('applique le barème du cahier des charges', () => {
    expect(pointsFor({ type: 'flashcard' }, true)).toBe(5);
    expect(pointsFor({ type: 'flashcard' }, false)).toBe(1);
    expect(pointsFor({ type: 'mcq' }, true)).toBe(10);
    expect(pointsFor({ type: 'mcq' }, false)).toBe(2);
  });

  it('annonce la montée de niveau quand elle a lieu', () => {
    expect(feedbackMessage(true, true)).toMatch(/niveau suivant/);
    expect(feedbackMessage(false, false)).toMatch(/reverra/);
  });
});
