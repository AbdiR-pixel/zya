import React from 'react';
import type { ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { durations } from '@/constants/motion';
import { useTheme } from '@/theme';

/**
 * Entrée en cascade : chaque bloc d'un écran arrive un peu après le précédent (45 ms),
 * en montant de quelques pixels, sur un ressort critique. Mouvement réduit : simple fondu.
 */
export function Enter({ index = 0, style, children }: { index?: number; style?: ViewStyle; children: React.ReactNode }) {
  const { reduceMotion } = useTheme();
  const entering = reduceMotion
    ? FadeIn.duration(durations.fade)
    : FadeInDown.delay(index * durations.stagger).springify().damping(26).stiffness(240);
  return (
    <Animated.View entering={entering} style={style}>
      {children}
    </Animated.View>
  );
}
