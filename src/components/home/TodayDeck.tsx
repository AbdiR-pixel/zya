import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Play } from '@/components/icons';
import { BORDER, Button, SHADOW, Txt } from '@/components/kit';
import { subjectMood } from '@/components/subjects/SubjectIcon';
import type { MoodColor } from '@/constants/colors';
import { durations, motion } from '@/constants/motion';
import { sessionMinutes } from '@/features/progress/buddy';
import { useSettings } from '@/features/settings/settings.store';
import { t, tp } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import type { SubjectWithStats } from '@/types';

const STAGE = 300;
const CARD_W = 230;
const CARD_H = 250;
const RADIUS = 30;
const SWAP_DISTANCE = 70;
const SWAP_VELOCITY = 700;

/** Une carte de la pile : aplat bordé d'encre, ombre dure de 6 px, inclinée. */
function Sheet({ color, angle, children }: { color: string; angle: number; children?: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.sheet, { transform: [{ rotate: `${angle}deg` }] }]}>
      <View style={[styles.sheetShadow, { backgroundColor: colors.ink }]} />
      <View style={[styles.sheetFace, { backgroundColor: color, borderColor: colors.ink }]}>{children}</View>
    </View>
  );
}

export type TodayDeckProps = {
  subjects: SubjectWithStats[];
  index: number;
  onChange: (index: number) => void;
  onStart: (subject: SubjectWithStats) => void;
};

/**
 * Pile du jour sur l'accueil : trois cartes inclinées (les deux de derrière prennent la couleur
 * des cours suivants), celle de devant porte le cours du jour et « Commencer ». On la glisse à
 * gauche ou à droite pour passer au cours suivant.
 */
export function TodayDeck({ subjects, index, onChange, onStart }: TodayDeckProps) {
  const { colors, reduceMotion } = useTheme();
  const { sessionSize } = useSettings().settings;
  const count = subjects.length;
  const subject = subjects[index % Math.max(count, 1)];
  const x = useSharedValue(0);

  const next = useCallback(() => {
    haptics.select();
    onChange((index + 1) % count);
  }, [count, index, onChange]);

  const pan = Gesture.Pan()
    .enabled(count > 1)
    .activeOffsetX([-12, 12])
    .failOffsetY([-14, 14])
    .onUpdate((event) => {
      x.value = event.translationX;
    })
    .onEnd((event) => {
      const swap = Math.abs(event.translationX) > SWAP_DISTANCE || Math.abs(event.velocityX) > SWAP_VELOCITY;
      if (!swap) {
        x.value = withSpring(0, motion.snap);
        return;
      }
      if (reduceMotion) {
        x.value = 0;
        runOnJS(next)();
        return;
      }
      const side = (Math.abs(event.velocityX) > SWAP_VELOCITY ? event.velocityX : event.translationX) > 0 ? 1 : -1;
      x.value = withTiming(side * 420, { duration: durations.fade }, (done) => {
        if (!done) return;
        runOnJS(next)();
        x.value = withSpring(0, motion.move);
      });
    });

  const front = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { rotate: `${-2 + x.value / 24}deg` }],
  }));

  if (!subject) return null;
  const mood = (offset: number, fallback: MoodColor) =>
    count > offset ? colors.mood[subjectMood(subjects[(index + offset) % count]!)].fill : colors.mood[fallback].fill;
  // Une session à la fois : le nombre affiché est celui de la session proposée.
  const due = Math.min(subject.stats.due, sessionSize);

  return (
    <View style={styles.wrap}>
      <View
        style={styles.stage}
        accessibilityActions={count > 1 ? [{ name: 'increment', label: t('Cours suivant') }] : undefined}
        onAccessibilityAction={next}
      >
        <Sheet color={mood(2, 'lilac')} angle={-8} />
        <Sheet color={mood(1, 'sky')} angle={6} />
        <GestureDetector gesture={pan}>
          <Animated.View style={[styles.frontSlot, front]}>
            <View style={[styles.sheetShadow, { backgroundColor: colors.ink }]} />
            <View style={[styles.sheetFace, styles.frontFace, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
              <Txt variant="eyebrow" tone="primary" numberOfLines={1}>
                {`${t('AUJOURD’HUI')} · ${tp(due, '{0} CARTE', '{0} CARTES')}`}
              </Txt>
              <Txt variant="deckTitle" raw numberOfLines={2}>
                {subject.name}
              </Txt>
              <Txt variant="caption" tone="muted">
                {due > 0 ? t('Environ {0} minutes', sessionMinutes(due)) : 'Tout est à jour'}
              </Txt>
              <View style={styles.flex} />
              <Button label="Commencer" icon={Play} onPress={() => onStart(subject)} />
            </View>
          </Animated.View>
        </GestureDetector>
      </View>
      {count > 1 ? (
        <Txt variant="caption" tone="muted" center>
          Glisse pour changer de cours
        </Txt>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 4 },
  flex: { flex: 1 },
  stage: { height: STAGE, alignItems: 'center', justifyContent: 'center' },
  sheet: { position: 'absolute', width: CARD_W, height: CARD_H + SHADOW.big },
  frontSlot: { position: 'absolute', width: CARD_W, height: CARD_H + SHADOW.big },
  sheetShadow: { position: 'absolute', left: 0, right: 0, top: SHADOW.big, height: CARD_H, borderRadius: RADIUS, borderCurve: 'continuous' },
  sheetFace: { height: CARD_H, borderRadius: RADIUS, borderWidth: BORDER, borderCurve: 'continuous' },
  frontFace: { padding: 20, gap: 8 },
});
