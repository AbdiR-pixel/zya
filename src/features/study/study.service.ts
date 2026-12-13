import { cardsRepository } from '@/db/cards.repository';
import { sessionsRepository } from '@/db/sessions.repository';
import { statsRepository } from '@/db/stats.repository';
import { subjectsRepository } from '@/db/subjects.repository';
import { applySession } from '@/features/progress/gamification.service';
import { resultFor, schedule } from '@/features/study/leitner.service';
import { feedbackMessage, pointsFor } from '@/features/study/scoring.service';
import { createId } from '@/lib/ids';
import { interleave, shuffle } from '@/lib/shuffle';
export { SESSION_SIZES, DEFAULT_SESSION_SIZE, type SessionSize } from './session-size';
import type { MoodColor } from '@/constants/colors';
import type { Card, CardType, StudyMode, StudySession, UserStats } from '@/types';

/** Taille de session proposée par défaut (réglage de session et pile de l'accueil). */

/** Les problèmes difficiles ont leur propre mode : ils ne se glissent pas dans une session rapide. */
const EVERYDAY_TYPES: CardType[] = ['flashcard', 'open', 'mcq', 'true_false'];

const TYPES_BY_MODE: Record<StudyMode, CardType[] | undefined> = {
  quick: EVERYDAY_TYPES,
  flashcards: ['flashcard', 'open'],
  quiz: ['mcq', 'true_false'],
  challenge: EVERYDAY_TYPES,
  problems: ['problem'],
};

export const MODE_LABELS: Record<StudyMode, { title: string; description: string }> = {
  quick: { title: 'Rapide', description: 'Ce qui est à revoir, tout de suite' },
  flashcards: { title: 'Fiches', description: 'Question, réponse, auto-évaluation' },
  quiz: { title: 'Quiz', description: 'Questions à choix multiples' },
  challenge: { title: 'Défi', description: 'Fiches et QCM mélangés' },
  problems: { title: 'Problèmes', description: 'Difficiles, en plusieurs étapes' },
};

/**
 * Couleur de chaque mode, comme la maquette ASH : le fond de la session et le sélecteur.
 * Rapide = lilas (réviser), Fiches = ciel (apprendre), Quiz = soleil, Défi = mousse, Problèmes = corail.
 */
export const MODE_MOODS: Record<StudyMode, MoodColor> = { quick: 'lilac', flashcards: 'sky', quiz: 'sun', challenge: 'moss', problems: 'coral' };

export type StartedSession = { session: StudySession; queue: Card[] };

/** Construit la file de révision d'une session (§49, §50). */
export async function buildQueue(
  subjectId: string,
  mode: StudyMode,
  size: number,
  now: number = Date.now(),
  documentId?: string,
): Promise<Card[]> {
  if (mode === 'challenge') {
    const half = Math.ceil(size / 2);
    const [flash, quiz] = await Promise.all([
      cardsRepository.queueForSubject(subjectId, half, now, ['flashcard', 'open'], documentId),
      cardsRepository.queueForSubject(subjectId, size - half, now, ['mcq', 'true_false'], documentId),
    ]);
    const mixed = interleave(flash, quiz).slice(0, size);
    // Si une famille manque, on complète avec ce qui reste de plus prioritaire.
    if (mixed.length < size) {
      const extra = await cardsRepository.queueForSubject(subjectId, size, now, EVERYDAY_TYPES, documentId);
      for (const card of extra) {
        if (mixed.length >= size) break;
        if (!mixed.some((c) => c.id === card.id)) mixed.push(card);
      }
    }
    return mixed;
  }
  const types = TYPES_BY_MODE[mode];
  const queue = await cardsRepository.queueForSubject(subjectId, size, now, types, documentId);
  return mode === 'quiz' ? shuffle(queue) : queue;
}

export async function startSession(params: {
  subjectId: string;
  mode: StudyMode;
  size: number;
  /** Limite la session à un seul contenu (topic) de la matière. */
  documentId?: string;
  /** Rejouer seulement les cartes ratées d'une session précédente. */
  retryOf?: string;
}): Promise<StartedSession | null> {
  const now = Date.now();
  const queue = params.retryOf
    ? (await cardsRepository.missedInSession(params.retryOf)).slice(0, params.size)
    : await buildQueue(params.subjectId, params.mode, params.size, now, params.documentId);
  if (queue.length === 0) return null;

  const session: StudySession = {
    id: createId('ses'),
    subjectId: params.subjectId,
    mode: params.mode,
    startedAt: now,
    cardsReviewed: 0,
    correctAnswers: 0,
    pointsEarned: 0,
  };
  await sessionsRepository.insert(session);
  return { session, queue };
}

export type AnswerOutcome = {
  correct: boolean;
  points: number;
  message: string;
  promoted: boolean;
  masteredNow: boolean;
  newLevel: number;
};

/** Enregistre une réponse : carte mise à jour + trace `reviews` (§49). */
export async function answerCard(
  session: StudySession,
  card: Card,
  correct: boolean,
  now: number = Date.now(),
): Promise<AnswerOutcome> {
  const outcome = schedule(card, correct, now);
  await cardsRepository.update({
    ...card,
    box: outcome.box,
    level: outcome.level,
    nextReviewAt: outcome.nextReviewAt,
    lastReviewedAt: outcome.lastReviewedAt,
  });
  await sessionsRepository.addReview({
    id: createId('rev'),
    cardId: card.id,
    sessionId: session.id,
    result: resultFor(correct, card.difficulty),
    reviewedAt: now,
  });
  return {
    correct,
    points: pointsFor(card, correct),
    message: feedbackMessage(correct, outcome.promoted),
    promoted: outcome.promoted,
    masteredNow: outcome.masteredNow,
    newLevel: outcome.level,
  };
}

export type SessionResult = {
  session: StudySession;
  stats: UserStats;
  newBadges: string[];
  masteredDelta: number;
  /** La série a gagné un jour avec cette session : on fait la fête. */
  streakUp: boolean;
};

/** Clôture : XP → série → badges → récapitulatif (§49). */
export async function finishSession(params: {
  session: StudySession;
  cardsReviewed: number;
  correctAnswers: number;
  pointsEarned: number;
  quizQuestions: number;
  masteredDelta: number;
}): Promise<SessionResult> {
  const completed: StudySession = {
    ...params.session,
    completedAt: Date.now(),
    cardsReviewed: params.cardsReviewed,
    correctAnswers: params.correctAnswers,
    pointsEarned: params.pointsEarned,
  };
  await sessionsRepository.complete(completed);
  await subjectsRepository.touch(completed.subjectId);

  const [current, cardsMasteredTotal] = await Promise.all([
    statsRepository.get(),
    cardsRepository.countMastered(),
  ]);

  const { stats, newBadges } = applySession(current, {
    pointsEarned: params.pointsEarned,
    cardsReviewed: params.cardsReviewed,
    correctAnswers: params.correctAnswers,
    quizQuestions: params.quizQuestions,
    masteredDelta: params.masteredDelta,
    cardsMasteredTotal,
  });
  await statsRepository.save(stats);

  return {
    session: completed,
    stats,
    newBadges,
    masteredDelta: params.masteredDelta,
    streakUp: stats.streakDays > current.streakDays,
  };
}
