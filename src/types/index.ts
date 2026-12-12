/**
 * Modèle de données du MVP (cahier des charges §30).
 * Toutes les entités sont locales : rien ne quitte l'appareil.
 */

export type Subject = {
  id: string;
  name: string;
  description?: string;
  emoji?: string;
  createdAt: number;
  updatedAt: number;
};

/** `course` : chapitre d'un cours intégré à Zya (voir `src/content`). */
export type DocumentType = 'pdf' | 'text' | 'course';

export type Document = {
  id: string;
  subjectId: string;
  title: string;
  type: DocumentType;
  localUri?: string;
  extractedText?: string;
  createdAt: number;
};

/** `problem` : problème difficile en plusieurs étapes (cours intégrés). */
export type CardType = 'flashcard' | 'mcq' | 'true_false' | 'open' | 'problem';
export type Difficulty = 'easy' | 'medium' | 'hard';

export type Card = {
  id: string;
  subjectId: string;
  documentId?: string;
  type: CardType;
  question: string;
  answer: string;
  explanation?: string;
  choices?: string[];
  correctIndex?: number;
  difficulty: Difficulty;
  /** Niveau de maîtrise 0→4 (§17), dérivé de la box. */
  level: number;
  /** Box de répétition espacée 0→3 (§18). */
  box: number;
  nextReviewAt: number;
  lastReviewedAt?: number;
  createdAt: number;
  /** Cours intégrés : formule mise en avant sur la carte du fil. */
  formula?: string;
  /** Problème difficile : étapes de la solution, dans l'ordre. */
  steps?: string[];
  /** Fil : carte gardée en favori. */
  favorite?: boolean;
  /** Fil : carte marquée « À revoir ». */
  flagged?: boolean;
  /** Fil : première fois que la carte a été vue. */
  seenAt?: number;
};

export type StudyMode = 'quick' | 'flashcards' | 'quiz' | 'challenge' | 'problems';

export type StudySession = {
  id: string;
  subjectId: string;
  mode: StudyMode;
  startedAt: number;
  completedAt?: number;
  cardsReviewed: number;
  correctAnswers: number;
  pointsEarned: number;
};

export type ReviewResult = 'again' | 'hard' | 'good' | 'easy';

export type Review = {
  id: string;
  cardId: string;
  sessionId: string;
  result: ReviewResult;
  reviewedAt: number;
};

export type UserStats = {
  points: number;
  streakDays: number;
  /** Date ISO courte (YYYY-MM-DD) de la dernière session terminée. */
  lastStudyDate?: string;
  /** Semaine (lundi) où le jour de repos gratuit a été utilisé. */
  lastRestWeek?: string;
  sessionsCompleted: number;
  cardsMastered: number;
  hadPerfectQuiz: boolean;
  badges: string[];
  /** Cartes révisées aujourd'hui, pour l'objectif quotidien (§7). */
  dailyGoalDone: number;
  dailyGoalDate?: string;
};

export type SubjectStats = {
  documents: number;
  cards: number;
  due: number;
  mastered: number;
  /** 0 → 1 */
  progress: number;
};

export type SubjectWithStats = Subject & { stats: SubjectStats };

/** Brouillon de carte produit par l'import texte / PDF avant validation. */
export type DraftCard = {
  tempId: string;
  type: Extract<CardType, 'flashcard' | 'mcq'>;
  question: string;
  answer: string;
  choices?: string[];
  correctIndex?: number;
  difficulty: Difficulty;
  /** Explication simple (cartes de l'IA), reprise par « Je n'ai pas compris ». */
  explanation?: string;
  selected: boolean;
};

export type LoadState = 'idle' | 'loading' | 'success' | 'error';
