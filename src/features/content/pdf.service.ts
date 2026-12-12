import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import { readAsStringAsync } from 'expo-file-system/legacy';
import { Platform } from 'react-native';
import { base64ToBytes } from '@/lib/base64';
import { parsePdf } from './pdf.parser';

/**
 * Import PDF local : on lit le fichier sur l'appareil puis on le confie au parseur pur.
 * Aucun octet ne quitte l'appareil. Chaque échec dit quoi faire ensuite.
 */

export const MAX_PDF_BYTES = 8 * 1024 * 1024;

export type PickedPdf = { uri: string; name: string; size?: number };

export type PdfErrorReason = 'too_large' | 'unreadable' | 'scanned' | 'protected' | 'no_text' | 'io';

export type PdfExtraction =
  | { status: 'success'; text: string; characters: number }
  | { status: 'error'; reason: PdfErrorReason; message: string };

const ERROR_MESSAGES: Record<PdfErrorReason, string> = {
  too_large: 'Ce PDF dépasse 8 Mo. Essaie un seul chapitre, ou colle le texte du cours.',
  unreadable: 'Ce fichier n’a pas pu être lu comme un PDF. Il est peut-être abîmé.',
  scanned: 'Aucun texte lisible : ce PDF est probablement scanné, donc fait d’images. Colle le texte du cours.',
  protected: 'Ce PDF est protégé. Enregistre-le sans mot de passe ou colle le texte du cours.',
  no_text: 'Aucun texte lisible n’a été trouvé dans ce PDF. Colle le texte du cours.',
  io: 'Ce fichier n’a pas pu être ouvert. Choisis-le à nouveau.',
};

function fail(reason: PdfErrorReason): PdfExtraction {
  return { status: 'error', reason, message: ERROR_MESSAGES[reason] };
}

export async function pickPdf(): Promise<PickedPdf | null> {
  const result = await DocumentPicker.getDocumentAsync({
    type: 'application/pdf',
    // Sur Android, on garde l'adresse `content://` du fichier choisi : dans Expo Go, la copie
    // déposée dans le cache peut être refusée par les permissions de fichiers.
    copyToCacheDirectory: Platform.OS !== 'android',
    multiple: false,
  });
  if (result.canceled) return null;
  const asset = result.assets[0];
  if (!asset) return null;
  return { uri: asset.uri, name: asset.name ?? 'Document.pdf', size: asset.size ?? undefined };
}

/** Deux façons de lire le même fichier : si la première est refusée, la seconde prend le relais. */
async function readBytes(uri: string): Promise<Uint8Array> {
  try {
    return new Uint8Array(await new File(uri).arrayBuffer());
  } catch (first) {
    console.warn('[pdf] lecture directe impossible', first);
    return base64ToBytes(await readAsStringAsync(uri, { encoding: 'base64' }));
  }
}

export async function extractTextFromPdf(uri: string, size?: number): Promise<PdfExtraction> {
  if (size !== undefined && size > MAX_PDF_BYTES) return fail('too_large');

  let bytes: Uint8Array;
  try {
    bytes = await readBytes(uri);
  } catch (error) {
    console.warn('[pdf] fichier illisible', uri, error);
    return fail('io');
  }
  if (bytes.length > MAX_PDF_BYTES) return fail('too_large');

  try {
    const result = parsePdf(bytes);
    if (result.status === 'error') return fail(result.reason);
    return { status: 'success', text: result.text, characters: result.text.length };
  } catch (error) {
    console.warn('[pdf] analyse impossible', error);
    return fail('unreadable');
  }
}
