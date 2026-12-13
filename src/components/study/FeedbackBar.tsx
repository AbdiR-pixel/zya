import React from 'react';
import { t } from '@/i18n';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInUp, FadeOut } from 'react-native-reanimated';
import { HardShadow, Txt } from '@/components/kit';
import { fontFamilies } from '@/constants/typography';
import { Rich } from '@/components/content/Rich';
import { useTheme } from '@/theme';

export type FeedbackBarProps = {
  correct: boolean;
  message: string;
  /** XP gagnée ; sans XP (examen blanc), la pastille est cachée. */
  points?: number;
  explanation?: string;
  expectedAnswer?: string;
};

/**
 * Retour immédiat après une réponse (§22, §54), en bloc de la maquette ASH : mousse pâle si
 * c'est juste (titre mousse foncé), corail pâle sinon (titre brique), bordure d'encre, sans ombre. Verdict, raison, puis on continue.
 */
export function FeedbackBar({ correct, message, points, explanation, expectedAnswer }: FeedbackBarProps) {
  const { colors, reduceMotion } = useTheme();
  return (
    <Animated.View
      entering={reduceMotion ? FadeIn.duration(120) : FadeInUp.duration(180)}
      exiting={FadeOut.duration(120)}
      accessibilityLiveRegion="polite"
    >
      <HardShadow offset={0} radius={18} color={correct ? colors.mood.moss.soft : colors.mood.coral.soft} style={styles.card}>
        <View style={styles.row}>
          <Txt style={[styles.title, { color: correct ? colors.mood.moss.strong : colors.mood.coral.strong }]}>
            {correct ? 'Correct !' : 'Raté'}
          </Txt>
          {points ? (
            <View style={[styles.xp, { borderColor: colors.ink, backgroundColor: colors.mood.lilac.fill }]}>
              <Txt variant="badge" raw>{`+${points} XP`}</Txt>
            </View>
          ) : null}
        </View>
        <Txt variant="bodySm" style={styles.text}>{message}</Txt>
        {!correct && expectedAnswer ? <Rich variant="bodySm" style={styles.text} text={`${t('La bonne réponse était :')} <b>${expectedAnswer}</b>`} /> : null}
        {explanation ? <Rich variant="bodySm" style={styles.text} text={`${t('Pourquoi ?')} ${explanation}`} /> : null}
      </HardShadow>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { paddingVertical: 12, paddingHorizontal: 14, gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { flex: 1, fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 20 },
  text: { fontFamily: fontFamilies.body, fontSize: 14, lineHeight: 20 },
  xp: { borderWidth: 2, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
});
