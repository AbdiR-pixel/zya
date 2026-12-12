import type { MoodColor } from '@/constants/colors';

/**
 * Format d'un cours intégré à Zya.
 *
 * Le texte accepte un petit balisage : <b>, <sub>, <sup>, <br>, les entités &nbsp; &lt; &gt; &amp;,
 * et les helpers `fr(a, b)` (fraction) et `sq(a)` (racine) de `./markup`. Voir `src/features/content/rich.ts`.
 */

/** Carte du fil (doom-scroll) : une notion, courte. Devient une fiche dans les sessions. */
export type ScrollCard = {
  /** Titre. Commencer par « Attention » signale une correction des notes de cours. */
  t: string;
  /** Corps. */
  b: string;
  /** Formule mise en avant (facultative). */
  f?: string;
  /** Exemple ou image mentale (facultatif). */
  ex?: string;
};

/** QCM à 4 propositions. */
export type QuizQuestion = {
  q: string;
  o: [string, string, string, string];
  /** Index de la bonne réponse dans `o`. */
  a: number;
  /** Explication montrée après la réponse. */
  e: string;
};

/** Problème difficile, résolu étape par étape. */
export type HardProblem = {
  type: 'pb';
  q: string;
  steps: string[];
  ans: string;
  /** Vérification facultative. */
  check?: string;
};

export type Chapter = {
  /** Identifiant stable dans le cours (ne jamais le changer : la progression y est liée). */
  id: string;
  title: string;
  cards: ScrollCard[];
  questions: (QuizQuestion | HardProblem)[];
};

export type Course = {
  /** Identifiant stable (ne jamais le changer : la progression y est liée). */
  id: string;
  name: string;
  /** Nom court des filtres du fil. */
  short: string;
  /** Clé d'icône de `SUBJECT_ICONS` (book, math, physics…). */
  icon: string;
  /** Une ligne : enseignant, niveau, source. */
  description?: string;
  /** Couleur d'humeur du cours, partout dans l'app (pile, tuiles, fil). */
  mood: MoodColor;
  chapters: Chapter[];
};

/** Cours annoncé, sans contenu encore. */
export type UpcomingCourse = { id: string; short: string; name: string; mood: MoodColor };

export const isHardProblem = (question: QuizQuestion | HardProblem): question is HardProblem =>
  'type' in question && question.type === 'pb';

/** Identité : sert seulement à vérifier le format d'un cours à l'écriture. */
export const defineCourse = (course: Course): Course => course;
