import { t } from '@/i18n';
import React, { useCallback, useMemo, useState } from 'react';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { Bloub } from '@/components/brand/Bloub';
import { HardShadow, Screen, Txt } from '@/components/kit';
import { BadgeTile } from '@/components/progress/BadgeTile';
import { ActivityHeatmap } from '@/components/progress/ActivityHeatmap';
import { subjectMood } from '@/components/subjects/SubjectIcon';
import { BADGES } from '@/constants/badges';
import { fontFamilies } from '@/constants/typography';
import { UPCOMING } from '@/content';
import { cardsRepository, type CourseProgress } from '@/db/cards.repository';
import { isCourseSubject } from '@/features/content/course.mapper';
import { HEATMAP_WEEKS, longestRun, weekCounts } from '@/features/progress/activity';
import { DAILY_GOAL } from '@/features/progress/gamification.service';
import { useActivity } from '@/hooks/useActivity';
import { useProgress } from '@/hooks/useProgress';
import { useSubjects } from '@/hooks/useSubjects';
import { useTheme } from '@/theme';

/** Ce que chaque tuile de l'accueil ouvre : sa partie passe en tête de la page. */
export type ProgressFocus = 'today' | 'mastered' | 'xp';

/** Cours intégrés : ce qui a été vu dans le fil et réussi en questions. */
function useCourseProgress() {
  const [rows, setRows] = useState<CourseProgress[]>([]);
  useFocusEffect(
    useCallback(() => {
      cardsRepository.courseProgress().then(setRows).catch(() => setRows([]));
    }, []),
  );
  return rows;
}

function Card({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <HardShadow offset={5} radius={24} color={color} haptic={false} style={styles.card}>
      {children}
    </HardShadow>
  );
}

/** Barre de la maquette : piste #E9E4D9 bordée d'encre, remplissage de couleur. */
function Bar({ ratio, color, label, height = 12 }: { ratio: number; color: string; label: string; height?: number }) {
  const { colors } = useTheme();
  const value = Math.max(0, Math.min(1, ratio));
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
      style={[styles.track, { height, backgroundColor: colors.surfaceMuted, borderColor: colors.ink }]}
    >
      <View style={[styles.trackFill, { width: `${value * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

/**
 * Progrès (onglet, maquette ASH « Série et carte ») : la série et sa carte d'activité, la
 * semaine en barres, le niveau, la maîtrise par matière, les badges. Ouvert depuis une tuile
 * de l'accueil (`?focus=`), la partie de cette tuile passe en premier.
 */
export default function ProgressScreen() {
  const { colors } = useTheme();
  const { focus } = useLocalSearchParams<{ focus?: ProgressFocus }>();
  const { stats, level, levelProgress: progress, streak } = useProgress();
  const activity = useActivity();
  const { subjects } = useSubjects();
  const courses = useCourseProgress();
  const [open, setOpen] = useState<string | null>(null);
  const week = useMemo(() => weekCounts(activity), [activity]);
  const weekTotal = week.reduce((sum, day) => sum + day.count, 0);
  const weekMax = Math.max(DAILY_GOAL, ...week.map((day) => day.count));
  const activeDays = useMemo(() => [...activity.values()].filter((count) => count > 0).length, [activity]);
  const record = useMemo(() => Math.max(longestRun(activity), streak), [activity, streak]);

  const streakCard = (
    <Card key="streak" color={colors.mood.sun.fill}>
      <View style={styles.row}>
        <View style={styles.flex}>
          <Txt raw style={[styles.eyebrow, { color: colors.ink }]}>
            {t('SÉRIE')}
          </Txt>
          <Txt raw style={[styles.streak, { color: colors.ink }]}>
            {streak > 1 ? t('{0} jours', streak) : t('{0} jour', streak)}
          </Txt>
        </View>
        <Bloub size={56} mood={streak > 0 ? 'proud' : 'sleepy'} ink />
      </View>
      <ActivityHeatmap
        counts={activity}
        ink
        caption={t('{0} jours actifs en {1} semaines · record {2}', activeDays, HEATMAP_WEEKS, record)}
      />
    </Card>
  );

  const weekCard = (
    <Card key="today">
      <View
        style={styles.bars}
        accessible
        accessibilityRole="image"
        accessibilityLabel={`${t('Cette semaine')} : ${week.map((day) => `${day.letter} ${day.count}`).join(', ')}`}
      >
        {week.map((day) => (
          <View key={day.day} style={styles.barCol}>
            <View style={styles.barTrack}>
              {day.future ? (
                <View style={[styles.barFuture, { borderColor: colors.hairlineStrong }]} />
              ) : (
                <View
                  style={[
                    styles.bar,
                    {
                      height: `${Math.max(8, (day.count / weekMax) * 100)}%`,
                      backgroundColor: day.today ? colors.mood.sun.fill : colors.mood.sky.fill,
                      borderColor: colors.ink,
                    },
                  ]}
                />
              )}
            </View>
            <Txt raw style={[styles.letter, { color: colors.ink }]}>
              {day.letter}
            </Txt>
          </View>
        ))}
      </View>
      <Txt raw style={[styles.caption, { color: colors.ink }]}>
        {t('{0} cartes cette semaine · objectif {1}/jour', weekTotal, DAILY_GOAL)}
      </Txt>
    </Card>
  );

  const levelCard = (
    <Card key="xp">
      <Txt raw style={[styles.level, { color: colors.ink }]}>
        {t('Niveau {0} · {1}', level.level, level.name)}
      </Txt>
      <Txt raw style={[styles.meta, { color: colors.ink }]}>
        {level.nextXp === null ? `${stats.points} XP` : `${stats.points} / ${level.nextXp} XP`}
      </Txt>
      <Bar ratio={level.nextXp === null ? 1 : progress} color={colors.mood.lilac.fill} label={t('Progression vers le niveau {0}', level.level + 1)} />
    </Card>
  );

  const masteryCard =
    subjects.length > 0 ? (
      <Card key="mastered">
        <Txt raw style={[styles.cardTitle, { color: colors.ink }]}>
          {t('Maîtrise par matière')}
        </Txt>
        {subjects.map((subject) => {
          const percent = subject.stats.cards ? Math.round((subject.stats.mastered / subject.stats.cards) * 100) : 0;
          const color = colors.mood[subjectMood(subject)].fill;
          const detail = isCourseSubject(subject.id) ? courses.find((row) => row.subjectId === subject.id) : undefined;
          const expanded = open === subject.id;
          return (
            <Pressable
              key={subject.id}
              accessibilityRole={detail ? 'button' : undefined}
              accessibilityState={detail ? { expanded } : undefined}
              accessibilityLabel={t('{0}, {1} % maîtrisé', subject.name, percent)}
              accessibilityHint={detail ? t('Affiche le détail : fil, quiz, problèmes') : undefined}
              disabled={!detail}
              onPress={() => setOpen(expanded ? null : subject.id)}
              style={styles.masteryRow}
            >
              <View style={styles.row}>
                <Txt raw numberOfLines={1} style={[styles.name, { color: colors.ink }]}>
                  {subject.name}
                </Txt>
                <Txt raw style={[styles.percent, { color: colors.ink }]}>{`${percent} %`}</Txt>
              </View>
              <Bar ratio={percent / 100} color={color} label={subject.name} height={10} />
              {expanded && detail ? (
                <View style={styles.detail}>
                  <DetailLine label={t('Cartes du fil vues')} done={detail.cardsSeen} total={detail.cards} />
                  <DetailLine label={t('Quiz réussis')} done={detail.quizzesPassed} total={detail.quizzes} />
                  <DetailLine label={t('Problèmes réussis')} done={detail.problemsSolved} total={detail.problems} />
                </View>
              ) : null}
            </Pressable>
          );
        })}
        {UPCOMING.map((course) => (
          <View key={course.id} style={[styles.masteryRow, styles.upcoming]} accessibilityLabel={t('{0}, bientôt', course.name)}>
            <View style={styles.row}>
              <Txt raw numberOfLines={1} style={[styles.name, { color: colors.ink }]}>
                {course.name}
              </Txt>
              <Txt raw style={[styles.percent, { color: colors.ink }]}>
                {t('Bientôt')}
              </Txt>
            </View>
            <View style={[styles.track, styles.dashed, { height: 10, borderColor: colors.mood[course.mood].fill }]} />
          </View>
        ))}
      </Card>
    ) : null;

  // La tuile touchée décide de ce qui passe en premier ; le reste garde l'ordre de la maquette.
  const order: Record<ProgressFocus, React.ReactNode[]> = {
    today: [weekCard, streakCard, levelCard, masteryCard],
    mastered: [masteryCard, streakCard, weekCard, levelCard],
    xp: [levelCard, streakCard, weekCard, masteryCard],
  };
  const sections = focus && order[focus] ? order[focus] : [streakCard, weekCard, levelCard, masteryCard];

  return (
    <Screen tabBar contentStyle={styles.content}>
      <Txt raw accessibilityRole="header" style={[styles.title, { color: colors.ink }]}>
        {t('Tes progrès')}
      </Txt>
      {sections}

      <Txt raw accessibilityRole="header" style={[styles.badgesTitle, { color: colors.ink }]}>
        {t('Badges')}
      </Txt>
      <View style={styles.badges}>
        {BADGES.map((badge) => (
          <BadgeTile key={badge.id} badge={badge} earned={stats.badges.includes(badge.id)} />
        ))}
      </View>
    </Screen>
  );
}

function DetailLine({ label, done, total }: { label: string; done: number; total: number }) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      <Txt raw style={[styles.detailLabel, { color: colors.ink }]}>
        {label}
      </Txt>
      <Txt raw style={[styles.percent, { color: colors.ink }]}>{`${done}/${total}`}</Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: 14 },
  flex: { flex: 1 },
  title: { fontFamily: fontFamilies.display, fontSize: 30, lineHeight: 34, letterSpacing: -0.6 },
  card: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  eyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 11, lineHeight: 14, letterSpacing: 0.9 },
  streak: { fontFamily: fontFamilies.display, fontSize: 32, lineHeight: 36, letterSpacing: -0.6 },
  bars: { flexDirection: 'row', height: 120, gap: 8 },
  barCol: { flex: 1, alignItems: 'center', gap: 6 },
  barTrack: { flex: 1, width: '100%', justifyContent: 'flex-end' },
  bar: { width: '100%', borderWidth: 2, borderRadius: 10, borderCurve: 'continuous' },
  barFuture: { width: '100%', height: 14, borderWidth: 2, borderStyle: 'dashed', borderRadius: 10 },
  letter: { fontFamily: fontFamilies.bodyBold, fontSize: 12, lineHeight: 16 },
  caption: { fontFamily: fontFamilies.bodyBold, fontSize: 13, lineHeight: 18 },
  level: { fontFamily: fontFamilies.display, fontSize: 18, lineHeight: 22, letterSpacing: -0.3 },
  meta: { fontFamily: fontFamilies.bodyBold, fontSize: 12, lineHeight: 16, marginTop: -6 },
  track: { borderWidth: 2, borderRadius: 6, overflow: 'hidden', alignSelf: 'stretch' },
  trackFill: { height: '100%' },
  dashed: { borderStyle: 'dashed' },
  cardTitle: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 20 },
  masteryRow: { gap: 6, minHeight: 44, justifyContent: 'center' },
  upcoming: { opacity: 0.6 },
  name: { flex: 1, fontFamily: fontFamilies.bodyStrong, fontSize: 14, lineHeight: 19 },
  percent: { fontFamily: fontFamilies.bodyBlack, fontSize: 13, lineHeight: 17 },
  detail: { gap: 4, paddingTop: 4 },
  detailLabel: { flex: 1, fontFamily: fontFamilies.body, fontSize: 13, lineHeight: 18 },
  badgesTitle: { fontFamily: fontFamilies.bodyBlack, fontSize: 17, lineHeight: 22, marginTop: 4 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
