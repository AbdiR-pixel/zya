import { cardsRepository } from '@/db/cards.repository';
import { getDatabase, reinstallCourses, wipeDatabase } from '@/db/database';
import { documentsRepository } from '@/db/documents.repository';
import { sessionsRepository } from '@/db/sessions.repository';
import { statsRepository } from '@/db/stats.repository';
import { subjectsRepository } from '@/db/subjects.repository';
import type { Card, Document, Review, StudySession, Subject, UserStats } from '@/types';
import type { BackupFile } from './export.service';

export type ParsedBackup = {
  subjects: Subject[];
  documents: Document[];
  cards: Card[];
  sessions: StudySession[];
  reviews: Review[];
  stats: UserStats;
};

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;
const hasStrings = (value: unknown, keys: string[]) => isObject(value) && keys.every((key) => typeof value[key] === 'string');

/**
 * Vérifie qu'une sauvegarde vient bien de l'app et qu'elle est cohérente avant de toucher
 * aux données. Renvoie null si elle est invalide : rien n'est alors effacé.
 */
export function parseBackup(raw: unknown): ParsedBackup | null {
  if (!isObject(raw) || raw.format !== 'revision-app-backup' || raw.version !== 1) return null;
  const lists = ['subjects', 'documents', 'cards', 'sessions', 'reviews'] as const;
  if (!lists.every((key) => Array.isArray(raw[key]))) return null;
  const backup = raw as unknown as BackupFile;
  if (!backup.subjects.every((s) => hasStrings(s, ['id', 'name']))) return null;
  if (!backup.cards.every((c) => hasStrings(c, ['id', 'subjectId', 'question', 'type']))) return null;
  const subjectIds = new Set((backup.subjects as Subject[]).map((s) => s.id));
  // Une carte orpheline casserait les clés étrangères : la sauvegarde est refusée.
  if (!(backup.cards as Card[]).every((card) => subjectIds.has(card.subjectId))) return null;
  if (!isObject(backup.stats)) return null;
  return {
    subjects: backup.subjects as Subject[],
    documents: backup.documents as Document[],
    cards: backup.cards as Card[],
    sessions: backup.sessions as StudySession[],
    reviews: backup.reviews as Review[],
    stats: backup.stats as UserStats,
  };
}

/** Remplace toutes les données locales par la sauvegarde, en une seule transaction. */
export async function restoreBackup(backup: ParsedBackup): Promise<void> {
  const db = await getDatabase();
  await db.withTransactionAsync(async () => {
    await wipeDatabase({ reinstallCourses: false });
    for (const subject of backup.subjects) await subjectsRepository.insert(subject);
    for (const doc of backup.documents) await documentsRepository.insert(doc);
    for (const card of backup.cards) await cardsRepository.insert(card);
    for (const session of backup.sessions) await sessionsRepository.insert(session);
    for (const review of backup.reviews) await sessionsRepository.addReview(review);
    await statsRepository.save(backup.stats);
  });
  // Une sauvegarde plus ancienne que le contenu actuel : les cartes manquantes sont ajoutées.
  await reinstallCourses();
}
