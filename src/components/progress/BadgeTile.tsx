import React, { useEffect } from 'react';
import { Brain, Calendar, Fire, type Icon as AppIcon, Leaf, Star, Target } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { HardShadow, SHADOW, Txt } from '@/components/kit';
import { springs } from '@/constants/spacing';
import type { MoodColor } from '@/constants/colors';
import { useTheme } from '@/theme';
import type { BadgeDefinition } from '@/constants/badges';

const BADGE_ICONS: Record<string, { icon: AppIcon; mood: MoodColor }> = {
  first_step: { icon: Leaf, mood: 'moss' },
  on_a_roll: { icon: Fire, mood: 'sun' },
  full_week: { icon: Calendar, mood: 'sky' },
  flawless: { icon: Target, mood: 'coral' },
  iron_memory: { icon: Brain, mood: 'lilac' },
  point_hunter: { icon: Star, mood: 'berry' },
};

export type BadgeTileProps = { badge: BadgeDefinition; earned: boolean; celebrate?: boolean };

/**
 * Un badge : bloc plein de sa couleur une fois gagné, cadre en tirets avant. Il ne s'anime
 * qu'au moment où il est débloqué (§40). Le reste du temps, il se tait.
 */
export function BadgeTile({ badge, earned, celebrate }: BadgeTileProps) {
  const { colors, reduceMotion } = useTheme();
  const scale = useSharedValue(1);
  const { icon: BadgeIcon, mood } = BADGE_ICONS[badge.id] ?? { icon: Star, mood: 'sun' as MoodColor };

  useEffect(() => {
    if (celebrate && !reduceMotion) {
      scale.value = withSequence(withTiming(1.12, { duration: 140 }), withSpring(1, springs.playful));
    }
  }, [celebrate, reduceMotion, scale]);

  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View
      accessible
      accessibilityLabel={`${badge.name}. ${badge.description}. ${earned ? 'Débloqué' : 'Pas encore débloqué'}`}
      style={[styles.root, animated]}
    >
      <HardShadow
        offset={SHADOW.regular}
        dashed={!earned}
        radius={20}
        color={earned ? colors.mood[mood].fill : colors.raised}
        style={[styles.tile, !earned && { borderColor: colors.hairlineStrong }]}
      >
        <View style={!earned && styles.locked}>
          <BadgeIcon size={26} color={colors.ink} weight={earned ? 'fill' : 'regular'} />
        </View>
      </HardShadow>
      <Txt variant="meta" tone={earned ? 'default' : 'muted'} numberOfLines={2} center>
        {badge.name}
      </Txt>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { width: '22%', flexGrow: 0, gap: 6 },
  tile: { height: 62, alignItems: 'center', justifyContent: 'center' },
  locked: { opacity: 0.35 },
});
