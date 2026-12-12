import { getDatabase } from './database';
import type { Card, CardType, Difficulty, Document } from '@/types';

type CardRow = {
  id: string;
  subjectId: string;
  documentId: string | null;
  type: CardType;
  question: string;
  answer: string;
  explanation: string | null;
  choices: string | null;
  correctIndex: number | null;
  difficulty: Difficulty;
  level: number;
  box: number;
  nextReviewAt: number;
  lastReviewedAt: number | null;
  createdAt: number;
  formula: string | null;
  steps: string | null;
  favorite: number;
  flagged: number;
  seenAt: number | null;
};

export type CourseProgress = {
  subjectId: string;
  cards: number;
  cardsSeen: number;
  quizzes: number;
  quizzesPassed: number;
  problems: number;
  problemsSolved: number;
};

function parseList(value: string | null): string[] | undefined {
  if (!value) return undefined;
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : undefined;
  } catch {
    return undefined;
  }
}

function toCard(row: CardRow): Card {
  const choices = parseList(row.choices);
  return {
    id: row.id,
    subjectId: row.subjectId,
    documentId: row.documentId ?? undefined,
    type: row.type,
    question: row.question,
    answer: row.answer,
    explanation: row.explanation ?? undefined,
    choices,
    correctIndex: row.correctIndex ?? undefined,
    difficulty: row.difficulty,
    level: row.level,
    box: row.box,
    nextReviewAt: row.nextReviewAt,
    lastReviewedAt: row.lastReviewedAt ?? undefined,
    createdAt: row.createdAt,
    formula: row.formula ?? undefined,
    steps: parseList(row.steps),
    favorite: row.favorite === 1,
    flagged: row.flagged === 1,
    seenAt: row.seenAt ?? undefined,
  };
}

const INSERT_SQL = `INSERT INTO cards
  (id, subjectId, documentId, type, question, answer, explanation, choices, correctIndex,
   difficulty, level, box, nextReviewAt, lastReviewedAt, createdAt, formula, steps, favorite, flagged, seenAt)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

function insertParams(card: Card) {
  return [
    card.id,
    card.subjectId,
    card.documentId ?? null,
    card.type,
    card.question,
    card.answer,
    card.explanation ?? null,
    card.choices ? JSON.stringify(card.choices) : null,
    card.correctIndex ?? null,
    card.difficulty,
    card.level,
    card.box,
    card.nextReviewAt,
    card.lastReviewedAt ?? null,
    card.createdAt,
    card.formula ?? null,
    card.steps ? JSON.stringify(card.steps) : null,
    card.favorite ? 1 : 0,
    card.flagged ? 1 : 0,
    card.seenAt ?? null,
  ];
}

export const cardsRepository = {
  async listBySubject(subjectId: string): Promise<Card[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<CardRow>(
      'SELECT * FROM cards WHERE subjectId = ? ORDER BY createdAt DESC',
      [subjectId],
    );
    return rows.map(toCard);
  },

  async listByDocument(documentId: string): Promise<Card[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<CardRow>(
      'SELECT * FROM cards WHERE documentId = ? ORDER BY createdAt ASC',
      [documentId],
    );
    return rows.map(toCard);
  },

  async find(id: string): Promise<Card | null> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<CardRow>('SELECT * FROM cards WHERE id = ?', [id]);
    return row ? toCard(row) : null;
  },

  /** Cartes ratées pendant une session (au moins une réponse « à revoir »). */
  async missedInSession(sessionId: string): Promise<Card[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<CardRow>(
      `SELECT DISTINCT c.* FROM cards c
       JOIN reviews r ON r.cardId = c.id
       WHERE r.sessionId = ? AND r.result = 'again'
       ORDER BY c.createdAt ASC`,
      [sessionId],
    );
    return rows.map(toCard);
  },

  async insert(card: Card): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(INSERT_SQL, insertParams(card));
  },

  /** Import : une transaction unique pour des dizaines de cartes (pas de flash d'UI). */
  /** Un document importé et ses cartes, tout ou rien : jamais de document sans cartes. */
  async insertImport(doc: Document, cards: Card[]): Promise<void> {
    const db = await getDatabase();
    await db.withTransactionAsync(async () => {
      await db.runAsync(
        `INSERT INTO documents (id, subjectId, title, type, localUri, extractedText, createdAt)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [doc.id, doc.subjectId, doc.title, doc.type, doc.localUri ?? null, doc.extractedText ?? null, doc.createdAt],
      );
      for (const card of cards) {
        await db.runAsync(INSERT_SQL, insertParams(card));
      }
    });
  },

  async insertMany(cards: Card[]): Promise<void> {
    if (cards.length === 0) return;
    const db = await getDatabase();
    await db.withTransactionAsync(async () => {
      for (const card of cards) {
        await db.runAsync(INSERT_SQL, insertParams(card));
      }
    });
  },

  async update(card: Card): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      `UPDATE cards SET type = ?, question = ?, answer = ?, explanation = ?, choices = ?,
        correctIndex = ?, difficulty = ?, level = ?, box = ?, nextReviewAt = ?, lastReviewedAt = ?
       WHERE id = ?`,
      [
        card.type,
        card.question,
        card.answer,
        card.explanation ?? null,
        card.choices ? JSON.stringify(card.choices) : null,
        card.correctIndex ?? null,
        card.difficulty,
        card.level,
        card.box,
        card.nextReviewAt,
        card.lastReviewedAt ?? null,
        card.id,
      ],
    );
  },

  async remove(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM reviews WHERE cardId = ?', [id]);
    await db.runAsync('DELETE FROM cards WHERE id = ?', [id]);
  },

  async countMastered(): Promise<number> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM cards WHERE box >= 3');
    return row?.n ?? 0;
  },

  /**
   * File de révision (§50) : à revoir → faibles → jamais vues → maîtrisées.
   * Le tri est fait en SQL pour ne jamais charger toute la matière en mémoire.
   */
  async queueForSubject(
    subjectId: string,
    limit: number,
    now: number = Date.now(),
    types?: CardType[],
    documentId?: string,
  ): Promise<Card[]> {
    const db = await getDatabase();
    const hasTypes = Boolean(types && types.length > 0);
    const typeClause = hasTypes ? ` AND type IN (${types!.map(() => '?').join(',')})` : '';
    const documentClause = documentId ? ' AND documentId = ?' : '';
    const params: (string | number)[] = [
      subjectId,
      ...(hasTypes ? types! : []),
      ...(documentId ? [documentId] : []),
      now,
      limit,
    ];
    const rows = await db.getAllAsync<CardRow>(
      `SELECT * FROM cards
       WHERE subjectId = ?${typeClause}${documentClause}
       ORDER BY
         CASE WHEN nextReviewAt <= ? THEN 0 ELSE 1 END ASC,
         box ASC,
         CASE WHEN lastReviewedAt IS NULL THEN 0 ELSE 1 END ASC,
         nextReviewAt ASC
       LIMIT ?`,
      params,
    );
    return rows.map(toCard);
  },

  async dueCount(subjectId: string, now: number = Date.now()): Promise<number> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{ n: number }>(
      'SELECT COUNT(*) AS n FROM cards WHERE subjectId = ? AND nextReviewAt <= ?',
      [subjectId, now],
    );
    return row?.n ?? 0;
  },

  /** Fil : toutes les cartes et questions des cours intégrés (problèmes exclus). */
  async feedCards(): Promise<Card[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<CardRow>(
      `SELECT c.* FROM cards c JOIN documents d ON d.id = c.documentId
       WHERE d.type = 'course' AND c.type IN ('flashcard', 'mcq')
       ORDER BY c.createdAt ASC`,
    );
    return rows.map(toCard);
  },

  async setFavorite(id: string, favorite: boolean): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('UPDATE cards SET favorite = ? WHERE id = ?', [favorite ? 1 : 0, id]);
  },

  async setFlagged(id: string, flagged: boolean): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('UPDATE cards SET flagged = ? WHERE id = ?', [flagged ? 1 : 0, id]);
  },

  /** Première vue seulement : la date ne bouge plus ensuite. */
  async markSeen(id: string, now: number = Date.now()): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('UPDATE cards SET seenAt = ? WHERE id = ? AND seenAt IS NULL', [now, id]);
  },

  /**
   * Avancement des cours intégrés, par matière. Une question « réussie » a sa dernière réponse juste
   * (une erreur renvoie la carte en box 0).
   */
  async courseProgress(): Promise<CourseProgress[]> {
    const db = await getDatabase();
    return db.getAllAsync<CourseProgress>(
      `SELECT c.subjectId AS subjectId,
         SUM(c.type = 'flashcard') AS cards,
         SUM(c.type = 'flashcard' AND c.seenAt IS NOT NULL) AS cardsSeen,
         SUM(c.type = 'mcq') AS quizzes,
         SUM(c.type = 'mcq' AND c.box > 0) AS quizzesPassed,
         SUM(c.type = 'problem') AS problems,
         SUM(c.type = 'problem' AND c.box > 0) AS problemsSolved
       FROM cards c JOIN documents d ON d.id = c.documentId
       WHERE d.type = 'course'
       GROUP BY c.subjectId`,
    );
  },

  async all(): Promise<Card[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<CardRow>('SELECT * FROM cards ORDER BY createdAt ASC');
    return rows.map(toCard);
  },
};
