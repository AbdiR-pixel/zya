/**
 * Version anglaise d'un cours, pour la révision bilingue (anglais pour retenir, français pour comprendre).
 *
 * Même ordre que le cours français : chapitre par chapitre, une entrée par carte et par question.
 * On traduit ce qui se retient (titre, corps, question, propositions, étapes, réponse) ;
 * les explications et exemples restent en français. Unités, symboles et formules ne changent pas.
 * Même petit balisage que les cartes (<b>, <sub>, <sup>, <br>, fr(), sq(), entités).
 */
export type EnglishCard = {
  t: string;
  b: string;
  /** Seulement si la formule contient des mots à traduire. */
  f?: string;
};

export type EnglishQuiz = { q: string; o: [string, string, string, string] };

export type EnglishProblem = { q: string; steps: string[]; ans: string };

export type EnglishChapter = {
  cards: EnglishCard[];
  questions: (EnglishQuiz | EnglishProblem)[];
};

/** id du chapitre → version anglaise. */
export type CourseEnglish = Record<string, EnglishChapter>;
