/**
 * Installation des cours dans une vraie base SQLite (module `node:sqlite` de Node 22),
 * derrière un petit adaptateur qui imite l'API asynchrone d'expo-sqlite.
 */
import type { SQLiteDatabase } from 'expo-sqlite';
import { circuits } from '@/content/courses/circuits';
import { stats } from '@/content/courses/stats';
import type { Course } from '@/content/types';
import { syncCourses } from '@/db/courses.repository';
import { migrations } from '@/db/migrations';
import { courseSubjectId } from '@/features/content/course.mapper';

type Params = (string | number | null)[];

/** Le strict nécessaire de `node:sqlite` (pas de @types/node dans le projet). */
type Statement = { run: (...p: Params) => unknown; get: (...p: Params) => unknown; all: (...p: Params) => unknown[] };
type RawDatabase = { exec: (sql: string) => void; prepare: (sql: string) => Statement };
declare const require: (id: string) => unknown;
const { DatabaseSync } = require('node:sqlite') as { DatabaseSync: new (path: string) => RawDatabase };

function openTestDatabase(): SQLiteDatabase {
  const raw = new DatabaseSync(':memory:');
  raw.exec('PRAGMA foreign_keys = ON;');
  const db = {
    execAsync: async (sql: string) => raw.exec(sql),
    runAsync: async (sql: string, params: Params = []) => raw.prepare(sql).run(...params),
    getFirstAsync: async (sql: string, params: Params = []) => raw.prepare(sql).get(...params) ?? null,
    getAllAsync: async (sql: string, params: Params = []) => raw.prepare(sql).all(...params),
    withTransactionAsync: async (task: () => Promise<void>) => {
      raw.exec('BEGIN');
      try {
        await task();
        raw.exec('COMMIT');
      } catch (error) {
        raw.exec('ROLLBACK');
        throw error;
      }
    },
  };
  return db as unknown as SQLiteDatabase;
}

async function freshDatabase() {
  const db = openTestDatabase();
  for (const migration of migrations) await migration.up(db);
  return db;
}

const count = async (db: SQLiteDatabase, sql: string, params: Params = []) =>
  (await db.getFirstAsync<{ n: number }>(sql, params))?.n ?? 0;

describe('installation des cours', () => {
  it('installe les deux cours avec leurs chapitres et toutes leurs cartes', async () => {
    const db = await freshDatabase();
    await syncCourses(db, [circuits, stats], 1000);
    expect(await count(db, 'SELECT COUNT(*) AS n FROM subjects')).toBe(2);
    expect(await count(db, "SELECT COUNT(*) AS n FROM documents WHERE type = 'course'")).toBe(9);
    expect(await count(db, "SELECT COUNT(*) AS n FROM cards WHERE type = 'flashcard'")).toBe(107);
    expect(await count(db, "SELECT COUNT(*) AS n FROM cards WHERE type = 'mcq'")).toBe(77);
    expect(await count(db, "SELECT COUNT(*) AS n FROM cards WHERE type = 'problem'")).toBe(34);
    const problem = await db.getFirstAsync<{ steps: string }>("SELECT steps FROM cards WHERE type = 'problem' LIMIT 1");
    expect(JSON.parse(problem!.steps).length).toBeGreaterThan(1);
  });

  it('garde la progression quand le texte d’un cours change', async () => {
    const db = await freshDatabase();
    await syncCourses(db, [circuits], 1000);
    const card = await db.getFirstAsync<{ id: string }>("SELECT id FROM cards WHERE type = 'mcq' LIMIT 1");
    await db.runAsync('UPDATE cards SET box = 3, level = 4, favorite = 1, flagged = 1, seenAt = 5 WHERE id = ?', [card!.id]);
    // Une carte de l'utilisatrice ajoutée à la main dans ce cours.
    await db.runAsync(
      `INSERT INTO cards (id, subjectId, type, question, answer, difficulty, nextReviewAt, createdAt)
       VALUES ('card_mine', ?, 'flashcard', 'Ma question', 'Ma réponse', 'medium', 0, 0)`,
      [courseSubjectId('circuits')],
    );

    const ch3 = circuits.chapters[0]!;
    const edited: Course = {
      ...circuits,
      name: 'Circuits électriques (v2)',
      chapters: [
        { ...ch3, cards: ch3.cards.slice(1), questions: ch3.questions },
        ...circuits.chapters.slice(1),
      ],
    };
    await syncCourses(db, [edited], 2000);

    const kept = await db.getFirstAsync<{ box: number; level: number; favorite: number; flagged: number; seenAt: number }>(
      'SELECT box, level, favorite, flagged, seenAt FROM cards WHERE id = ?',
      [card!.id],
    );
    expect(kept).toEqual({ box: 3, level: 4, favorite: 1, flagged: 1, seenAt: 5 });
    expect(await count(db, "SELECT COUNT(*) AS n FROM cards WHERE id = 'card_mine'")).toBe(1);
    expect(await count(db, "SELECT COUNT(*) AS n FROM cards WHERE type = 'flashcard' AND id != 'card_mine'")).toBe(63 - 1);
    const subject = await db.getFirstAsync<{ name: string }>('SELECT name FROM subjects WHERE id = ?', [courseSubjectId('circuits')]);
    expect(subject!.name).toBe('Circuits électriques (v2)');
  });

  it('ne réécrit rien quand le contenu n’a pas changé', async () => {
    const db = await freshDatabase();
    await syncCourses(db, [stats], 1000);
    await db.runAsync("UPDATE cards SET question = 'modifiée' WHERE type = 'mcq'");
    await syncCourses(db, [stats], 2000);
    expect(await count(db, "SELECT COUNT(*) AS n FROM cards WHERE question = 'modifiée'")).toBeGreaterThan(0);
  });

  it('réinstalle un cours après un effacement complet', async () => {
    const db = await freshDatabase();
    await syncCourses(db, [stats], 1000);
    await db.execAsync('DELETE FROM cards; DELETE FROM documents; DELETE FROM subjects; DELETE FROM course_versions;');
    await syncCourses(db, [stats], 2000);
    expect(await count(db, 'SELECT COUNT(*) AS n FROM cards')).toBeGreaterThan(0);
  });
});
