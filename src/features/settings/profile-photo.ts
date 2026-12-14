import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import { copyAsync, getInfoAsync } from 'expo-file-system/legacy';
import { Image } from 'react-native';

/** Formats que le téléphone sait afficher partout. Le HEIC des iPhone ou de certains Android ne l'est pas. */
const FORMATS: Record<string, string> = { 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
/** Au-delà, la photo prend trop de place pour un simple avatar. */
const MAX_BYTES = 15 * 1024 * 1024;

export type PhotoProblem = 'format' | 'size' | 'unreadable';

export class PhotoError extends Error {
  constructor(public readonly problem: PhotoProblem) {
    super(problem);
  }
}

/** Vérifie que l'image s'affiche vraiment avant de la garder. */
function checkDisplays(uri: string): Promise<void> {
  return new Promise((resolve, reject) => {
    Image.getSize(
      uri,
      (width, height) => (width > 0 && height > 0 ? resolve() : reject(new PhotoError('unreadable'))),
      () => reject(new PhotoError('unreadable')),
    );
  });
}

/**
 * Photo de profil : choisie dans le téléphone, copiée dans le dossier de l'app.
 * Elle ne quitte jamais le téléphone. Un nouveau nom à chaque fois évite l'ancienne image en cache.
 * Le cercle de l'avatar la recadre au carré à l'affichage.
 */
export async function pickProfilePhoto(previous: string | null): Promise<string | null> {
  const result = await DocumentPicker.getDocumentAsync({ type: ['image/jpeg', 'image/png', 'image/webp'], multiple: false, copyToCacheDirectory: true });
  if (result.canceled) return null;
  const asset = result.assets[0];
  if (!asset) return null;
  const extension = FORMATS[(asset.mimeType ?? '').toLowerCase()];
  if (!extension) throw new PhotoError('format');
  if (asset.size && asset.size > MAX_BYTES) throw new PhotoError('size');
  const target = new File(Paths.document, `profile-${Date.now()}.${extension}`);
  // Copie native : rien ne passe par la mémoire de l'app, même pour une grosse photo.
  // L'ancienne API lit aussi les adresses content:// d'Android, que File refuse faute de droit de lecture.
  try {
    await copyAsync({ from: asset.uri, to: target.uri });
    const info = await getInfoAsync(target.uri);
    if (!info.exists || !info.size) throw new PhotoError('unreadable');
  } catch (error) {
    removeProfilePhoto(target.uri);
    throw error instanceof PhotoError ? error : new PhotoError('unreadable');
  }
  try {
    await checkDisplays(target.uri);
  } catch (error) {
    removeProfilePhoto(target.uri);
    throw error;
  }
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
