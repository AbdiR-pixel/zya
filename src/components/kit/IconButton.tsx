import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { Icon as AppIcon } from '@/components/icons';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { HardShadow, SHADOW } from './HardShadow';

export type IconButtonProps = {
  icon: AppIcon;
  /** Nomme l'action (« Fermer »), jamais le dessin (« croix »). */
  label: string;
  onPress: () => void;
  /** Blanc (par défaut), lagon pour l'action de l'écran, brique pour supprimer, nu sans cadre. */
  tone?: 'neutral' | 'primary' | 'danger' | 'plain' | 'glass';
  /** Côté du bouton : 44 (par défaut) ou 42 (en-têtes compacts de la maquette). */
  size?: 42 | 44;
};

/**
 * Bouton d'icône d'en-tête : 44 × 44 (ou 42), coins de 15, bordure d'encre, ombre dure de 3 px.
 * `alignSelf: 'flex-start'` : jamais étiré par une rangée ou une colonne, il reste carré.
 */
export function IconButton({ icon: Glyph, label, onPress, tone = 'neutral', size = 44 }: IconButtonProps) {
  const { colors } = useTheme();
  const a11y = { accessibilityRole: 'button' as const, accessibilityLabel: t(label), onPress, hitSlop: 4 };
  if (tone === 'plain') {
    return (
      <Pressable {...a11y} style={({ pressed }) => [styles.plain, pressed && { opacity: 0.6 }]}>
        <Glyph size={22} color={colors.ink} />
      </Pressable>
    );
  }
  const background = tone === 'primary' ? colors.primary : tone === 'danger' ? colors.mood.brick.soft : colors.raised;
  return (
    <HardShadow {...a11y} offset={SHADOW.small} radius={15} color={background} style={[styles.button, { width: size, height: size }]}>
      <Glyph size={20} color={tone === 'danger' ? colors.dangerStrong : colors.ink} weight={tone === 'primary' ? 'bold' : 'regular'} />
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  button: { alignSelf: 'flex-start', flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  plain: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
