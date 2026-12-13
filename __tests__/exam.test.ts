import { EXAM_MIN, EXAM_SIZE, examAvailable, localExamProvider } from '@/features/exam/exam.generator';
import type { Card } from '@/types';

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

const mcq = (id: string, documentId = 'ch1'): Card =>
  card(id, {
    type: 'mcq',
    documentId,
    choices: [`Bon ${id}`, `Faux1 ${id}`, `Faux2 ${id}`, `Faux3 ${id}`],
    correctIndex: 0,
    answer: `Bon ${id}`,
    explanation: `Parce que ${id}.`,
  });

describe('localExamProvider', () => {
  it('ne pose que des questions tirées des cartes du cours', () => {
    const cards = [
      ...['a', 'b', 'c', 'd'].map((id) => mcq(id, 'ch1')),
      ...['e', 'f', 'g', 'h', 'i'].map((id) => card(id, { documentId: id < 'g' ? 'ch2' : 'ch3' })),
      card('p', { type: 'problem', answer: 'Réponse du problème' }),
    ];
    for (let seed = 1; seed <= 100; seed += 1) {
      const questions = localExamProvider.generate({ cards, seed });
      expect(questions.length).toBeLessThanOrEqual(EXAM_SIZE);
      for (const question of questions) {
        const source = cards.find((c) => c.id === question.cardId);
        expect(source).toBeDefined();
        expect(source?.type).not.toBe('problem');
        expect(question.prompt).toBe(source?.question);
        expect(question.choices).toHaveLength(4);
        expect(new Set(question.choices).size).toBe(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        // Chaque choix vient du cours : proposition du QCM ou réponse d'une autre carte.
        const allowed = cards.flatMap((c) => [c.answer, ...(c.choices ?? [])]);
        for (const choice of question.choices) expect(allowed).toContain(choice);
        expect(question.choices[question.correctIndex]).toBe(source?.answer);
      }
    }
  });

  it('pose les QCM en premier et garde leur explication', () => {
    const cards = [...Array.from({ length: 12 }, (_, i) => mcq(`q${i}`)), card('x'), card('y'), card('z'), card('w')];
    const questions = localExamProvider.generate({ cards, seed: 5 });
    expect(questions).toHaveLength(EXAM_SIZE);
    expect(questions.every((question) => question.kind === 'quiz')).toBe(true);
    expect(questions[0]?.explanation).toMatch(/^Parce que/);
  });

  it('raccourcit l’examen plutôt que de le remplir', () => {
    const cards = [mcq('a'), mcq('b'), mcq('c'), mcq('d'), mcq('e'), mcq('f')];
    expect(localExamProvider.generate({ cards, seed: 2 })).toHaveLength(6);
  });

  it('écarte les réponses longues (fiches du fil) des questions de théorie', () => {
    const long = 'x'.repeat(200);
    const cards = ['a', 'b', 'c', 'd', 'e'].map((id) => card(id, { answer: `${long}${id}` }));
    expect(localExamProvider.generate({ cards, seed: 1 })).toHaveLength(0);
    expect(examAvailable(cards)).toBe(false);
  });

  it('mélange les chapitres', () => {
    const cards = [...['a', 'b', 'c'].map((id) => mcq(id, 'ch1')), ...['d', 'e', 'f'].map((id) => mcq(id, 'ch2'))];
    const questions = localExamProvider.generate({ cards, seed: 9 });
    const chapters = questions.map((question) => cards.find((c) => c.id === question.cardId)?.documentId);
    for (let i = 1; i < chapters.length; i += 1) expect(chapters[i]).not.toBe(chapters[i - 1]);
  });

  it('est reproductible pour une même graine', () => {
    const cards = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => mcq(id));
    expect(localExamProvider.generate({ cards, seed: 42 })).toEqual(localExamProvider.generate({ cards, seed: 42 }));
  });

  it(`cache l’examen sous ${EXAM_MIN} questions`, () => {
    expect(examAvailable([mcq('a'), mcq('b'), mcq('c'), mcq('d')])).toBe(false);
    expect(examAvailable([mcq('a'), mcq('b'), mcq('c'), mcq('d'), mcq('e')])).toBe(true);
  });
});
