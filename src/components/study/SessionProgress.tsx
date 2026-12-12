import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ProgressBar, Txt } from '@/components/kit';
import { spacing } from '@/constants/spacing';

export type SessionProgressProps = { current: number; total: number; subjectName: string };

/** Répond à « où en suis-je ? » pendant la session, sans distraire de la question. */
export function SessionProgress({ current, total, subjectName }: SessionProgressProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Txt variant="eyebrow" tone="primary" numberOfLines={1} style={styles.name}>
          {subjectName.toUpperCase()}
        </Txt>
        <Txt variant="eyebrow" tone="primary">
          {Math.min(current, total)} / {total}
        </Txt>
      </View>
      <ProgressBar value={total === 0 ? 0 : current / total} label="Progression de la session" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm },
  name: { flex: 1 },
});
