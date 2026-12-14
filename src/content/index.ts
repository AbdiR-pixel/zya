/**
 * Registre des cours de Zya.
 *
 * Ajouter un cours :
 *   1. Créer `courses/<id>.ts` sur le modèle de `courses/circuits.ts`
 *      (`export const monCours = defineCourse({ id: '<id>', ... })`).
 *   2. L'importer ici et l'ajouter à `COURSES` (et le retirer de `UPCOMING` s'il y était annoncé).
 * Au prochain lancement, l'app installe le cours (matière, chapitres, cartes, QCM, problèmes).
 * Modifier un texte plus tard est sans risque : la progression des autres cartes est gardée.
 */
import { circuits } from './courses/circuits';
import { stats } from './courses/stats';
import { mesure } from './courses/mesure';
import { energie } from './courses/energie';
import { academic } from './courses/academic';
import type { Course, UpcomingCourse } from './types';

export const COURSES: readonly Course[] = [circuits, stats, mesure, energie, academic];

/** Annoncés dans le fil et les cours, en attente de leur contenu. */
export const UPCOMING: readonly UpcomingCourse[] = [];

export type { Course, Chapter, ScrollCard, QuizQuestion, HardProblem, UpcomingCourse } from './types';
