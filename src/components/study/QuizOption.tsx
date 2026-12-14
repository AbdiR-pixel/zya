import React from 'react';
import { Check, X } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { Txt } from '@/components/kit';
import { Bi } from '@/components/content/Bilingual';
import { plainText } from '@/features/content/rich';
import { HardShadow, SHADOW } from '@/components/kit/HardShadow';
import { fontFamilies } from '@/constants/typography';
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
 * corail + croix + « Raté », et le libellé accessible dit la même chose (WCAG 1.4.1).
 */
export function QuizOption({ letter, label, state, disabled, onPress }: QuizOptionProps) {
  const { colors } = useTheme();
  // Pas d'état « choisi » en lagon : un toucher répond aussitôt (maquette ASH).
  const fill = { idle: colors.raised, selected: colors.raised, correct: colors.mood.moss.fill, incorrect: colors.mood.coral.fill }[state];
  const suffix = state === 'correct' ? '. Bonne réponse' : state === 'incorrect' ? '. Réponse incorrecte' : '';

  return (
    <HardShadow
      accessibilityRole="radio"
      accessibilityState={{ selected: state !== 'idle', disabled }}
      accessibilityLabel={`${letter}. ${plainText(label)}${suffix}`}
      disabled={disabled}
      onPress={onPress}
      offset={SHADOW.regular}
      radius={20}
      color={fill}
      style={styles.option}
    >
      <View style={[styles.letter, { borderColor: colors.ink, backgroundColor: state === 'correct' || state === 'incorrect' ? colors.raised : colors.canvas }]}>
        {state === 'correct' ? (
          <Check size={16} color={colors.ink} weight="bold" />
        ) : state === 'incorrect' ? (
          <X size={16} color={colors.ink} weight="bold" />
        ) : (
          <Txt raw style={[styles.letterLabel, { color: colors.ink }]}>
            {letter}
          </Txt>
        )}
      </View>
      <View style={styles.labelWrap}>
        <Bi variant="option" style={[styles.label, { color: colors.ink }]} text={label} />
      </View>
      {state === 'correct' || state === 'incorrect' ? (
        <Txt variant="badge">{state === 'correct' ? 'Correct' : 'Raté'}</Txt>
      ) : null}
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 16, minHeight: 58 },
  letter: { width: 30, height: 30, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  letterLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 13, lineHeight: 17 },
  labelWrap: { flex: 1 },
  label: { fontFamily: fontFamilies.bodyBold, fontSize: 15, lineHeight: 20 },
});
