import React from 'react';
import { t } from '@/i18n';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInUp, FadeOut } from 'react-native-reanimated';
import { Bloub } from '@/components/brand/Bloub';
import { HardShadow, SHADOW, Txt } from '@/components/kit';
import { Rich } from '@/components/content/Rich';
import { useTheme } from '@/theme';

export type FeedbackBarProps = {
  correct: boolean;
  message: string;
  points: number;
  explanation?: string;
  expectedAnswer?: string;
};

/**
 * Retour immédiat après une réponse (§22, §54), en bloc de la maquette ASH : mousse pâle si
 * c'est juste, corail pâle sinon, bordure d'encre. Verdict, raison, puis on continue.
 */
export function FeedbackBar({ correct, message, points, explanation, expectedAnswer }: FeedbackBarProps) {
  const { colors, reduceMotion } = useTheme();
  return (
    <Animated.View
      entering={reduceMotion ? FadeIn.duration(120) : FadeInUp.duration(180)}
      exiting={FadeOut.duration(120)}
      accessibilityLiveRegion="polite"
    >
      <HardShadow offset={SHADOW.regular} radius={18} color={correct ? colors.mood.moss.soft : colors.mood.coral.soft} style={styles.card}>
        <View style={styles.row}>
          <Bloub size={40} mood={correct ? 'success' : 'failed'} blinking={false} ink />
          <Txt variant="name" style={styles.flex}>
            {correct ? 'Correct !' : 'Raté'}
          </Txt>
          <View style={[styles.xp, { borderColor: colors.ink, backgroundColor: colors.mood.lilac.fill }]}>
            <Txt variant="badge" raw>{`+${points} XP`}</Txt>
          </View>
        </View>
        <Txt variant="bodySm">{message}</Txt>
        {!correct && expectedAnswer ? <Rich variant="bodySm" text={`${t('La bonne réponse était :')} <b>${expectedAnswer}</b>`} /> : null}
        {explanation ? <Rich variant="caption" text={`${t('Pourquoi ?')} ${explanation}`} /> : null}
      </HardShadow>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  flex: { flex: 1 },
  xp: { borderWidth: 2, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
});
