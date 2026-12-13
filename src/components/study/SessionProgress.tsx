import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ProgressBar, Txt } from '@/components/kit';
import { t } from '@/i18n';
import { useTheme } from '@/theme';

export type SessionProgressProps = { current: number; total: number; subjectName: string };

/** « Où en suis-je ? » : une barre d'encre et le compte, comme la maquette ASH. */
export function SessionProgress({ current, total, subjectName }: SessionProgressProps) {
  const { colors } = useTheme();
  const done = Math.min(current, total);
  return (
    <View style={styles.row}>
      <View style={styles.bar}>
        <ProgressBar value={total === 0 ? 0 : done / total} height={6} color={colors.ink} label={t('Progression de la session : {0}', subjectName)} />
      </View>
      <Txt variant="meta" raw>{`${done}/${total}`}</Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bar: { flex: 1 },
});
