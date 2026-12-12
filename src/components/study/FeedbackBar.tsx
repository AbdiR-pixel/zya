import React from 'react';
import { t } from '@/i18n';
import { CheckCircle, XCircle } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInUp, FadeOut } from 'react-native-reanimated';
import { Bloub } from '@/components/brand/Bloub';
import { Txt } from '@/components/kit';
import { Rich } from '@/components/content/Rich';
import { radius, spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';

export type FeedbackBarProps = {
  correct: boolean;
  message: string;
  points: number;
  explanation?: string;
  expectedAnswer?: string;
};

/** Feedback immédiat après une réponse (§22, §54) : verdict, raison, puis on continue. */
export function FeedbackBar({ correct, message, points, explanation, expectedAnswer }: FeedbackBarProps) {
  const { colors, reduceMotion } = useTheme();
  return (
    <Animated.View
      entering={reduceMotion ? FadeIn.duration(120) : FadeInUp.duration(180)}
      exiting={FadeOut.duration(120)}
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        {
          backgroundColor: correct ? colors.successSoft : colors.dangerSoft,
          borderColor: correct ? colors.success : colors.danger,
        },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.verdict}>
          <Bloub size={40} mood={correct ? 'success' : 'failed'} blinking={false} />
          {correct ? (
            <CheckCircle size={20} color={colors.successStrong} weight="fill" />
          ) : (
            <XCircle size={20} color={colors.dangerStrong} weight="fill" />
          )}
          <Txt variant="bodyStrong">{correct ? 'Correct' : 'Incorrect'}</Txt>
        </View>
        <Txt variant="caption" tone="muted">
          +{points} points
        </Txt>
      </View>
      <Txt variant="bodySm" tone="secondary">
        {message}
      </Txt>
      {!correct && expectedAnswer ? (
        <Rich variant="bodySm" tone="secondary" text={`${t('La bonne réponse était :')} ${expectedAnswer}`} />
      ) : null}
      {explanation ? (
        <Rich variant="caption" tone="muted" text={`${t('Pourquoi ?')} ${explanation}`} />
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.md, gap: spacing.xxs },
  verdict: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
