import React, { forwardRef, useState } from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useDerivedValue, withTiming } from 'react-native-reanimated';
import { durations } from '@/constants/motion';
import { radius, spacing } from '@/constants/spacing';
import { MAX_FONT_SCALE, typography } from '@/constants/typography';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { Txt } from './Txt';

export type InputProps = TextInputProps & {
  label: string;
  hint?: string;
  error?: string;
  /** Zone multiligne : même composant, hauteur différente. */
  multilineHeight?: number;
};

/**
 * Champ de saisie : libellé toujours visible au-dessus, anneau lagon au focus (visible au
 * clavier comme au doigt), erreur annoncée juste sous le champ. La valeur reste tenue par le
 * formulaire propriétaire.
 */
export const Input = forwardRef<React.ComponentRef<typeof TextInput>, InputProps>(function Input(
  { label, hint, error, multilineHeight, style, multiline, onFocus, onBlur, ...rest },
  ref,
) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const ring = useDerivedValue(() => withTiming(focused ? 1 : 0, { duration: durations.fade }), [focused]);
  const ringStyle = useAnimatedStyle(() => ({
    borderColor: error ? colors.danger : interpolateColor(ring.value, [0, 1], [colors.hairline, colors.focus]),
  }));

  return (
    <View style={styles.wrapper}>
      <Txt variant="eyebrow" tone="muted" style={styles.label}>
        {label}
      </Txt>
      <Animated.View
        style={[
          styles.field,
          { backgroundColor: error ? colors.dangerSoft : colors.surfaceMuted },
          multiline && { height: multilineHeight ?? 160 },
          ringStyle,
        ]}
      >
        <TextInput
          ref={ref}
          {...rest}
          multiline={multiline}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          placeholder={rest.placeholder ? t(rest.placeholder) : undefined}
          placeholderTextColor={colors.inkMuted}
          selectionColor={colors.primaryStrong}
          cursorColor={colors.primaryStrong}
          accessibilityLabel={t(label)}
          accessibilityHint={error ? t(error) : hint ? t(hint) : undefined}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            typography.body,
            styles.input,
            { color: colors.ink },
            multiline && { flex: 1, textAlignVertical: 'top', paddingTop: spacing.sm },
            style,
          ]}
        />
      </Animated.View>
      {error ? (
        <Txt variant="caption" tone="danger" accessibilityLiveRegion="polite" style={styles.label}>
          {error}
        </Txt>
      ) : hint ? (
        <Txt variant="caption" tone="muted" style={styles.label}>
          {hint}
        </Txt>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  label: { marginLeft: spacing.xxs },
  field: { borderRadius: radius.md, borderCurve: 'continuous', borderWidth: 2 },
  input: { minHeight: 52, paddingHorizontal: spacing.md },
});
