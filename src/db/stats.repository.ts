import { getDatabase } from './database';
import type { UserStats } from '@/types';

type StatsRow = {
  points: number;
  streakDays: number;
  lastStudyDate: string | null;
  lastRestWeek: string | null;
  sessionsCompleted: number;
  cardsMastered: number;
  hadPerfectQuiz: number;
  badges: string;
  dailyGoalDone: number;
  dailyGoalDate: string | null;
};

export const EMPTY_STATS: UserStats = {
  points: 0,
  streakDays: 0,
  sessionsCompleted: 0,
  cardsMastered: 0,
  hadPerfectQuiz: false,
  badges: [],
  dailyGoalDone: 0,
};

function toStats(row: StatsRow): UserStats {
  let badges: string[] = [];
  try {
    const parsed: unknown = JSON.parse(row.badges);
    if (Array.isArray(parsed)) badges = parsed.map(String);
  } catch {
    badges = [];
  }
  return {
    points: row.points,
    streakDays: row.streakDays,
    lastStudyDate: row.lastStudyDate ?? undefined,
    lastRestWeek: row.lastRestWeek ?? undefined,
    sessionsCompleted: row.sessionsCompleted,
    cardsMastered: row.cardsMastered,
    hadPerfectQuiz: row.hadPerfectQuiz === 1,
    badges,
    dailyGoalDone: row.dailyGoalDone,
    dailyGoalDate: row.dailyGoalDate ?? undefined,
  };
}

export const statsRepository = {
  async get(): Promise<UserStats> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<StatsRow>('SELECT * FROM user_stats WHERE id = 1');
    return row ? toStats(row) : { ...EMPTY_STATS };
  },

  async save(stats: UserStats): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      `UPDATE user_stats SET points = ?, streakDays = ?, lastStudyDate = ?, lastRestWeek = ?, sessionsCompleted = ?,
        cardsMastered = ?, hadPerfectQuiz = ?, badges = ?, dailyGoalDone = ?, dailyGoalDate = ?
       WHERE id = 1`,
      [
        stats.points,
        stats.streakDays,
        stats.lastStudyDate ?? null,
        stats.lastRestWeek ?? null,
        stats.sessionsCompleted,
        stats.cardsMastered,
        stats.hadPerfectQuiz ? 1 : 0,
        JSON.stringify(stats.badges),
        stats.dailyGoalDone,
        stats.dailyGoalDate ?? null,
      ],
    );
  },
};
