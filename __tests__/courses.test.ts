import { COURSES } from '@/content';
import { circuits } from '@/content/courses/circuits';
import { isHardProblem, type Course } from '@/content/types';
import { chapterDocumentId, courseSubjectId, isCourseSubject, mapCourse } from '@/features/content/course.mapper';
import { hasMarkup, parseRich, plainText } from '@/features/content/rich';
import { buildFeed, isCorrectionCard, QUIZ_EVERY } from '@/features/feed/feed.service';
import { pointsFor, POINTS } from '@/features/study/scoring.service';

const NOW = 1_800_000_000_000;
const all = COURSES.map((course) => mapCourse(course, NOW));
const cards = all.flatMap((rows) => rows.cards);

/** Générateur pseudo-aléatoire reproductible pour les tests du fil. */
const seeded = (seed = 1) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

describe('contenu des cours', () => {
  it('reprend tout le contenu de la page Zya', () => {
    expect(COURSES.map((course) => course.id)).toEqual(['circuits', 'stats', 'mesure', 'energie', 'academic']);
    expect(cards.filter((card) => card.type === 'flashcard')).toHaveLength(230);
    expect(cards.filter((card) => card.type === 'mcq')).toHaveLength(181);
    expect(cards.filter((card) => card.type === 'problem')).toHaveLength(55);
    expect(cards.filter(isCorrectionCard)).toHaveLength(5);
  });

  it('a les chapitres 3 à 6 en circuits', () => {
    expect(circuits.chapters.map((chapter) => chapter.id)).toEqual(['ch3', 'ch4', 'ch5', 'ch6']);
  });

  it('a des QCM valides et des problèmes en plusieurs étapes', () => {
    for (const course of COURSES)
      for (const chapter of course.chapters)
        for (const question of chapter.questions) {
          if (isHardProblem(question)) {
            expect(question.steps.length).toBeGreaterThanOrEqual(2);
            expect(question.ans.trim()).not.toBe('');
          } else {
            expect(question.o).toHaveLength(4);
            expect(question.a).toBeGreaterThanOrEqual(0);
            expect(question.a).toBeLessThan(4);
            expect(new Set(question.o).size).toBe(4);
          }
        }
  });

  it('a un balisage que le lecteur comprend entièrement', () => {
    const texts = cards.flatMap((card) => [card.question, card.answer, card.explanation ?? '', card.formula ?? '', ...(card.steps ?? []), ...(card.choices ?? [])]);
    for (const text of texts) {
      const plain = plainText(text);
      expect(plain).not.toMatch(/<\/?[a-z]/i);
      expect(plain).not.toMatch(/&(nbsp|lt|gt|amp);/);
    }
  });
});

describe('cours → modèle ASH', () => {
  it('donne des identifiants uniques et stables', () => {
    const ids = cards.map((card) => card.id);
    expect(new Set(ids).size).toBe(ids.length);
    const again = COURSES.flatMap((course) => mapCourse(course, NOW + 5000).cards.map((card) => card.id));
    expect(again).toEqual(ids);
  });

  it('garde les identifiants quand une carte est ajoutée en tête', () => {
    const first = circuits.chapters[0]!;
    const changed: Course = {
      ...circuits,
      chapters: [{ ...first, cards: [{ t: 'Nouvelle carte', b: 'Texte' }, ...first.cards] }, ...circuits.chapters.slice(1)],
    };
    const before = new Set(mapCourse(circuits, NOW).cards.map((card) => card.id));
    const after = mapCourse(changed, NOW).cards.map((card) => card.id);
    expect(after.filter((id) => !before.has(id))).toHaveLength(1);
  });

  it('relie chaque carte à son chapitre et à sa matière', () => {
    const rows = mapCourse(circuits, NOW);
    expect(rows.subject.id).toBe(courseSubjectId('circuits'));
    expect(isCourseSubject(rows.subject.id)).toBe(true);
    expect(isCourseSubject('sub_abc')).toBe(false);
    expect(rows.documents.map((doc) => doc.id)).toEqual(['ch3', 'ch4', 'ch5', 'ch6'].map((id) => chapterDocumentId('circuits', id)));
    const docIds = new Set(rows.documents.map((doc) => doc.id));
    expect(rows.cards.every((card) => docIds.has(card.documentId ?? ''))).toBe(true);
    // Contenus listés du plus récent au plus ancien : le chapitre 3 doit avoir la date la plus grande.
    const dates = rows.documents.map((doc) => doc.createdAt);
    expect([...dates].sort((a, b) => b - a)).toEqual(dates);
  });

  it('transforme un QCM en carte mcq et un problème en carte problem', () => {
    const mcq = cards.find((card) => card.type === 'mcq')!;
    expect(mcq.answer).toBe(mcq.choices![mcq.correctIndex!]);
    const problem = cards.find((card) => card.type === 'problem')!;
    expect(problem.difficulty).toBe('hard');
    expect(problem.steps!.length).toBeGreaterThan(1);
    expect(problem.box).toBe(0);
    expect(problem.nextReviewAt).toBe(NOW);
  });

  it('change d’empreinte quand le contenu change', () => {
    const changed = { ...circuits, name: 'Circuits électriques I' };
    expect(mapCourse(changed, NOW).fingerprint).not.toBe(mapCourse(circuits, NOW).fingerprint);
    expect(mapCourse(circuits, NOW + 1).fingerprint).toBe(mapCourse(circuits, NOW).fingerprint);
  });
});

describe('balisage riche', () => {
  it('lit indices, gras, fractions et racines', () => {
    expect(plainText('V<sub>Th</sub> = <b>24 V</b>')).toBe('VTh = 24 V');
    expect(plainText('<span class="fr"><span>V</span><span>R</span></span>')).toBe('V sur R');
    expect(plainText('√<span class="sq">n</span>')).toBe('√n');
    expect(plainText('a&nbsp;&lt;&nbsp;b<br>c')).toBe('a < b\nc');
  });

  it('garde la structure des fractions imbriquées', () => {
    const nodes = parseRich('<span class="fr"><span>V<sub>1</sub></span><span>R<sub>1</sub> + R<sub>2</sub></span></span>');
    expect(nodes).toHaveLength(1);
    const fraction = nodes[0]!;
    expect(fraction.kind).toBe('fr');
    if (fraction.kind === 'fr') {
      expect(fraction.num).toEqual([{ kind: 'text', text: 'V' }, { kind: 'sub', children: [{ kind: 'text', text: '1' }] }]);
      expect(fraction.den).toHaveLength(4);
    }
  });

  it('laisse le texte simple intact et survit à un balisage cassé', () => {
    expect(hasMarkup('Texte simple')).toBe(false);
    expect(plainText('Texte simple')).toBe('Texte simple');
    expect(plainText('<b>pas fermé')).toBe('pas fermé');
    expect(plainText('fin </sub> orpheline')).toBe('fin  orpheline');
    expect(plainText('a < b sans balise')).toBe('a < b sans balise');
  });
});

describe('fil', () => {
  it('glisse un quiz flash toutes les 4 cartes, sans problème difficile', () => {
    const feed = buildFeed(cards, 'all', seeded());
    expect(feed.some((item) => item.card.type === 'problem')).toBe(false);
    feed.forEach((item, index) => {
      if (item.card.type === 'mcq') expect(feed[index - 1]?.card.type).toBe('flashcard');
    });
    const notions = feed.filter((item) => item.card.type === 'flashcard');
    expect(notions).toHaveLength(230);
    expect(feed.filter((item) => item.card.type === 'mcq')).toHaveLength(Math.floor(230 / QUIZ_EVERY));
  });

  it('filtre par cours, favoris et « À revoir »', () => {
    const stats = buildFeed(cards, { subjectId: courseSubjectId('stats') }, seeded());
    expect(stats.every((item) => item.card.subjectId === courseSubjectId('stats'))).toBe(true);
    const marked = cards.map((card, index) => ({ ...card, favorite: index % 10 === 0, flagged: index % 7 === 0 }));
    const fav = buildFeed(marked, 'fav', seeded());
    expect(fav.every((item) => item.card.favorite && item.card.type === 'flashcard')).toBe(true);
    const flagged = buildFeed(marked, 'flagged', seeded());
    expect(flagged.length).toBe(marked.filter((card) => card.flagged).length);
  });

  it('montre d’abord les cartes jamais vues', () => {
    const marked = cards.map((card, index) => ({ ...card, seenAt: index % 2 === 0 ? NOW : undefined }));
    const notions = buildFeed(marked, 'all', seeded()).filter((item) => item.card.type === 'flashcard');
    const firstSeen = notions.findIndex((item) => item.card.seenAt);
    expect(notions.slice(firstSeen).every((item) => item.card.seenAt)).toBe(true);
  });
});

describe('points des problèmes', () => {
  it('rapportent plus qu’un QCM', () => {
    expect(pointsFor({ type: 'problem' }, true)).toBe(POINTS.problemSolved);
    expect(pointsFor({ type: 'problem' }, false)).toBe(POINTS.problemMissed);
    expect(POINTS.problemSolved).toBeGreaterThan(POINTS.quizCorrect);
  });
});
