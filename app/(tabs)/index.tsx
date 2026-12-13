import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bloub } from '@/components/brand/Bloub';
import { TodayDeck } from '@/components/home/TodayDeck';
import { BookOpen, CheckCircle, Fire, Target, Trophy, type Icon as AppIcon } from '@/components/icons';
import { EmptyState, HardShadow, Screen, SectionHeader, SHADOW, Txt } from '@/components/kit';
import { TAB_BAR_REACH, TAB_BAR_SPACE } from '@/components/kit/FloatingTabBar';
import { subjectIconOption, subjectMood } from '@/components/subjects/SubjectIcon';
import type { MoodColor } from '@/constants/colors';
import { UPCOMING } from '@/content';
import { useAccount } from '@/features/account/useAccount';
import { buddyNudge, dayOfYear, nextToStudy } from '@/features/progress/buddy';
import { DAILY_GOAL, streakRisk } from '@/features/progress/gamification.service';
import { useProgress } from '@/hooks/useProgress';
import { useSubjects } from '@/hooks/useSubjects';
import { t } from '@/i18n';
import { hello } from '@/lib/dates';
import { useTheme } from '@/theme';

/** Puce de statistique : aplat d'humeur, tuile d'icône blanche, valeur et mot. */
function StatChip({ mood, icon: Glyph, value, label, onPress }: { mood: MoodColor; icon: AppIcon; value: string; label: string; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <HardShadow
      accessibilityRole="button"
      accessibilityLabel={`${value} ${t(label)}`}
      accessibilityHint={t('Ouvre tes progrès')}
      onPress={onPress}
      offset={SHADOW.regular}
      radius={18}
      color={colors.mood[mood].fill}
      style={styles.stat}
    >
      <View style={[styles.iconTile, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
        <Glyph size={14} color={colors.ink} />
      </View>
      <Txt variant="statValue" raw numberOfLines={1}>
        {value}
      </Txt>
      <Txt variant="caption" numberOfLines={1}>
        {label}
      </Txt>
    </HardShadow>
  );
}

/**
 * Accueil « le prochain paquet d'abord » : en-tête (avatar, salutation, série), la pile du jour
 * avec « Commencer », trois puces de statistiques, le rail des matières, et Bloub dans son coin
 * avec une seule phrase courte.
 */
export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { subjects } = useSubjects();
  const { goalDone, streak, stats, level } = useProgress();
  const account = useAccount();
  const now = new Date();
  const nudge = buddyNudge({
    subjects,
    goalDone,
    goalTarget: DAILY_GOAL,
    streakRisk: streakRisk(stats),
    streak,
    canSuggestAccount: false,
    day: dayOfYear(now),
    hour: now.getHours(),
  });

  // La pile s'ouvre sur la matière la plus en retard ; on garde le cours choisi d'un retour à l'autre.
  const [frontId, setFrontId] = useState<string | null>(null);
  useEffect(() => {
    if (subjects.length > 0 && !subjects.some((subject) => subject.id === frontId)) setFrontId(nextToStudy(subjects)?.id ?? null);
  }, [frontId, subjects]);
  const frontIndex = Math.max(0, subjects.findIndex((subject) => subject.id === frontId));
  const mastered = useMemo(() => subjects.reduce((sum, subject) => sum + subject.stats.mastered, 0), [subjects]);

  const initial = (account.email?.[0] ?? 'Z').toLocaleUpperCase();
  const study = (subjectId: string) => router.push(`/study/setup?subjectId=${subjectId}`);
  // Chaque tuile ouvre Progrès avec sa partie en tête (page de la pile, pas un onglet caché).
  const openProgress = (focus: 'today' | 'mastered' | 'xp') => router.push(`/progress?focus=${focus}`);
  const barTop = Math.max(insets.bottom, 12) + 8 + TAB_BAR_REACH;

  return (
    <View style={styles.root}>
      <Screen tabBar contentStyle={{ gap: 14, paddingTop: insets.top + 16, paddingBottom: insets.bottom + TAB_BAR_SPACE + 140 }}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('Réglages')}
            onPress={() => router.navigate('/settings')}
            style={[styles.avatar, { backgroundColor: colors.mood.lilac.fill, borderColor: colors.ink }]}
          >
            <Txt variant="greeting" raw>
              {initial}
            </Txt>
          </Pressable>
          <View style={styles.flex}>
            <Txt variant="greeting" accessibilityRole="header" raw>
              {`${t(hello(now))} !`}
            </Txt>
            <Txt variant="caption" tone="muted">
              Content de te revoir
            </Txt>
          </View>
          <HardShadow
            accessible
            accessibilityLabel={t('Série de {0} jours', streak)}
            offset={SHADOW.small}
            radius={15}
            color={colors.mood.sun.fill}
            style={styles.streak}
          >
            <Fire size={18} color={colors.ink} weight="fill" />
            <Txt variant="name" raw>
              {String(streak)}
            </Txt>
          </HardShadow>
        </View>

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
          <TodayDeck
            subjects={subjects}
            index={frontIndex}
            onChange={(index) => setFrontId(subjects[index]?.id ?? null)}
            onStart={(subject) => study(subject.id)}
          />
        )}

        <View style={styles.stats}>
          <StatChip mood="sky" icon={Target} value={`${Math.min(goalDone, DAILY_GOAL)}/${DAILY_GOAL}`} label="aujourd’hui" onPress={() => openProgress('today')} />
          <StatChip mood="moss" icon={CheckCircle} value={String(mastered)} label="maîtrisées" onPress={() => openProgress('mastered')} />
          <StatChip mood="lilac" icon={Trophy} value={String(stats.points)} label={t('XP · niv. {0}', level.level)} onPress={() => openProgress('xp')} />
        </View>

        <View style={styles.block}>
          <SectionHeader title="Tes matières" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rail} contentContainerStyle={styles.railContent}>
            {subjects.map((subject) => {
              const Glyph = subjectIconOption(subject.emoji).icon;
              return (
                <HardShadow
                  key={subject.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${subject.name}, ${t('{0} à revoir', subject.stats.due)}`}
                  onPress={() => router.push(`/subject/${subject.id}`)}
                  offset={SHADOW.regular}
                  radius={20}
                  color={colors.mood[subjectMood(subject)].fill}
                  style={styles.tile}
                >
                  <View style={[styles.iconTile, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
                    <Glyph size={14} color={colors.ink} />
                  </View>
                  <View>
                    <Txt variant="name" raw numberOfLines={2}>
                      {subject.name}
                    </Txt>
                    <Txt variant="meta">{subject.stats.due > 0 ? t('{0} à revoir', subject.stats.due) : 'À jour'}</Txt>
                  </View>
                </HardShadow>
              );
            })}
            {UPCOMING.map((course) => (
              <HardShadow key={course.id} dashed radius={20} accessible accessibilityLabel={t('{0}, bientôt', course.name)} style={styles.tile}>
                <View />
                <View>
                  <Txt variant="name" raw numberOfLines={2}>
                    {course.name}
                  </Txt>
                  <Txt variant="meta" tone="muted">
                    bientôt
                  </Txt>
                </View>
              </HardShadow>
            ))}
          </ScrollView>
        </View>
      </Screen>

      {nudge ? (
        <View pointerEvents="box-none" style={[styles.corner, { bottom: barTop + 8, right: insets.right + 20 }]}>
          <Pressable
            accessibilityRole={nudge.subjectId ? 'button' : 'text'}
            accessibilityLabel={t('Bloub dit : {0}', t(nudge.message, ...nudge.values))}
            disabled={!nudge.subjectId}
            onPress={() => nudge.subjectId && study(nudge.subjectId)}
            style={({ pressed }) => [styles.bubble, { backgroundColor: colors.raised, borderColor: colors.ink }, pressed && { opacity: 0.7 }]}
          >
            <Txt variant="meta" raw>
              {t(nudge.message, ...nudge.values)}
            </Txt>
          </Pressable>
          <Bloub size={80} mood={nudge.mood} ink pokable />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  streak: { height: 42, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12 },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, padding: 10, gap: 4 },
  iconTile: { width: 26, height: 26, borderRadius: 9, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  block: { gap: 10 },
  rail: { flexGrow: 0, marginHorizontal: -20 },
  railContent: { gap: 10, paddingHorizontal: 20 },
  tile: { width: 130, minHeight: 104, padding: 12, justifyContent: 'space-between', gap: 8 },
  corner: { position: 'absolute', alignItems: 'flex-end', gap: 6 },
  bubble: { maxWidth: 130, borderWidth: 2, borderRadius: 14, borderCurve: 'continuous', paddingVertical: 7, paddingHorizontal: 10 },
});
