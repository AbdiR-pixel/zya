import { COURSES } from '@/content';
import { ENGLISH, englishOf, sameWords } from '@/content/english';
import { isHardProblem } from '@/content/types';

/** La version anglaise suit le cours français pas à pas : même nombre et même nature d'éléments. */
describe('révision bilingue', () => {
  for (const [courseId, english] of Object.entries(ENGLISH)) {
    const course = COURSES.find((c) => c.id === courseId);

    it(`${courseId} : chaque chapitre, carte et question a sa version anglaise`, () => {
      expect(course).toBeDefined();
      if (!course) return;
      expect(Object.keys(english).sort()).toEqual(course.chapters.map((c) => c.id).sort());
      for (const chapter of course.chapters) {
        const en = english[chapter.id];
        expect(en?.cards.length).toBe(chapter.cards.length);
        expect(en?.questions.length).toBe(chapter.questions.length);
        en?.cards.forEach((card) => {
          expect(card.t.trim()).not.toBe('');
          expect(card.b.trim()).not.toBe('');
        });
        chapter.questions.forEach((question, i) => {
          const e = en?.questions[i];
          expect(e?.q.trim()).not.toBe('');
          if (isHardProblem(question)) {
            expect(e && 'steps' in e ? e.steps.length : -1).toBe(question.steps.length);
          } else {
            expect(e && 'o' in e ? e.o.length : -1).toBe(4);
          }
        });
      }
    });
  }

  it('retrouve l’anglais à partir du texte français exact', () => {
    const [courseId, english] = Object.entries(ENGLISH)[0] ?? [];
    const course = COURSES.find((c) => c.id === courseId);
    const chapter = course?.chapters[0];
    if (!english || !chapter?.cards[0]) return;
    expect(englishOf(chapter.cards[0].t)).toBe(english[chapter.id]?.cards[0]?.t.trim());
    expect(englishOf('Un texte qui n’est dans aucun cours')).toBeUndefined();
  });

  it('reconnaît quand seuls les nombres changent', () => {
    expect(sameWords('1,5', '1.5')).toBe(true);
    expect(sameWords('2 A, 4 A, 0,1 s', '2 A, 4 A, 0.1 s')).toBe(true);
    expect(sameWords('Un court-circuit', 'A short circuit')).toBe(false);
  });
});
