import { t } from '@/i18n';
import React, { useMemo, useState } from 'react';
import { BookOpen, Brain, Cards, CheckCircle, DiceFive, Exam, type Icon as AppIcon, Lightning, X } from '@/components/icons';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState, HardShadow, IconButton, Screen, Txt } from '@/components/kit';
import type { MoodColor } from '@/constants/colors';
import { fontFamilies } from '@/constants/typography';
import { COURSES } from '@/content';
import { COURSE_PREFIX, courseSubjectId } from '@/features/content/course.mapper';
import { useSettings } from '@/features/settings/settings.store';
import { DEFAULT_SESSION_SIZE } from '@/features/study/study.service';
import { useSubject } from '@/hooks/useSubject';
import { useTheme } from '@/theme';
import type { Card } from '@/types';

/** Une ligne du sélecteur : un mode de session, Apprendre (sans notation) ou l'examen blanc. */
type Choice = 'learn' | 'quick' | 'quiz' | 'challenge' | 'problems' | 'exam';

const CHOICES: Record<Choice, { title: string; description: string; mood: MoodColor; icon: AppIcon }> = {
  learn: { title: 'Apprendre', description: 'Les cartes une à une, on retourne, sans note', mood: 'sky', icon: BookOpen },
  quick: { title: 'Réviser', description: 'Ce qui est à revoir aujourd’hui, tu te notes', mood: 'lilac', icon: Lightning },
  quiz: { title: 'Quiz', description: 'Questions à choix multiples', mood: 'sun', icon: CheckCircle },
  challenge: { title: 'Défi', description: 'Fiches et QCM mélangés', mood: 'moss', icon: DiceFive },
  problems: { title: 'Problèmes', description: 'Difficiles, en plusieurs étapes', mood: 'coral', icon: Brain },
  exam: { title: 'Examen blanc', description: 'Teste-toi sur tout le cours', mood: 'berry', icon: Exam },
};

/** Ce que l'examen blanc sait interroger (comme `app/exam`) : ni problèmes, ni cartes du fil. */
const examable = (card: Card) => card.type !== 'problem' && !(card.id.startsWith(COURSE_PREFIX) && card.type === 'flashcard');

/**
 * Choix du mode (maquette ASH « Mode picker ») : une ligne par mode, un toucher lance la session.
 * La longueur vient du rythme choisi à l'accueil ou dans les réglages (5, 10 ou 20 cartes).
 */
export default function StudySetupScreen() {
  const params = useLocalSearchParams<{ subjectId: string; documentId?: string }>();
  const subjectId = params.subjectId;
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { settings } = useSettings();
  const size = settings.sessionSize ?? DEFAULT_SESSION_SIZE;
  const { subject, cards: allCards, documents, due } = useSubject(subjectId);
  const [documentId, setDocumentId] = useState<string | null>(params.documentId ?? null);
  const cards = useMemo(
    () => (documentId ? allCards.filter((card) => card.documentId === documentId) : allCards),
    [allCards, documentId],
  );

  const counts = useMemo(() => {
    const count = (list: Card[]) => ({
      flash: list.filter((card) => card.type === 'flashcard' || card.type === 'open').length,
      quiz: list.filter((card) => card.type === 'mcq' || card.type === 'true_false').length,
      problems: list.filter((card) => card.type === 'problem').length,
      exam: list.filter(examable).length,
    });
    return { course: count(allCards), selection: count(cards) };
  }, [allCards, cards]);

  const close = () => (router.canGoBack() ? router.back() : router.navigate('/'));

  if (allCards.length === 0) {
    return (
      <Screen title="Réviser" onBack={close}>
        <EmptyState
          icon={Cards}
          title="Aucune carte à réviser."
          description="Ajoute du contenu à cette matière pour lancer une session."
          actionLabel="Ajouter du contenu"
          onAction={() => router.replace(`/content/add?subjectId=${subjectId}`)}
        />
      </Screen>
    );
  }

  // Défi, Problèmes et Examen blanc n'apparaissent que si le cours a de quoi les remplir.
  const { course, selection } = counts;
  const choices: Choice[] = [
    'learn',
    'quick',
    'quiz',
    ...(course.flash > 0 && course.quiz > 0 ? (['challenge'] as const) : []),
    ...(course.problems > 0 ? (['problems'] as const) : []),
    ...(course.exam > 0 ? (['exam'] as const) : []),
  ];
  // Ce que le chapitre choisi permet : une ligne vide est grisée, pas cachée.
  const available: Record<Choice, boolean> = {
    learn: selection.flash > 0,
    quick: cards.length > 0,
    quiz: selection.quiz > 0,
    challenge: selection.flash + selection.quiz > 0,
    problems: selection.problems > 0,
    exam: course.exam > 0,
  };
  // Bloub conseille Réviser s'il y a du retard, sinon Apprendre.
  const suggested: Choice = due > 0 ? 'quick' : 'learn';
  const short = COURSES.find((item) => courseSubjectId(item.id) === subjectId)?.short ?? subject?.name ?? t('Réviser');
  const chapter = documentId ? `&documentId=${documentId}` : '';

  const start = (choice: Choice) => {
    if (choice === 'learn') router.push(`/study/learn?subjectId=${subjectId}&size=${size}${chapter}`);
    else if (choice === 'exam') router.push(`/exam/${subjectId}`);
    else router.push(`/study/session?subjectId=${subjectId}&mode=${choice}&size=${size}${chapter}`);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 28, paddingLeft: insets.left + 20, paddingRight: insets.right + 20 },
        ]}
      >
        <View style={styles.head}>
          <View style={styles.topBar}>
            <IconButton icon={X} label="Fermer" onPress={close} />
            <Txt raw numberOfLines={1} accessibilityRole="header" style={[styles.title, { color: colors.ink }]}>
              {short}
            </Txt>
          </View>
          <Txt variant="bodySm" tone="muted" raw style={styles.line}>
            {t('{0} cartes · {1} à revoir aujourd’hui', allCards.length, due)}
          </Txt>
          {documents.length > 1 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rail} contentContainerStyle={styles.railContent}>
              {[{ id: null as string | null, title: t('Tous') }, ...documents].map((topic) => {
                const selected = documentId === topic.id;
                return (
                  <HardShadow
                    key={topic.id ?? 'all'}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    accessibilityLabel={topic.title}
                    onPress={() => setDocumentId(topic.id)}
                    hitSlop={8}
                    offset={0}
                    radius={9}
                    color={selected ? colors.ink : colors.raised}
                    style={styles.tag}
                  >
                    <Txt raw numberOfLines={1} style={[styles.tagLabel, { color: selected ? colors.canvas : colors.ink }]}>
                      {chapterLabel(topic.title)}
                    </Txt>
                  </HardShadow>
                );
              })}
            </ScrollView>
          ) : null}
        </View>

        {choices.map((choice) => {
          const info = CHOICES[choice];
          const enabled = available[choice];
          return (
            <HardShadow
              key={choice}
              accessibilityRole="button"
              accessibilityState={{ disabled: !enabled }}
              accessibilityLabel={`${t(info.title)}. ${t(info.description)}${choice === suggested ? `. ${t('Bloub conseille')}` : ''}`}
              disabled={!enabled}
              onPress={() => start(choice)}
              offset={5}
              radius={24}
              color={colors.mood[info.mood].fill}
              style={[styles.mode, !enabled && styles.off]}
            >
              <View style={[styles.icon, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
                {React.createElement(info.icon, { size: 22, color: colors.ink })}
              </View>
              <View style={styles.flex}>
                <View style={styles.modeHead}>
                  <Txt raw style={[styles.modeTitle, { color: colors.ink }]}>
                    {t(info.title)}
                  </Txt>
                  {choice === suggested ? (
                    <View style={[styles.badge, { backgroundColor: colors.raised }]}>
                      <Txt raw style={[styles.tagLabel, { color: colors.ink }]}>
                        {t('Bloub conseille')}
                      </Txt>
                    </View>
                  ) : null}
                </View>
                <Txt variant="bodySm" raw style={[styles.description, { color: colors.ink }]}>
                  {enabled ? t(info.description) : t('Rien de ce type dans ce chapitre')}
                </Txt>
              </View>
            </HardShadow>
          );
        })}
      </ScrollView>
    </View>
  );
}

/** « Ch. 3 · Théorèmes des circuits » → « Ch. 3 » : les étiquettes restent courtes. */
function chapterLabel(title: string): string {
  const cut = title.indexOf(' · ');
  return cut > 0 && cut <= 8 ? title.slice(0, cut) : title;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  content: { gap: 16 },
  head: { gap: 10 },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { flex: 1, fontFamily: fontFamilies.display, fontSize: 22, lineHeight: 26, letterSpacing: -0.4 },
  line: { fontFamily: fontFamilies.body, fontSize: 14, lineHeight: 20 },
  rail: { flexGrow: 0, marginHorizontal: -20 },
  railContent: { gap: 8, paddingHorizontal: 20 },
  tag: { minHeight: 32, maxWidth: 220, justifyContent: 'center', paddingVertical: 3, paddingHorizontal: 10 },
  tagLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 11, lineHeight: 14 },
  mode: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  off: { opacity: 0.45 },
  icon: { width: 46, height: 46, borderRadius: 16, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  modeHead: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  modeTitle: { fontFamily: fontFamilies.display, fontSize: 22, lineHeight: 26, letterSpacing: -0.4 },
  badge: { borderRadius: 9, paddingVertical: 3, paddingHorizontal: 8 },
  description: { fontFamily: fontFamilies.body, fontSize: 14, lineHeight: 19 },
});
