import { t, tp } from '@/i18n';
import React, { useMemo, useState } from 'react';
import { Brain, Cards, CheckCircle, DiceFive, type Icon as AppIcon, Lightning, Play } from '@/components/icons';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, EmptyState, HardShadow, Screen, SectionHeader, SHADOW, Txt, Segmented } from '@/components/kit';
import { useSettings } from '@/features/settings/settings.store';
import { DEFAULT_SESSION_SIZE, MODE_LABELS, MODE_MOODS, SESSION_SIZES } from '@/features/study/study.service';
import { useSubject } from '@/hooks/useSubject';
import { useTheme } from '@/theme';
import type { StudyMode } from '@/types';

const MODES: StudyMode[] = ['quick', 'flashcards', 'quiz', 'challenge', 'problems'];


/** Choix du mode et de la longueur (§19, §51) : des sessions courtes, annoncées en minutes. */
const MODE_ICONS: Record<StudyMode, AppIcon> = {
  quick: Lightning,
  flashcards: Cards,
  quiz: CheckCircle,
  challenge: DiceFive,
  problems: Brain,
};

export default function StudySetupScreen() {
  const params = useLocalSearchParams<{ subjectId: string; mode?: StudyMode; documentId?: string }>();
  const subjectId = params.subjectId;
  const router = useRouter();
  const { colors } = useTheme();
  const { subject, cards: allCards, documents, due } = useSubject(subjectId);
  const [documentId, setDocumentId] = useState<string | null>(params.documentId ?? null);
  const cards = useMemo(
    () => (documentId ? allCards.filter((card) => card.documentId === documentId) : allCards),
    [allCards, documentId],
  );

  const [mode, setMode] = useState<StudyMode>(params.mode && MODES.includes(params.mode) ? params.mode : 'quick');
  const { settings } = useSettings();
  const [size, setSize] = useState<number>(settings.sessionSize ?? DEFAULT_SESSION_SIZE);

  const availability = useMemo(() => {
    const flash = cards.filter((card) => card.type === 'flashcard' || card.type === 'open').length;
    const quiz = cards.filter((card) => card.type === 'mcq' || card.type === 'true_false').length;
    const problems = cards.filter((card) => card.type === 'problem').length;
    return { flash, quiz, problems };
  }, [cards]);

  // Le mode Problèmes n'apparaît que là où il y en a (cours intégrés).
  const modes = useMemo(
    () => MODES.filter((value) => value !== 'problems' || allCards.some((card) => card.type === 'problem')),
    [allCards],
  );

  const unavailable =
    (mode === 'flashcards' && availability.flash === 0) ||
    (mode === 'quiz' && availability.quiz === 0) ||
    (mode === 'problems' && availability.problems === 0);

  if (allCards.length === 0) {
    return (
      <Screen title="Réviser" onBack={() => router.back()}>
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

  // Bloub suggère le mode Rapide s'il y a du retard, sinon Fiches.
  const suggested: StudyMode = due > 0 ? 'quick' : 'flashcards';

  return (
    <Screen
      title={subject?.name ?? 'Réviser'}
      rawTitle={Boolean(subject)}
      subtitle={subject ? t('{0} cartes · {1} à revoir aujourd’hui', allCards.length, due) : undefined}
      onBack={() => router.back()}
      footer={
        <Button
          label="Commencer"
          icon={Play}
          disabled={unavailable}
          onPress={() => router.push(`/study/session?subjectId=${subjectId}&mode=${mode}&size=${size}${documentId ? `&documentId=${documentId}` : ''}`)}
          accessibilityHint={t('Session de {0} cartes, mode {1}', size, MODE_LABELS[mode].title)}
        />
      }
    >
      <View style={styles.modes} accessibilityRole="radiogroup">
        {modes.map((value) => {
          const selected = mode === value;
          const info = MODE_LABELS[value];
          const tone = colors.mood[MODE_MOODS[value]].fill;
          return (
            <HardShadow
              key={value}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={`${t(info.title)}. ${t(info.description)}`}
              onPress={() => setMode(value)}
              offset={SHADOW.regular}
              radius={18}
              color={selected ? tone : colors.raised}
              style={styles.mode}
            >
              <View style={[styles.modeIcon, { borderColor: colors.ink, backgroundColor: selected ? colors.raised : tone }]}>
                {React.createElement(MODE_ICONS[value], { size: 18, color: colors.ink })}
              </View>
              <View style={styles.flex}>
                <View style={styles.modeHead}>
                  <Txt variant="name">{info.title}</Txt>
                  {value === suggested ? (
                    <View style={[styles.suggest, { borderColor: colors.ink, backgroundColor: colors.raised }]}>
                      <Txt variant="badge">Bloub suggère</Txt>
                    </View>
                  ) : null}
                </View>
                <Txt variant="meta" tone={selected ? 'default' : 'muted'}>
                  {info.description}
                </Txt>
              </View>
              {selected ? <CheckCircle size={20} color={colors.ink} weight="fill" /> : null}
            </HardShadow>
          );
        })}
      </View>

      {documents.length > 0 ? (
        <View style={styles.block}>
          <SectionHeader title="Chapitre" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rail} contentContainerStyle={styles.railContent}>
            {[{ id: null as string | null, title: 'Tout le cours' }, ...documents].map((topic) => {
              const selected = documentId === topic.id;
              return (
                <HardShadow
                  key={topic.id ?? 'all'}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={topic.id ? topic.title : t(topic.title)}
                  onPress={() => setDocumentId(topic.id)}
                  offset={SHADOW.small}
                  radius={15}
                  color={selected ? colors.ink : colors.raised}
                  style={styles.chip}
                >
                  <Txt variant="chip" raw={Boolean(topic.id)} numberOfLines={1} style={{ color: selected ? colors.raised : colors.ink }}>
                    {topic.id ? topic.title : t(topic.title)}
                  </Txt>
                </HardShadow>
              );
            })}
          </ScrollView>
        </View>
      ) : null}

      <View style={styles.block}>
        <SectionHeader title="Longueur" />
        <Segmented
          options={SESSION_SIZES.map((value) => ({ value: String(value), label: t('{0} cartes', value) }))}
          value={String(size)}
          onChange={(value) => setSize(Number(value) as typeof size)}
        />
        <Txt variant="meta" tone="muted">
          {t('Environ {0} minutes', Math.max(2, Math.round(size * 0.5)))}
        </Txt>
      </View>

      {unavailable ? (
        <HardShadow offset={SHADOW.regular} radius={18} color={colors.mood.coral.soft} style={styles.warning}>
          <Txt variant="bodySm">
            {mode === 'problems'
              ? 'Ce chapitre n’a pas de problème difficile. Choisis tout le cours ou un autre chapitre.'
              : `Ce cours n’a pas encore de ${mode === 'quiz' ? 'QCM' : 'fiches'}. Choisis un autre mode ou ajoute du contenu.`}
          </Txt>
        </HardShadow>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  block: { gap: 10 },
  modes: { gap: 12 },
  mode: { minHeight: 72, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  modeIcon: { width: 36, height: 36, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  modeHead: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  suggest: { borderWidth: 2, borderRadius: 8, paddingHorizontal: 6, paddingVertical: 1 },
  rail: { flexGrow: 0, marginHorizontal: -20 },
  railContent: { gap: 10, paddingHorizontal: 20 },
  chip: { height: 40, maxWidth: 240, justifyContent: 'center', paddingHorizontal: 14 },
  warning: { padding: 14 },
});
