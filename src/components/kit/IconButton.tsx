import React from 'react';
import { StyleSheet } from 'react-native';
import type { Icon as AppIcon } from '@/components/icons';
import { MIN_TOUCH, radius } from '@/constants/spacing';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { PressableScale } from './PressableScale';

export type IconButtonProps = {
  icon: AppIcon;
  /** Nomme l'action (« Fermer »), jamais le dessin (« croix »). */
  label: string;
  onPress: () => void;
  tone?: 'neutral' | 'danger' | 'plain' | 'glass';
};

/** Bouton d'icône rond (la fenêtre du logo), cible de 48, libellé accessible obligatoire. */
export function IconButton({ icon: Glyph, label, onPress, tone = 'neutral' }: IconButtonProps) {
  const { colors } = useTheme();
  const background = {
    neutral: colors.surfaceMuted,
    danger: colors.dangerSoft,
    plain: 'transparent',
    glass: colors.glass,
  }[tone];
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={t(label)}
      onPress={onPress}
      scaleTo={0.9}
      hitSlop={4}
      style={[styles.button, { backgroundColor: background }]}
    >
      <Glyph size={24} color={tone === 'danger' ? colors.dangerStrong : colors.ink} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: { width: MIN_TOUCH, height: MIN_TOUCH, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
});
