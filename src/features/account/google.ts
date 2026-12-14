import { t } from '@/i18n';
import { accountsEnabled, authClient } from './auth-client';
import { authMessage } from './messages';
import { authError, sessionUser } from './result';

/**
 * « Continuer avec Google » : affiché seulement si le serveur est configuré (EXPO_PUBLIC_API_URL)
 * et que EXPO_PUBLIC_GOOGLE_SIGN_IN vaut 1 (le serveur a alors GOOGLE_CLIENT_ID et _SECRET).
 */
export const googleEnabled = accountsEnabled && process.env.EXPO_PUBLIC_GOOGLE_SIGN_IN === '1';

export type GoogleOutcome = { ok: true } | { ok: false; cancelled: boolean; message: string };

/**
 * Ouvre la page Google dans le navigateur du téléphone, puis revient dans l'app par son schéma
 * (`zya://`). Le serveur fait l'échange avec Google ; l'app ne voit jamais de secret.
 */
export async function signInWithGoogle(callbackPath = '/'): Promise<GoogleOutcome> {
  try {
    const result = await authClient.signIn.social({ provider: 'google', callbackURL: callbackPath });
    const error = authError(result);
    if (error) return { ok: false, cancelled: false, message: authMessage(error.code, error.status) };
    // Fenêtre fermée sans finir : pas d'erreur, mais pas de session non plus.
    const session = await authClient.getSession();
    if (!sessionUser(session)) return { ok: false, cancelled: true, message: t('Connexion annulée.') };
    return { ok: true };
  } catch {
    return { ok: false, cancelled: false, message: t('La connexion a échoué. Vérifie ta connexion Internet puis réessaie.') };
  }
}
