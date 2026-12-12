import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Play, type Icon as AppIcon } from '@/components/icons';
import { t } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import { BORDER, HardShadow, SHADOW } from './HardShadow';
import { Txt } from './Txt';

export type TabItem = { key: string; label: string; icon: AppIcon };

export type FloatingTabBarProps = {
  /** Quatre onglets : les deux premiers à gauche du bouton lecture, les deux autres à droite. */
  items: TabItem[];
  activeKey: string;
  onSelect: (key: string) => void;
  /** Bouton lecture du centre : lance la révision du jour. */
  onPlay: () => void;
  playLabel: string;
};

const HEIGHT = 70;
const PLAY = 64;
const GAP = 76;

/**
 * Barre d'onglets flottante : blanche, bordée d'encre, posée sur son ombre dure. Au centre,
 * le bouton lecture lagon dépasse à moitié au-dessus de la barre. Marges de 20, au-dessus de
 * la zone sûre de chaque téléphone.
 */
export function FloatingTabBar({ items, activeKey, onSelect, onPlay, playLabel }: FloatingTabBarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const half = Math.ceil(items.length / 2);

  const tab = (item: TabItem) => {
    const active = item.key === activeKey;
    const Glyph = item.icon;
    const color = active ? colors.ink : colors.inkMuted;
    return (
      <Pressable
        key={item.key}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
        accessibilityLabel={t(item.label)}
        onPress={() => {
          if (active) return;
          haptics.select();
          onSelect(item.key);
        }}
        style={({ pressed }) => [styles.item, pressed && { opacity: 0.6 }]}
      >
        <Glyph size={22} color={color} weight={active ? 'fill' : 'regular'} />
        <Txt variant="badge" style={[styles.label, { color, fontFamily: active ? 'Figtree_800ExtraBold' : 'Figtree_600SemiBold' }]}>
          {item.label}
        </Txt>
      </Pressable>
    );
  };

  return (
    <View
      pointerEvents="box-none"
      style={[styles.root, { bottom: Math.max(insets.bottom, 12) + 8, left: insets.left + 20, right: insets.right + 20 }]}
    >
      <HardShadow accessibilityRole="tablist" offset={SHADOW.regular} radius={26} color={colors.raised} style={styles.bar}>
        {items.slice(0, half).map(tab)}
        <View style={styles.gap} />
        {items.slice(half).map(tab)}
      </HardShadow>
      <View pointerEvents="box-none" style={styles.playSlot}>
        <HardShadow
          accessibilityRole="button"
          accessibilityLabel={t(playLabel)}
          onPress={onPlay}
          offset={SHADOW.regular}
          radius={22}
          color={colors.primary}
          style={styles.play}
        >
          <Play size={26} color={colors.ink} weight="fill" />
        </HardShadow>
      </View>
    </View>
  );
}

/** Hauteur réservée en bas des écrans à onglets, pour que rien ne passe sous la barre. */
export const TAB_BAR_SPACE = HEIGHT + 40;
/** Haut du bouton lecture, mesuré depuis le bas de la barre (barre + ombre + moitié du bouton). */
export const TAB_BAR_REACH = HEIGHT + SHADOW.regular + PLAY / 2;

const styles = StyleSheet.create({
  root: { position: 'absolute' },
  bar: { height: HEIGHT, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6 - BORDER },
  item: { flex: 1, height: '100%', alignItems: 'center', justifyContent: 'center', gap: 2 },
  label: { fontSize: 11 },
  gap: { width: GAP },
  // Le bouton lecture est centré et dépasse de moitié au-dessus de la barre.
  playSlot: { position: 'absolute', top: -PLAY / 2, left: 0, right: 0, alignItems: 'center' },
  play: { width: PLAY, height: PLAY, alignItems: 'center', justifyContent: 'center' },
});
