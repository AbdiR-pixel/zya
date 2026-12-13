import { t } from '@/i18n';
import React, { useCallback, useMemo, useState } from 'react';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Bloub } from '@/components/brand/Bloub';
import { HardShadow, ProgressBar, Screen, SectionHeader, SHADOW, Txt } from '@/components/kit';
import { BadgeTile } from '@/components/progress/BadgeTile';
import { ActivityHeatmap } from '@/components/progress/ActivityHeatmap';
import { subjectMood } from '@/components/subjects/SubjectIcon';
import { BADGES } from '@/constants/badges';
import { useActivity } from '@/hooks/useActivity';
import { useProgress } from '@/hooks/useProgress';
import { useSubjects } from '@/hooks/useSubjects';
import { UPCOMING } from '@/content';
import { cardsRepository, type CourseProgress } from '@/db/cards.repository';
import { courseMeta } from '@/hooks/useFeed';
import { weekCounts } from '@/features/progress/activity';
import { DAILY_GOAL } from '@/features/progress/gamification.service';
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

function Card({ children, color, style }: { children: React.ReactNode; color?: string; style?: object }) {
  return (
    <HardShadow offset={SHADOW.big} radius={22} color={color} style={[styles.card, style]}>
      {children}
    </HardShadow>
  );
}

/** Une ligne de maîtrise : nom, pourcentage, barre de la couleur du cours. */
function MasteryLine({ label, done, total, color }: { label: string; done: number; total: number; color: string }) {
  const ratio = total ? done / total : 0;
  return (
    <View style={styles.line}>
      <View style={styles.lineHead}>
        <Txt variant="bodySm" raw style={styles.flex} numberOfLines={1}>
          {label}
        </Txt>
        <Txt variant="meta" raw>
          {`${done}/${total}`}
        </Txt>
      </View>
      <ProgressBar value={ratio} height={6} color={color} label={label} />
    </View>
  );
}

/**
 * Progrès, d'après la maquette ASH « Série et carte » : la série et sa carte d'activité en
 * tête, la semaine en barres, le niveau, la maîtrise par cours, les badges. Ouverte depuis
 * une tuile de l'accueil, la partie de cette tuile passe en premier.
 */
export default function ProgressScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { focus } = useLocalSearchParams<{ focus?: ProgressFocus }>();
  const { stats, level, levelProgress: progress, streak, goalDone } = useProgress();
  const activity = useActivity();
  const { subjects } = useSubjects();
  const courses = useCourseProgress();
  const week = useMemo(() => weekCounts(activity), [activity]);
  const weekTotal = week.reduce((sum, day) => sum + day.count, 0);
  const weekMax = Math.max(DAILY_GOAL, ...week.map((day) => day.count));

  const back = () => (router.canGoBack() ? router.back() : router.navigate('/'));

  const streakCard = (
    <Card key="streak" color={colors.mood.sun.fill}>
      <View style={styles.row}>
        <View style={styles.flex}>
          <Txt variant="eyebrow">Série</Txt>
          <Txt variant="deckTitle">{streak > 1 ? t('{0} jours', streak) : t('{0} jour', streak)}</Txt>
        </View>
        <Bloub size={52} mood={streak > 0 ? 'proud' : 'sleepy'} ink />
      </View>
      <ActivityHeatmap counts={activity} ink />
    </Card>
  );

  const todayCard = (
    <Card key="today">
      <View style={styles.row}>
        <Txt variant="section" style={styles.flex}>
          Cette semaine
        </Txt>
        <Txt variant="meta">{t('Aujourd’hui : {0}/{1}', goalDone, DAILY_GOAL)}</Txt>
      </View>
      <View
        style={styles.bars}
        accessible
        accessibilityRole="image"
        accessibilityLabel={week.map((day) => `${day.letter} ${day.count}`).join(', ')}
      >
        {week.map((day) => (
          <View key={day.day} style={styles.barCol}>
            <View style={styles.barTrack}>
              {day.future ? (
                <View style={[styles.barFuture, { borderColor: colors.inkMuted }]} />
              ) : (
                <View
                  style={[
                    styles.bar,
                    {
                      height: `${Math.max(6, (day.count / weekMax) * 100)}%`,
                      backgroundColor: day.today ? colors.mood.sun.fill : colors.mood.sky.fill,
                      borderColor: colors.ink,
                    },
                  ]}
                />
              )}
            </View>
            <Txt variant="badge" raw>
              {day.letter}
            </Txt>
          </View>
        ))}
      </View>
      <Txt variant="meta" tone="muted">
        {t('{0} cartes cette semaine · objectif {1} par jour', weekTotal, DAILY_GOAL)}
      </Txt>
    </Card>
  );

  const levelCard = (
    <Card key="xp" color={focus === 'xp' ? colors.mood.lilac.fill : undefined}>
      <View style={styles.row}>
        <Txt variant="section" style={styles.flex}>
          {t('Niveau {0} · {1}', level.level, level.name)}
        </Txt>
        <Txt variant="meta">{level.nextXp === null ? `${stats.points} XP` : `${stats.points} / ${level.nextXp} XP`}</Txt>
      </View>
      <ProgressBar value={progress} color={colors.mood.lilac.fill} label={t('Progression vers le niveau {0}', level.level + 1)} />
      <Txt variant="meta" tone={focus === 'xp' ? 'default' : 'muted'}>
        {level.nextXp === null ? 'Niveau maximum atteint.' : t('Encore {0} XP pour le niveau {1}.', level.nextXp - stats.points, level.level + 1)}
      </Txt>
    </Card>
  );

  const masteryCard =
    courses.length > 0 || subjects.length > 0 ? (
      <Card key="mastered">
        <View style={styles.row}>
          <Txt variant="section" style={styles.flex}>
            Maîtrise par cours
          </Txt>
          <Txt variant="meta">{t('{0} maîtrisées', stats.cardsMastered)}</Txt>
        </View>
        {subjects.map((subject) => (
          <MasteryLine
            key={subject.id}
            label={subject.name}
            done={subject.stats.mastered}
            total={subject.stats.cards}
            color={colors.mood[subjectMood(subject)].fill}
          />
        ))}
        {courses.map((row) => {
          const name = courseMeta(row.subjectId)?.name ?? '';
          const color = colors.mood[subjectMood({ id: row.subjectId })].fill;
          return (
            <View key={row.subjectId} style={styles.course}>
              <Txt variant="name" raw>
                {name}
              </Txt>
              <MasteryLine label={t('Cartes du fil vues')} done={row.cardsSeen} total={row.cards} color={color} />
              <MasteryLine label={t('Quiz réussis')} done={row.quizzesPassed} total={row.quizzes} color={color} />
              <MasteryLine label={t('Problèmes réussis')} done={row.problemsSolved} total={row.problems} color={color} />
            </View>
          );
        })}
        {UPCOMING.length > 0 ? (
          <Txt variant="meta" tone="muted">
            {t('Bientôt : {0}.', UPCOMING.map((course) => course.name).join(', '))}
          </Txt>
        ) : null}
      </Card>
    ) : null;

  // La tuile touchée décide de ce qui passe en premier ; le reste garde l'ordre de la maquette.
  const order: Record<ProgressFocus, React.ReactNode[]> = {
    today: [todayCard, streakCard, levelCard, masteryCard],
    mastered: [masteryCard, streakCard, todayCard, levelCard],
    xp: [levelCard, streakCard, todayCard, masteryCard],
  };
  const sections = focus && order[focus] ? order[focus] : [streakCard, todayCard, levelCard, masteryCard];

  return (
    <Screen title="Tes progrès" onBack={back} contentStyle={styles.content}>
      {sections}

      <View style={styles.block}>
        <SectionHeader title="Badges" />
        <View style={styles.badges}>
          {BADGES.map((badge) => (
            <BadgeTile key={badge.id} badge={badge} earned={stats.badges.includes(badge.id)} />
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16 },
  flex: { flex: 1 },
  card: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  bars: { flexDirection: 'row', height: 120, gap: 8 },
  barCol: { flex: 1, alignItems: 'center', gap: 6 },
  barTrack: { flex: 1, width: '100%', justifyContent: 'flex-end' },
  bar: { width: '100%', borderWidth: 2, borderRadius: 8, borderCurve: 'continuous' },
  barFuture: { width: '100%', height: 10, borderWidth: 2, borderStyle: 'dashed', borderRadius: 6 },
  line: { gap: 6 },
  lineHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  course: { gap: 8 },
  block: { gap: 10 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
