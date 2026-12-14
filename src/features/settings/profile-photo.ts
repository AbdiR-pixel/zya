import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';

/**
 * Photo de profil : choisie dans le téléphone, copiée dans le dossier de l'app.
 * Elle ne quitte jamais le téléphone. Un nouveau nom à chaque fois évite l'ancienne image en cache.
 */
export async function pickProfilePhoto(previous: string | null): Promise<string | null> {
  const result = await DocumentPicker.getDocumentAsync({ type: 'image/*', multiple: false, copyToCacheDirectory: true });
  if (result.canceled) return null;
  const asset = result.assets[0];
  if (!asset) return null;
  const extension = asset.mimeType === 'image/png' ? 'png' : asset.mimeType === 'image/webp' ? 'webp' : 'jpg';
  const target = new File(Paths.document, `profile-${Date.now()}.${extension}`);
  const bytes = new Uint8Array(await new File(asset.uri).arrayBuffer());
  target.create({ overwrite: true });
  await target.write(bytes);
  removeProfilePhoto(previous);
  return target.uri;
}

export function removeProfilePhoto(uri: string | null): void {
  if (!uri) return;
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // Déjà supprimée : rien à faire.
  }
}
