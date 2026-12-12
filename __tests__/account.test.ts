import { toDraft } from '@/features/content/ai-generator';
import { generateSmart } from '@/features/content/ai-generator';
import { buddyTip } from '@/features/progress/buddy';
import { parseBackup } from '@/features/progress/restore.service';

jest.mock('@/db/database', () => ({ getDatabase: jest.fn(), wipeDatabase: jest.fn() }));

const subject = (id: string, due: number, cards = 10) => ({ id, name: id.toUpperCase(), stats: { due, cards } });

describe('Bloub sur l’accueil', () => {
  const base = { goalDone: 0, goalTarget: 5, canSuggestAccount: false, day: 1 };

  it('ne dit rien sans matière (l’état vide s’en charge)', () => {
    expect(buddyTip({ ...base, subjects: [] })).toBeNull();
  });

  it('félicite quand l’objectif est atteint', () => {
    expect(buddyTip({ ...base, goalDone: 5, subjects: [subject('maths', 3)] })?.key).toBe('goal');
  });

  it('propose la matière qui a le plus de cartes à revoir', () => {
    const tip = buddyTip({ ...base, subjects: [subject('maths', 2), subject('physique', 7)] });
    expect(tip?.key).toBe('due');
    expect(tip?.values).toEqual([7, 'PHYSIQUE']);
    expect(tip?.action?.route).toBe('/study/setup?subjectId=physique');
  });

  it('propose d’ajouter du contenu à une matière vide', () => {
    const tip = buddyTip({ ...base, subjects: [subject('maths', 0), subject('chimie', 0, 0)] });
    expect(tip?.action?.route).toBe('/content/add?subjectId=chimie');
  });

  it('ne parle du compte que s’il est possible, et pas tous les jours', () => {
    const subjects = [subject('maths', 0)];
    expect(buddyTip({ ...base, subjects, canSuggestAccount: true, day: 3 })?.key).toBe('account');
    expect(buddyTip({ ...base, subjects, canSuggestAccount: true, day: 4 })?.key).toBe('cheer');
    expect(buddyTip({ ...base, subjects, canSuggestAccount: false, day: 3 })?.key).toBe('cheer');
  });
});

describe('cartes de l’IA', () => {
  it('garde la bonne proposition comme réponse d’un QCM', () => {
    const draft = toDraft({
      type: 'mcq',
      question: 'Capitale ?',
      answer: 'x',
      choices: ['Paris', 'Lyon', 'Nice', 'Lille'],
      correctIndex: 2,
      difficulty: 'easy',
      explanation: ' Parce que. ',
    });
    expect(draft).toMatchObject({ type: 'mcq', answer: 'Nice', correctIndex: 2, explanation: 'Parce que.', selected: true });
  });

  it('transforme un QCM incomplet en fiche', () => {
    const draft = toDraft({ type: 'mcq', question: 'Q', answer: 'R', choices: ['a'], correctIndex: 0, difficulty: 'easy', explanation: '' });
    expect(draft).toMatchObject({ type: 'flashcard', answer: 'R', choices: undefined, explanation: undefined });
  });

  it('retombe sur le générateur hors ligne sans compte', async () => {
    const text = 'La photosynthèse est le processus par lequel les plantes fabriquent leur matière organique.';
    const result = await generateSmart(text, true);
    expect(result.source).toBe('local');
    expect(result.drafts.length).toBeGreaterThan(0);
  });
});

describe('restauration d’une sauvegarde', () => {
  const valid = {
    format: 'revision-app-backup',
    version: 1,
    exportedAt: '2026-12-01T00:00:00.000Z',
    subjects: [{ id: 's1', name: 'Maths', createdAt: 1, updatedAt: 1 }],
    documents: [],
    cards: [{ id: 'c1', subjectId: 's1', type: 'flashcard', question: 'Q', answer: 'R' }],
    sessions: [],
    reviews: [],
    stats: { points: 0 },
  };

  it('accepte une sauvegarde de l’app', () => {
    expect(parseBackup(valid)?.cards).toHaveLength(1);
  });

  it('refuse un autre fichier sans rien toucher', () => {
    expect(parseBackup({ ...valid, format: 'autre' })).toBeNull();
    expect(parseBackup({ ...valid, version: 2 })).toBeNull();
    expect(parseBackup(null)).toBeNull();
    expect(parseBackup({ ...valid, cards: 'nope' })).toBeNull();
  });

  it('refuse une carte dont la matière manque', () => {
    expect(parseBackup({ ...valid, cards: [{ ...valid.cards[0], subjectId: 'absent' }] })).toBeNull();
  });
});
