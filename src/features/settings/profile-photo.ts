import * as ImagePicker from 'expo-image-picker';
import { File, Paths } from 'expo-file-system';
import { copyAsync, getInfoAsync } from 'expo-file-system/legacy';
import { Image } from 'react-native';

/** Formats que le téléphone sait afficher partout. Le recadrage réenregistre d'ordinaire la photo en JPEG. */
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
 * Photo de profil : choisie dans la galerie, recadrée au carré, puis copiée dans le dossier de l'app
 * pour survivre au vidage du cache. Elle ne quitte jamais le téléphone.
 * Un nouveau nom à chaque fois évite l'ancienne image en cache.
 */
export async function pickProfilePhoto(previous: string | null): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.6,
  });
  if (result.canceled) return null;
  const asset = result.assets[0];
  if (!asset) return null;
  const fromName = asset.uri.split('.').pop()?.toLowerCase() ?? '';
  const extension = FORMATS[(asset.mimeType ?? `image/${fromName}`).toLowerCase()];
  if (!extension) {
    if (__DEV__) console.warn('[photo] format refusé', asset.mimeType, asset.uri);
    throw new PhotoError('format');
  }
  if (asset.fileSize && asset.fileSize > MAX_BYTES) throw new PhotoError('size');
  let saved = new File(Paths.document, `profile-${Date.now()}.${extension}`).uri;
  // Copie native dans le dossier de l'app : rien ne passe par la mémoire, même pour une grosse photo.
  try {
    await copyAsync({ from: asset.uri, to: saved });
    const info = await getInfoAsync(saved);
    if (!info.exists || !info.size) throw new Error('copie vide');
  } catch (error) {
    // Si la copie échoue malgré tout, on garde le fichier du sélecteur plutôt que rien.
    if (__DEV__) console.warn('[photo] copie impossible, on garde le fichier du sélecteur', asset.uri, error);
    removeProfilePhoto(saved);
    saved = asset.uri;
  }
  try {
    await checkDisplays(saved);
  } catch (error) {
    if (__DEV__) console.warn('[photo] image illisible', saved, error);
    if (saved !== asset.uri) removeProfilePhoto(saved);
    throw error;
  }
  if (previous !== saved) removeProfilePhoto(previous);
  return saved;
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
