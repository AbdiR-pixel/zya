import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BuddyCard } from '@/components/brand/BuddyCard';
import { Bloub } from '@/components/brand/Bloub';
import { BookOpen, Fire, Menu, Stats } from '@/components/icons';
import { Button, EmptyState, ProgressBar, Screen, SectionHeader, Surface, Txt } from '@/components/kit';
import { Enter } from '@/components/kit/Enter';
import { SubjectDeck } from '@/components/subjects/SubjectDeck';
import { radius, spacing } from '@/constants/spacing';
import { useAccount } from '@/features/account/useAccount';
import { buddyTip, dayOfYear } from '@/features/progress/buddy';
import { DAILY_GOAL, streakRisk } from '@/features/progress/gamification.service';
import { useProgress } from '@/hooks/useProgress';
import { useSubjects } from '@/hooks/useSubjects';
import { t } from '@/i18n';
import { greeting, shortDate } from '@/lib/dates';
import { useTheme } from '@/theme';

/**
 * Accueil : où en suis-je aujourd'hui ? Bloub en tête (son humeur résume la journée),
 * la carte du jour, puis la pile de cours. Les statistiques vivent dans Progrès.
 */
export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { subjects } = useSubjects();
  const { goalDone, streak, stats } = useProgress();
  const account = useAccount();
  const risk = streakRisk(stats);
  const done = Math.min(goalDone, DAILY_GOAL);
  const goalReached = done >= DAILY_GOAL;
  const now = new Date();
  const tip = buddyTip({
    subjects,
    goalDone,
    goalTarget: DAILY_GOAL,
    streakRisk: risk,
    streak,
    canSuggestAccount: account.enabled && !account.signedIn,
    day: dayOfYear(now),
    hour: now.getHours(),
  });
  const next = subjects.filter((subject) => subject.stats.due > 0).sort((a, b) => b.stats.due - a.stats.due)[0];

  return (
    <Screen
      tabBar
      topLeft={{ icon: Menu, label: 'Réglages', onPress: () => router.navigate('/settings') }}
      topRight={{ icon: Stats, label: 'Tes progrès', onPress: () => router.navigate('/progress') }}
    >
      <Enter index={0} style={styles.hello}>
        <Txt variant="eyebrow" tone="muted">
          {shortDate().toLocaleUpperCase()}
        </Txt>
        <Txt variant="display" accessibilityRole="header">
          {greeting()}
        </Txt>
      </Enter>

      <Enter index={1}>{tip ? <BuddyCard tip={tip} /> : <Bloub size={104} mood="hello" pokable />}</Enter>

      <Enter index={2}>
        <Surface
          interlock={goalReached ? 'moss' : streak > 0 ? 'sun' : 'lagoon'}
          style={styles.today}
          accessible
          accessibilityLabel={t('Objectif du jour : {0} cartes sur {1}.', done, DAILY_GOAL)}
        >
          <View style={styles.todayRow}>
            <View style={styles.flex}>
              <Txt variant="eyebrow" tone="muted">
                AUJOURD’HUI
              </Txt>
              <View style={styles.score}>
                <Txt variant="stat" raw>
                  {done}
                </Txt>
                <Txt variant="bodyStrong" tone="muted" raw>
                  {` / ${DAILY_GOAL}`}
                </Txt>
              </View>
              <Txt variant="caption" tone="muted">
                {goalReached ? 'Objectif atteint' : 'cartes révisées'}
              </Txt>
            </View>
            {streak > 0 ? (
              <View style={[styles.streak, { backgroundColor: colors.mood.sun.soft }]}>
                <Fire size={20} color={colors.mood.sun.strong} weight="fill" />
                <Txt variant="bodyStrong" style={{ color: colors.mood.sun.strong }}>
                  {t('{0} j', streak)}
                </Txt>
              </View>
            ) : null}
          </View>
          <ProgressBar value={done / DAILY_GOAL} height={10} color={goalReached ? colors.success : undefined} label="Objectif du jour" />
          {next ? (
            <Button
              label={goalReached ? 'Continuer sur ma lancée' : 'Réviser maintenant'}
              onPress={() => router.push(`/study/setup?subjectId=${next.id}`)}
            />
          ) : null}
        </Surface>
      </Enter>

      <Enter index={3} style={styles.block}>
        <SectionHeader title="Tes cours" />
        {subjects.length === 0 ? (
          <EmptyState
            mascot
            mood="curious"
            icon={BookOpen}
            title="Tu n’as encore aucune matière."
            description="Ajoute ton premier cours : Bloub en fera des cartes."
            actionLabel="Ajouter une matière"
            onAction={() => router.navigate(`/library?create=${Date.now()}`)}
          />
        ) : (
          <SubjectDeck
            subjects={subjects}
            onOpen={(subject) => router.push(`/subject/${subject.id}`)}
            onStudy={(subject) => router.push(`/study/setup?subjectId=${subject.id}`)}
          />
        )}
      </Enter>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hello: { gap: spacing.xxs },
  today: { gap: spacing.md, padding: spacing.lg },
  todayRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  score: { flexDirection: 'row', alignItems: 'baseline' },
  streak: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, borderRadius: radius.full, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  block: { gap: spacing.md },
});
