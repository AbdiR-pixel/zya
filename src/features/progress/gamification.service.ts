import { BADGES } from '@/constants/badges';
import { addDays, dayKey, daysBetween, weekKey } from '@/lib/dates';
import type { UserStats } from '@/types';

/** Objectif quotidien volontairement bas : la friction du démarrage est l'ennemi (§51). */
export const DAILY_GOAL = 5;

/**
 * Série (§25) :
 *  · première session → 1
 *  · session le lendemain → +1
 *  · plusieurs sessions le même jour → inchangé
 *  · un jour manqué → retour à 1
 */
export function nextStreak(previousStreak: number, lastStudyDate: string | undefined, today: string): number {
  if (!lastStudyDate) return 1;
  const gap = daysBetween(lastStudyDate, today);
  if (gap === 0) return Math.max(1, previousStreak);
  if (gap === 1) return previousStreak + 1;
  return 1;
}

/** Le jour manqué tombe-t-il dans une semaine où le repos gratuit reste disponible ? */
function restAvailable(lastStudyDate: string, lastRestWeek: string | undefined): boolean {
  return weekKey(addDays(lastStudyDate, 1)) !== lastRestWeek;
}

/** Série avec un jour de repos gratuit par semaine : un seul jour manqué peut être pardonné. */
export function streakWithRest(
  previousStreak: number,
  lastStudyDate: string | undefined,
  lastRestWeek: string | undefined,
  today: string,
): { streak: number; lastRestWeek: string | undefined } {
  if (lastStudyDate && daysBetween(lastStudyDate, today) === 2 && restAvailable(lastStudyDate, lastRestWeek)) {
    return { streak: previousStreak + 1, lastRestWeek: weekKey(addDays(lastStudyDate, 1)) };
  }
  return { streak: nextStreak(previousStreak, lastStudyDate, today), lastRestWeek };
}

/** La série affichée à l'accueil expire d'elle-même, repos gratuit compris. */
export function displayedStreak(stats: UserStats, today: string = dayKey()): number {
  if (!stats.lastStudyDate) return 0;
  const gap = daysBetween(stats.lastStudyDate, today);
  if (gap <= 1) return stats.streakDays;
  return gap === 2 && restAvailable(stats.lastStudyDate, stats.lastRestWeek) ? stats.streakDays : 0;
}

export type StreakRisk = 'none' | 'today' | 'last_chance';

/**
 * « Série en danger » : `today` tant qu'on n'a pas révisé aujourd'hui,
 * `last_chance` si un jour de plus sans révision ferait perdre la série.
 */
export function streakRisk(stats: UserStats, today: string = dayKey()): StreakRisk {
  if (!stats.lastStudyDate || displayedStreak(stats, today) === 0) return 'none';
  const gap = daysBetween(stats.lastStudyDate, today);
  if (gap === 0) return 'none';
  if (gap === 2) return 'last_chance';
  return restAvailable(stats.lastStudyDate, stats.lastRestWeek) ? 'today' : 'last_chance';
}

export function newlyEarnedBadges(stats: UserStats): string[] {
  return BADGES.filter((badge) => badge.earned(stats) && !stats.badges.includes(badge.id)).map((b) => b.id);
}

export type SessionOutcome = {
  pointsEarned: number;
  cardsReviewed: number;
  correctAnswers: number;
  quizQuestions: number;
  masteredDelta: number;
  cardsMasteredTotal: number;
};

export type StatsUpdate = { stats: UserStats; newBadges: string[] };

/**
 * Applique une session terminée aux statistiques.
 * Fonction pure : la persistance est faite par l'appelant (§34).
 */
export function applySession(
  current: UserStats,
  outcome: SessionOutcome,
  now: Date = new Date(),
): StatsUpdate {
  const today = dayKey(now);
  const perfectQuiz = outcome.quizQuestions >= 5 && outcome.correctAnswers === outcome.cardsReviewed;
  const goalDoneToday = current.dailyGoalDate === today ? current.dailyGoalDone : 0;

  const streak = streakWithRest(current.streakDays, current.lastStudyDate, current.lastRestWeek, today);

  const stats: UserStats = {
    ...current,
    points: current.points + outcome.pointsEarned,
    streakDays: streak.streak,
    lastStudyDate: today,
    lastRestWeek: streak.lastRestWeek,
    sessionsCompleted: current.sessionsCompleted + 1,
    cardsMastered: outcome.cardsMasteredTotal,
    hadPerfectQuiz: current.hadPerfectQuiz || perfectQuiz,
    dailyGoalDone: goalDoneToday + outcome.cardsReviewed,
    dailyGoalDate: today,
  };

  const newBadges = newlyEarnedBadges(stats);
  return { stats: { ...stats, badges: [...stats.badges, ...newBadges] }, newBadges };
}

/** Compteur d'objectif du jour, remis à zéro automatiquement à minuit local. */
export function goalProgress(stats: UserStats, today: string = dayKey()): number {
  return stats.dailyGoalDate === today ? Math.min(stats.dailyGoalDone, DAILY_GOAL) : 0;
}
