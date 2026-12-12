import { t } from '@/i18n';
import { buildBackup } from '@/features/progress/export.service';
import { parseBackup, restoreBackup } from '@/features/progress/restore.service';
import { ApiError, apiRequest } from './api';

export type BackupOutcome = { ok: true; message: string; at?: number } | { ok: false; message: string };

export async function uploadBackup(): Promise<BackupOutcome> {
  try {
    const backup = await buildBackup();
    const { data } = await apiRequest<{ updatedAt: number }>('/v1/backup', {
      method: 'PUT',
      body: { backup },
      timeoutMs: 30_000,
    });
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
      return { ok: false, message: t('Aucune sauvegarde sur ce compte pour l’instant.') };
    }
    return { ok: false, message: error instanceof ApiError ? error.message : t('La restauration a échoué. Tes données n’ont pas changé.') };
  }
}
