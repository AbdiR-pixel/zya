import React, { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bloub } from '@/components/brand/Bloub';
import { StreakWidget } from '@/components/home/StreakWidget';
import { DECK_HEIGHT, TodayDeck } from '@/components/home/TodayDeck';
import { BookOpen, Cards, CaretRight, CheckCircle, Fire, Target, Trophy, type Icon as AppIcon } from '@/components/icons';
import { EmptyState, HardShadow, Screen, SectionHeader, SHADOW, Txt } from '@/components/kit';
import { TAB_BAR_SPACE } from '@/components/kit/FloatingTabBar';
import { subjectIconOption, subjectMood } from '@/components/subjects/SubjectIcon';
import type { MoodColor } from '@/constants/colors';
import { COURSES, UPCOMING } from '@/content';
import { fontFamilies } from '@/constants/typography';
import { courseSubjectId } from '@/features/content/course.mapper';
import { useAccount } from '@/features/account/useAccount';
import { buddyNudge, dayOfYear, nextToStudy } from '@/features/progress/buddy';
import { DAILY_GOAL, streakRisk } from '@/features/progress/gamification.service';
import { useSettings } from '@/features/settings/settings.store';
import { useActivity } from '@/hooks/useActivity';
import { useProgress } from '@/hooks/useProgress';
import { useSubjects } from '@/hooks/useSubjects';
import { t } from '@/i18n';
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
 * avec « Commencer », le widget soleil (série, activité) et ses trois puces, le rail des matières, et Bloub dans son coin
 * avec une seule phrase courte.
 */
export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { subjects, state: subjectsState } = useSubjects();
  const { goalDone, streak, stats, level } = useProgress();
  const account = useAccount();
  const { settings } = useSettings();
  const [photoBroken, setPhotoBroken] = useState(false);
  useEffect(() => setPhotoBroken(false), [settings.profilePhoto]);
  const photo = settings.profilePhoto && !photoBroken ? settings.profilePhoto : null;
  const activity = useActivity();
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

  const firstName = account.signedIn ? (account.me?.user.name?.trim().split(/\s+/)[0] ?? '') : '';
  const initial = (firstName[0] ?? account.email?.[0] ?? 'Z').toLocaleUpperCase();
  // Tuiles : le nom court du cours (« Circuits ») ; le nom complet reste sur la page du cours.
  const shortName = (subject: { id: string; name: string }) =>
    COURSES.find((course) => courseSubjectId(course.id) === subject.id)?.short ?? subject.name;
  const study = (subjectId: string) => router.push(`/study/setup?subjectId=${subjectId}`);
  // Chaque tuile ouvre Progrès avec sa partie en tête (page de la pile, pas un onglet caché).
  const openProgress = (focus: 'today' | 'mastered' | 'xp') => router.push(`/progress?focus=${focus}`);

  return (
    <View style={styles.root}>
      <Screen tabBar contentStyle={{ gap: 14, paddingTop: insets.top + 16, paddingBottom: insets.bottom + TAB_BAR_SPACE }}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('Réglages')}
            onPress={() => router.navigate('/settings')}
            style={[styles.avatar, { backgroundColor: colors.mood.lilac.fill, borderColor: colors.ink }]}
          >
            {photo ? (
              <Image source={{ uri: photo }} style={styles.photo} onError={() => setPhotoBroken(true)} accessibilityIgnoresInvertColors />
            ) : (
              <Txt variant="greeting" raw>
                {initial}
              </Txt>
            )}
          </Pressable>
          <View style={styles.flex}>
            <Txt variant="greeting" accessibilityRole="header" raw>
              {firstName ? t('Salut {0} !', firstName) : t('Bonjour !')}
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

        {subjects.length === 0 && subjectsState !== 'success' && subjectsState !== 'error' ? (
          // Pendant le premier chargement : la place de la pile, sans afficher « aucune matière » une fraction de seconde.
          <View style={styles.deckSpace} />
        ) : subjects.length === 0 ? (
          <EmptyState
            mascot
            mood="curious"
            icon={BookOpen}
            title="Tu n’as encore aucune matière."
            description="Ajoute ton premier cours : Zya en fera des cartes."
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

        {/* Widget de la maquette ASH : la carte soleil (série, puis carte d'activité) et ses trois puces. */}
        <StreakWidget streak={streak} doneToday={goalDone} activity={activity} onPress={() => router.navigate('/progress')} />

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
                      {shortName(subject)}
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
                    {course.short}
                  </Txt>
                  <Txt variant="meta" tone="muted">
                    bientôt
                  </Txt>
                </View>
              </HardShadow>
            ))}
          </ScrollView>
        </View>

        {/* Le Fil a quitté la barre d'onglets : son entrée est ici, sous le rail. */}
        <HardShadow
          accessibilityRole="button"
          accessibilityLabel={t('Le fil du jour. Une notion à la fois, sans note')}
          onPress={() => router.navigate('/feed')}
          offset={SHADOW.regular}
          radius={20}
          style={styles.feedRow}
        >
          <View style={[styles.feedIcon, { backgroundColor: colors.mood.sky.soft, borderColor: colors.ink }]}>
            <Cards size={18} color={colors.ink} />
          </View>
          <View style={styles.flex}>
            <Txt raw style={[styles.feedTitle, { color: colors.ink }]}>
              {t('Le fil du jour')}
            </Txt>
            <Txt raw style={[styles.feedDetail, { color: colors.ink }]}>
              {t('Une notion à la fois, sans note')}
            </Txt>
          </View>
          <CaretRight size={20} color={colors.ink} weight="bold" />
        </HardShadow>

        {/* Bloub et sa bulle, dans l'espace libre au-dessus de la barre : plus rien ne passe dessous. */}
        {nudge ? (
        <View style={styles.corner}>
          <Pressable
            accessibilityRole={nudge.subjectId ? 'button' : 'text'}
            accessibilityLabel={t('Zya dit : {0}', t(nudge.message, ...nudge.values))}
            disabled={!nudge.subjectId}
            onPress={() => nudge.subjectId && study(nudge.subjectId)}
            style={({ pressed }) => [styles.bubble, { backgroundColor: colors.raised, borderColor: colors.ink }, pressed && { opacity: 0.7 }]}
          >
            <Txt raw style={[styles.bubbleText, { color: colors.ink }]}>
              {t(nudge.message, ...nudge.values)}
            </Txt>
          </Pressable>
          <Bloub size={80} mood={nudge.mood} ink pokable />
        </View>
        ) : null}
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  deckSpace: { height: DECK_HEIGHT },
  root: { flex: 1 },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  photo: { width: '100%', height: '100%' },
  streak: { height: 42, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12 },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, padding: 10, gap: 4 },
  iconTile: { width: 26, height: 26, borderRadius: 9, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  block: { gap: 10 },
  rail: { flexGrow: 0, marginHorizontal: -20 },
  railContent: { gap: 10, paddingHorizontal: 20 },
  tile: { width: 130, minHeight: 104, padding: 12, justifyContent: 'space-between', gap: 8 },
  corner: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'flex-end', gap: 8 },
  bubbleText: { fontFamily: fontFamilies.bodyBold, fontSize: 12, lineHeight: 16 },
  feedRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  feedIcon: { width: 36, height: 36, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  feedTitle: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 20 },
  feedDetail: { fontFamily: fontFamilies.body, fontSize: 13, lineHeight: 18 },
  bubble: { maxWidth: 130, marginBottom: 46, borderWidth: 2, borderRadius: 14, borderCurve: 'continuous', paddingVertical: 7, paddingHorizontal: 10 },
});
