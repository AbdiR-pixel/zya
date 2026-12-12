import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { motion } from '@/constants/motion';
import { radius } from '@/constants/spacing';
import { t } from '@/i18n';
import { useTheme } from '@/theme';

export type ProgressBarProps = {
  /** 0 → 1 */
  value: number;
  height?: number;
  label?: string;
  /** Couleur de remplissage ; lagon par défaut. */
  color?: string;
};

/** Barre de progression qui glisse jusqu'à sa nouvelle valeur (ressort critique, sans rebond). */
export function ProgressBar({ value, height = 8, label, color }: ProgressBarProps) {
  const { colors, reduceMotion } = useTheme();
  const clamped = Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
  const [width, setWidth] = useState(0);
  const progress = useSharedValue(clamped);

  useEffect(() => {
    progress.value = reduceMotion ? clamped : withSpring(clamped, motion.move);
  }, [clamped, progress, reduceMotion]);

  const fill = useAnimatedStyle(() => ({ width: Math.max(progress.value > 0 ? height : 0, progress.value * width) }));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label ? t(label) : undefined}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={[styles.track, { height: height + 4, backgroundColor: colors.raised, borderColor: colors.ink }]}
    >
      <Animated.View style={[styles.fill, { backgroundColor: color ?? colors.primary }, fill]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { borderRadius: radius.full, borderWidth: 2, overflow: 'hidden', alignSelf: 'stretch' },
  fill: { height: '100%', borderRadius: radius.full },
});
