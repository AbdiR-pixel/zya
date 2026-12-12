import { t, tp } from '@/i18n';
import React, { useMemo, useState } from 'react';
import { Cards, CheckCircle, DiceFive, type Icon as AppIcon, Lightning } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, EmptyState, PressableScale, Screen, Surface, Txt, Segmented } from '@/components/kit';
import { radius, spacing } from '@/constants/spacing';
import { MODE_LABELS, SESSION_SIZES } from '@/features/study/study.service';
import { useSubject } from '@/hooks/useSubject';
import { useTheme } from '@/theme';
import type { StudyMode } from '@/types';

const MODES: StudyMode[] = ['quick', 'flashcards', 'quiz', 'challenge'];

/** Choix du mode et de la longueur (§19, §51) : des sessions courtes, annoncées en minutes. */
const MODE_ICONS: Record<StudyMode, AppIcon> = {
  quick: Lightning,
  flashcards: Cards,
  quiz: CheckCircle,
  challenge: DiceFive,
};

export default function StudySetupScreen() {
  const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { subject, cards: allCards, documents, due } = useSubject(subjectId);
  const [documentId, setDocumentId] = useState<string | null>(null);
  const cards = useMemo(
    () => (documentId ? allCards.filter((card) => card.documentId === documentId) : allCards),
    [allCards, documentId],
  );

  const [mode, setMode] = useState<StudyMode>('quick');
  const [size, setSize] = useState<number>(10);

  const availability = useMemo(() => {
    const flash = cards.filter((card) => card.type === 'flashcard' || card.type === 'open').length;
    const quiz = cards.filter((card) => card.type === 'mcq' || card.type === 'true_false').length;
    return { flash, quiz };
  }, [cards]);

  const unavailable =
    (mode === 'flashcards' && availability.flash === 0) || (mode === 'quiz' && availability.quiz === 0);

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
          <Txt variant="eyebrow" tone="muted">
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
                      borderColor: selected ? colors.primary : colors.hairline,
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
        <Txt variant="eyebrow" tone="muted">
          MODE
        </Txt>
        <View style={styles.modes}>
          {MODES.map((value) => {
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
                    borderColor: selected ? colors.primary : colors.hairline,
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
        <Txt variant="eyebrow" tone="muted">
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
            Cette matière n’a pas encore de {mode === 'quiz' ? 'QCM' : 'fiches'}. Choisis un autre mode ou
            ajoute du contenu.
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
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  block: { gap: spacing.xs },
  modes: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  mode: {
    flexGrow: 1,
    flexBasis: '46%',
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: 2,
    minHeight: 100,
  },
  segment: { flexDirection: 'row', gap: spacing.xxs, padding: spacing.xxs },
  segmentItem: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 44, borderRadius: radius.md },
  warning: { gap: spacing.xxs },
});
