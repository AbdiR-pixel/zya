import { expoClient } from '@better-auth/expo/client';
import { createAuthClient } from 'better-auth/react';
import * as SecureStore from 'expo-secure-store';

/**
 * Adresse de l'API (dossier server/). Vide : l'app reste 100 % hors ligne, sans compte ni IA.
 * Sur un vrai téléphone, mettre l'IP du PC (pas localhost) : EXPO_PUBLIC_API_URL=http://192.168.1.10:3000
 */
export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? '').replace(/\/+$/, '');
export const accountsEnabled = API_URL.length > 0;

/** Schéma de l'app (app.json > expo.scheme), le même que APP_SCHEME côté serveur. */
const SCHEME = 'revision';

// La session vit dans SecureStore (jamais AsyncStorage) : une relance ne redemande rien.
export const authClient = createAuthClient({
  baseURL: API_URL || 'http://localhost:3000',
  plugins: [expoClient({ scheme: SCHEME, storagePrefix: 'ash', storage: SecureStore })],
});
