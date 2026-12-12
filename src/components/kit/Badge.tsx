import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import type { MoodColor } from '@/constants/colors';
import { useTheme } from '@/theme';
import { Txt } from './Txt';

export type BadgeProps = {
  label: string;
  tone?: 'neutral' | 'primary' | 'success' | 'danger' | MoodColor;
  style?: ViewStyle;
};

/** Étiquette : blanche ou en humeur, bordure d'encre, coins de 10. Le mot porte le sens. */
export function Badge({ label, tone = 'neutral', style }: BadgeProps) {
  const { colors } = useTheme();
  const fill =
    tone === 'neutral'
      ? colors.raised
      : tone === 'primary'
        ? colors.primary
        : tone === 'success'
          ? colors.mood.moss.fill
          : tone === 'danger'
            ? colors.mood.brick.soft
            : colors.mood[tone].fill;
  return (
    <View style={[styles.badge, { backgroundColor: fill, borderColor: colors.ink }, style]}>
      <Txt variant="badge">{label}</Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', borderRadius: 10, borderWidth: 2, paddingHorizontal: 8, paddingVertical: 3, borderCurve: 'continuous' },
});
