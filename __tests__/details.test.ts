import { COURSES } from '@/content';
import { DETAILS, findDetail, hasDetail } from '@/content/details';
import { builtInCardId, chapterDocumentId, mapCourse } from '@/features/content/course.mapper';
import { plainText } from '@/features/content/rich';

const NOW = 1_800_000_000_000;

describe('fiches détaillées du fil', () => {
  it('chaque fiche correspond à une carte existante', () => {
    for (const [courseId, chapters] of Object.entries(DETAILS)) {
      const course = COURSES.find((c) => c.id === courseId);
      expect(course).toBeDefined();
      for (const [chapterId, byTitle] of Object.entries(chapters)) {
        const chapter = course!.chapters.find((ch) => ch.id === chapterId);
        expect(chapter).toBeDefined();
        const titles = new Set(chapter!.cards.map((card) => card.t));
        expect(Object.keys(byTitle).filter((title) => !titles.has(title))).toEqual([]);
      }
    }
  });

  it('un cours qui a des fiches en a une pour chaque carte', () => {
    for (const courseId of Object.keys(DETAILS)) {
      const course = COURSES.find((c) => c.id === courseId)!;
      const missing = course.chapters.flatMap((chapter) =>
        chapter.cards.filter((card) => !DETAILS[courseId]?.[chapter.id]?.[card.t]).map((card) => `${chapter.id} · ${card.t}`),
      );
      expect(missing).toEqual([]);
    }
  });

  it('a un texte complet en français et en anglais, sans balise cassée', () => {
    for (const chapters of Object.values(DETAILS))
      for (const byTitle of Object.values(chapters))
        for (const detail of Object.values(byTitle)) {
          expect(detail.en.title.trim()).not.toBe('');
          for (const text of [detail.fr, detail.en])
            for (const field of [text.lead, text.definition, text.use, text.fields, text.example]) {
              expect(field.trim()).not.toBe('');
              expect(plainText(field)).not.toMatch(/<\/?[a-z]/i);
            }
        }
  });

  it('retrouve la fiche depuis l’identifiant de la carte du fil', () => {
    for (const courseId of Object.keys(DETAILS)) {
      const course = COURSES.find((c) => c.id === courseId)!;
      const rows = mapCourse(course, NOW);
      const chapter = course.chapters[0]!;
      const card = chapter.cards[0]!;
      const id = builtInCardId(course.id, chapterDocumentId(course.id, chapter.id), 'card', card.t);
      expect(rows.cards.some((row) => row.id === id)).toBe(true);
      expect(findDetail(id)?.card.t).toBe(card.t);
    }
    expect(hasDetail('zya-inconnu')).toBe(false);
  });
});
