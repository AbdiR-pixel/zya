import { getDatabase } from './database';
import type { Subject, SubjectWithStats } from '@/types';

type SubjectRow = {
  id: string;
  name: string;
  description: string | null;
  emoji: string | null;
  createdAt: number;
  updatedAt: number;
};

function toSubject(row: SubjectRow): Subject {
  return {
    id: row.id,
    name: row.name,
    description: row.description ?? undefined,
    emoji: row.emoji ?? undefined,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export const subjectsRepository = {
  async list(): Promise<Subject[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<SubjectRow>('SELECT * FROM subjects ORDER BY updatedAt DESC');
    return rows.map(toSubject);
  },

  async listWithStats(now: number = Date.now()): Promise<SubjectWithStats[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<SubjectRow & {
      documents: number;
      cards: number;
      due: number;
      mastered: number;
    }>(
      `SELECT s.*,
        (SELECT COUNT(*) FROM documents d WHERE d.subjectId = s.id) AS documents,
        (SELECT COUNT(*) FROM cards c WHERE c.subjectId = s.id) AS cards,
        (SELECT COUNT(*) FROM cards c WHERE c.subjectId = s.id AND c.nextReviewAt <= ?) AS due,
        (SELECT COUNT(*) FROM cards c WHERE c.subjectId = s.id AND c.box >= 3) AS mastered
       FROM subjects s ORDER BY s.updatedAt DESC`,
      [now],
    );
    return rows.map((row) => ({
      ...toSubject(row),
      stats: {
        documents: row.documents,
        cards: row.cards,
        due: row.due,
        mastered: row.mastered,
        progress: row.cards === 0 ? 0 : row.mastered / row.cards,
      },
    }));
  },

  async find(id: string): Promise<Subject | null> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<SubjectRow>('SELECT * FROM subjects WHERE id = ?', [id]);
    return row ? toSubject(row) : null;
  },

  async insert(subject: Subject): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      `INSERT INTO subjects (id, name, description, emoji, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        subject.id,
        subject.name,
        subject.description ?? null,
        subject.emoji ?? null,
        subject.createdAt,
        subject.updatedAt,
      ],
    );
  },

  async update(subject: Subject): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      `UPDATE subjects SET name = ?, description = ?, emoji = ?, updatedAt = ? WHERE id = ?`,
      [subject.name, subject.description ?? null, subject.emoji ?? null, subject.updatedAt, subject.id],
    );
  },

  async touch(id: string, at: number = Date.now()): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('UPDATE subjects SET updatedAt = ? WHERE id = ?', [at, id]);
  },

  /** Cascade : documents, cartes et révisions associées partent avec la matière. */
  async remove(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      'DELETE FROM reviews WHERE cardId IN (SELECT id FROM cards WHERE subjectId = ?)',
      [id],
    );
    await db.runAsync('DELETE FROM sessions WHERE subjectId = ?', [id]);
    await db.runAsync('DELETE FROM subjects WHERE id = ?', [id]);
  },
};
