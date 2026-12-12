import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Button, Txt } from '@/components/kit';
import { durations } from '@/constants/motion';
import { radius, spacing } from '@/constants/spacing';
import type { BuddyTip } from '@/features/progress/buddy';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { Bloub } from './Bloub';

/**
 * Le coin de Bloub sur l'accueil : Bloub en grand, dans son humeur du moment, et sa bulle.
 * La bulle part de sa bouche (pointe à gauche) : on voit qui parle.
 */
export function BuddyCard({ tip }: { tip: BuddyTip }) {
  const { colors, reduceMotion } = useTheme();
  const router = useRouter();
  const message = t(tip.message, ...tip.values);
  return (
    <View style={styles.row}>
      <Bloub size={104} mood={tip.mood} pokable />
      <Animated.View
        key={tip.key}
        entering={reduceMotion ? FadeIn.duration(durations.fade) : FadeInUp.springify().damping(22).stiffness(260)}
        style={[styles.bubble, { backgroundColor: colors.raised, borderColor: colors.hairline }]}
        accessible
        accessibilityLabel={t('Bloub dit : {0}', message)}
      >
        <View style={[styles.tail, { backgroundColor: colors.raised, borderColor: colors.hairline }]} />
        <Txt variant="bodySm" raw>
          {message}
        </Txt>
        {tip.action ? (
          <Button label={tip.action.label} variant="secondary" size="md" fullWidth={false} onPress={() => router.push(tip.action!.route as never)} />
        ) : null}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  bubble: {
    flex: 1,
    gap: spacing.sm,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.md,
  },
  tail: {
    position: 'absolute',
    left: -6,
    top: '50%',
    marginTop: -6,
    width: 12,
    height: 12,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    transform: [{ rotate: '45deg' }],
  },
});
