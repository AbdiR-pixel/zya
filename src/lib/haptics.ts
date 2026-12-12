import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/**
 * Retour haptique. Le réglage vit dans le store des préférences ;
 * on le recopie ici pour que n'importe quel appel soit synchrone et sans contexte.
 */
let enabled = true;

export function setHapticsEnabled(value: boolean): void {
  enabled = value;
}

function run(fn: () => Promise<void>): void {
  if (!enabled || Platform.OS === 'web') return;
  void fn().catch(() => undefined);
}

export const haptics = {
  /** Pression d'un bouton : léger, immédiat, au doigt posé. */
  tap: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  select: () => run(() => Haptics.selectionAsync()),
  success: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  warning: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
};
