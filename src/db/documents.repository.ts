import { getDatabase } from './database';
import type { Document, DocumentType } from '@/types';

type DocumentRow = {
  id: string;
  subjectId: string;
  title: string;
  type: DocumentType;
  localUri: string | null;
  extractedText: string | null;
  createdAt: number;
};

function toDocument(row: DocumentRow): Document {
  return {
    id: row.id,
    subjectId: row.subjectId,
    title: row.title,
    type: row.type,
    localUri: row.localUri ?? undefined,
    extractedText: row.extractedText ?? undefined,
    createdAt: row.createdAt,
  };
}

export const documentsRepository = {
  async listBySubject(subjectId: string): Promise<(Document & { cards: number })[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<DocumentRow & { cards: number }>(
      `SELECT d.*, (SELECT COUNT(*) FROM cards c WHERE c.documentId = d.id) AS cards
       FROM documents d WHERE d.subjectId = ? ORDER BY d.createdAt DESC`,
      [subjectId],
    );
    return rows.map((row) => ({ ...toDocument(row), cards: row.cards }));
  },

  async find(id: string): Promise<Document | null> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<DocumentRow>('SELECT * FROM documents WHERE id = ?', [id]);
    return row ? toDocument(row) : null;
  },

  async insert(doc: Document): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      `INSERT INTO documents (id, subjectId, title, type, localUri, extractedText, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [doc.id, doc.subjectId, doc.title, doc.type, doc.localUri ?? null, doc.extractedText ?? null, doc.createdAt],
    );
  },

  async remove(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM reviews WHERE cardId IN (SELECT id FROM cards WHERE documentId = ?)', [id]);
    await db.runAsync('DELETE FROM cards WHERE documentId = ?', [id]);
    await db.runAsync('DELETE FROM documents WHERE id = ?', [id]);
  },

  async all(): Promise<Document[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<DocumentRow>('SELECT * FROM documents');
    return rows.map(toDocument);
  },
};
