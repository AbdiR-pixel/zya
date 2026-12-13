import React from 'react';
import { t } from '@/i18n';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Rich } from '@/components/content/Rich';
import { HardShadow, SHADOW, Txt } from '@/components/kit';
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
  /** Cours ou chapitre, au-dessus de l'énoncé. */
  topic?: string;
};

/**
 * Problème difficile : l'énoncé sur une grande carte blanche, puis la solution dévoilée étape
 * par étape, chaque étape dans son bloc numéroté. La réponse finale arrive en bloc mousse.
 */
export function ProblemSteps({ question, steps, shown, solved, answer, check, topic }: ProblemStepsProps) {
  const { colors, reduceMotion } = useTheme();
  const entering = reduceMotion ? FadeIn.duration(120) : FadeInDown.duration(200);

  return (
    <View style={styles.root}>
      <HardShadow offset={SHADOW.big} radius={24} style={styles.statement}>
        <Txt variant="eyebrow" tone="primary" raw>
          {topic ? t('Problème · {0} étapes · {1}', steps.length, topic) : t('Problème · {0} étapes', steps.length)}
        </Txt>
        <Rich variant="cardTitle" text={question} />
        {shown === 0 && !solved ? (
          <Txt variant="meta" tone="muted">
            Essaie d’abord sur papier, puis dévoile la solution une étape à la fois.
          </Txt>
        ) : null}
      </HardShadow>

      {steps.slice(0, solved ? steps.length : shown).map((step, index) => (
        <Animated.View key={index} entering={entering}>
          <HardShadow offset={SHADOW.regular} radius={18} style={styles.step}>
            <View style={[styles.number, { backgroundColor: colors.ink }]}>
              <Txt variant="badge" style={{ color: colors.raised }} raw>
                {String(index + 1)}
              </Txt>
            </View>
            <Rich variant="bodySm" text={step} style={styles.stepText} />
          </HardShadow>
        </Animated.View>
      ))}

      {solved ? (
        <Animated.View entering={entering}>
          <HardShadow offset={SHADOW.regular} radius={18} color={colors.mood.moss.fill} style={styles.answer}>
            <Txt variant="eyebrow">Réponse</Txt>
            <Rich variant="bodyStrong" text={answer} />
            {check ? <Rich variant="caption" text={check} /> : null}
          </HardShadow>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: 14 },
  statement: { padding: 18, gap: 10 },
  step: { flexDirection: 'row', gap: 12, padding: 14 },
  number: { width: 24, height: 24, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  stepText: { flex: 1 },
  answer: { padding: 14, gap: 4 },
});
