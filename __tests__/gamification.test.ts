import { applySession, displayedStreak, nextStreak, streakWithRest, streakRisk } from '@/features/progress/gamification.service';
import { levelForXp, levelProgress } from '@/constants/levels';
import type { UserStats } from '@/types';

const base: UserStats = {
  points: 0,
  streakDays: 0,
  sessionsCompleted: 0,
  cardsMastered: 0,
  hadPerfectQuiz: false,
  badges: [],
  dailyGoalDone: 0,
};

describe('série', () => {
  it('démarre à 1', () => expect(nextStreak(0, undefined, '2026-01-10')).toBe(1));
  it('augmente le lendemain', () => expect(nextStreak(4, '2026-01-09', '2026-01-10')).toBe(5));
  it('n’augmente pas deux fois le même jour', () => expect(nextStreak(4, '2026-01-10', '2026-01-10')).toBe(4));
  it('repart à 1 après un jour manqué', () => expect(nextStreak(9, '2026-01-07', '2026-01-10')).toBe(1));
  it('affiche 0 quand la série est expirée', () => {
    expect(displayedStreak({ ...base, streakDays: 6, lastStudyDate: '2026-01-01' }, '2026-01-10')).toBe(0);
  });
});

describe('fin de session', () => {
  it('cumule XP, série, badges et objectif du jour', () => {
    const { stats, newBadges } = applySession(
      base,
      { pointsEarned: 42, cardsReviewed: 10, correctAnswers: 10, quizQuestions: 6, masteredDelta: 2, cardsMasteredTotal: 2 },
      new Date('2026-01-10T10:00:00'),
    );
    expect(stats.points).toBe(42);
    expect(stats.streakDays).toBe(1);
    expect(stats.hadPerfectQuiz).toBe(true);
    expect(newBadges).toEqual(expect.arrayContaining(['first_step', 'flawless']));
    expect(stats.dailyGoalDone).toBe(10);
  });

  it('ne redonne jamais un badge déjà obtenu', () => {
    const first = applySession(
      base,
      { pointsEarned: 10, cardsReviewed: 5, correctAnswers: 5, quizQuestions: 0, masteredDelta: 0, cardsMasteredTotal: 0 },
      new Date('2026-01-10T10:00:00'),
    );
    const second = applySession(
      first.stats,
      { pointsEarned: 5, cardsReviewed: 5, correctAnswers: 3, quizQuestions: 0, masteredDelta: 0, cardsMasteredTotal: 0 },
      new Date('2026-01-11T10:00:00'),
    );
    expect(second.newBadges).not.toContain('first_step');
    expect(second.stats.streakDays).toBe(2);
    expect(second.stats.dailyGoalDone).toBe(5);
  });
});

describe('niveaux', () => {
  it('place l’utilisatrice au bon palier', () => {
    expect(levelForXp(0).level).toBe(1);
    expect(levelForXp(160).level).toBe(3);
  });
  it('sature au niveau maximum', () => {
    expect(levelForXp(99_999).nextXp).toBeNull();
    expect(levelProgress(99_999)).toBe(1);
  });
});

describe('jour de repos et série en danger', () => {
  const base = { points: 0, sessionsCompleted: 1, cardsMastered: 0, hadPerfectQuiz: false, badges: [], dailyGoalDone: 0 };

  it('pardonne un seul jour manqué par semaine', () => {
    // Lundi 12 janvier 2026 étudié, mardi manqué, mercredi étudié.
    const first = streakWithRest(5, '2026-01-12', undefined, '2026-01-14');
    expect(first).toEqual({ streak: 6, lastRestWeek: '2026-01-12' });
    // Même semaine : jeudi étudié, vendredi manqué, samedi étudié.
    expect(streakWithRest(7, '2026-01-15', first.lastRestWeek, '2026-01-17').streak).toBe(1);
  });

  it('remet le repos à disposition la semaine suivante', () => {
    expect(streakWithRest(7, '2026-01-18', '2026-01-12', '2026-01-20').streak).toBe(8);
  });

  it('remet la série à 1 après deux jours manqués', () => {
    expect(streakWithRest(5, '2026-01-12', undefined, '2026-01-15').streak).toBe(1);
  });

  it('signale le danger seulement si la série est vivante et pas encore tenue aujourd’hui', () => {
    const stats = { ...base, streakDays: 5, lastStudyDate: '2026-01-13' };
    expect(streakRisk(stats, '2026-01-13')).toBe('none');
    expect(streakRisk(stats, '2026-01-14')).toBe('today');
    expect(streakRisk(stats, '2026-01-15')).toBe('last_chance');
    expect(streakRisk(stats, '2026-01-16')).toBe('none');
    expect(displayedStreak(stats, '2026-01-16')).toBe(0);
  });
});
