import { t, tp } from '@/i18n';
import React, { useMemo, useState } from 'react';
import { Brain, Cards, CheckCircle, DiceFive, type Icon as AppIcon, Lightning } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, EmptyState, PressableScale, Screen, Surface, Txt, Segmented } from '@/components/kit';
import { radius, spacing } from '@/constants/spacing';
import { useSettings } from '@/features/settings/settings.store';
import { DEFAULT_SESSION_SIZE, MODE_LABELS, SESSION_SIZES } from '@/features/study/study.service';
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

  return (
    <Screen
      title="Réviser"
      subtitle={subject ? `${subject.name} · ${t('{0} à revoir', due)}` : undefined}
      onBack={() => router.back()}
      footer={
        <Button
          label="Commencer"
          disabled={unavailable}
          onPress={() => router.push(`/study/session?subjectId=${subjectId}&mode=${mode}&size=${size}${documentId ? `&documentId=${documentId}` : ''}`)}
          accessibilityHint={t('Session de {0} cartes, mode {1}', size, MODE_LABELS[mode].title)}
        />
      }
    >
      {documents.length > 0 ? (
        <View style={styles.block}>
          <Txt variant="eyebrow" tone="primary">
            CONTENU
          </Txt>
          <View style={styles.topics}>
            {[{ id: null as string | null, title: 'Toute la matière' }, ...documents].map((topic) => {
              const selected = documentId === topic.id;
              return (
                <PressableScale
                  key={topic.id ?? 'all'}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={t(topic.title)}
                  onPress={() => setDocumentId(topic.id)}
                  scaleTo={0.96}
                  style={[
                    styles.topic,
                    {
                      backgroundColor: selected ? colors.primarySoft : colors.surface,
                      borderColor: colors.ink,
                    },
                  ]}
                >
                  <Txt variant="bodySm" numberOfLines={1}>
                    {topic.title}
                  </Txt>
                </PressableScale>
              );
            })}
          </View>
        </View>
      ) : null}

      <View style={styles.block}>
        <Txt variant="eyebrow" tone="primary">
          MODE
        </Txt>
        <View style={styles.modes}>
          {modes.map((value) => {
            const selected = mode === value;
            const info = MODE_LABELS[value];
            return (
              <PressableScale
                key={value}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`${info.title}. ${info.description}`}
                onPress={() => setMode(value)}
                scaleTo={0.97}
                style={[
                  styles.mode,
                  {
                    backgroundColor: selected ? colors.primarySoft : colors.surface,
                    borderColor: colors.ink,
                  },
                ]}
              >
                {React.createElement(MODE_ICONS[value], { size: 24, color: colors.ink })}
                <Txt variant="bodyStrong" tone={selected ? 'primary' : 'default'}>
                  {info.title}
                </Txt>
                <Txt variant="caption" tone="muted">
                  {info.description}
                </Txt>
              </PressableScale>
            );
          })}
        </View>
      </View>

      <View style={styles.block}>
        <Txt variant="eyebrow" tone="primary">
          LONGUEUR
        </Txt>
        <Segmented
          options={SESSION_SIZES.map((value) => ({ value: String(value), label: t('{0} cartes', value) }))}
          value={String(size)}
          onChange={(value) => setSize(Number(value) as typeof size)}
        />
        <Txt variant="caption" tone="muted">
          ≈ {Math.max(2, Math.round(size * 0.5))} minutes
        </Txt>
      </View>

      {unavailable ? (
        <Surface style={styles.warning}>
          <Txt variant="bodySm" tone="secondary">
            {mode === 'problems'
              ? 'Ce chapitre n’a pas de problème difficile. Choisis toute la matière ou un autre chapitre.'
              : `Cette matière n’a pas encore de ${mode === 'quiz' ? 'QCM' : 'fiches'}. Choisis un autre mode ou ajoute du contenu.`}
          </Txt>
        </Surface>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  topics: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  topic: {
    maxWidth: '100%',
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 15,
    borderWidth: 2,
  },
  block: { gap: spacing.xs },
  modes: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  mode: {
    flexGrow: 1,
    flexBasis: '46%',
    borderRadius: 18,
    borderWidth: 2,
    padding: spacing.md,
    gap: 2,
    minHeight: 100,
  },
  segment: { flexDirection: 'row', gap: spacing.xxs, padding: spacing.xxs },
  segmentItem: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 44, borderRadius: radius.md },
  warning: { gap: spacing.xxs },
});
