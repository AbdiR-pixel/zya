import { t } from '@/i18n';
import React, { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { interpolate, interpolateColor, runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Txt } from '@/components/kit';
import { Bi } from '@/components/content/Bilingual';
import { Rich } from '@/components/content/Rich';
import { plainText } from '@/features/content/rich';
import { motion } from '@/constants/motion';
import { fontFamilies } from '@/constants/typography';
import { swipeDecision } from '@/lib/gesture';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';

export type StudyCardProps = {
  question: string;
  answer: string;
  /** Cours intégrés : formule et exemple affichés sous la réponse. */
  formula?: string;
  example?: string;
  /** Chapitre, dans le sur-titre (« QUESTION · CH. 3 »). */
  topic?: string;
  revealed: boolean;
  onReveal: () => void;
  /** Lancer à droite = « Je savais », à gauche = « À revoir ». */
  onSwipe?: (knew: boolean) => void;
  /** Carte plus basse (le texte défile dedans), pour laisser la place au panneau d'explication. */
  compact?: boolean;
};

/** Taille de la maquette ASH (« Revise ») ; la largeur suit l'écran sur les petits téléphones. */
const CARD_WIDTH = 300;
const CARD_HEIGHT = 420;
const COMPACT_HEIGHT = 300;
const SHADOW = 7;

/**
 * Carte à glisser (maquette ASH « Revise »). Un toucher montre la réponse sur la même carte,
 * sous un trait. La carte suit le doigt et penche (±8°) ; à droite elle verdit avec « ✓ Je
 * savais », à gauche elle rosit avec « À revoir ». Au relâché, l'élan décide du côté.
 * Lecteur d'écran : deux actions cachées font la même chose. Mouvement réduit : pas de lancer,
 * les actions restent disponibles.
 */
export function StudyCard({ question, answer, formula, example, topic, revealed, onReveal, onSwipe, compact }: StudyCardProps) {
  const { colors, reduceMotion } = useTheme();
  const { width: screen } = useWindowDimensions();
  const width = Math.min(CARD_WIDTH, screen - 40);
  const height = compact ? COMPACT_HEIGHT : CARD_HEIGHT;
  const x = useSharedValue(0);
  const fade = useSharedValue(1);

  useEffect(() => {
    x.value = 0;
    fade.value = 0;
    fade.value = withTiming(1, { duration: 180 });
  }, [fade, question, x]);

  const pan = Gesture.Pan()
    .enabled(Boolean(onSwipe) && !reduceMotion)
    .activeOffsetX([-10, 10])
    .failOffsetY([-14, 14])
    .onUpdate((event) => {
      x.value = event.translationX;
    })
    .onEnd((event) => {
      const side = swipeDecision(x.value, event.velocityX, screen);
      if (side === 0) {
        x.value = withSpring(0, { ...motion.sheet, velocity: event.velocityX });
        return;
      }
      x.value = withSpring(side * screen * 1.3, { ...motion.move, velocity: event.velocityX });
      runOnJS(haptics.select)();
      if (onSwipe) runOnJS(onSwipe)(side > 0);
    });

  const reach = screen * 0.35;
  const cardStyle = useAnimatedStyle(() => ({
    opacity: fade.value,
    transform: [{ translateX: x.value }, { rotate: `${interpolate(x.value, [-reach, 0, reach], [-8, 0, 8], 'clamp')}deg` }],
  }));
  const faceStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      x.value,
      [-reach, 0, reach],
      [colors.mood.coral.soft, colors.raised, colors.mood.moss.soft],
    ),
  }));
  const knewStyle = useAnimatedStyle(() => ({ opacity: interpolate(x.value, [0, reach * 0.6], [0, 1], 'clamp') }));
  const againStyle = useAnimatedStyle(() => ({ opacity: interpolate(x.value, [-reach * 0.6, 0], [1, 0], 'clamp') }));

  const actions = onSwipe
    ? [
        { name: 'knew', label: t('Je savais') },
        { name: 'again', label: t('À revoir') },
      ]
    : undefined;

  return (
    <View style={[styles.stage, { width, height: height + SHADOW }]}>
      {/* La carte suivante, blanche et inclinée, attend dessous. */}
      <View style={[styles.under, { height, backgroundColor: colors.raised, borderColor: colors.ink }]} />
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.fill, { height: height + SHADOW }, cardStyle]}>
          <View style={[styles.shadow, { height, backgroundColor: colors.ink }]} />
          <Animated.View style={[styles.face, { height, borderColor: colors.ink }, faceStyle]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={revealed ? `${plainText(question)}. ${t('Réponse')} : ${plainText(answer)}` : plainText(question)}
              accessibilityHint={revealed ? undefined : t('Touche pour voir la réponse')}
              accessibilityActions={actions}
              onAccessibilityAction={(event) => onSwipe?.(event.nativeEvent.actionName === 'knew')}
              onPress={revealed ? undefined : onReveal}
              style={styles.flex}
            >
              <ScrollView style={styles.flex} contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
                <Pressable onPress={revealed ? undefined : onReveal} accessible={false} style={styles.body}>
                  <Txt raw style={[styles.eyebrow, { color: colors.mood.lilac.strong }]}>
                    {(topic ? `${t('Question')} · ${topic}` : t('Question')).toLocaleUpperCase()}
                  </Txt>
                  <Bi text={question} style={styles.question} />
                  {revealed ? (
                    <>
                      <View style={[styles.divider, { backgroundColor: colors.mood.lilac.soft }]} />
                      <Txt raw style={[styles.eyebrow, { color: colors.inkMuted }]}>
                        {t('RÉPONSE')}
                      </Txt>
                      <Bi text={answer} style={styles.answer} />
                      {formula ? (
                        <View style={[styles.formula, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
                          <Bi variant="bodyStrong" center text={formula} />
                        </View>
                      ) : null}
                      {example ? <Rich variant="caption" tone="muted" text={example} /> : null}
                    </>
                  ) : (
                    <Txt raw style={[styles.hint, { color: colors.inkMuted }]}>
                      {t('Touche pour voir la réponse')}
                    </Txt>
                  )}
                </Pressable>
              </ScrollView>
              {onSwipe && !reduceMotion ? (
                <View style={styles.hintRow} importantForAccessibility="no-hide-descendants">
                  <Txt raw style={[styles.hint, { color: colors.mood.coral.strong }]}>
                    {t('← À revoir')}
                  </Txt>
                  <Txt raw style={[styles.hint, { color: colors.inkMuted }]}>
                    {t('glisse')}
                  </Txt>
                  <Txt raw style={[styles.hint, { color: colors.mood.moss.strong }]}>
                    {t('Je savais →')}
                  </Txt>
                </View>
              ) : null}
            </Pressable>
          </Animated.View>
          <Animated.View pointerEvents="none" style={[styles.tag, styles.tagKnew, { backgroundColor: colors.mood.moss.strong }, knewStyle]}>
            <Txt raw style={styles.tagLabel}>
              {t('✓ Je savais')}
            </Txt>
          </Animated.View>
          <Animated.View pointerEvents="none" style={[styles.tag, styles.tagAgain, { backgroundColor: colors.mood.coral.strong }, againStyle]}>
            <Txt raw style={styles.tagLabel}>
              {t('À revoir')}
            </Txt>
          </Animated.View>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stage: { alignSelf: 'center' },
  fill: { position: 'absolute', left: 0, right: 0, top: 0, height: CARD_HEIGHT + SHADOW },
  under: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: CARD_HEIGHT,
    borderRadius: 30,
    borderWidth: 2,
    borderCurve: 'continuous',
    transform: [{ rotate: '-4deg' }],
  },
  shadow: { position: 'absolute', left: 0, right: 0, top: SHADOW, height: CARD_HEIGHT, borderRadius: 30, borderCurve: 'continuous' },
  face: { height: CARD_HEIGHT, borderRadius: 30, borderWidth: 2, borderCurve: 'continuous', padding: 22, overflow: 'hidden' },
  body: { flexGrow: 1, gap: 12 },
  eyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 11, lineHeight: 14, letterSpacing: 0.9 },
  question: { fontFamily: fontFamilies.display, fontSize: 24, lineHeight: 28, letterSpacing: -0.4 },
  divider: { height: 2, borderRadius: 1 },
  answer: { fontFamily: fontFamilies.body, fontSize: 17, lineHeight: 24 },
  formula: { alignSelf: 'stretch', borderRadius: 14, borderWidth: 2, padding: 10 },
  hint: { fontFamily: fontFamilies.bodyStrong, fontSize: 13, lineHeight: 17 },
  hintRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10 },
  tag: { position: 'absolute', top: 18, borderRadius: 12, paddingVertical: 6, paddingHorizontal: 12 },
  tagKnew: { left: 18, transform: [{ rotate: '-6deg' }] },
  tagAgain: { right: 18, transform: [{ rotate: '6deg' }] },
  tagLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 13, lineHeight: 17, color: '#FFFFFF' },
});
