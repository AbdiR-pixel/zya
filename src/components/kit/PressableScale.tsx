import React, { useCallback } from 'react';
import { GestureResponderEvent, Pressable, PressableProps, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { motion, PRESS_SCALE } from '@/constants/motion';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type PressHandler = ((event: GestureResponderEvent) => void) | null | undefined;

/**
 * Retour d'appui partagé. Il part au doigt posé (jamais au relâché), en ressort critique : un
 * nouvel appui reprend depuis la valeur affichée, sans saut. Avec mouvement réduit, pas d'échelle.
 */
export function usePressScale(scaleTo: number, haptic: boolean, onPressIn?: PressHandler, onPressOut?: PressHandler) {
  const { reduceMotion } = useTheme();
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);

  const handlePressIn = useCallback(
    (event: GestureResponderEvent) => {
      pressed.value = 1;
      if (!reduceMotion) scale.value = withSpring(scaleTo, motion.press);
      if (haptic) haptics.tap();
      onPressIn?.(event);
    },
    [haptic, onPressIn, pressed, reduceMotion, scale, scaleTo],
  );

  const handlePressOut = useCallback(
    (event: GestureResponderEvent) => {
      pressed.value = 0;
      scale.value = withSpring(1, motion.snap);
      onPressOut?.(event);
    },
    [onPressOut, pressed, scale],
  );

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return { animatedStyle, handlePressIn, handlePressOut, pressed };
}

export type PressableScaleProps = PressableProps & {
  style?: ViewStyle | (ViewStyle | false | undefined)[];
  /** 0,96 par défaut. Une carte pleine largeur descend un peu moins (0,98). */
  scaleTo?: number;
  haptic?: boolean;
  children?: React.ReactNode;
};

/** Brique tactile des zones qui ne sont pas des boutons (cartes, lignes, options). */
export function PressableScale({
  scaleTo = PRESS_SCALE,
  haptic = true,
  onPressIn,
  onPressOut,
  style,
  children,
  ...rest
}: PressableScaleProps) {
  const { animatedStyle, handlePressIn, handlePressOut } = usePressScale(scaleTo, haptic, onPressIn, onPressOut);
  return (
    <AnimatedPressable {...rest} onPressIn={handlePressIn} onPressOut={handlePressOut} style={[style, animatedStyle]}>
      {children}
    </AnimatedPressable>
  );
}
