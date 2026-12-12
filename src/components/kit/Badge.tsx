import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import type { MoodColor } from '@/constants/colors';
import { radius, spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';
import { Txt } from './Txt';

export type BadgeProps = {
  label: string;
  tone?: 'neutral' | 'primary' | 'success' | 'danger' | MoodColor;
  style?: ViewStyle;
};

/** Étiquette : le mot porte le sens, la teinte ne fait que l'accompagner. */
export function Badge({ label, tone = 'neutral', style }: BadgeProps) {
  const { colors } = useTheme();
  const swatch =
    tone === 'neutral'
      ? { soft: colors.surfaceMuted, strong: colors.ink }
      : tone === 'primary'
        ? colors.mood.lagoon
        : tone === 'success'
          ? colors.mood.moss
          : tone === 'danger'
            ? colors.mood.brick
            : colors.mood[tone];
  return (
    <View style={[styles.badge, { backgroundColor: swatch.soft }, style]}>
      <Txt variant="eyebrow" style={{ color: swatch.strong }}>
        {label}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm - 2,
    paddingVertical: spacing.xxs,
  },
});
