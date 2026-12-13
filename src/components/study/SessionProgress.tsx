import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ProgressBar, Txt } from '@/components/kit';
import { fontFamilies } from '@/constants/typography';
import { t } from '@/i18n';
import { useTheme } from '@/theme';

export type SessionProgressProps = {
  current: number;
  total: number;
  subjectName: string;
  /** Couleur du remplissage : encre par défaut, lagon dans Réviser. */
  fill?: string;
};

/** « Où en suis-je ? » : piste blanche de 10 px bordée d'encre, remplie d'encre, et « 4/12 ». */
export function SessionProgress({ current, total, subjectName, fill }: SessionProgressProps) {
  const { colors } = useTheme();
  const done = Math.min(current, total);
  return (
    <View style={styles.row}>
      <View style={styles.bar}>
        <ProgressBar value={total === 0 ? 0 : done / total} height={6} color={fill ?? colors.ink} label={t('Progression de la session : {0}', subjectName)} />
      </View>
      <Txt raw style={[styles.count, { color: colors.ink }]}>{`${done}/${total}`}</Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bar: { flex: 1 },
  count: { fontFamily: fontFamilies.bodyBlack, fontSize: 14, lineHeight: 18 },
});
