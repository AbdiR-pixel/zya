import { t } from '@/i18n';
import type { Card } from '@/types';

export type ExamQuestion = {
  id: string;
  /** Carte d'où vient la question : un examen ne contient rien d'autre que le cours. */
  cardId: string;
  kind: 'quiz' | 'theory';
  prompt: string;
  /** Toujours quatre propositions distinctes, A à D. */
  choices: string[];
  correctIndex: number;
  explanation: string;
};

/** Questions par examen, au plus. Sans assez de bonnes questions, l'examen est plus court. */
export const EXAM_SIZE = 10;
/** En dessous, pas d'examen blanc pour ce cours. */
export const EXAM_MIN = 5;
/** Réponse assez courte pour servir de choix (les fiches du fil, en paragraphes, n'en sont pas). */
const SHORT_ANSWER = 90;

type Rng = () => number;

/** Générateur à graine (mulberry32) : un même examen peut être reproduit et testé. */
function seededRng(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(rng: Rng, items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

const isQuizCard = (card: Card) =>
  (card.type === 'mcq' || card.type === 'true_false') &&
  (card.choices?.length ?? 0) === 4 &&
  new Set(card.choices).size === 4 &&
  card.correctIndex !== undefined &&
  card.correctIndex >= 0 &&
  card.correctIndex < 4;

const shortAnswer = (card: Card) => {
  const answer = card.answer.trim();
  return answer.length > 0 && answer.length <= SHORT_ANSWER && !answer.includes('\n');
};

/** Carte à réponse courte, posée en théorie (ni problème, ni QCM). */
const isTheoryCard = (card: Card) => card.type !== 'problem' && !isQuizCard(card) && shortAnswer(card);

function explanationOf(card: Card, correct: string): string {
  return card.explanation?.trim() || t('La bonne réponse est : {0}.', correct);
}

function quizQuestion(rng: Rng, card: Card): ExamQuestion {
  const choices = card.choices ?? [];
  const correct = choices[card.correctIndex ?? 0] ?? card.answer;
  const order = shuffled(rng, choices);
  return {
    id: `quiz-${card.id}`,
    cardId: card.id,
    kind: 'quiz',
    prompt: card.question,
    choices: order,
    correctIndex: order.indexOf(correct),
    explanation: explanationOf(card, correct),
  };
}

/** Leurres : réponses courtes d'autres cartes du même cours, du même chapitre d'abord. */
function theoryQuestion(rng: Rng, card: Card, pool: Card[]): ExamQuestion | null {
  const correct = card.answer.trim();
  const others = pool.filter((other) => other.id !== card.id && shortAnswer(other));
  const sameChapter = shuffled(rng, others.filter((other) => other.documentId === card.documentId));
  const rest = shuffled(rng, others.filter((other) => other.documentId !== card.documentId));
  const options = [...new Set([correct, ...[...sameChapter, ...rest].map((other) => other.answer.trim())])].slice(0, 4);
  if (options.length < 4) return null;
  const choices = shuffled(rng, options);
  return {
    id: `theory-${card.id}`,
    cardId: card.id,
    kind: 'theory',
    prompt: card.question,
    choices,
    correctIndex: choices.indexOf(correct),
    explanation: explanationOf(card, correct),
  };
}

/** Alterne les chapitres : une question de chacun à tour de rôle, dans l'ordre déjà mélangé. */
function mixChapters(questions: ExamQuestion[], chapterOf: Map<string, string>): ExamQuestion[] {
  const groups = new Map<string, ExamQuestion[]>();
  for (const question of questions) {
    const key = chapterOf.get(question.cardId) ?? '';
    groups.set(key, [...(groups.get(key) ?? []), question]);
  }
  const lists = [...groups.values()];
  const mixed: ExamQuestion[] = [];
  for (let round = 0; mixed.length < questions.length; round += 1) {
    for (const list of lists) if (list[round]) mixed.push(list[round] as ExamQuestion);
  }
  return mixed;
}

export type ExamInput = { cards: Card[]; seed: number; size?: number };

/** Une IA pourra plus tard implémenter cette interface sans changer l'écran. */
export interface ExamProvider {
  generate(input: ExamInput): ExamQuestion[];
}

/**
 * Examen blanc tiré uniquement des cartes du cours, sans IA : ses QCM d'abord, puis ses cartes à
 * réponse courte en questions de théorie (leurres pris dans le même cours). Les chapitres sont
 * mélangés. S'il n'y a pas assez de bonnes questions, l'examen est plus court : jamais de remplissage.
 */
export const localExamProvider: ExamProvider = {
  generate({ cards, seed, size = EXAM_SIZE }) {
    const rng = seededRng(seed);
    const picked: ExamQuestion[] = [];
    for (const card of shuffled(rng, cards.filter(isQuizCard))) {
      if (picked.length >= size) break;
      picked.push(quizQuestion(rng, card));
    }
    for (const card of shuffled(rng, cards.filter(isTheoryCard))) {
      if (picked.length >= size) break;
      const question = theoryQuestion(rng, card, cards);
      if (question) picked.push(question);
    }
    const chapterOf = new Map(cards.map((card) => [card.id, card.documentId ?? ''] as const));
    return mixChapters(shuffled(rng, picked), chapterOf);
  },
};

/** Nombre de questions qu'un examen de ce cours peut poser (pour cacher l'examen s'il en a trop peu). */
export function examQuestionCount(cards: Card[]): number {
  return localExamProvider.generate({ cards, seed: 1 }).length;
}

export const examAvailable = (cards: Card[]) => examQuestionCount(cards) >= EXAM_MIN;
