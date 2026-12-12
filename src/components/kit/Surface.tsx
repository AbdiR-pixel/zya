import React from 'react';
import { StyleSheet, View, ViewProps, ViewStyle } from 'react-native';
import type { MoodColor } from '@/constants/colors';
import { elevation, radius, spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';

export type SurfaceTone = 'card' | 'raised' | 'muted' | MoodColor;

export type SurfaceProps = ViewProps & {
  padded?: boolean;
  /** Teinte de la carte : carte, surélevée, discrète, ou une humeur en teinte douce. */
  tone?: SurfaceTone;
  /**
   * Motif d'emboîtement du logo : un bloc de cette couleur dépasse en bas à gauche,
   * comme le second bloc de la marque. À garder pour une ou deux cartes par écran.
   */
  interlock?: MoodColor;
  /** Remplit son parent (pages plein écran du fil), motif d'emboîtement compris. */
  fill?: boolean;
  style?: ViewStyle | (ViewStyle | false | undefined)[];
};

const OFFSET = 7;

/**
 * Carte de base. Coins continus (comme le logo), ombre chaude très légère en clair,
 * trait fin en sombre. Le motif d'emboîtement est purement décoratif.
 */
export function Surface({ padded = true, tone = 'card', interlock, fill, style, children, ...rest }: SurfaceProps) {
  const { colors, isDark } = useTheme();
  const background =
    tone === 'card' ? colors.surface : tone === 'raised' ? colors.raised : tone === 'muted' ? colors.surfaceMuted : colors.mood[tone].soft;
  const flat = StyleSheet.flatten(style) ?? {};
  const cornerRadius = typeof flat.borderRadius === 'number' ? flat.borderRadius : radius.lg;

  return (
    <View style={[interlock ? styles.interlockRoom : undefined, fill && styles.fill]}>
      {interlock ? (
        <View
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={[
            StyleSheet.absoluteFill,
            styles.block,
            { borderRadius: cornerRadius, backgroundColor: colors.mood[interlock].fill, left: -OFFSET, top: OFFSET, right: OFFSET, bottom: -OFFSET },
          ]}
        />
      ) : null}
      <View
        {...rest}
        style={[
          styles.base,
          { backgroundColor: background, borderRadius: cornerRadius },
          padded && styles.padded,
          fill && styles.fill,
          isDark ? { borderWidth: StyleSheet.hairlineWidth, borderColor: colors.hairlineStrong } : tone === 'card' || tone === 'raised' ? elevation.soft : null,
          style,
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { borderCurve: 'continuous', gap: spacing.sm },
  padded: { padding: spacing.md },
  interlockRoom: { marginLeft: OFFSET, marginBottom: OFFSET },
  block: { borderCurve: 'continuous' },
  fill: { flex: 1 },
});
