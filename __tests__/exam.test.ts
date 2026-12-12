import { EXAM_LEVELS, EXAM_SIZE, localExamProvider, type ExamLevel } from '@/features/exam/exam.generator';
import type { Card } from '@/types';

const LEVELS: ExamLevel[] = ['easy', 'normal', 'hard', 'extreme', 'advanced'];

function card(id: string, overrides: Partial<Card> = {}): Card {
  return {
    id,
    subjectId: 's',
    type: 'flashcard',
    question: `Question ${id}`,
    answer: `Réponse ${id}`,
    difficulty: 'medium',
    level: 0,
    box: 0,
    nextReviewAt: 0,
    createdAt: 0,
    ...overrides,
  };
}

describe('localExamProvider', () => {
  it.each(LEVELS)('produit des questions valides au niveau %s sur de nombreuses graines', (level) => {
    for (let seed = 1; seed <= 200; seed += 1) {
      const questions = localExamProvider.generate({ level, cards: [], seed });
      expect(questions).toHaveLength(EXAM_SIZE);
      for (const question of questions) {
        expect(question.choices).toHaveLength(4);
        expect(new Set(question.choices).size).toBe(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        expect(question.explanation.length).toBeGreaterThan(0);
      }
    }
  });

  it('calcule la bonne réponse du gabarit Leyla', () => {
    for (let seed = 1; seed <= 200; seed += 1) {
      for (const question of localExamProvider.generate({ level: 'easy', cards: [], seed })) {
        const match = /achète (\d+) pains/.exec(question.prompt);
        if (match) {
          const expected = `${String(Number(match[1]) * 0.5).replace('.', ',')} $`;
          expect(question.choices[question.correctIndex]).toBe(expected);
        }
      }
    }
  });

  it('est reproductible pour une même graine', () => {
    const input = { level: 'hard' as const, cards: [], seed: 42 };
    expect(localExamProvider.generate(input)).toEqual(localExamProvider.generate(input));
  });

  it('tire la théorie uniquement des cartes de la matière', () => {
    const cards = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => card(id));
    const questions = localExamProvider.generate({ level: 'normal', cards, seed: 7 });
    const theory = questions.filter((question) => question.kind === 'theory');
    expect(theory.length).toBe(EXAM_SIZE / 2);
    for (const question of theory) {
      expect(cards.map((c) => c.question)).toContain(question.prompt);
      for (const choice of question.choices) expect(cards.map((c) => c.answer)).toContain(choice);
    }
  });

  it('reste tout en calcul sans assez de cartes pour faire quatre choix', () => {
    const questions = localExamProvider.generate({ level: 'easy', cards: [card('a'), card('b')], seed: 3 });
    expect(questions.every((question) => question.kind === 'applied')).toBe(true);
    expect(questions).toHaveLength(EXAM_SIZE);
  });

  it('présente le niveau avancé comme non affilié au SAT', () => {
    const advanced = EXAM_LEVELS.find((level) => level.value === 'advanced');
    expect(advanced?.description).toContain('Non affilié');
  });
});
