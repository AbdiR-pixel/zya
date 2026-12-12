import { t } from '@/i18n';
import React from 'react';
import { useRouter } from 'expo-router';
import { BookOpen, Fire, Star, Target, Trophy } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { EmptyState, ProgressBar, Screen, SectionHeader, Surface, Txt } from '@/components/kit';
import { BadgeTile } from '@/components/progress/BadgeTile';
import { ActivityHeatmap } from '@/components/progress/ActivityHeatmap';
import { StatCard } from '@/components/progress/StatCard';
import { SubjectIcon } from '@/components/subjects/SubjectIcon';
import { BADGES } from '@/constants/badges';
import { spacing } from '@/constants/spacing';
import { useActivity } from '@/hooks/useActivity';
import { useProgress } from '@/hooks/useProgress';
import { useSubjects } from '@/hooks/useSubjects';

/**
 * Progression (§28, §29). Uniquement des chiffres sur lesquels on peut agir :
 * pas de graphiques décoratifs, pas de métrique sans conséquence.
 */
export default function ProgressScreen() {
  const router = useRouter();
  const { stats, level, levelProgress: progress, streak } = useProgress();
  const activity = useActivity();
  const { subjects } = useSubjects();

  const hasActivity = stats.sessionsCompleted > 0;

  return (
    <Screen title="Ta progression" onBack={() => router.navigate('/')}>
      <Surface style={styles.level}>
        <Txt variant="eyebrow" tone="muted">
          NIVEAU {level.level}
        </Txt>
        <Txt variant="sectionTitle">{level.name}</Txt>
        <ProgressBar value={progress} label={t('Progression vers le niveau {0}', level.level + 1)} />
        <Txt variant="caption" tone="muted">
          {level.nextXp === null
            ? t('{0} XP — niveau maximum atteint', stats.points)
            : `${stats.points} / ${level.nextXp} XP`}
        </Txt>
      </Surface>

      <Surface>
        <ActivityHeatmap counts={activity} />
      </Surface>

      <View style={styles.grid}>
        <StatCard icon={Fire} tint="amber" label="Série" value={`${streak} j`} />
        <StatCard icon={BookOpen} tint="green" label="Cartes maîtrisées" value={`${stats.cardsMastered}`} />
        <StatCard icon={Target} tint="blue" label="Sessions" value={`${stats.sessionsCompleted}`} />
        <StatCard icon={Star} tint="violet" label="XP" value={`${stats.points}`} />
      </View>

      {subjects.length > 0 ? (
        <View style={styles.block}>
          <SectionHeader title="Par matière" />
          <Surface style={styles.subjects}>
            {subjects.map((subject) => (
              <View key={subject.id} style={styles.subjectRow}>
                <View style={styles.subjectHead}>
                  <SubjectIcon value={subject.emoji} size={28} />
                  <Txt variant="bodySm" numberOfLines={1} style={styles.subjectName} raw>
                    {subject.name}
                  </Txt>
                  <Txt variant="caption" tone="muted">
                    {subject.stats.mastered}/{subject.stats.cards}
                  </Txt>
                </View>
                <ProgressBar value={subject.stats.progress} height={6} label={t('Maîtrise de {0}', subject.name)} />
              </View>
            ))}
          </Surface>
        </View>
      ) : null}

      <View style={styles.block}>
        <SectionHeader title="Badges" />
        {hasActivity ? (
          <View style={styles.grid}>
            {BADGES.map((badge) => (
              <BadgeTile key={badge.id} badge={badge} earned={stats.badges.includes(badge.id)} />
            ))}
          </View>
        ) : (
          <EmptyState
            icon={Trophy}
            title="Rien à afficher pour l’instant."
            description="Termine une première session : ta progression apparaîtra ici."
          />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  level: { gap: spacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  block: { gap: spacing.sm },
  subjects: { gap: spacing.sm },
  subjectRow: { gap: spacing.xxs },
  subjectHead: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  subjectName: { flex: 1 },
});
