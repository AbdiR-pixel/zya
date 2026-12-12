import { getDatabase } from './database';
import type { Review, StudyMode, StudySession } from '@/types';

type SessionRow = {
  id: string;
  subjectId: string;
  mode: StudyMode;
  startedAt: number;
  completedAt: number | null;
  cardsReviewed: number;
  correctAnswers: number;
  pointsEarned: number;
};

function toSession(row: SessionRow): StudySession {
  return {
    id: row.id,
    subjectId: row.subjectId,
    mode: row.mode,
    startedAt: row.startedAt,
    completedAt: row.completedAt ?? undefined,
    cardsReviewed: row.cardsReviewed,
    correctAnswers: row.correctAnswers,
    pointsEarned: row.pointsEarned,
  };
}

export const sessionsRepository = {
  async insert(session: StudySession): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      `INSERT INTO sessions (id, subjectId, mode, startedAt, completedAt, cardsReviewed, correctAnswers, pointsEarned)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        session.id,
        session.subjectId,
        session.mode,
        session.startedAt,
        session.completedAt ?? null,
        session.cardsReviewed,
        session.correctAnswers,
        session.pointsEarned,
      ],
    );
  },

  async complete(session: StudySession): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      `UPDATE sessions SET completedAt = ?, cardsReviewed = ?, correctAnswers = ?, pointsEarned = ? WHERE id = ?`,
      [
        session.completedAt ?? Date.now(),
        session.cardsReviewed,
        session.correctAnswers,
        session.pointsEarned,
        session.id,
      ],
    );
  },

  async recent(limit = 10): Promise<StudySession[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<SessionRow>(
      'SELECT * FROM sessions WHERE completedAt IS NOT NULL ORDER BY completedAt DESC LIMIT ?',
      [limit],
    );
    return rows.map(toSession);
  },

  async lastCompleted(): Promise<StudySession | null> {
    const rows = await this.recent(1);
    return rows[0] ?? null;
  },

  /** Cartes révisées depuis un instant donné — objectif du jour. */
  async cardsReviewedSince(timestamp: number): Promise<number> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{ n: number }>(
      'SELECT COALESCE(SUM(cardsReviewed), 0) AS n FROM sessions WHERE completedAt >= ?',
      [timestamp],
    );
    return row?.n ?? 0;
  },

  async countCompleted(): Promise<number> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{ n: number }>(
      'SELECT COUNT(*) AS n FROM sessions WHERE completedAt IS NOT NULL',
    );
    return row?.n ?? 0;
  },

  async addReview(review: Review): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      'INSERT INTO reviews (id, cardId, sessionId, result, reviewedAt) VALUES (?, ?, ?, ?, ?)',
      [review.id, review.cardId, review.sessionId, review.result, review.reviewedAt],
    );
  },

  async reviewsForCard(cardId: string): Promise<Review[]> {
    const db = await getDatabase();
    return db.getAllAsync<Review>(
      'SELECT * FROM reviews WHERE cardId = ? ORDER BY reviewedAt DESC',
      [cardId],
    );
  },

  async allSessions(): Promise<StudySession[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<SessionRow>('SELECT * FROM sessions');
    return rows.map(toSession);
  },

  /** Horodatages des révisions, pour la carte de chaleur. */
  async reviewTimesSince(since: number): Promise<number[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<{ reviewedAt: number }>(
      'SELECT reviewedAt FROM reviews WHERE reviewedAt >= ?',
      [since],
    );
    return rows.map((row) => row.reviewedAt);
  },

  async allReviews(): Promise<Review[]> {
    const db = await getDatabase();
    return db.getAllAsync<Review>('SELECT * FROM reviews');
  },
};
