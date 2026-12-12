import React, { useEffect } from 'react';
import { Brain, Calendar, Fire, type Icon as AppIcon, Leaf, Star, Target } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Txt } from '@/components/kit';
import { radius, spacing, springs } from '@/constants/spacing';
import { useTheme } from '@/theme';
import type { BadgeDefinition } from '@/constants/badges';

const BADGE_ICONS: Record<string, AppIcon> = {
  first_step: Leaf,
  on_a_roll: Fire,
  full_week: Calendar,
  flawless: Target,
  iron_memory: Brain,
  point_hunter: Star,
};

export type BadgeTileProps = { badge: BadgeDefinition; earned: boolean; celebrate?: boolean };

/** Le badge ne s'anime qu'au moment où il est débloqué (§40). Le reste du temps, il se tait. */
export function BadgeTile({ badge, earned, celebrate }: BadgeTileProps) {
  const { colors, reduceMotion } = useTheme();
  const scale = useSharedValue(1);
  const BadgeIcon = BADGE_ICONS[badge.id] ?? Star;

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
      style={[
        styles.tile,
        { backgroundColor: earned ? colors.tints.amber.soft : colors.surfaceMuted, borderColor: colors.hairline },
        animated,
      ]}
    >
      <View style={!earned && styles.locked}>
        <BadgeIcon size={28} color={earned ? colors.tints.amber.strong : colors.inkMuted} weight={earned ? 'fill' : 'regular'} />
      </View>
      <View style={styles.text}>
        <Txt variant="caption" tone={earned ? 'default' : 'faint'} numberOfLines={1}>
          {badge.name}
        </Txt>
        <Txt variant="caption" tone="faint" numberOfLines={2}>
          {earned ? badge.description : 'À débloquer'}
        </Txt>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexGrow: 1,
    flexBasis: '46%',
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.sm,
    gap: spacing.xxs,
  },
  locked: { opacity: 0.4 },
  text: { gap: 1 },
});
