import React, { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { useTheme } from '@/theme';

type BlobProps = {
  id: string;
  color: string;
  size: number;
  left: number;
  bottom: number;
  driftX: number;
  driftY: number;
  duration: number;
  delay: number;
};

/** Une tache de couleur fondue sur les bords, qui dérive très lentement. */
function Blob({ id, color, size, left, bottom, driftX, driftY, duration, delay }: BlobProps) {
  const { reduceMotion } = useTheme();
  const drift = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    drift.value = withDelay(
      delay,
      withRepeat(withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }), -1, true),
    );
  }, [delay, drift, duration, reduceMotion]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: drift.value * driftX }, { translateY: drift.value * driftY }],
  }));

  return (
    <Animated.View style={[styles.blob, { width: size, height: size, left, bottom }, style]}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={0.95} />
            <Stop offset="0.55" stopColor={color} stopOpacity={0.5} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

/**
 * Halo coloré en bas d'écran, décoratif : il ne capte aucun appui et ne bouge plus si le
 * mouvement est réduit. Seules des translations sont animées, pour tenir 60 images par seconde.
 */
export function Aurora() {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, { opacity: colors.auroraOpacity }]}
    >
      <Blob id="aurora1" color={colors.aurora[0]} size={width * 0.95} left={-width * 0.42} bottom={-width * 0.28} driftX={24} driftY={-14} duration={7000} delay={0} />
      <Blob id="aurora2" color={colors.aurora[1]} size={width * 0.85} left={width * 0.12} bottom={-width * 0.38} driftX={-20} driftY={-18} duration={8500} delay={400} />
      <Blob id="aurora3" color={colors.aurora[2]} size={width * 0.7} left={width * 0.42} bottom={-width * 0.28} driftX={-26} driftY={10} duration={6500} delay={800} />
      <Blob id="aurora4" color={colors.aurora[3]} size={width} left={width * 0.48} bottom={-width * 0.2} driftX={-18} driftY={-16} duration={9000} delay={200} />
    </View>
  );
}

const styles = StyleSheet.create({
  blob: { position: 'absolute' },
});
