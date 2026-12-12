import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useDerivedValue, withTiming } from 'react-native-reanimated';
import type { Icon as AppIcon } from '@/components/icons';
import { durations } from '@/constants/motion';
import { radius, spacing } from '@/constants/spacing';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { usePressScale } from './PressableScale';
import { Txt } from './Txt';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type ButtonVariant = 'primary' | 'secondary' | 'utility' | 'ghost' | 'danger' | 'success' | 'warning' | 'hero';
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
 * Bouton pilule. Lagon pour l'action principale (une par écran), sel pour le reste,
 * et une couleur d'humeur quand l'action a ce sens (réussi, attention, suppression).
 * Au doigt posé : la teinte fonce et le bouton se tasse, sur la même image.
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
  const { animatedStyle, handlePressIn, handlePressOut, pressed } = usePressScale(0.97, true);
  const isDisabled = Boolean(disabled || loading);
  const text = t(label);

  const palette = {
    primary: { bg: colors.primary, pressed: colors.primaryPressed, fg: colors.onPrimary, border: 'transparent' },
    hero: { bg: colors.heroButton, pressed: colors.heroButton, fg: colors.onHeroButton, border: 'transparent' },
    secondary: { bg: colors.raised, pressed: colors.surfaceMuted, fg: colors.ink, border: colors.hairlineStrong },
    utility: { bg: 'transparent', pressed: colors.surfaceMuted, fg: colors.ink, border: colors.hairlineStrong },
    ghost: { bg: 'transparent', pressed: colors.primarySoft, fg: colors.primaryStrong, border: 'transparent' },
    danger: { bg: colors.danger, pressed: colors.dangerStrong, fg: colors.onDanger, border: 'transparent' },
    success: { bg: colors.successStrong, pressed: colors.successStrong, fg: colors.onSuccess, border: 'transparent' },
    warning: { bg: colors.mood.coral.soft, pressed: colors.mood.coral.fill, fg: colors.mood.coral.strong, border: 'transparent' },
  }[variant];

  const press = useDerivedValue(() => withTiming(pressed.value, { duration: pressed.value ? durations.instant : durations.fade }));
  const fillStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(press.value, [0, 1], [palette.bg, palette.pressed]),
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={text}
      accessibilityHint={accessibilityHint ? t(accessibilityHint) : undefined}
      accessibilityState={{ disabled: isDisabled, busy: Boolean(loading) }}
      hitSlop={size === 'md' ? 4 : 0}
      style={[fullWidth ? styles.stretch : styles.hug, animatedStyle, style, isDisabled && styles.disabled]}
    >
      <Animated.View
        style={[
          styles.base,
          size === 'lg' ? styles.lg : styles.md,
          { borderColor: palette.border, borderWidth: palette.border === 'transparent' ? 0 : StyleSheet.hairlineWidth * 2 },
          fillStyle,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={palette.fg} accessibilityLabel={t('Chargement')} />
        ) : (
          <View style={styles.row}>
            {IconGlyph ? <IconGlyph size={20} color={iconColor ?? palette.fg} weight="bold" /> : null}
            <Txt variant="button" numberOfLines={1} raw style={{ color: palette.fg }}>
              {text}
            </Txt>
          </View>
        )}
      </Animated.View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  stretch: { alignSelf: 'stretch' },
  hug: { alignSelf: 'flex-start' },
  base: { borderRadius: radius.full, borderCurve: 'continuous', alignItems: 'center', justifyContent: 'center' },
  lg: { minHeight: 56, paddingHorizontal: spacing.lg },
  md: { minHeight: 48, paddingHorizontal: spacing.md + 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  disabled: { opacity: 0.45 },
});
