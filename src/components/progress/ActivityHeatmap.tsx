import { t } from '@/i18n';
import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { Txt } from '@/components/kit';
import { spacing } from '@/constants/spacing';
import { buildHeatmap } from '@/features/progress/activity';
import { useTheme } from '@/theme';

const CELL = 12;
const GAP = 3;
/** Carte soleil (maquette ASH) : soleil pâle = rien, soleil foncé = un peu, encre = actif. */
const SUN_DEEP = '#D9A12A';

/** Activité façon GitHub, en gris. Le nombre de jours actifs est aussi donné en toutes lettres. */
/** `ink` : sur la carte soleil de Progrès ; `caption` remplace la phrase du bas. */
export function ActivityHeatmap({ counts, ink = false, caption }: { counts: Map<string, number>; ink?: boolean; caption?: string }) {
  const { colors } = useTheme();
  const columns = useMemo(() => buildHeatmap(counts), [counts]);
  const activeDays = useMemo(() => columns.flat().filter((cell) => cell.count > 0).length, [columns]);

  const width = columns.length * (CELL + GAP) - GAP;
  const height = 7 * (CELL + GAP) - GAP;
  const summary = t('{0} jour{1} actif{2} sur les {3} dernières semaines', activeDays, activeDays > 1 ? 's' : '', activeDays > 1 ? 's' : '', columns.length);

  return (
    <View style={styles.root} accessible accessibilityRole="image" accessibilityLabel={t('Carte de chaleur : {0}', summary)}>
      <Svg width="100%" height={undefined} viewBox={`0 0 ${width} ${height}`} style={{ aspectRatio: width / height }}>
        {columns.map((column, x) =>
          column.map((cell, y) =>
            cell.future ? null : (
              <Rect
                key={cell.day}
                x={x * (CELL + GAP)}
                y={y * (CELL + GAP)}
                width={CELL}
                height={CELL}
                rx={3}
                fill={ink ? (cell.level === 0 ? colors.mood.sun.soft : cell.level === 1 ? SUN_DEEP : colors.ink) : colors.heat[cell.level]}
              />
            ),
          ),
        )}
      </Svg>
      <Txt variant="meta" tone={ink ? 'default' : 'muted'} raw={Boolean(caption)}>
        {caption ?? summary}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: spacing.xs },
});
