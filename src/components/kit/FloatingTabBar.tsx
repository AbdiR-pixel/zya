import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Plus, type Icon as AppIcon } from '@/components/icons';
import { motion } from '@/constants/motion';
import { elevation, radius, spacing } from '@/constants/spacing';
import { t } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import { Glass } from './Glass';
import { PressableScale } from './PressableScale';
import { Txt } from './Txt';

export type TabItem = { key: string; label: string; icon: AppIcon };

export type FloatingTabBarProps = {
  items: TabItem[];
  activeKey: string;
  onSelect: (key: string) => void;
  onAdd: () => void;
  addLabel: string;
};

const HEIGHT = 64;
const PAD = 6;

/**
 * Barre d'onglets flottante en verre. La pastille lagon glisse jusqu'à l'onglet choisi
 * (ressort critique, repris depuis sa position si on change d'avis en route).
 * L'écart avec le bas s'adapte à chaque téléphone : zone sûre + 12 px au moins.
 */
export function FloatingTabBar({ items, activeKey, onSelect, onAdd, addLabel }: FloatingTabBarProps) {
  const { colors, reduceMotion } = useTheme();
  const insets = useSafeAreaInsets();
  const [width, setWidth] = useState(0);
  const index = Math.max(0, items.findIndex((item) => item.key === activeKey));
  const itemWidth = width > 0 ? (width - PAD * 2) / items.length : 0;
  const position = useSharedValue(index);

  useEffect(() => {
    position.value = reduceMotion ? index : withSpring(index, motion.snap);
  }, [index, position, reduceMotion]);

  const pill = useAnimatedStyle(() => ({
    width: itemWidth,
    opacity: itemWidth > 0 ? 1 : 0,
    transform: [{ translateX: position.value * itemWidth }],
  }));

  return (
    <View pointerEvents="box-none" style={[styles.root, { bottom: Math.max(insets.bottom, 12) + 8, left: insets.left + spacing.md, right: insets.right + spacing.md }]}>
      <Glass
        intensity={50}
        accessibilityRole="tablist"
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        style={[styles.bar, { borderColor: colors.hairlineStrong }, elevation.floating]}
      >
        <Animated.View pointerEvents="none" style={[styles.pill, { backgroundColor: colors.primary }, pill]} />
        {items.map((item) => {
          const active = item.key === activeKey;
          const Glyph = item.icon;
          const color = active ? colors.onPrimary : colors.inkMuted;
          return (
            <PressableScale
              key={item.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={t(item.label)}
              scaleTo={0.94}
              haptic={false}
              onPress={() => {
                if (active) return;
                haptics.select();
                onSelect(item.key);
              }}
              style={styles.item}
            >
              <Glyph size={22} color={color} weight={active ? 'fill' : 'regular'} />
              <Txt variant="caption" style={{ color }}>
                {item.label}
              </Txt>
            </PressableScale>
          );
        })}
      </Glass>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={t(addLabel)}
        onPress={onAdd}
        scaleTo={0.9}
        style={[styles.add, { backgroundColor: colors.heroButton }, elevation.floating]}
      >
        <Plus size={26} color={colors.onHeroButton} weight="bold" />
      </PressableScale>
    </View>
  );
}

/** Hauteur réservée en bas des écrans à onglets, pour que rien ne passe sous la barre. */
export const TAB_BAR_SPACE = HEIGHT + 40;

const styles = StyleSheet.create({
  root: { position: 'absolute', flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  bar: {
    flex: 1,
    height: HEIGHT,
    borderRadius: radius.full,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    padding: PAD,
  },
  pill: { position: 'absolute', top: PAD, bottom: PAD, left: PAD, borderRadius: radius.full },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  add: { width: HEIGHT, height: HEIGHT, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
});
