/**
 * Registre des cours de Zya.
 *
 * Ajouter un cours (ex. Systèmes énergétiques) :
 *   1. Créer `courses/energie.ts` sur le modèle de `courses/circuits.ts`
 *      (`export const energie = defineCourse({ id: 'energie', ... })`).
 *   2. L'importer ici et l'ajouter à `COURSES`.
 *   3. Le retirer de `UPCOMING` (garder sa couleur `mood`).
 * Au prochain lancement, l'app installe le cours (matière, chapitres, cartes, QCM, problèmes).
 * Modifier un texte plus tard est sans risque : la progression des autres cartes est gardée.
 */
import { circuits } from './courses/circuits';
import { stats } from './courses/stats';
import type { Course, UpcomingCourse } from './types';

export const COURSES: readonly Course[] = [circuits, stats];

/** Annoncés dans le fil et les cours, en attente de leur contenu. */
export const UPCOMING: readonly UpcomingCourse[] = [
  { id: 'energie', short: 'Énergie', name: 'Systèmes énergétiques', mood: 'coral' },
  { id: 'mesure', short: 'Mesure', name: 'Mesure et instrumentation', mood: 'lilac' },
];

export type { Course, Chapter, ScrollCard, QuizQuestion, HardProblem, UpcomingCourse } from './types';
