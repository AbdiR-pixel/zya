import type { SQLiteDatabase } from 'expo-sqlite';

/**
 * Migrations versionnées via `PRAGMA user_version`.
 * Chaque migration est idempotente et ne s'exécute qu'une fois.
 * On n'écrase jamais une base existante : les données de l'utilisatrice priment.
 */
export type Migration = { version: number; up: (db: SQLiteDatabase) => Promise<void> };

const m001: Migration = {
  version: 1,
  up: async (db) => {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS subjects (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        emoji TEXT,
        createdAt INTEGER NOT NULL,
        updatedAt INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS documents (
        id TEXT PRIMARY KEY NOT NULL,
        subjectId TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        type TEXT NOT NULL,
        localUri TEXT,
        extractedText TEXT,
        createdAt INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS cards (
        id TEXT PRIMARY KEY NOT NULL,
        subjectId TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
        documentId TEXT REFERENCES documents(id) ON DELETE SET NULL,
        type TEXT NOT NULL,
        question TEXT NOT NULL,
        answer TEXT NOT NULL,
        explanation TEXT,
        choices TEXT,
        correctIndex INTEGER,
        difficulty TEXT NOT NULL DEFAULT 'medium',
        level INTEGER NOT NULL DEFAULT 0,
        box INTEGER NOT NULL DEFAULT 0,
        nextReviewAt INTEGER NOT NULL,
        lastReviewedAt INTEGER,
        createdAt INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY NOT NULL,
        subjectId TEXT NOT NULL,
        mode TEXT NOT NULL,
        startedAt INTEGER NOT NULL,
        completedAt INTEGER,
        cardsReviewed INTEGER NOT NULL DEFAULT 0,
        correctAnswers INTEGER NOT NULL DEFAULT 0,
        pointsEarned INTEGER NOT NULL DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS reviews (
        id TEXT PRIMARY KEY NOT NULL,
        cardId TEXT NOT NULL,
        sessionId TEXT NOT NULL,
        result TEXT NOT NULL,
        reviewedAt INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS user_stats (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        points INTEGER NOT NULL DEFAULT 0,
        streakDays INTEGER NOT NULL DEFAULT 0,
        lastStudyDate TEXT,
        sessionsCompleted INTEGER NOT NULL DEFAULT 0,
        cardsMastered INTEGER NOT NULL DEFAULT 0,
        hadPerfectQuiz INTEGER NOT NULL DEFAULT 0,
        badges TEXT NOT NULL DEFAULT '[]',
        dailyGoalDone INTEGER NOT NULL DEFAULT 0,
        dailyGoalDate TEXT
      );

      CREATE INDEX IF NOT EXISTS idx_cards_subject ON cards(subjectId);
      CREATE INDEX IF NOT EXISTS idx_cards_due ON cards(subjectId, nextReviewAt);
      CREATE INDEX IF NOT EXISTS idx_documents_subject ON documents(subjectId);
      CREATE INDEX IF NOT EXISTS idx_reviews_card ON reviews(cardId);
      CREATE INDEX IF NOT EXISTS idx_sessions_subject ON sessions(subjectId);

      INSERT OR IGNORE INTO user_stats (id) VALUES (1);
    `);
  },
};

/** Jour de repos gratuit de la série. */
const m002: Migration = {
  version: 2,
  up: async (db) => {
    await db.execAsync('ALTER TABLE user_stats ADD COLUMN lastRestWeek TEXT;');
  },
};

/**
 * Version commerciale : amis, révision à plusieurs, classement.
 * Schéma préparé uniquement. Aucune interface ni aucun service ne l'utilise en v1.
 */
const m003: Migration = {
  version: 3,
  up: async (db) => {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS friends (
        id TEXT PRIMARY KEY NOT NULL,
        remoteUserId TEXT NOT NULL UNIQUE,
        displayName TEXT NOT NULL,
        status TEXT NOT NULL CHECK (status IN ('pending', 'accepted', 'blocked')),
        createdAt INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS study_invites (
        id TEXT PRIMARY KEY NOT NULL,
        friendId TEXT NOT NULL REFERENCES friends(id) ON DELETE CASCADE,
        subjectId TEXT REFERENCES subjects(id) ON DELETE SET NULL,
        status TEXT NOT NULL CHECK (status IN ('sent', 'accepted', 'declined', 'expired')),
        scheduledAt INTEGER,
        createdAt INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS leaderboard_entries (
        friendId TEXT NOT NULL REFERENCES friends(id) ON DELETE CASCADE,
        weekKey TEXT NOT NULL,
        points INTEGER NOT NULL DEFAULT 0,
        updatedAt INTEGER NOT NULL,
        PRIMARY KEY (friendId, weekKey)
      );

      CREATE INDEX IF NOT EXISTS idx_study_invites_friend ON study_invites(friendId);
      CREATE INDEX IF NOT EXISTS idx_study_invites_subject ON study_invites(subjectId);
    `);
  },
};

/**
 * Zya : cours intégrés et fil.
 * - `formula`, `steps` : cartes des cours (formule mise en avant, étapes d'un problème difficile).
 * - `favorite`, `flagged`, `seenAt` : état d'une carte dans le fil.
 * - `course_versions` : empreinte du contenu déjà installé, pour ne resynchroniser qu'au besoin.
 */
const m004: Migration = {
  version: 4,
  up: async (db) => {
    await db.execAsync(`
      ALTER TABLE cards ADD COLUMN formula TEXT;
      ALTER TABLE cards ADD COLUMN steps TEXT;
      ALTER TABLE cards ADD COLUMN favorite INTEGER NOT NULL DEFAULT 0;
      ALTER TABLE cards ADD COLUMN flagged INTEGER NOT NULL DEFAULT 0;
      ALTER TABLE cards ADD COLUMN seenAt INTEGER;

      CREATE TABLE IF NOT EXISTS course_versions (
        courseId TEXT PRIMARY KEY NOT NULL,
        fingerprint TEXT NOT NULL,
        syncedAt INTEGER NOT NULL
      );
    `);
  },
};

export const migrations: Migration[] = [m001, m002, m003, m004];
