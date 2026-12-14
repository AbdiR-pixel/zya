import { isHardProblem, type Course } from '@/content/types';
import type { Card, Document, Subject } from '@/types';

/**
 * Traduit un cours intégré dans le modèle d'ASH, sans base de données (fonctions pures, testées) :
 * cours → matière, chapitre → contenu (document `course`), carte du fil → fiche,
 * QCM → carte `mcq`, problème difficile → carte `problem`.
 *
 * Les identifiants sont stables : ils dépendent du cours, du chapitre et du texte de la question,
 * jamais de la position. Réordonner ou ajouter des cartes ne fait perdre aucune progression.
 */

export const COURSE_PREFIX = 'zya-';

/** Ordre d'affichage stable, indépendant de la date d'installation. */
const ORDER_BASE = 1_700_000_000_000;

export const courseSubjectId = (courseId: string) => `${COURSE_PREFIX}${courseId}`;
export const chapterDocumentId = (courseId: string, chapterId: string) => `${COURSE_PREFIX}${courseId}-${chapterId}`;

/** Une matière intégrée ne se supprime ni ne se renomme : le contenu vient de l'app. */
export const isCourseSubject = (subjectId: string | undefined) => Boolean(subjectId?.startsWith(COURSE_PREFIX));

/** Empreinte djb2 en base 36 (même principe que la page Zya d'origine). */
export function fingerprint(text: string): string {
  let hash = 5381;
  for (let i = 0; i < text.length; i += 1) hash = ((hash * 33) ^ text.charCodeAt(i)) >>> 0;
  return hash.toString(36);
}

/** Identifiant d'une carte intégrée : cours, chapitre, nature et texte de la question. */
export const builtInCardId = (courseId: string, documentId: string, kind: string, key: string) =>
  `${COURSE_PREFIX}${fingerprint(`${courseId}|${documentId}|${kind}|${key}`)}`;

export type CourseRows = {
  subject: Omit<Subject, 'updatedAt'>;
  documents: Document[];
  /** Contenu des cartes. La progression (box, niveau, dates) est posée à l'insertion seulement. */
  cards: Card[];
  fingerprint: string;
};

export function mapCourse(course: Course, now: number = Date.now()): CourseRows {
  const subjectId = courseSubjectId(course.id);
  const documents: Document[] = [];
  const cards: Card[] = [];
  let order = 0;

  const base = (documentId: string, kind: string, key: string) => ({
    id: builtInCardId(course.id, documentId, kind, key),
    subjectId,
    documentId,
    level: 0,
    box: 0,
    nextReviewAt: now,
    createdAt: ORDER_BASE + order++,
  });

  course.chapters.forEach((chapter, chapterIndex) => {
    const documentId = chapterDocumentId(course.id, chapter.id);
    documents.push({
      id: documentId,
      subjectId,
      title: chapter.title,
      type: 'course',
      // Les contenus sont listés du plus récent au plus ancien : le 1er chapitre a la date la plus grande.
      createdAt: ORDER_BASE + (course.chapters.length - chapterIndex),
    });

    for (const card of chapter.cards) {
      cards.push({
        ...base(documentId, 'card', card.t),
        type: 'flashcard',
        question: card.t,
        answer: card.b,
        formula: card.f,
        explanation: card.ex,
        difficulty: 'easy',
      });
    }

    for (const question of chapter.questions) {
      if (isHardProblem(question)) {
        cards.push({
          ...base(documentId, 'pb', question.q),
          type: 'problem',
          question: question.q,
          answer: question.ans,
          steps: question.steps,
          explanation: question.check,
          difficulty: 'hard',
        });
      } else {
        cards.push({
          ...base(documentId, 'qcm', question.q),
          type: 'mcq',
          question: question.q,
          answer: question.o[question.a] ?? '',
          choices: [...question.o],
          correctIndex: question.a,
          explanation: question.e,
          difficulty: 'medium',
        });
      }
    }
  });

  return {
    subject: {
      id: subjectId,
      name: course.name,
      description: course.description,
      emoji: course.icon,
      createdAt: now,
    },
    documents,
    cards,
    fingerprint: fingerprint(JSON.stringify(course)),
  };
}
