import { t, tp } from '@/i18n';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CaretRight } from '@/components/icons';
import { PressableScale, ProgressBar, Surface, Txt } from '@/components/kit';
import { SubjectIcon, subjectIconOption } from '@/components/subjects/SubjectIcon';
import { spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';
import type { SubjectWithStats } from '@/types';

export type SubjectCardProps = {
  subject: SubjectWithStats;
  onPress: () => void;
};

/**
 * Ligne de la bibliothèque (§9). La pastille colorée est décorative : elle aide
 * à retrouver une matière d'un coup d'œil, elle ne code aucune action.
 */
export function SubjectCard({ subject, onPress }: SubjectCardProps) {
  const { colors } = useTheme();
  const { stats } = subject;
  const tint = colors.tints[subjectIconOption(subject.emoji).tint];
  const summary =
    stats.cards === 0
      ? 'Aucune carte pour l’instant'
      : `${tp(stats.cards, '{0} carte', '{0} cartes')} · ${t('{0} à revoir', stats.due)}`;

  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={`${subject.name}. ${summary}.`}
      accessibilityHint="Ouvre la matière"
      onPress={onPress}
      scaleTo={0.985}
    >
      <Surface style={styles.card}>
        <View style={styles.row}>
          <SubjectIcon value={subject.emoji} />
          <View style={styles.text}>
            <Txt variant="cardTitle" numberOfLines={1} style={{ color: tint.strong }} raw>
              {subject.name}
            </Txt>
            <Txt variant="caption" tone="muted" numberOfLines={1}>
              {summary}
            </Txt>
          </View>
          <CaretRight size={20} color={colors.inkMuted} />
        </View>
        {stats.cards > 0 ? (
          <ProgressBar
            value={stats.progress}
            height={6}
            label={t('Progression de {0}', subject.name)}
            color={tint.strong}
          />
        ) : null}
      </Surface>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  text: { flex: 1, gap: 2 },
});
