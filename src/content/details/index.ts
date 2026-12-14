import { COURSES } from '@/content';
import type { Chapter, Course, ScrollCard } from '@/content/types';
import { builtInCardId, chapterDocumentId } from '@/features/content/course.mapper';
import type { CardDetail, CourseDetails } from './types';
import { energieDetails } from './energie';
import { academicDetails } from './academic';
import { mesureDetails } from './mesure';
import { statsDetails } from './stats';
import { circuitsDetails } from './circuits';

export type { CardDetail, CourseDetails, DetailText } from './types';

/** Fiches détaillées par cours. Un cours sans fiche garde ses cartes simples. */
export const DETAILS: Record<string, CourseDetails> = {
  energie: energieDetails,
  academic: academicDetails,
  mesure: mesureDetails,
  stats: statsDetails,
  circuits: circuitsDetails,
};

/** Nom anglais des cours qui ont des fiches (le reste de l'app reste en français). */
export const COURSE_NAME_EN: Record<string, string> = {
  energie: 'Energy systems',
  academic: 'Academic reporting',
  mesure: 'Measurement and instrumentation',
  stats: 'Statistics and data analysis',
  circuits: 'Electric circuits',
};

export type DetailEntry = { course: Course; chapter: Chapter; card: ScrollCard; detail: CardDetail };

let index: Map<string, DetailEntry> | null = null;

function buildIndex(): Map<string, DetailEntry> {
  const map = new Map<string, DetailEntry>();
  for (const course of COURSES) {
    const details = DETAILS[course.id];
    if (!details) continue;
    for (const chapter of course.chapters) {
      const byTitle = details[chapter.id];
      if (!byTitle) continue;
      const documentId = chapterDocumentId(course.id, chapter.id);
      for (const card of chapter.cards) {
        const detail = byTitle[card.t];
        if (detail) map.set(builtInCardId(course.id, documentId, 'card', card.t), { course, chapter, card, detail });
      }
    }
  }
  return map;
}

/** Fiche d'une carte du fil, par l'identifiant de la carte ; `undefined` si elle n'en a pas. */
export function findDetail(cardId: string): DetailEntry | undefined {
  index ??= buildIndex();
  return index.get(cardId);
}

export const hasDetail = (cardId: string): boolean => findDetail(cardId) !== undefined;

/** Minutes de lecture, à 200 mots par minute, au moins 1. */
export function readingMinutes(texts: string[]): number {
  const words = texts.join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
