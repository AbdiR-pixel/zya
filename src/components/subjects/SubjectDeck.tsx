import { t, tp } from '@/i18n';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { CaretRight, Play } from '@/components/icons';
import { PressableScale, ProgressBar, Txt } from '@/components/kit';
import { radius, spacing } from '@/constants/spacing';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import type { SubjectWithStats } from '@/types';
import { SubjectIcon, subjectIconOption } from './SubjectIcon';

const CARD_HEIGHT = 216;
/** Partie visible des cartes de derrière, au-dessus de la carte de devant. */
const PEEK = 14;
const VISIBLE = 3;
const SCALE_STEP = 0.06;
/** Part de la largeur à parcourir pour envoyer la carte derrière. */
const SWAP_DISTANCE = 0.28;
const SWAP_VELOCITY = 700;
const FLY_OUT_MS = 170;
const SPRING = { stiffness: 340, damping: 28, mass: 1 };

type DeckCardProps = {
  subject: SubjectWithStats;
  position: number;
  canSwap: boolean;
  width: number;
  onSwap: () => void;
  onOpen: () => void;
  onStudy: () => void;
};

function DeckCard({ subject, position, canSwap, width, onSwap, onOpen, onStudy }: DeckCardProps) {
  const { colors, reduceMotion } = useTheme();
  const tint = colors.tints[subjectIconOption(subject.emoji).tint];
  const isFront = position === 0;
  const depth = Math.min(position, VISIBLE);

  const x = useSharedValue(0);
  const y = useSharedValue(-depth * PEEK);
  const scale = useSharedValue(1 - depth * SCALE_STEP);
  const shade = useSharedValue(depth * 0.16);
  const opacity = useSharedValue(position < VISIBLE ? 1 : 0);

  useEffect(() => {
    const settle = (value: number) => (reduceMotion ? withTiming(value, { duration: 120 }) : withSpring(value, SPRING));
    y.value = settle(-depth * PEEK);
    scale.value = settle(1 - depth * SCALE_STEP);
    shade.value = withTiming(depth * 0.16, { duration: 180 });
    opacity.value = withTiming(position < VISIBLE ? 1 : 0, { duration: 140 });
  }, [depth, opacity, position, reduceMotion, scale, shade, y]);

  const finishSwap = useCallback(() => {
    haptics.select();
    onSwap();
  }, [onSwap]);

  const pan = Gesture.Pan()
    .enabled(isFront && canSwap)
    .activeOffsetX([-12, 12])
    .failOffsetY([-14, 14])
    .onUpdate((event) => {
      x.value = event.translationX;
    })
    .onEnd((event) => {
      const far = Math.abs(event.translationX) > width * SWAP_DISTANCE;
      const fast = Math.abs(event.velocityX) > SWAP_VELOCITY;
      if (!far && !fast) {
        x.value = withSpring(0, SPRING);
        return;
      }
      const side = (fast ? event.velocityX : event.translationX) > 0 ? 1 : -1;
      // La carte sort de face, passe derrière la pile, puis revient à sa place.
      x.value = withTiming(side * width * 1.05, { duration: FLY_OUT_MS }, (done) => {
        if (!done) return;
        runOnJS(finishSwap)();
        x.value = withSpring(0, SPRING);
      });
    });

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: x.value }, { translateY: y.value }, { scale: scale.value }],
  }));
  const shadeStyle = useAnimatedStyle(() => ({ opacity: shade.value }));

  const { stats } = subject;
  const summary =
    stats.cards === 0
      ? 'Aucune carte pour l’instant'
      : `${tp(stats.cards, '{0} carte', '{0} cartes')} · ${t('{0} à revoir', stats.due)}`;

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        pointerEvents={isFront ? 'auto' : 'none'}
        accessibilityElementsHidden={!isFront}
        importantForAccessibility={isFront ? 'auto' : 'no-hide-descendants'}
        style={[styles.card, { backgroundColor: tint.soft, zIndex: 100 - position }, animatedStyle]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${subject.name}. ${summary}.`}
          accessibilityHint="Ouvre la matière"
          onPress={onOpen}
          style={styles.cardBody}
        >
          <View style={styles.cardTop}>
            <SubjectIcon value={subject.emoji} size={52} filled onCard />
            {stats.due > 0 ? (
              <View style={[styles.due, { borderColor: tint.strong }]}>
                <Txt variant="caption" style={{ color: tint.strong }}>
                  {stats.due} à revoir
                </Txt>
              </View>
            ) : null}
          </View>
          <View style={styles.cardText}>
            <Txt variant="sectionTitle" numberOfLines={1} raw>
              {subject.name}
            </Txt>
            <Txt variant="bodySm" tone="muted" numberOfLines={1}>
              {summary}
            </Txt>
          </View>
          <View style={styles.cardBottom}>
            <View style={styles.progress}>
              <ProgressBar value={stats.progress} height={6} label={t('Progression de {0}', subject.name)} color={tint.strong} />
            </View>
            <PressableScale
              accessibilityRole="button"
              accessibilityLabel={t('Réviser {0}', subject.name)}
              onPress={onStudy}
              scaleTo={0.92}
              style={[styles.play, { backgroundColor: tint.strong }]}
            >
              <Play size={20} color={tint.soft} weight="fill" />
            </PressableScale>
          </View>
        </Pressable>
        <Animated.View pointerEvents="none" style={[styles.shade, { backgroundColor: colors.canvas }, shadeStyle]} />
      </Animated.View>
    </GestureDetector>
  );
}

export type SubjectDeckProps = {
  subjects: SubjectWithStats[];
  onOpen: (subject: SubjectWithStats) => void;
  onStudy: (subject: SubjectWithStats) => void;
};

/**
 * Pile de cours vue de face. On glisse la carte de devant, à gauche ou à droite, pour l'envoyer
 * derrière et faire venir la suivante. Le bouton à droite des points fait la même chose sans geste.
 * Idée de « carte envoyée derrière » inspirée de Card Swap (bencho.dev), code écrit pour ce projet.
 */
export function SubjectDeck({ subjects, onOpen, onStudy }: SubjectDeckProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const [top, setTop] = useState(0);
  const count = subjects.length;
  const current = useRef(0);
  current.current = count > 0 ? top % count : 0;
  const next = useCallback(() => setTop((value) => (count > 0 ? (value + 1) % count : 0)), [count]);

  if (count === 0) return null;
  const front = current.current;
  const stackHeight = CARD_HEIGHT + PEEK * (Math.min(count, VISIBLE) - 1);

  return (
    <View style={styles.deck}>
      <View
        accessibilityActions={count > 1 ? [{ name: 'increment', label: 'Cours suivant' }] : undefined}
        onAccessibilityAction={next}
        // Zya : la pile reste une vraie vue (pas aplatie par Android), pour que le zIndex des cartes
        // ne passe pas devant le titre « Tes cours » ; un peu d'air au-dessus des cartes de derrière.
        collapsable={false}
        style={[styles.stack, { height: stackHeight }]}
      >
        {subjects.map((subject, index) => (
          <DeckCard
            key={subject.id}
            subject={subject}
            position={(index - front + count) % count}
            canSwap={count > 1}
            width={width}
            onSwap={next}
            onOpen={() => onOpen(subject)}
            onStudy={() => onStudy(subject)}
          />
        ))}
      </View>
      {count > 1 ? (
        <View style={styles.footer}>
          <View style={styles.dots}>
            {subjects.map((subject, index) => (
              <View
                key={subject.id}
                style={[
                  styles.dot,
                  { backgroundColor: index === front ? colors.ink : colors.surfaceMuted },
                ]}
              />
            ))}
          </View>
          <Txt variant="caption" tone="muted">
            Glisse pour changer
          </Txt>
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Cours suivant"
            onPress={() => {
              haptics.select();
              next();
            }}
            scaleTo={0.92}
            style={[styles.nextButton, { backgroundColor: colors.surface }]}
          >
            <CaretRight size={20} color={colors.ink} />
          </PressableScale>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  deck: { gap: spacing.sm },
  stack: { justifyContent: 'flex-end', marginTop: spacing.xs, zIndex: 0 },
  card: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: CARD_HEIGHT,
    borderRadius: radius.xxl,
    overflow: 'hidden',
    transformOrigin: 'center top',
  },
  cardBody: { flex: 1, padding: spacing.md + 4, justifyContent: 'space-between' },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  due: { borderWidth: 1, borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs },
  cardText: { gap: 2 },
  cardBottom: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  progress: { flex: 1 },
  play: { width: 48, height: 48, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
  shade: { ...StyleSheet.absoluteFill },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  dots: { flexDirection: 'row', gap: 6, minWidth: 48 },
  dot: { width: 8, height: 8, borderRadius: radius.full },
  nextButton: { width: 48, height: 48, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
});
