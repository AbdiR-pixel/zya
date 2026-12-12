import React, { useEffect } from 'react';
import { Platform, StyleSheet, TextInput, TextStyle, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Txt, type TxtProps } from '@/components/kit/Txt';
import { typography } from '@/constants/typography';
import { ASCII_CHARSET, ASCII_MAX_CELLS, scramble } from '@/lib/ascii-reveal';
import { useTheme } from '@/theme';

Animated.addWhitelistedNativeProps({ text: true });
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const TICKS_PER_SECOND = 30;
const MONO = Platform.select({ ios: 'Menlo', default: 'monospace' });

export type AsciiRevealProps = Pick<TxtProps, 'variant' | 'tone' | 'center'> & {
  text: string;
  /** 400 à 600 ms pour un titre. Effet décoratif : personne ne l'attend. */
  duration?: number;
  /** Chargement : le décodage reprend en boucle, à un rythme calme. */
  loop?: boolean;
  charset?: string;
  /** Titre d'écran : annoncé comme tel par les lecteurs d'écran. */
  heading?: boolean;
  onDone?: () => void;
};

/**
 * Effet signature, réservé aux chargements et aux titres d'onboarding.
 * Le vrai texte reste en place et porte le libellé d'accessibilité ; le calque de symboles
 * est masqué aux lecteurs d'écran et mis à jour sur le fil UI, sans état React par image.
 */
export function AsciiReveal({
  text,
  duration = 500,
  loop = false,
  charset = ASCII_CHARSET,
  heading = false,
  onDone,
  variant = 'sectionTitle',
  tone,
  center,
}: AsciiRevealProps) {
  const { colors, reduceMotion } = useTheme();
  const animated = !reduceMotion && text.length <= ASCII_MAX_CELLS;
  const progress = useSharedValue(animated ? 0 : 1);
  const totalMs = loop ? duration * 3 : duration;

  useEffect(() => {
    if (!animated) {
      progress.value = 1;
      onDone?.();
      return;
    }
    progress.value = 0;
    const timing = withTiming(1, { duration: totalMs, easing: Easing.linear }, (finished) => {
      if (finished && !loop && onDone) runOnJS(onDone)();
    });
    progress.value = loop ? withRepeat(timing, -1, false) : timing;
    return () => cancelAnimation(progress);
    // `onDone` n'a pas à relancer l'effet s'il change d'identité.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animated, loop, progress, text, totalMs]);

  const decoyProps = useAnimatedProps(() => {
    // Environ 30 mises à jour par seconde, quelle que soit la durée.
    const tick = Math.floor((progress.value * totalMs * TICKS_PER_SECOND) / 1000);
    const value = scramble(text, progress.value, tick, charset);
    return { text: value, defaultValue: value } as object;
  });
  const decoyStyle = useAnimatedStyle(() => ({ opacity: !loop && progress.value >= 1 ? 0 : 1 }));
  const realStyle = useAnimatedStyle(() => ({ opacity: !loop && progress.value >= 1 ? 1 : 0 }));

  if (!animated) {
    return (
      <Txt variant={variant} tone={tone} center={center} accessibilityRole={heading ? 'header' : undefined}>
        {text}
      </Txt>
    );
  }

  const { fontSize, lineHeight } = typography[variant] as TextStyle;

  return (
    <View accessible accessibilityRole={heading ? 'header' : 'text'} accessibilityLabel={text}>
      <Animated.View style={realStyle}>
        <Txt variant={variant} tone={tone} center={center} accessibilityElementsHidden importantForAccessibility="no">
          {text}
        </Txt>
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[StyleSheet.absoluteFill, decoyStyle]}
      >
        <AnimatedTextInput
          editable={false}
          multiline
          scrollEnabled={false}
          animatedProps={decoyProps}
          style={{
            padding: 0,
            color: colors.ink,
            fontFamily: MONO,
            fontSize,
            lineHeight,
            textAlign: center ? 'center' : 'left',
          }}
        />
      </Animated.View>
    </View>
  );
}
