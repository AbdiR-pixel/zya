import * as LocalAuthentication from 'expo-local-authentication';

/**
 * Verrou de Zya : on s'appuie sur la sécurité du téléphone (empreinte, visage, puis code en secours).
 * Zya ne garde aucun mot de passe à elle.
 */

/** Vrai si le téléphone a au moins un code, une empreinte ou un visage enregistré. */
export async function canLock(): Promise<boolean> {
  try {
    return (await LocalAuthentication.getEnrolledLevelAsync()) !== LocalAuthentication.SecurityLevel.NONE;
  } catch {
    return false;
  }
}

/** Ouvre la fenêtre du téléphone ; le code reste proposé si l'empreinte échoue. */
export async function askUnlock(promptMessage: string): Promise<boolean> {
  try {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage,
      cancelLabel: 'Annuler',
      disableDeviceFallback: false,
    });
    return result.success;
  } catch {
    return false;
  }
}
