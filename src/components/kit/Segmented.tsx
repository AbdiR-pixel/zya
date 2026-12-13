import React, { useEffect, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { springs } from '@/constants/spacing';
import { fontFamilies } from '@/constants/typography';
import { t } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import { PressableScale } from './PressableScale';
import { Txt } from './Txt';

export type SegmentedOption<V extends string> = { value: V; label: string };

export type SegmentedProps<V extends string> = {
  options: SegmentedOption<V>[];
  value: V;
  onChange: (value: V) => void;
  style?: ViewStyle;
};

/**
 * Choix entre quelques options. La pastille glisse jusqu'à l'option choisie au lieu de
 * sauter : on voit d'où l'on part et où l'on arrive. Mouvement réduit : simple fondu.
 */
export function Segmented<V extends string>({ options, value, onChange, style }: SegmentedProps<V>) {
  const { colors, reduceMotion } = useTheme();
  const [width, setWidth] = useState(0);
  const index = Math.max(0, options.findIndex((option) => option.value === value));
  const position = useSharedValue(index);
  const itemWidth = width > 0 ? (width - 4 * 2 - 4) / options.length : 0;

  useEffect(() => {
    position.value = reduceMotion ? withTiming(index, { duration: 0 }) : withSpring(index, springs.standard);
  }, [index, position, reduceMotion]);

  const pillStyle = useAnimatedStyle(() => ({
    width: itemWidth,
    opacity: itemWidth > 0 ? 1 : 0,
    transform: [{ translateX: position.value * itemWidth }],
  }));

  return (
    <View
      accessibilityRole="radiogroup"
      onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)}
      style={[styles.track, { backgroundColor: colors.raised, borderColor: colors.ink }, style]}
    >
      <Animated.View pointerEvents="none" style={[styles.pill, { backgroundColor: colors.ink, borderColor: colors.ink }, pillStyle]} />
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <PressableScale
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={t(option.label)}
            onPress={() => {
              if (selected) return;
              haptics.select();
              onChange(option.value);
            }}
            scaleTo={0.96}
            style={styles.item}
          >
            <Txt variant="chip" style={[styles.label, { color: selected ? colors.canvas : colors.inkMuted }]}>
              {option.label}
            </Txt>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 18,
    borderWidth: 2,
    borderCurve: 'continuous',
  },
  pill: {
    position: 'absolute',
    top: 4,
    bottom: 4,
    left: 4,
    borderRadius: 14,
    borderCurve: 'continuous',
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 38 },
  // Maquette ASH : Figtree 800 / 13, texte sel sur la pastille d'encre.
  label: { fontFamily: fontFamilies.bodyBlack, fontSize: 13, lineHeight: 17 },
});
