import React from 'react';
import { Check, X } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { Txt } from '@/components/kit';
import { Rich } from '@/components/content/Rich';
import { plainText } from '@/features/content/rich';
import { HardShadow, SHADOW } from '@/components/kit/HardShadow';
import { spacing } from '@/constants/spacing';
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
 * Proposition de QCM : ligne blanche bordée d'encre, ombre dure de 4 px.
 * Le résultat n'est JAMAIS porté par la couleur seule : mousse + coche + « Correct »,
 * brique + croix + « Raté », et le libellé accessible dit la même chose (WCAG 1.4.1).
 */
export function QuizOption({ letter, label, state, disabled, onPress }: QuizOptionProps) {
  const { colors } = useTheme();
  const fill = { idle: colors.raised, selected: colors.primarySoft, correct: colors.mood.moss.fill, incorrect: colors.mood.brick.fill }[state];
  const suffix = state === 'correct' ? '. Bonne réponse' : state === 'incorrect' ? '. Réponse incorrecte' : '';

  return (
    <HardShadow
      accessibilityRole="radio"
      accessibilityState={{ selected: state !== 'idle', disabled }}
      accessibilityLabel={`${letter}. ${plainText(label)}${suffix}`}
      disabled={disabled}
      onPress={onPress}
      offset={SHADOW.regular}
      radius={18}
      color={fill}
      style={styles.option}
    >
      <View style={[styles.letter, { borderColor: colors.ink, backgroundColor: colors.raised }]}>
        {state === 'correct' ? (
          <Check size={16} color={colors.ink} weight="bold" />
        ) : state === 'incorrect' ? (
          <X size={16} color={colors.ink} weight="bold" />
        ) : (
          <Txt variant="badge" raw>
            {letter}
          </Txt>
        )}
      </View>
      <Rich variant="option" style={styles.label} text={label} />
      {state === 'correct' || state === 'incorrect' ? (
        <Txt variant="badge">{state === 'correct' ? 'Correct' : 'Raté'}</Txt>
      ) : null}
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  option: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 12, paddingHorizontal: 14, minHeight: 52 },
  letter: { width: 26, height: 26, borderRadius: 9, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  label: { flex: 1 },
});
