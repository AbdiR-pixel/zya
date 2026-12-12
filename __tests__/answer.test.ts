import { checkAnswer } from '@/features/study/answer.service';

describe('checkAnswer', () => {
  it('compare la proposition choisie à la bonne réponse', () => {
    expect(checkAnswer({ correctIndex: 2 }, { kind: 'choice', index: 2 })).toBe(true);
    expect(checkAnswer({ correctIndex: 2 }, { kind: 'choice', index: 0 })).toBe(false);
  });

  it('refuse une proposition quand la carte n’a pas de bonne réponse', () => {
    expect(checkAnswer({}, { kind: 'choice', index: 0 })).toBe(false);
  });

  it('reprend l’auto-évaluation d’une fiche', () => {
    expect(checkAnswer({}, { kind: 'self', knew: true })).toBe(true);
    expect(checkAnswer({}, { kind: 'self', knew: false })).toBe(false);
  });
});
