import React, { useCallback } from 'react';
import { GestureResponderEvent, Pressable, PressableProps, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { durations, motion } from '@/constants/motion';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';

/** Bordure de tout ce qui se touche ou se pose : 2 px d'encre. */
export const BORDER = 2;

/** Décalage de l'ombre : 3 petits boutons d'en-tête, 4 puces / boutons / tuiles, 6 grandes cartes. */
export const SHADOW = { small: 3, regular: 4, big: 6 } as const;

/** Propriétés de placement : elles vont au cadre extérieur, le reste à la face avant. */
const OUTER_KEYS = [
  'flex', 'flexGrow', 'flexShrink', 'flexBasis', 'width', 'minWidth', 'maxWidth', 'alignSelf',
  'margin', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight', 'marginHorizontal', 'marginVertical',
  'position', 'top', 'left', 'right', 'bottom', 'zIndex', 'transform', 'opacity',
] as const;

function split(style: StyleProp<ViewStyle>) {
  const flat = (StyleSheet.flatten(style) ?? {}) as Record<string, unknown>;
  const outer: Record<string, unknown> = {};
  const inner: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(flat)) {
    if ((OUTER_KEYS as readonly string[]).includes(key)) outer[key] = value;
    else inner[key] = value;
  }
  return { outer: outer as ViewStyle, inner: inner as ViewStyle };
}

export type HardShadowProps = Omit<PressableProps, 'style' | 'children'> & {
  /** Décalage de l'ombre vers le bas, en px. 0 : pas d'ombre. */
  offset?: number;
  /** Rayon des coins (pris dans `style.borderRadius` s'il y est). */
  radius?: number;
  /** Couleur de la face avant. */
  color?: string;
  /** Bordure en tirets, sans ombre : ce qui n'est pas encore prêt. */
  dashed?: boolean;
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

/**
 * Le bloc de la marque : face avant bordée d'encre, posée sur une ombre d'encre pleine, décalée
 * tout droit vers le bas, sans flou (une vraie vue derrière, pas une ombre système : identique
 * sur Android et iOS). Avec `onPress`, la face descend sur son ombre au doigt posé et remonte
 * au relâché, en ressort sans rebond ; mouvement réduit : un simple fondu.
 */
export function HardShadow({
  offset = SHADOW.regular,
  radius = 18,
  color,
  dashed = false,
  haptic = true,
  style,
  children,
  onPressIn,
  onPressOut,
  ...rest
}: HardShadowProps) {
  const { colors, reduceMotion } = useTheme();
  const shadow = dashed ? 0 : offset;
  const { outer, inner } = split(style);
  const corner = typeof inner.borderRadius === 'number' ? inner.borderRadius : radius;
  const press = useSharedValue(0);
  const interactive = Boolean(rest.onPress || rest.onLongPress);

  const handleIn = useCallback(
    (event: GestureResponderEvent) => {
      press.value = reduceMotion ? withTiming(1, { duration: durations.instant }) : withSpring(1, motion.press);
      if (haptic) haptics.tap();
      onPressIn?.(event);
    },
    [haptic, onPressIn, press, reduceMotion],
  );
  const handleOut = useCallback(
    (event: GestureResponderEvent) => {
      press.value = reduceMotion ? withTiming(0, { duration: durations.fade }) : withSpring(0, motion.snap);
      onPressOut?.(event);
    },
    [onPressOut, press, reduceMotion],
  );

  const frontMotion = useAnimatedStyle(() =>
    reduceMotion ? { opacity: 1 - press.value * 0.2 } : { transform: [{ translateY: press.value * shadow }] },
  );

  const face = (
    <>
      {shadow > 0 ? (
        <View
          pointerEvents="none"
          style={[styles.shadow, { top: shadow, borderRadius: corner, backgroundColor: colors.ink }]}
        />
      ) : null}
      <Animated.View
        style={[
          styles.front,
          {
            borderRadius: corner,
            borderColor: colors.ink,
            borderStyle: dashed ? 'dashed' : 'solid',
            backgroundColor: color ?? (dashed ? 'transparent' : colors.raised),
          },
          inner,
          interactive ? frontMotion : null,
        ]}
      >
        {children}
      </Animated.View>
    </>
  );

  if (!interactive) {
    return (
      <View {...(rest as object)} style={[{ paddingBottom: shadow }, outer]}>
        {face}
      </View>
    );
  }
  return (
    <Pressable {...rest} onPressIn={handleIn} onPressOut={handleOut} style={[{ paddingBottom: shadow }, outer]}>
      {face}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shadow: { position: 'absolute', left: 0, right: 0, bottom: 0, borderCurve: 'continuous' },
  front: { flexGrow: 1, borderWidth: BORDER, borderCurve: 'continuous' },
});
