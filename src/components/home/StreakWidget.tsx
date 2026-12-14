import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { Bloub } from '@/components/brand/Bloub';
import { HardShadow, SHADOW, Txt } from '@/components/kit';
import { ActivityHeatmap } from '@/components/progress/ActivityHeatmap';
import { fontFamilies } from '@/constants/typography';
import { HEATMAP_WEEKS, longestRun } from '@/features/progress/activity';
import { t } from '@/i18n';
import { useTheme } from '@/theme';

const GAP = 12;
/** La page suivante dépasse de 12 px : on voit que la carte défile. */
const PEEK = 12;

type Props = {
  streak: number;
  /** Cartes révisées aujourd'hui : la série tient dès la première. */
  doneToday: number;
  activity: Map<string, number>;
  onPress: () => void;
};

/**
 * Widget de l'accueil (maquette ASH « Widget · final ») : une carte soleil qui glisse de côté.
 * Page 1 la série, page 2 la carte d'activité des 16 semaines ; les points disent la page.
 */
export function StreakWidget({ streak, doneToday, activity, onPress }: Props) {
  const { colors } = useTheme();
  const [width, setWidth] = useState(0);
  const [page, setPage] = useState(0);
  const pageWidth = Math.max(0, width - PEEK - GAP);
  const activeDays = useMemo(() => [...activity.values()].filter((count) => count > 0).length, [activity]);
  const record = useMemo(() => Math.max(longestRun(activity), streak), [activity, streak]);

  const line =
    doneToday > 0
      ? t('La série tient aujourd’hui.')
      : streak > 0
        ? t('Révise aujourd’hui pour garder tes {0} jours.', streak)
        : t('Révise aujourd’hui pour lancer ta série.');

  const onLayout = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (pageWidth > 0) setPage(Math.round(event.nativeEvent.contentOffset.x / (pageWidth + GAP)));
  };

  return (
    <View style={styles.root} onLayout={onLayout}>
      {width > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={pageWidth + GAP}
          decelerationRate="fast"
          disableIntervalMomentum
          onScroll={onScroll}
          scrollEventThrottle={16}
          style={styles.track}
          contentContainerStyle={styles.trackContent}
        >
          <HardShadow
            accessibilityRole="button"
            accessibilityLabel={`${t('Série de {0} jours', streak)}. ${line}`}
            accessibilityHint={t('Ouvre tes progrès')}
            onPress={onPress}
            offset={SHADOW.big}
            radius={26}
            color={colors.mood.sun.fill}
            style={[styles.page, styles.row, { width: pageWidth }]}
          >
            <View style={styles.flex}>
              <Txt raw style={[styles.eyebrow, { color: colors.ink }]}>
                {t('SÉRIE')}
              </Txt>
              <Txt raw style={[styles.value, { color: colors.ink }]}>
                {streak > 1 ? t('{0} jours', streak) : t('{0} jour', streak)}
              </Txt>
              <Txt raw style={[styles.line, { color: colors.ink }]}>
                {line}
              </Txt>
            </View>
            <Bloub size={84} mood={streak > 0 ? 'proud' : 'sleepy'} ink pokable />
          </HardShadow>

          <HardShadow
            accessibilityRole="button"
            accessibilityHint={t('Ouvre tes progrès')}
            onPress={onPress}
            offset={SHADOW.big}
            radius={26}
            color={colors.mood.sun.fill}
            style={[styles.page, { width: pageWidth }]}
          >
            <View style={styles.row}>
              <Txt raw style={[styles.eyebrow, styles.flex, { color: colors.ink }]}>
                {t('ACTIVITÉ · {0} SEMAINES', HEATMAP_WEEKS)}
              </Txt>
              <Txt raw style={[styles.count, { color: colors.ink }]}>
                {activeDays > 1 ? t('{0} jours', activeDays) : t('{0} jour', activeDays)}
              </Txt>
            </View>
            <ActivityHeatmap counts={activity} ink caption={t('Record : {0} jours d’affilée', record)} />
          </HardShadow>
        </ScrollView>
      ) : null}

      <View style={styles.dots} accessible accessibilityLabel={t('Page {0} sur 2', page + 1)}>
        {[0, 1].map((index) => (
          <View
            key={index}
            style={[styles.dot, { backgroundColor: colors.ink }, index === page ? styles.dotOn : { opacity: 0.25 }]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: 10 },
  flex: { flex: 1 },
  track: { flexGrow: 0, marginHorizontal: -20 },
  trackContent: { gap: GAP, paddingHorizontal: 20, alignItems: 'stretch' },
  page: { padding: 18, gap: 10, justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  eyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 11, lineHeight: 14, letterSpacing: 0.9 },
  value: { fontFamily: fontFamilies.display, fontSize: 36, lineHeight: 40, letterSpacing: -0.6 },
  line: { fontFamily: fontFamilies.body, fontSize: 13, lineHeight: 18 },
  count: { fontFamily: fontFamilies.bodyBlack, fontSize: 13, lineHeight: 18 },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotOn: { width: 20 },
});
