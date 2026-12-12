import * as SQLite from 'expo-sqlite';
import { syncCourses } from './courses.repository';
import { migrations } from './migrations';

export const DATABASE_NAME = 'zya.db';

let handle: Promise<SQLite.SQLiteDatabase> | null = null;

async function open(): Promise<SQLite.SQLiteDatabase> {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');
  await migrate(db);
  await installCourses(db);
  return db;
}

async function migrate(db: SQLite.SQLiteDatabase): Promise<void> {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let version = row?.user_version ?? 0;
  for (const migration of migrations) {
    if (migration.version > version) {
      await migration.up(db);
      await db.execAsync(`PRAGMA user_version = ${migration.version}`);
      version = migration.version;
    }
  }
}

/** Cours intégrés de Zya : un échec n'empêche jamais l'app de s'ouvrir. */
async function installCourses(db: SQLite.SQLiteDatabase): Promise<void> {
  try {
    await syncCourses(db);
  } catch (error) {
    console.warn('[zya] installation des cours impossible', error);
  }
}

/** Point d'accès unique : la connexion est ouverte une seule fois par lancement. */
export function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!handle) handle = open();
  return handle;
}

/** Supprime tout le contenu (Réglages → Supprimer toutes mes données, §58). */
export async function wipeDatabase(options: { reinstallCourses?: boolean } = {}): Promise<void> {
  const db = await getDatabase();
  await db.execAsync(`
    DELETE FROM leaderboard_entries;
    DELETE FROM study_invites;
    DELETE FROM friends;
    DELETE FROM reviews;
    DELETE FROM sessions;
    DELETE FROM cards;
    DELETE FROM documents;
    DELETE FROM subjects;
    DELETE FROM course_versions;
    UPDATE user_stats SET points = 0, streakDays = 0, lastStudyDate = NULL, lastRestWeek = NULL,
      sessionsCompleted = 0, cardsMastered = 0, hadPerfectQuiz = 0,
      badges = '[]', dailyGoalDone = 0, dailyGoalDate = NULL WHERE id = 1;
  `);
  // Les cours intégrés reviennent tout de suite, avec une progression vierge.
  if (options.reinstallCourses !== false) await installCourses(db);
}

/** Après une restauration : complète les cours intégrés sans toucher à la progression restaurée. */
export async function reinstallCourses(): Promise<void> {
  await installCourses(await getDatabase());
}
