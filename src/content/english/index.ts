import { COURSES } from '../index';
import { isHardProblem } from '../types';
import type { CourseEnglish } from './types';
import { circuitsEn } from './circuits';
import { energieEn } from './energie';
import { statsEn } from './stats';
import { mesureEn } from './mesure';
import { academicEn } from './academic';

export type { CourseEnglish, EnglishCard, EnglishChapter, EnglishProblem, EnglishQuiz } from './types';

/** Cours traduits ; un cours absent reste en français seulement. */
export const ENGLISH: Record<string, CourseEnglish> = {
  circuits: circuitsEn,
  energie: energieEn,
  stats: statsEn,
  mesure: mesureEn,
  academic: academicEn,
};

let index: Map<string, string> | null = null;

function put(map: Map<string, string>, fr: string | undefined, en: string | undefined) {
  const key = fr?.trim();
  const value = en?.trim();
  if (key && value && !map.has(key)) map.set(key, value);
}

/** Texte français exact → texte anglais, pour tous les cours traduits. */
function buildIndex(): Map<string, string> {
  const map = new Map<string, string>();
  for (const course of COURSES) {
    const english = ENGLISH[course.id];
    if (!english) continue;
    for (const chapter of course.chapters) {
      const en = english[chapter.id];
      if (!en) continue;
      chapter.cards.forEach((card, i) => {
        const e = en.cards[i];
        put(map, card.t, e?.t);
        put(map, card.b, e?.b);
        put(map, card.f, e?.f);
      });
      chapter.questions.forEach((question, i) => {
        const e = en.questions[i];
        if (!e) return;
        put(map, question.q, e.q);
        if (isHardProblem(question)) {
          if (!('steps' in e)) return;
          question.steps.forEach((step, j) => put(map, step, e.steps[j]));
          put(map, question.ans, e.ans);
        } else if ('o' in e) {
          question.o.forEach((option, j) => put(map, option, e.o[j]));
        }
      });
    }
  }
  return map;
}

/** Version anglaise d'un texte de cours, ou `undefined` s'il n'en a pas (ou s'il est déjà identique). */
export function englishOf(french: string | undefined): string | undefined {
  if (!french) return undefined;
  index ??= buildIndex();
  const en = index.get(french.trim());
  return en && en !== french.trim() ? en : undefined;
}

/** Mots (2 lettres ou plus) d'un texte, sans balises ni entités. */
function words(text: string): string {
  return (text.replace(/<[^>]*>|&[a-z]+;/g, ' ').match(/[A-Za-zÀ-ÖØ-öø-ÿ]{2,}/g) ?? []).join(' ').toLowerCase();
}

/**
 * Vrai quand l'anglais ne diffère du français que par les nombres (virgule ou point, espaces) :
 * « 1,5 » et « 1.5 ». Dans ce cas, inutile d'afficher les deux langues.
 */
export function sameWords(french: string, english: string): boolean {
  return words(french) === words(english);
}
