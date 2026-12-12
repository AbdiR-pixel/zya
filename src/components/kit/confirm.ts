import { Alert } from 'react-native';
import { t } from '@/i18n';

/**
 * Confirmation réservée aux actions réellement irréversibles (§57).
 * Tout le reste s'exécute directement : l'utilisatrice garde la main.
 */
export function confirmDestructive(params: {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
}): void {
  Alert.alert(t(params.title), t(params.message), [
    { text: t('Annuler'), style: 'cancel' },
    { text: t(params.confirmLabel), style: 'destructive', onPress: params.onConfirm },
  ]);
}
