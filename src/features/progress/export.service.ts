import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { cardsRepository } from '@/db/cards.repository';
import { documentsRepository } from '@/db/documents.repository';
import { sessionsRepository } from '@/db/sessions.repository';
import { statsRepository } from '@/db/stats.repository';
import { subjectsRepository } from '@/db/subjects.repository';

/**
 * Export local (§59) : un fichier JSON que l'utilisatrice contrôle entièrement.
 * Rien n'est envoyé nulle part — c'est elle qui choisit la destination du partage.
 */
export type BackupFile = {
  format: 'revision-app-backup';
  version: 1;
  exportedAt: string;
  subjects: unknown[];
  documents: unknown[];
  cards: unknown[];
  sessions: unknown[];
  reviews: unknown[];
  stats: unknown;
};

export async function buildBackup(): Promise<BackupFile> {
  const [subjects, documents, cards, sessions, reviews, stats] = await Promise.all([
    subjectsRepository.list(),
    documentsRepository.all(),
    cardsRepository.all(),
    sessionsRepository.allSessions(),
    sessionsRepository.allReviews(),
    statsRepository.get(),
  ]);
  return {
    format: 'revision-app-backup',
    version: 1,
    exportedAt: new Date().toISOString(),
    subjects,
    documents,
    cards,
    sessions,
    reviews,
    stats,
  };
}

export type ExportResult = { ok: true; uri: string } | { ok: false; message: string };

export async function exportBackup(): Promise<ExportResult> {
  try {
    const backup = await buildBackup();
    const file = new File(Paths.cache, 'revision-backup.json');
    file.create({ overwrite: true });
    file.write(JSON.stringify(backup, null, 2));
    const uri = file.uri;
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri, { mimeType: 'application/json', dialogTitle: 'Sauvegarder mes données' });
    }
    return { ok: true, uri };
  } catch {
    return { ok: false, message: 'L’export a échoué. Réessaie dans un instant.' };
  }
}
