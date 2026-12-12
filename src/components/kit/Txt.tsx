import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { MAX_FONT_SCALE, typography, TypographyToken } from '@/constants/typography';
import { tChildren } from '@/i18n';
import { useTheme } from '@/theme';

type Tone = 'default' | 'secondary' | 'muted' | 'faint' | 'primary' | 'onPrimary' | 'success' | 'warning' | 'danger';

export type TxtProps = TextProps & {
  variant?: TypographyToken;
  tone?: Tone;
  center?: boolean;
  /** Contenu de l'utilisatrice (nom de matière, question, réponse) : jamais traduit. */
  raw?: boolean;
};

/**
 * Tout le texte de l'app passe par ici : une échelle, une source de couleur, un plafond de
 * grossissement (×1,6) pour que le texte agrandi ne casse pas la mise en page.
 */
export function Txt({ variant = 'body', tone = 'default', center, raw, style, children, ...rest }: TxtProps) {
  const { colors } = useTheme();
  const toneColor: Record<Tone, string> = {
    default: colors.ink,
    secondary: colors.inkSecondary,
    muted: colors.inkMuted,
    faint: colors.inkFaint,
    primary: colors.primaryStrong,
    onPrimary: colors.onPrimary,
    success: colors.successStrong,
    warning: colors.warningStrong,
    danger: colors.dangerStrong,
  };
  return (
    <Text
      maxFontSizeMultiplier={MAX_FONT_SCALE}
      {...rest}
      style={[typography[variant] as TextStyle, { color: toneColor[tone] }, center && { textAlign: 'center' }, style]}
    >
      {raw ? children : tChildren(children)}
    </Text>
  );
}
