import React from 'react';
import { t } from '@/i18n';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Rich } from '@/components/content/Rich';
import { Surface, Txt } from '@/components/kit';
import { radius, spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';

export type ProblemStepsProps = {
  question: string;
  steps: string[];
  /** Nombre d'étapes déjà dévoilées. */
  shown: number;
  /** Réponse finale visible. */
  solved: boolean;
  answer: string;
  check?: string;
};

/**
 * Problème difficile : l'énoncé, puis la solution dévoilée étape par étape, à la demande.
 * On cherche d'abord sur papier ; chaque étape aide sans tout donner d'un coup.
 */
export function ProblemSteps({ question, steps, shown, solved, answer, check }: ProblemStepsProps) {
  const { colors, reduceMotion } = useTheme();
  const entering = reduceMotion ? FadeIn.duration(120) : FadeInDown.duration(200);

  return (
    <View style={styles.root}>
      <Txt variant="eyebrow" tone="primary" raw>
        {t('PROBLÈME DIFFICILE · {0} ÉTAPES', steps.length)}
      </Txt>
      <Rich variant="cardTitle" text={question} />
      {shown === 0 && !solved ? (
        <Txt variant="caption" tone="faint">
          Essaie d’abord sur papier.
        </Txt>
      ) : null}

      <View style={styles.steps}>
        {steps.slice(0, solved ? steps.length : shown).map((step, index) => (
          <Animated.View key={index} entering={entering} style={[styles.step, { backgroundColor: colors.surfaceMuted }]}>
            <View style={[styles.number, { backgroundColor: colors.ink }]}>
              <Txt variant="caption" style={{ color: colors.canvas }} raw>
                {String(index + 1)}
              </Txt>
            </View>
            <Rich variant="body" text={step} style={styles.stepText} />
          </Animated.View>
        ))}
      </View>

      {solved ? (
        <Animated.View entering={entering}>
          <Surface tone="moss" style={styles.answer}>
            <Txt variant="eyebrow" tone="primary">
              RÉPONSE
            </Txt>
            <Rich variant="bodyStrong" text={answer} />
            {check ? <Rich variant="caption" tone="muted" text={check} /> : null}
          </Surface>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: spacing.md },
  steps: { gap: spacing.xs },
  step: { flexDirection: 'row', gap: spacing.sm, padding: spacing.md, borderRadius: radius.lg, borderCurve: 'continuous' },
  number: { width: 24, height: 24, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  stepText: { flex: 1 },
  answer: { gap: spacing.xxs },
});
