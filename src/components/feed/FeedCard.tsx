import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { Rich } from '@/components/content/Rich';
import { ExclamationMark, Star, Target } from '@/components/icons';
import { Button, HardShadow, SHADOW, Txt } from '@/components/kit';
import { QuizOption } from '@/components/study/QuizOption';
import type { MoodColor } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { fontFamilies } from '@/constants/typography';
import { isCorrectionCard } from '@/features/feed/feed.service';
import { shuffle } from '@/lib/shuffle';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import type { Card } from '@/types';

const LETTERS = ['A', 'B', 'C', 'D'];

type CommonProps = {
  card: Card;
  courseShort: string;
  chapter: string;
  /** « Ch. 4 » : sur-titre de la carte. */
  chapterLabel?: string;
  mood: MoodColor;
  position: number;
  total: number;
};

/** Haut de carte : tuile de la couleur du cours, nom du cours (et chapitre), étiquette à droite. */
function Head({ courseShort, chapter, mood, eyebrow, warn }: { courseShort: string; chapter?: string; mood: MoodColor; eyebrow?: string; warn?: boolean }) {
  const { colors } = useTheme();
  return (
    <View style={styles.head}>
      <View style={[styles.tile, { backgroundColor: colors.mood[mood].fill, borderColor: colors.ink }]}>
        {warn ? <ExclamationMark size={14} color={colors.ink} weight="fill" /> : null}
      </View>
      <Txt variant="meta" raw numberOfLines={1} style={styles.headText}>
        {chapter ? `${courseShort} · ${chapter}` : courseShort}
      </Txt>
      {eyebrow ? (
        <Txt variant="eyebrow" tone="primary">
          {eyebrow}
        </Txt>
      ) : null}
    </View>
  );
}

/** Une notion du cours, plein écran (maquette ASH) : sur-titre du cours, titre, explication, formule, exemple. */
export function FeedNotion({
  card,
  courseShort,
  chapterLabel,
  mood,
  position,
  total,
  onFavorite,
  onFlag,
  onOpen,
}: CommonProps & { onFavorite: () => void; onFlag: () => void; /** Ouvre la fiche détaillée, quand la carte en a une. */ onOpen?: () => void }) {
  const { colors } = useTheme();
  const warn = isCorrectionCard(card);
  const tint = colors.mood[mood];
  const eyebrow = (chapterLabel ? `${courseShort} · ${chapterLabel}` : courseShort).toUpperCase();
  return (
    <HardShadow offset={7} radius={30} style={styles.card}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.notionBody} nestedScrollEnabled showsVerticalScrollIndicator={false}>
        <Txt raw style={[styles.eyebrow, { color: tint.strong }]}>
          {eyebrow}
        </Txt>
        {warn ? (
          <Txt variant="caption" tone="warning">
            Correction de tes notes de cours
          </Txt>
        ) : null}
        <Rich variant="deckTitle" text={card.question} accessibilityRole="header" />
        <Rich variant="bodyLarge" text={card.answer} />
        {card.formula ? (
          <View style={[styles.formula, { backgroundColor: colors.surfaceMuted, borderColor: colors.ink }]}>
            <Rich variant="cardTitle" center text={card.formula} />
          </View>
        ) : null}
        {card.explanation ? (
          <View style={[styles.example, { borderLeftColor: tint.fill }]}>
            <Rich variant="bodySm" tone="secondary" text={card.explanation} />
          </View>
        ) : null}
        {onOpen ? (
          // Rangée à part : le bouton garde sa hauteur normale au lieu de remplir la carte.
          <View style={styles.openRow}>
            <Button label="Lire la fiche" size="md" fullWidth={false} onPress={onOpen} style={styles.open} />
          </View>
        ) : null}
        {card.seenAt ? (
          <View style={[styles.seen, { backgroundColor: tint.soft }]}>
            <Txt raw style={[styles.seenLabel, { color: tint.strong }]}>
              Vue
            </Txt>
          </View>
        ) : null}
      </ScrollView>
      <View style={styles.actions}>
        <Action label="Favori" active={Boolean(card.favorite)} activeColor={colors.mood.sun.fill} onPress={onFavorite} icon="star" />
        <Txt variant="caption" tone="muted" raw>
          {`${position} / ${total}`}
        </Txt>
        <Action label="À revoir" active={Boolean(card.flagged)} activeColor={colors.mood.coral.fill} onPress={onFlag} icon="target" />
      </View>
    </HardShadow>
  );
}

function Action({ label, active, activeColor, onPress, icon }: { label: string; active: boolean; activeColor: string; onPress: () => void; icon: 'star' | 'target' }) {
  const { colors } = useTheme();
  const Glyph = icon === 'star' ? Star : Target;
  return (
    <HardShadow
      accessibilityRole="switch"
      accessibilityState={{ checked: active }}
      accessibilityLabel={label}
      haptic={false}
      onPress={() => {
        haptics.select();
        onPress();
      }}
      offset={SHADOW.small}
      radius={15}
      color={active ? activeColor : colors.raised}
      style={styles.action}
    >
      <Glyph size={18} color={colors.ink} weight={active ? 'fill' : 'regular'} />
      <Txt variant="chip">{label}</Txt>
    </HardShadow>
  );
}

/** Quiz éclair glissé dans le fil : une question, une réponse, l'explication, puis « Suivant ». */
export function FeedQuiz({
  card,
  courseShort,
  mood,
  position,
  total,
  onAnswer,
  onNext,
}: CommonProps & { onAnswer: (correct: boolean) => void; onNext?: () => void }) {
  const { reduceMotion } = useTheme();
  // Les propositions sont mélangées une fois par affichage.
  const order = useMemo(() => shuffle((card.choices ?? []).map((_, index) => index)), [card.choices]);
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  const correct = chosen === card.correctIndex;

  return (
    <HardShadow offset={7} radius={30} style={styles.card}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.body} nestedScrollEnabled showsVerticalScrollIndicator={false}>
        <Head courseShort={courseShort} mood={mood} eyebrow="QUIZ ÉCLAIR" />
        <Rich variant="question" text={card.question} />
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
          <Animated.View entering={reduceMotion ? FadeIn.duration(120) : FadeInUp.duration(180)} accessibilityLiveRegion="polite" style={styles.after}>
            <Rich variant="bodySm" tone="secondary" text={`<b>${correct ? 'Juste.' : 'Pas tout à fait.'}</b> ${card.explanation ?? ''}`} />
            {!correct ? (
              <Txt variant="caption" tone="muted">
                Elle t’attend dans « À revoir ».
              </Txt>
            ) : null}
            {onNext ? <Button label="Suivant" onPress={onNext} /> : null}
          </Animated.View>
        ) : null}
      </ScrollView>
      <View style={styles.counter}>
        <Txt variant="caption" tone="muted" raw>
          {`${position} / ${total}`}
        </Txt>
      </View>
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { flex: 1, overflow: 'hidden' },
  // Le texte part du haut : centré, une carte longue débordait et sa première ligne était coupée.
  notionBody: { flexGrow: 1, justifyContent: 'flex-start', gap: 12, padding: 24, paddingTop: 28 },
  eyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 11, lineHeight: 14, letterSpacing: 0.8 },
  seen: { alignSelf: 'flex-start', borderRadius: 8, paddingVertical: 3, paddingHorizontal: 8 },
  seenLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 12, lineHeight: 16 },
  body: { flexGrow: 1, justifyContent: 'center', gap: spacing.sm, padding: 20 },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  headText: { flex: 1 },
  tile: { width: 26, height: 26, borderRadius: 9, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  formula: { borderRadius: 18, borderWidth: 2, borderCurve: 'continuous', padding: spacing.md },
  example: { borderLeftWidth: 4, paddingLeft: spacing.sm },
  openRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 4 },
  open: { flexGrow: 0, flexShrink: 0 },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 14 },
  action: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 40, paddingHorizontal: 14 },
  options: { gap: 10 },
  after: { gap: spacing.sm },
  counter: { alignItems: 'center', paddingBottom: spacing.sm },
});
