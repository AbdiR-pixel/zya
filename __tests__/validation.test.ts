jest.mock('@/db/database', () => ({ getDatabase: jest.fn() }));

import { draftIsValid } from '@/features/content/cards.service';
import { validateChoices } from '@/lib/validation';
import type { DraftCard } from '@/types';

const draft = (patch: Partial<DraftCard>): DraftCard => ({
  tempId: 't',
  type: 'mcq',
  question: 'Quelle est la capitale ?',
  answer: 'Paris',
  choices: ['Paris', 'Lyon', 'Nice', 'Lille'],
  correctIndex: 0,
  difficulty: 'medium',
  selected: true,
  ...patch,
});

describe('validateChoices', () => {
  it('accepte quatre propositions distinctes avec une bonne réponse', () => {
    expect(validateChoices(['a', 'b', 'c', 'd'], 2)).toEqual({ ok: true, value: 'c' });
  });

  it('refuse un QCM qui n’a pas exactement quatre propositions', () => {
    expect(validateChoices(['a', 'b', 'c'], 0).ok).toBe(false);
    expect(validateChoices(['a', 'b', 'c', 'd', 'e'], 0).ok).toBe(false);
  });

  it('refuse une bonne réponse hors des propositions', () => {
    expect(validateChoices(['a', 'b', 'c', 'd'], 4).ok).toBe(false);
    expect(validateChoices(['a', 'b', 'c', 'd'], -1).ok).toBe(false);
  });

  it('refuse deux propositions identiques', () => {
    expect(validateChoices(['a', 'A', 'c', 'd'], 0).ok).toBe(false);
  });
});

describe('draftIsValid', () => {
  it('garde un QCM complet et une fiche avec réponse', () => {
    expect(draftIsValid(draft({}))).toBe(true);
    expect(draftIsValid(draft({ type: 'flashcard', choices: undefined, correctIndex: undefined }))).toBe(true);
  });

  it('écarte un QCM incomplet ou une fiche sans réponse', () => {
    expect(draftIsValid(draft({ choices: ['Paris', 'Lyon'] }))).toBe(false);
    expect(draftIsValid(draft({ correctIndex: undefined }))).toBe(false);
    expect(draftIsValid(draft({ type: 'flashcard', answer: '  ' }))).toBe(false);
  });
});
