import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { Bloub } from '@/components/brand/Bloub';
import { fontFamilies } from '@/constants/typography';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { Aurora } from './Aurora';

const NAME = 'Zya';
const MARK = 170;

/**
 * Temps de l'écran de lancement, en millisecondes. Chaque mouvement dure 250 ms au plus.
 * 1. Zya, le chaton, apparaît en grandissant et dit bonjour ;
 * 2. « Zya » tombe lettre par lettre, puis la phrase ;
 * 3. tout s'efface en grandissant un peu.
 */
const TIMING = {
  kitten: 60,
  name: 420,
  letterStagger: 70,
  letterDuration: 220,
  tagline: 720,
  exit: 1500,
  exitDuration: 260,
  reducedExit: 500,
  reducedDuration: 200,
} as const;

const POP = { stiffness: 320, damping: 20, mass: 1 };
const OUT = Easing.out(Easing.cubic);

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
 * Écran de lancement : Zya, le chaton, apparaît et dit bonjour sur un dégradé discret.
 * Il suit l'écran natif (même fond, même chaton), couvre l'app déjà prête et ne capte aucun appui.
 * Avec mouvement réduit, seule l'image finale s'efface.
 */
export function LaunchScreen({ onDone }: LaunchScreenProps) {
  const { colors, reduceMotion } = useTheme();
  const kitten = useSharedValue(reduceMotion ? 1 : 0);
  const name = useSharedValue(reduceMotion ? 1 : 0);
  const tagline = useSharedValue(reduceMotion ? 1 : 0);
  const exit = useSharedValue(0);

  useEffect(() => {
    const exitAt = reduceMotion ? TIMING.reducedExit : TIMING.exit;
    const exitDuration = reduceMotion ? TIMING.reducedDuration : TIMING.exitDuration;
    if (!reduceMotion) {
      kitten.value = withDelay(TIMING.kitten, withSpring(1, POP));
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
  const kittenStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, kitten.value * 2),
    transform: [{ translateY: (1 - kitten.value) * 24 }, { scale: 0.7 + 0.3 * kitten.value }],
  }));
  const taglineStyle = useAnimatedStyle(() => ({
    opacity: tagline.value,
    transform: [{ translateY: (1 - tagline.value) * 8 }],
  }));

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
        <Animated.View style={kittenStyle}>
          <Bloub size={MARK} mood="hello" ink />
        </Animated.View>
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
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 28 },
  words: { alignItems: 'center', gap: 6 },
  name: { flexDirection: 'row', gap: 4 },
  letter: { fontFamily: fontFamilies.heading, fontSize: 48, lineHeight: 56, letterSpacing: 2 },
  tagline: { fontFamily: fontFamilies.body, fontSize: 15, lineHeight: 20 },
});
