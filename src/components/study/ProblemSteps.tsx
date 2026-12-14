import React from 'react';
import { t } from '@/i18n';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Bi } from '@/components/content/Bilingual';
import { Rich } from '@/components/content/Rich';
import { HardShadow, Txt } from '@/components/kit';
import { fontFamilies } from '@/constants/typography';
import { haptics } from '@/lib/haptics';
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
  /** Chapitre court (« Ch. 5 »), au-dessus de l'énoncé. */
  chapter?: string;
  /** Dévoile l'étape suivante (ou la réponse finale après la dernière). */
  onRevealNext?: () => void;
};

/**
 * Problème difficile (maquette ASH) : l'énoncé sur une grande carte blanche, puis la solution
 * dévoilée étape par étape. L'étape suivante attend dans une rangée pointillée ; la réponse
 * finale arrive en rangée mousse.
 */
export function ProblemSteps({ question, steps, shown, solved, answer, check, chapter, onRevealNext }: ProblemStepsProps) {
  const { colors, reduceMotion } = useTheme();
  const entering = reduceMotion ? FadeIn.duration(120) : FadeInDown.duration(200);
  const visible = solved ? steps.length : shown;
  const nextLabel = visible < steps.length ? t('Voir l’étape {0}', visible + 1) : t('Voir la réponse finale');

  return (
    <View style={styles.root}>
      <HardShadow offset={7} radius={30} style={styles.statement}>
        <Txt raw style={[styles.eyebrow, { color: colors.mood.coral.strong }]}>
          {(chapter ? t('Problème · {0}', chapter) : t('Problème')).toUpperCase()}
        </Txt>
        <Bi text={question} style={[styles.statementText, { color: colors.ink }]} />
        {shown === 0 && !solved ? (
          <Txt variant="meta" tone="muted">
            Essaie d’abord sur papier, puis dévoile la solution une étape à la fois.
          </Txt>
        ) : null}
      </HardShadow>

      {steps.slice(0, visible).map((step, index) => (
        <Animated.View key={index} entering={entering}>
          <HardShadow offset={4} radius={20} style={styles.step}>
            <Txt raw style={[styles.stepLabel, { color: colors.ink }]}>
              {t('Étape {0}', index + 1)}
            </Txt>
            <Bi text={step} style={[styles.stepText, { color: colors.ink }]} />
          </HardShadow>
        </Animated.View>
      ))}

      {!solved && onRevealNext ? (
        <HardShadow
          dashed
          offset={0}
          radius={20}
          color="transparent"
          accessibilityRole="button"
          accessibilityLabel={nextLabel}
          haptic={false}
          onPress={() => {
            haptics.select();
            onRevealNext();
          }}
          style={styles.next}
        >
          <Txt raw style={[styles.stepLabel, { color: colors.ink }]}>
            {nextLabel}
          </Txt>
        </HardShadow>
      ) : null}

      {solved ? (
        <Animated.View entering={entering}>
          <HardShadow offset={4} radius={20} color={colors.mood.moss.soft} style={styles.step}>
            <Txt raw style={[styles.stepLabel, { color: colors.mood.moss.strong }]}>
              {t('Réponse finale')}
            </Txt>
            <Bi text={answer} style={[styles.answerText, { color: colors.ink }]} />
            {check ? <Rich variant="caption" text={check} /> : null}
          </HardShadow>
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: 12 },
  statement: { padding: 24, gap: 10 },
  eyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 11, lineHeight: 14, letterSpacing: 0.8 },
  statementText: { fontFamily: fontFamilies.body, fontSize: 16, lineHeight: 23 },
  step: { paddingVertical: 14, paddingHorizontal: 16, gap: 4 },
  stepLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 13, lineHeight: 17 },
  stepText: { fontFamily: fontFamilies.body, fontSize: 15, lineHeight: 21 },
  answerText: { fontFamily: fontFamilies.bodyBold, fontSize: 15, lineHeight: 21 },
  next: { minHeight: 52, justifyContent: 'center', paddingHorizontal: 16 },
});
