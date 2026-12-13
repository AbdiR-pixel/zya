import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import type { Icon as AppIcon } from '@/components/icons';
import { spacing } from '@/constants/spacing';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { HardShadow, SHADOW } from './HardShadow';
import { Txt } from './Txt';

export type ButtonVariant = 'primary' | 'secondary' | 'utility' | 'ghost' | 'danger' | 'success' | 'warning' | 'hero' | 'sun';
export type ButtonSize = 'md' | 'lg';

export type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  /** Icône décorative avant le libellé. */
  icon?: AppIcon;
  /** Couleur de l'icône quand elle diffère du libellé. */
  iconColor?: string;
  accessibilityHint?: string;
  style?: ViewStyle;
};

/**
 * Bouton : coins de 18, bordure d'encre, ombre dure de 4 px. Lagon pour l'action principale
 * (une par zone), blanc pour le reste, une humeur quand l'action a ce sens. Au doigt posé,
 * la face descend sur son ombre.
 */
export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  disabled,
  loading,
  fullWidth = true,
  icon: IconGlyph,
  iconColor,
  accessibilityHint,
  style,
}: ButtonProps) {
  const { colors } = useTheme();
  const isDisabled = Boolean(disabled || loading);
  const text = t(label);

  // Aplat + texte encre : lagon pour l'action, blanc pour le reste, humeur quand l'action a ce sens.
  const palette = {
    primary: { bg: colors.primary, fg: colors.onPrimary },
    hero: { bg: colors.primary, fg: colors.onPrimary },
    secondary: { bg: colors.raised, fg: colors.ink },
    utility: { bg: colors.raised, fg: colors.ink },
    ghost: { bg: 'transparent', fg: colors.primaryStrong },
    danger: { bg: colors.danger, fg: colors.onDanger },
    success: { bg: colors.mood.moss.fill, fg: colors.ink },
    warning: { bg: colors.mood.coral.fill, fg: colors.ink },
    // Écran déjà coloré (récap sur ciel) : le soleil y tient le rôle de l'action.
    sun: { bg: colors.mood.sun.fill, fg: colors.ink },
  }[variant];

  const content = loading ? (
    <ActivityIndicator color={palette.fg} accessibilityLabel={t('Chargement')} />
  ) : (
    <View style={styles.row}>
      {IconGlyph ? <IconGlyph size={18} color={iconColor ?? palette.fg} weight="bold" /> : null}
      <Txt variant="button" numberOfLines={1} raw style={{ color: palette.fg }}>
        {text}
      </Txt>
    </View>
  );

  const common = {
    onPress,
    disabled: isDisabled,
    accessibilityRole: 'button' as const,
    accessibilityLabel: text,
    accessibilityHint: accessibilityHint ? t(accessibilityHint) : undefined,
    accessibilityState: { disabled: isDisabled, busy: Boolean(loading) },
    hitSlop: size === 'md' ? 4 : 0,
  };

  if (variant === 'ghost') {
    return (
      <Pressable {...common} style={({ pressed }) => [styles.base, styles.ghost, size === 'lg' ? styles.lg : styles.md, fullWidth ? styles.stretch : styles.hug, pressed && styles.pressed, style, isDisabled && styles.disabled]}>
        {content}
      </Pressable>
    );
  }

  return (
    <HardShadow
      {...common}
      offset={SHADOW.regular}
      radius={18}
      color={palette.bg}
      style={[styles.base, size === 'lg' ? styles.lg : styles.md, fullWidth ? styles.stretch : styles.hug, style, isDisabled && styles.disabled]}
    >
      {content}
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  stretch: { alignSelf: 'stretch' },
  hug: { alignSelf: 'flex-start' },
  base: { alignItems: 'center', justifyContent: 'center' },
  ghost: { borderRadius: 18 },
  pressed: { opacity: 0.6 },
  lg: { minHeight: 48, paddingHorizontal: spacing.lg },
  md: { minHeight: 44, paddingHorizontal: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  disabled: { opacity: 0.45 },
});
