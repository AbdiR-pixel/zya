import { COURSES, UPCOMING } from '@/content';
import { buddyNudge, nextToStudy, sessionMinutes } from '@/features/progress/buddy';
import { hello } from '@/lib/dates';

const subject = (id: string, due: number, cards = 10) => ({ id, name: id, stats: { due, cards } });
const base = { goalDone: 0, goalTarget: 5, canSuggestAccount: false, day: 1, hour: 15 };

describe('accueil Zya', () => {
  it('« Commencer » prend la matière la plus en retard, sinon la première avec des cartes', () => {
    expect(nextToStudy([subject('a', 2), subject('b', 9)])?.id).toBe('b');
    expect(nextToStudy([subject('a', 0, 0), subject('b', 0)])?.id).toBe('b');
    expect(nextToStudy([])).toBeUndefined();
  });

  it('durée annoncée : environ 30 s par carte, une minute au moins', () => {
    expect(sessionMinutes(9)).toBe(5);
    expect(sessionMinutes(0)).toBe(1);
  });

  it('la bulle de Bloub tient en une ligne et propose la matière en retard', () => {
    const nudge = buddyNudge({ ...base, subjects: [subject('Circuits', 3)] });
    expect(nudge).toMatchObject({ key: 'due', subjectId: 'Circuits', values: ['Circuits'] });
    expect(nudge!.message.length).toBeLessThan(40);
    expect(buddyNudge({ ...base, goalDone: 5, subjects: [subject('a', 3)] })?.subjectId).toBeUndefined();
    expect(buddyNudge({ ...base, subjects: [] })).toBeNull();
  });

  it('salutation selon l’heure', () => {
    expect(hello(new Date(2026, 0, 1, 9))).toBe('Bonjour');
    expect(hello(new Date(2026, 0, 1, 14))).toBe('Salut');
    expect(hello(new Date(2026, 0, 1, 21))).toBe('Bonsoir');
  });

  it('couleurs des cours : circuits soleil, stats ciel, énergie corail, mesure lilas, reporting baie', () => {
    const moods = Object.fromEntries([...COURSES, ...UPCOMING].map((course) => [course.id, course.mood]));
    expect(moods).toEqual({ circuits: 'sun', stats: 'sky', energie: 'coral', mesure: 'lilac', academic: 'berry' });
  });
});
