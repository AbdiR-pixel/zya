import React from 'react';
import { t } from '@/i18n';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { typography } from '@/constants/typography';
import { useTheme } from '@/theme';

/** Flèches dessinées à la main, dans une grille de 80 × 80, pointe comprise. */
const ARROWS = {
  down: 'M52 6 C28 14 18 36 28 66 M16 56 L29 68 L38 52',
  downLeft: 'M70 8 C44 12 26 30 18 62 M8 48 L17 65 L33 56',
  downRight: 'M10 8 C36 12 54 30 62 62 M47 56 L63 65 L72 48',
  up: 'M28 74 C50 62 58 40 50 14 M38 26 L50 12 L62 26',
  upLeft: 'M72 70 C48 66 28 48 18 18 M8 32 L17 15 L34 22',
  upRight: 'M8 70 C32 66 52 48 62 18 M46 22 L63 15 L72 32',
  left: 'M76 44 C54 28 34 28 12 40 M26 26 L10 41 L28 52',
} as const;

export type HandArrowName = keyof typeof ARROWS;

export function HandArrow({ name, size = 56, color }: { name: HandArrowName; size?: number; color?: string }) {
  const { colors } = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 80 80" fill="none" accessible={false}>
      <Path d={ARROWS[name]} stroke={color ?? colors.ink} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export type HandNoteProps = {
  text: string;
  arrow?: HandArrowName;
  /** Flèche avant le texte plutôt qu'après. */
  arrowFirst?: boolean;
  row?: boolean;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

/** Note manuscrite. Décorative : elle ne porte jamais seule une information nécessaire. */
export function HandNote({ text, arrow, arrowFirst, row, color, style }: HandNoteProps) {
  const { colors } = useTheme();
  const ink = color ?? colors.ink;
  const icon = arrow ? <HandArrow name={arrow} color={ink} /> : null;
  return (
    <View pointerEvents="none" style={[row ? styles.row : styles.column, style]}>
      {arrowFirst ? icon : null}
      <Text maxFontSizeMultiplier={1.2} style={[typography.hand, styles.text, { color: ink }]}>
        {t(text)}
      </Text>
      {arrowFirst ? null : icon}
    </View>
  );
}

const styles = StyleSheet.create({
  column: { alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  text: { textAlign: 'center' },
});
