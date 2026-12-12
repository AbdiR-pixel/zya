import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { Rich } from '@/components/content/Rich';
import { ExclamationMark, Star, Target } from '@/components/icons';
import { PressableScale, Surface, Txt } from '@/components/kit';
import { QuizOption } from '@/components/study/QuizOption';
import type { MoodColor } from '@/constants/colors';
import { radius, spacing } from '@/constants/spacing';
import { isCorrectionCard } from '@/features/feed/feed.service';
import { shuffle } from '@/lib/shuffle';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import type { Card } from '@/types';

const LETTERS = ['A', 'B', 'C', 'D'];

/** Couleur d'humeur d'un cours, dans l'ordre du registre : chaque cours garde la sienne. */
export const COURSE_MOODS: MoodColor[] = ['sun', 'lilac', 'sky', 'moss', 'coral'];

type CommonProps = {
  card: Card;
  courseShort: string;
  chapter: string;
  mood: MoodColor;
  position: number;
  total: number;
};

function Tag({ courseShort, chapter, warn }: { courseShort: string; chapter: string; warn?: boolean }) {
  const { colors } = useTheme();
  return (
    <View style={styles.tag}>
      {warn ? <ExclamationMark size={20} color={colors.warningStrong} weight="fill" /> : null}
      <Txt variant="eyebrow" tone="muted" raw numberOfLines={1} style={styles.tagText}>
        {`${courseShort.toLocaleUpperCase()} · ${chapter.toLocaleUpperCase()}`}
      </Txt>
    </View>
  );
}

/** Une notion du cours, plein écran : titre, explication, formule, exemple. */
export function FeedNotion({
  card,
  courseShort,
  chapter,
  mood,
  position,
  total,
  onFavorite,
  onFlag,
}: CommonProps & { onFavorite: () => void; onFlag: () => void }) {
  const { colors } = useTheme();
  const warn = isCorrectionCard(card);
  return (
    <Surface tone="raised" padded={false} fill interlock={mood} style={styles.card}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.body} nestedScrollEnabled showsVerticalScrollIndicator={false}>
        <Tag courseShort={courseShort} chapter={chapter} warn={warn} />
        {warn ? (
          <Txt variant="caption" tone="warning">
            Correction de tes notes de cours
          </Txt>
        ) : null}
        <Rich variant="largeTitle" text={card.question} accessibilityRole="header" />
        <Rich variant="bodyLarge" text={card.answer} />
        {card.formula ? (
          <View style={[styles.formula, { backgroundColor: colors.surfaceMuted }]}>
            <Rich variant="cardTitle" center text={card.formula} />
          </View>
        ) : null}
        {card.explanation ? (
          <View style={[styles.example, { borderLeftColor: colors.mood[mood].fill }]}>
            <Rich variant="bodySm" tone="secondary" text={card.explanation} />
          </View>
        ) : null}
      </ScrollView>
      <View style={[styles.actions, { borderTopColor: colors.hairline }]}>
        <Action label="Favori" active={Boolean(card.favorite)} onPress={onFavorite} icon="star" />
        <Txt variant="caption" tone="faint" raw>
          {`${position} / ${total}`}
        </Txt>
        <Action label="À revoir" active={Boolean(card.flagged)} onPress={onFlag} icon="target" />
      </View>
    </Surface>
  );
}

function Action({ label, active, onPress, icon }: { label: string; active: boolean; onPress: () => void; icon: 'star' | 'target' }) {
  const { colors } = useTheme();
  const Glyph = icon === 'star' ? Star : Target;
  const color = active ? (icon === 'star' ? colors.mood.sun.strong : colors.mood.coral.strong) : colors.inkMuted;
  return (
    <PressableScale
      accessibilityRole="switch"
      accessibilityState={{ checked: active }}
      accessibilityLabel={label}
      onPress={() => {
        haptics.select();
        onPress();
      }}
      scaleTo={0.94}
      style={styles.action}
    >
      <Glyph size={24} color={color} weight={active ? 'fill' : 'regular'} />
      <Txt variant="caption" style={{ color }}>
        {label}
      </Txt>
    </PressableScale>
  );
}

/** Quiz flash glissé dans le fil : une question, une réponse, l'explication. */
export function FeedQuiz({ card, courseShort, chapter, mood, position, total, onAnswer }: CommonProps & { onAnswer: (correct: boolean) => void }) {
  const { reduceMotion } = useTheme();
  // Les propositions sont mélangées une fois par affichage.
  const order = useMemo(() => shuffle((card.choices ?? []).map((_, index) => index)), [card.choices]);
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  const correct = chosen === card.correctIndex;

  return (
    <Surface tone="raised" padded={false} fill interlock={mood} style={styles.card}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.body} nestedScrollEnabled showsVerticalScrollIndicator={false}>
        <View style={styles.quizHead}>
          <Txt variant="eyebrow" tone="primary">
            QUIZ FLASH
          </Txt>
          <Tag courseShort={courseShort} chapter={chapter} />
        </View>
        <Rich variant="study" text={card.question} />
        <View style={styles.options}>
          {order.map((index, slot) => {
            const label = card.choices?.[index] ?? '';
            const isRight = index === card.correctIndex;
            const state = !answered ? 'idle' : isRight ? 'correct' : chosen === index ? 'incorrect' : 'idle';
            return (
              <QuizOption
                key={`${card.id}-${index}`}
                letter={LETTERS[slot] ?? '?'}
                label={label}
                state={state}
                disabled={answered}
                onPress={() => {
                  setChosen(index);
                  if (isRight) haptics.success();
                  else haptics.warning();
                  onAnswer(isRight);
                }}
              />
            );
          })}
        </View>
        {answered ? (
          <Animated.View entering={reduceMotion ? FadeIn.duration(120) : FadeInUp.duration(180)} accessibilityLiveRegion="polite">
            <Rich variant="bodySm" tone="secondary" text={`<b>${correct ? 'Juste.' : 'Pas tout à fait.'}</b> ${card.explanation ?? ''}`} />
            {!correct ? (
              <Txt variant="caption" tone="muted" style={styles.note}>
                Elle t’attend dans « À revoir ».
              </Txt>
            ) : null}
          </Animated.View>
        ) : null}
      </ScrollView>
      <View style={styles.counter}>
        <Txt variant="caption" tone="faint" raw>
          {`${position} / ${total}`}
        </Txt>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { borderRadius: radius.xxl, gap: 0 },
  body: { flexGrow: 1, justifyContent: 'center', gap: spacing.md, padding: spacing.lg },
  tag: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
  tagText: { flexShrink: 1 },
  formula: { borderRadius: radius.lg, borderCurve: 'continuous', padding: spacing.md },
  example: { borderLeftWidth: 3, paddingLeft: spacing.sm },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  action: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs, minHeight: 48, paddingHorizontal: spacing.sm },
  quizHead: { gap: spacing.xs },
  options: { gap: spacing.xs },
  note: { marginTop: spacing.xxs },
  counter: { alignItems: 'center', paddingBottom: spacing.sm },
});
