import { t } from '@/i18n';
import React, { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Txt } from '@/components/kit';
import { Rich } from '@/components/content/Rich';
import { plainText } from '@/features/content/rich';
import { PressableScale } from '@/components/kit/PressableScale';
import { motion } from '@/constants/motion';
import { radius, spacing } from '@/constants/spacing';
import { swipeDecision } from '@/lib/gesture';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';

export type StudyCardProps = {
  question: string;
  answer: string;
  /** Cours intégrés : formule et exemple affichés sous la réponse. */
  formula?: string;
  example?: string;
  /** Cours ou chapitre, dans le sur-titre (« QUESTION · CIRCUITS »). */
  topic?: string;
  revealed: boolean;
  onReveal: () => void;
  /** Réponse révélée : lancer à droite = « Je savais », à gauche = « À revoir ». */
  onSwipe?: (knew: boolean) => void;
};

/**
 * Fiche recto/verso.
 * - Retournement en ressort (interruptible) ; la carte se soulève un peu pendant qu'elle tourne.
 * - Réponse visible : la carte suit le doigt 1:1 ; au relâché, on projette l'élan pour choisir
 *   le côté, puis elle part avec la vitesse du doigt. Les boutons restent l'alternative.
 * - Mouvement réduit : fondu, et pas de lancer (les boutons suffisent).
 */
export function StudyCard({ question, answer, formula, example, topic, revealed, onReveal, onSwipe }: StudyCardProps) {
  // Les faces sont superposées (position absolue) : la carte prend la hauteur de la plus grande.
  const [faceHeight, setFaceHeight] = useState(HEIGHT);
  const measure = (height: number) => setFaceHeight((current) => (height > current ? height : current));
  const { colors, reduceMotion } = useTheme();
  const { width } = useWindowDimensions();
  const flip = useSharedValue(0);
  const x = useSharedValue(0);
  const fade = useSharedValue(1);

  useEffect(() => {
    x.value = 0;
    fade.value = 1;
  }, [fade, question, x]);

  useEffect(() => {
    const target = revealed ? 1 : 0;
    flip.value = reduceMotion ? withTiming(target, { duration: 140 }) : withSpring(target, motion.sheet);
  }, [flip, reduceMotion, revealed]);

  const swipeEnabled = Boolean(revealed && onSwipe && !reduceMotion);
  const pan = Gesture.Pan()
    .enabled(swipeEnabled)
    .activeOffsetX([-10, 10])
    .failOffsetY([-14, 14])
    .onUpdate((event) => {
      x.value = event.translationX;
    })
    .onEnd((event) => {
      const side = swipeDecision(x.value, event.velocityX, width);
      if (side === 0) {
        x.value = withSpring(0, { ...motion.sheet, velocity: event.velocityX });
        return;
      }
      x.value = withSpring(side * width * 1.3, { ...motion.move, velocity: event.velocityX }, (finished) => {
        if (!finished) return;
        x.value = 0;
        fade.value = 0;
        fade.value = withTiming(1, { duration: 220 });
      });
      runOnJS(haptics.select)();
      if (onSwipe) runOnJS(onSwipe)(side > 0);
    });

  const cardStyle = useAnimatedStyle(() => ({
    opacity: fade.value,
    transform: [{ translateX: x.value }, { rotate: `${(x.value / width) * 14}deg` }],
  }));
  const lift = (value: number) => {
    'worklet';
    return 1 + Math.sin(value * Math.PI) * 0.05;
  };
  const frontStyle = useAnimatedStyle(() => {
    if (reduceMotion) return { opacity: 1 - flip.value };
    return {
      opacity: flip.value < 0.5 ? 1 : 0,
      transform: [{ perspective: 1200 }, { scale: lift(flip.value) }, { rotateY: `${interpolate(flip.value, [0, 1], [0, 180])}deg` }],
    };
  });
  const backStyle = useAnimatedStyle(() => {
    if (reduceMotion) return { opacity: flip.value };
    return {
      opacity: flip.value >= 0.5 ? 1 : 0,
      transform: [{ perspective: 1200 }, { scale: lift(flip.value) }, { rotateY: `${interpolate(flip.value, [0, 1], [180, 360])}deg` }],
    };
  });
  const knewStyle = useAnimatedStyle(() => ({ opacity: Math.max(0, Math.min(1, x.value / (width * 0.3))) }));
  const againStyle = useAnimatedStyle(() => ({ opacity: Math.max(0, Math.min(1, -x.value / (width * 0.3))) }));

  const face = [styles.face, { backgroundColor: colors.raised, borderColor: colors.ink }];

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.container, { minHeight: faceHeight }, cardStyle]}>
        {/* Ombre dure : bloc d'encre plein, décalé tout droit vers le bas. */}
        <View style={[styles.block, { backgroundColor: colors.ink }]} />
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel={revealed ? `Réponse : ${plainText(answer)}` : `Question : ${plainText(question)}`}
          accessibilityHint={revealed ? undefined : 'Appuie pour voir la réponse'}
          onPress={revealed ? undefined : onReveal}
          disabled={revealed}
          scaleTo={0.985}
          style={[styles.fill, { minHeight: faceHeight }]}
        >
          <Animated.View onLayout={(event) => measure(event.nativeEvent.layout.height)} style={[...face, frontStyle]}>
            <Txt variant="eyebrow" tone="primary" raw>
              {topic ? `${t('Question')} · ${topic}` : t('Question')}
            </Txt>
            <Rich variant="question" text={question} />
            <View style={styles.hint}>
              <Txt variant="meta" tone="muted">
                → Touche la carte pour voir la réponse
              </Txt>
            </View>
          </Animated.View>

          <Animated.View
            onLayout={(event) => measure(event.nativeEvent.layout.height)}
            style={[...face, { backgroundColor: colors.mood.lilac.soft }, backStyle]}
          >
            <Txt variant="eyebrow" tone="primary">
              Réponse
            </Txt>
            <Rich variant={answer.length > 120 ? 'body' : 'question'} text={answer} />
            {formula ? (
              <View style={[styles.formula, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
                <Rich variant="bodyStrong" center text={formula} />
              </View>
            ) : null}
            {example ? <Rich variant="caption" tone="muted" text={example} /> : null}
            {onSwipe && !reduceMotion ? (
              <View style={styles.hint}>
                <Txt variant="meta" tone="muted">
                  ← À revoir · glisse · Je savais →
                </Txt>
              </View>
            ) : null}
          </Animated.View>
        </PressableScale>
        <Animated.View pointerEvents="none" style={[styles.stamp, styles.stampRight, { backgroundColor: colors.mood.moss.fill }, knewStyle]}>
          <Txt variant="button" style={{ color: colors.onSuccess }}>
            Je savais
          </Txt>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[styles.stamp, styles.stampLeft, { backgroundColor: colors.mood.coral.fill }, againStyle]}>
          <Txt variant="button" style={{ color: colors.ink }}>
            À revoir
          </Txt>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

const HEIGHT = 300;

const styles = StyleSheet.create({
  container: { minHeight: HEIGHT, marginBottom: 6 },
  fill: { minHeight: HEIGHT },
  block: { position: 'absolute', left: 0, right: 0, top: 6, bottom: -6, borderRadius: 30, borderCurve: 'continuous' },
  face: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    minHeight: HEIGHT,
    borderRadius: 30,
    borderCurve: 'continuous',
    borderWidth: 2,
    padding: spacing.lg,
    // Place pour la consigne du bas, même quand une longue réponse agrandit la carte.
    paddingBottom: spacing.xxxl,
    gap: spacing.sm,
    backfaceVisibility: 'hidden',
  },
  hint: { position: 'absolute', bottom: spacing.md, left: spacing.md, right: spacing.md },
  formula: { alignSelf: 'stretch', borderRadius: 14, borderWidth: 2, padding: spacing.sm },
  stamp: { position: 'absolute', top: spacing.md, borderRadius: radius.full, borderWidth: 2, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  stampRight: { left: spacing.md, transform: [{ rotate: '-8deg' }] },
  stampLeft: { right: spacing.md, transform: [{ rotate: '8deg' }] },
});
