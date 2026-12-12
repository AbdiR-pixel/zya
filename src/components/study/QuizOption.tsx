import React from 'react';
import { Check, X } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { Txt } from '@/components/kit';
import { Rich } from '@/components/content/Rich';
import { plainText } from '@/features/content/rich';
import { PressableScale } from '@/components/kit/PressableScale';
import { radius, spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';

export type QuizOptionState = 'idle' | 'selected' | 'correct' | 'incorrect';

export type QuizOptionProps = {
  letter: string;
  label: string;
  state: QuizOptionState;
  disabled: boolean;
  onPress: () => void;
};

/**
 * Proposition de QCM.
 * Le résultat n'est JAMAIS porté par la couleur seule : icône, bordure
 * renforcée et libellé accessible disent la même chose (WCAG 1.4.1, §42).
 */
export function QuizOption({ letter, label, state, disabled, onPress }: QuizOptionProps) {
  const { colors } = useTheme();

  const visuals = {
    idle: { background: colors.surface, border: colors.hairline },
    selected: { background: colors.primarySoft, border: colors.primary },
    correct: { background: colors.successSoft, border: colors.success },
    incorrect: { background: colors.dangerSoft, border: colors.danger },
  }[state];

  const suffix =
    state === 'correct' ? '. Bonne réponse' : state === 'incorrect' ? '. Réponse incorrecte' : '';

  return (
    <PressableScale
      accessibilityRole="radio"
      accessibilityState={{ selected: state !== 'idle', disabled }}
      accessibilityLabel={`${letter}. ${plainText(label)}${suffix}`}
      disabled={disabled}
      onPress={onPress}
      scaleTo={0.985}
      style={[
        styles.option,
        {
          backgroundColor: visuals.background,
          borderColor: visuals.border,
          borderWidth: state === 'idle' ? 1 : 2,
        },
      ]}
    >
      <View style={[styles.letter, { borderColor: visuals.border }]}>
        {state === 'correct' ? (
          <Check size={20} color={colors.successStrong} weight="bold" />
        ) : state === 'incorrect' ? (
          <X size={20} color={colors.dangerStrong} weight="bold" />
        ) : (
          <Txt variant="eyebrow">{letter}</Txt>
        )}
      </View>
      <Rich variant="body" style={styles.label} text={label} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radius.lg,
    padding: spacing.md,
    minHeight: 56,
  },
  letter: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { flex: 1 },
});
