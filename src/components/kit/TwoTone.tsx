import React from 'react';
import { t } from '@/i18n';
import { Text, type StyleProp, type TextStyle } from 'react-native';
import { typography } from '@/constants/typography';
import { useTheme } from '@/theme';

export type TwoToneProps = {
  /** Première partie, en retrait. */
  dim?: string;
  /** Seconde partie, celle qui compte. */
  bright: string;
  center?: boolean;
  style?: StyleProp<TextStyle>;
};

/** Grand titre en deux tons. Lu d'un seul tenant par les lecteurs d'écran. */
export function TwoTone({ dim, bright, center, style }: TwoToneProps) {
  const { colors } = useTheme();
  return (
    <Text
      accessibilityRole="header"
      maxFontSizeMultiplier={1.3}
      style={[typography.display, { color: colors.ink }, center && { textAlign: 'center' }, style]}
    >
      {dim ? <Text style={{ color: colors.inkDim }}>{`${t(dim)}\n`}</Text> : null}
      {t(bright)}
    </Text>
  );
}
