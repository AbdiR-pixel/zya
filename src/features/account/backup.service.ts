import { t } from '@/i18n';
import { buildBackup } from '@/features/progress/export.service';
import { parseBackup, restoreBackup } from '@/features/progress/restore.service';
import { ApiError, apiRequest } from './api';

/** `missing` : le compte n'a encore aucune sauvegarde (ce n'est pas une panne). */
export type BackupOutcome = { ok: true; message: string; at?: number } | { ok: false; message: string; missing?: true };

/** Heure de la dernière sauvegarde réussie depuis le lancement (Réglages : « il y a 2 min »). */
let lastSuccess: number | null = null;
export const lastBackupAt = () => lastSuccess;

export async function uploadBackup(): Promise<BackupOutcome> {
  try {
    const backup = await buildBackup();
    const { data } = await apiRequest<{ updatedAt: number }>('/v1/backup', {
      method: 'PUT',
      body: { backup },
      timeoutMs: 30_000,
    });
    lastSuccess = Date.now();
    return { ok: true, message: t('Sauvegarde envoyée sur ton compte.'), at: data.updatedAt };
  } catch (error) {
    return { ok: false, message: error instanceof ApiError ? error.message : t('La sauvegarde a échoué. Réessaie.') };
  }
}

export async function downloadAndRestore(): Promise<BackupOutcome> {
  try {
    const { data } = await apiRequest<{ updatedAt: number; backup: unknown }>('/v1/backup', { timeoutMs: 30_000 });
    const parsed = parseBackup(data.backup);
    if (!parsed) return { ok: false, message: t('Cette sauvegarde est illisible : rien n’a été modifié.') };
    await restoreBackup(parsed);
    return { ok: true, message: t('Tes cours et ta progression sont revenus.'), at: data.updatedAt };
  } catch (error) {
    if (error instanceof ApiError && error.code === 'no_backup') {
      return { ok: false, missing: true, message: t('Aucune sauvegarde sur ce compte pour l’instant.') };
    }
    return { ok: false, message: error instanceof ApiError ? error.message : t('La restauration a échoué. Tes données n’ont pas changé.') };
  }
}

/** Écart minimal entre deux sauvegardes automatiques. */
const AUTO_BACKUP_GAP_MS = 10 * 60 * 1000;
let lastAutoBackup = 0;

/**
 * Sauvegarde automatique, en silence, après une session quand le compte est connecté.
 * Une toutes les 10 minutes au plus ; un échec ne dérange personne (la suivante réessaiera).
 */
export async function backupIfDue(now: number = Date.now()): Promise<boolean> {
  if (now - lastAutoBackup < AUTO_BACKUP_GAP_MS) return false;
  lastAutoBackup = now;
  const result = await uploadBackup();
  if (!result.ok) lastAutoBackup = 0;
  return result.ok;
}
