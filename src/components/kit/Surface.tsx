import React from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import type { MoodColor } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';
import { HardShadow, SHADOW, type HardShadowProps } from './HardShadow';

export type SurfaceTone = 'card' | 'raised' | 'muted' | MoodColor;

/** Avec `onPress`, la carte se touche : sa face descend sur son ombre. */
export type SurfaceProps = Omit<HardShadowProps, 'offset' | 'color' | 'radius' | 'dashed'> & {
  padded?: boolean;
  /** Teinte : carte, blanche, discrète, ou une humeur en aplat (texte encre dessus). */
  tone?: SurfaceTone;
  /** Décalage de l'ombre dure (6 par défaut, grandes cartes). */
  shadow?: number;
  /** Remplit son parent (pages plein écran du fil). */
  fill?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Carte de base : bordure d'encre de 2 px, ombre d'encre pleine décalée vers le bas. */
export function Surface({ padded = true, tone = 'card', shadow = SHADOW.big, fill, style, children, ...rest }: SurfaceProps) {
  const { colors } = useTheme();
  const background =
    tone === 'card' ? colors.surface : tone === 'raised' ? colors.raised : tone === 'muted' ? colors.surfaceMuted : colors.mood[tone].fill;
  return (
    <HardShadow
      {...rest}
      offset={shadow}
      radius={22}
      color={background}
      style={[styles.base, padded && styles.padded, fill && styles.fill, style]}
    >
      {children}
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  base: { gap: spacing.sm },
  padded: { padding: spacing.md },
  fill: { flex: 1 },
});
