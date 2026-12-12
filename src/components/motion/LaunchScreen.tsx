import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { Logo } from '@/components/brand/Logo';
import { fontFamilies } from '@/constants/typography';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { Aurora } from './Aurora';

const NAME = 'Zya';
const MARK = 150;
/** Taille d'une unité de la grille du logo (300 unités pour la marque). */
const U = MARK / 300;

/**
 * Temps de l'écran de lancement, en millisecondes. Chaque mouvement dure 250 ms au plus.
 * 1. les deux blocs du logo glissent depuis deux coins opposés et s'emboîtent ;
 * 2. la fenêtre ronde s'ouvre, les yeux de Bloub apparaissent et clignent ;
 * 3. « Zya » tombe lettre par lettre, puis la phrase ;
 * 4. tout s'efface en grandissant un peu.
 */
const TIMING = {
  blocks: 60,
  lock: 330,
  eyes: 520,
  blink: 760,
  name: 620,
  letterStagger: 70,
  letterDuration: 220,
  tagline: 900,
  exit: 1500,
  exitDuration: 260,
  reducedExit: 500,
  reducedDuration: 200,
} as const;

const SNAP = { stiffness: 300, damping: 22, mass: 1 };
const OUT = Easing.out(Easing.cubic);

function Block({ progress, from, left, top }: { progress: SharedValue<number>; from: -1 | 1; left: number; top: number }) {
  const { colors } = useTheme();
  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, progress.value * 3),
    transform: [
      { translateX: from * 46 * (1 - progress.value) },
      { translateY: -from * 46 * (1 - progress.value) },
      { rotate: `${from * 14 * (1 - progress.value)}deg` },
    ],
  }));
  return (
    <Animated.View
      style={[styles.block, { left: left * U, top: top * U, backgroundColor: colors.ink }, style]}
    />
  );
}

function Letter({ char, index, progress }: { char: string; index: number; progress: SharedValue<number> }) {
  const { colors } = useTheme();
  const total = TIMING.letterStagger * (NAME.length - 1) + TIMING.letterDuration;
  const start = (index * TIMING.letterStagger) / total;
  const span = TIMING.letterDuration / total;
  const style = useAnimatedStyle(() => {
    const local = Math.max(0, Math.min(1, (progress.value - start) / span));
    return { opacity: local, transform: [{ translateY: (1 - local) * 18 }, { scale: 0.9 + 0.1 * local }] };
  });
  return <Animated.Text style={[styles.letter, { color: colors.ink }, style]}>{char}</Animated.Text>;
}

export type LaunchScreenProps = {
  /** Appelé quand l'écran a disparu : il peut alors être retiré. */
  onDone: () => void;
};

/**
 * Écran de lancement : le logo s'assemble et prend vie sur un dégradé discret.
 * Il suit l'écran natif (même fond, même marque), couvre l'app déjà prête et ne capte aucun appui.
 * Avec mouvement réduit, seule l'image finale s'efface.
 */
export function LaunchScreen({ onDone }: LaunchScreenProps) {
  const { colors, reduceMotion } = useTheme();
  const blocks = useSharedValue(reduceMotion ? 1 : 0);
  const lock = useSharedValue(reduceMotion ? 1 : 0);
  const eyes = useSharedValue(reduceMotion ? 1 : 0);
  const blink = useSharedValue(0);
  const name = useSharedValue(reduceMotion ? 1 : 0);
  const tagline = useSharedValue(reduceMotion ? 1 : 0);
  const exit = useSharedValue(0);

  useEffect(() => {
    const exitAt = reduceMotion ? TIMING.reducedExit : TIMING.exit;
    const exitDuration = reduceMotion ? TIMING.reducedDuration : TIMING.exitDuration;
    if (!reduceMotion) {
      blocks.value = withDelay(TIMING.blocks, withSpring(1, SNAP));
      lock.value = withDelay(TIMING.lock, withTiming(1, { duration: 200, easing: OUT }));
      eyes.value = withDelay(TIMING.eyes, withSpring(1, { stiffness: 420, damping: 16 }));
      blink.value = withDelay(
        TIMING.blink,
        withSequence(withTiming(1, { duration: 70 }), withTiming(0, { duration: 110 })),
      );
      name.value = withDelay(
        TIMING.name,
        withTiming(1, { duration: TIMING.letterStagger * (NAME.length - 1) + TIMING.letterDuration, easing: Easing.linear }),
      );
      tagline.value = withDelay(TIMING.tagline, withTiming(1, { duration: 240, easing: OUT }));
    }
    exit.value = withDelay(exitAt, withTiming(1, { duration: exitDuration, easing: Easing.inOut(Easing.cubic) }));
    const timer = setTimeout(onDone, exitAt + exitDuration + 20);
    return () => clearTimeout(timer);
    // L'animation ne se joue qu'une fois, au lancement.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const overlayStyle = useAnimatedStyle(() => ({ opacity: 1 - exit.value }));
  const contentStyle = useAnimatedStyle(() => ({ transform: [{ scale: 1 + exit.value * 0.08 }] }));
  // Les blocs bruts laissent place au logo complet (congés et fenêtre) une fois emboîtés.
  const blocksStyle = useAnimatedStyle(() => ({ opacity: 1 - lock.value }));
  const markStyle = useAnimatedStyle(() => ({
    opacity: lock.value,
    transform: [{ scale: 1 + Math.sin(lock.value * Math.PI) * 0.05 }],
  }));
  const eyeStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, eyes.value * 2),
    transform: [{ scaleY: Math.max(0.12, eyes.value * (1 - blink.value * 0.88)) }],
  }));
  const taglineStyle = useAnimatedStyle(() => ({
    opacity: tagline.value,
    transform: [{ translateY: (1 - tagline.value) * 8 }],
  }));

  const eyeWidth = 16 * U;
  const eyeHeight = 34 * U;
  const faceX = 150 * U;

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, styles.overlay, overlayStyle]}
    >
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.launchTop }]} />
      <Aurora />
      <Animated.View style={[styles.content, contentStyle]}>
        <View style={styles.mark}>
          <Animated.View style={[StyleSheet.absoluteFill, blocksStyle]}>
            <Block progress={blocks} from={1} left={100} top={0} />
            <Block progress={blocks} from={-1} left={0} top={100} />
          </Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, markStyle]}>
            <Logo size={MARK} />
          </Animated.View>
          {[-1, 1].map((side) => (
            <Animated.View
              key={side}
              style={[
                styles.eye,
                {
                  width: eyeWidth,
                  height: eyeHeight,
                  borderRadius: eyeWidth / 2,
                  left: faceX + side * 21 * U - eyeWidth / 2,
                  top: faceX - eyeHeight / 2,
                  backgroundColor: colors.ink,
                },
                eyeStyle,
              ]}
            />
          ))}
        </View>
        <View style={styles.words}>
          <View style={styles.name}>
            {NAME.split('').map((char, index) => (
              <Letter key={`${char}${index}`} char={char} index={index} progress={name} />
            ))}
          </View>
          <Animated.Text style={[styles.tagline, { color: colors.inkMuted }, taglineStyle]}>
            {t('Tes cours, en cartes qui restent.')}
          </Animated.Text>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: { zIndex: 100 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 36 },
  mark: { width: MARK, height: MARK },
  block: { position: 'absolute', width: 200 * U, height: 200 * U, borderRadius: 50 * U },
  eye: { position: 'absolute' },
  words: { alignItems: 'center', gap: 6 },
  name: { flexDirection: 'row', gap: 4 },
  letter: { fontFamily: fontFamilies.heading, fontSize: 48, lineHeight: 56, letterSpacing: 2 },
  tagline: { fontFamily: fontFamilies.body, fontSize: 15, lineHeight: 20 },
});
