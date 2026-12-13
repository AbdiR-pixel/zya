import React, { useCallback, useEffect, useState } from 'react';
import { t } from '@/i18n';
import { checkAnswer } from '@/features/study/answer.service';
import { MODE_MOODS } from '@/features/study/study.service';
import { CheckCircle, Lightbulb, SmileyMeh, X } from '@/components/icons';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, EmptyState, IconButton, Input, Surface, Txt, confirmDestructive } from '@/components/kit';
import { ExplanationPanel } from '@/components/study/ExplanationPanel';
import { FeedbackBar } from '@/components/study/FeedbackBar';
import { ProblemSteps } from '@/components/study/ProblemSteps';
import { QuizOption } from '@/components/study/QuizOption';
import { Rich } from '@/components/content/Rich';
import { COURSE_PREFIX } from '@/features/content/course.mapper';
import { SessionProgress } from '@/components/study/SessionProgress';
import { StudyCard } from '@/components/study/StudyCard';
import { Spinner } from '@/components/ui/spinner';
import { spacing } from '@/constants/spacing';
import { cardsService } from '@/features/content/cards.service';
import { useStudySession } from '@/hooks/useStudySession';
import { useSubject } from '@/hooks/useSubject';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import type { StudyMode } from '@/types';

const LETTERS = ['A', 'B', 'C', 'D'];

/**
 * Session de révision (§20, §21).
 *
 * Un seul objet à l'écran à la fois : la question. Les actions sont grandes,
 * atteignables au pouce, et répondent immédiatement.
 */
export default function SessionScreen() {
  const params = useLocalSearchParams<{ subjectId: string; mode: StudyMode; size: string; documentId?: string; retryOf?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, reduceMotion } = useTheme();
  const { subject, documents } = useSubject(params.subjectId);

  const session = useStudySession({
    subjectId: params.subjectId ?? '',
    mode: (params.mode as StudyMode) ?? 'quick',
    size: Number(params.size ?? 10),
    documentId: params.documentId,
    retryOf: params.retryOf,
  });

  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [written, setWritten] = useState('');
  const [confused, setConfused] = useState(false);
  /** Problème difficile : étapes dévoilées. */
  const [stepsShown, setStepsShown] = useState(0);

  const goRecap = useCallback(() => {
    const result = session.result;
    if (!result) return;
    router.replace(
      `/study/recap?subjectId=${params.subjectId}` +
        `&points=${result.session.pointsEarned}` +
        `&correct=${result.session.correctAnswers}` +
        `&total=${result.session.cardsReviewed}` +
        `&streak=${result.stats.streakDays}` +
        `&badges=${encodeURIComponent(result.newBadges.join(','))}` +
        `&sessionId=${result.session.id}&streakUp=${result.streakUp ? 1 : 0}`,
    );
  }, [params.subjectId, router, session.result]);

  // La navigation vers le récapitulatif est un effet, jamais un effet de bord de rendu.
  useEffect(() => {
    if (session.phase === 'finished') goRecap();
  }, [goRecap, session.phase]);

  const quit = () => {
    if (session.index === 0 && !revealed && selected === null) {
      router.back();
      return;
    }
    confirmDestructive({
      title: 'Arrêter la session ?',
      message: 'Ce que tu as déjà révisé est enregistré. Tu pourras reprendre quand tu veux.',
      confirmLabel: 'Arrêter',
      onConfirm: async () => {
        await session.abandon();
        router.replace('/');
      },
    });
  };

  const answer = async (correct: boolean) => {
    if (correct) haptics.success();
    else haptics.warning();
    await session.answer(correct);
  };

  const next = async () => {
    setRevealed(false);
    setSelected(null);
    setWritten('');
    setConfused(false);
    setStepsShown(0);
    await session.next();
  };

  const card = session.card;
  // Chaque mode a sa couleur d'humeur (maquette ASH) ; le sur-titre de la carte nomme le chapitre.
  const modeMood = colors.mood[MODE_MOODS[(params.mode as StudyMode) ?? 'quick'] ?? 'lilac'];
  const topic = card
    ? (documents.find((d) => d.id === card.documentId)?.title ?? subject?.name)
    : undefined;

  return (
    <View style={[styles.root, { backgroundColor: modeMood.fill, paddingTop: insets.top + spacing.xs }]}>
      <View style={styles.header}>
        <IconButton icon={X} label="Arrêter la session" onPress={quit} />
        <View style={styles.progress}>
          <SessionProgress
            current={session.index + (session.phase === 'feedback' ? 1 : 0)}
            total={session.total}
            subjectName={subject?.name ?? 'Révision'}
          />
        </View>
      </View>

      {session.phase === 'loading' ? (
        <View style={styles.center}>
          <Spinner size={24} color={colors.primary} accessibilityLabel="Préparation de ta session" />
          <Txt variant="bodySm" tone="muted">
            Préparation de ta session…
          </Txt>
        </View>
      ) : null}

      {session.phase === 'empty' ? (
        <View style={styles.center}>
          <EmptyState
            icon={CheckCircle}
            title="Rien à revoir pour l’instant."
            description="Toutes les cartes de cette matière sont planifiées plus tard. Reviens demain ou ajoute du contenu."
            actionLabel="Retour"
            onAction={() => router.replace('/')}
          />
        </View>
      ) : null}

      {session.phase === 'error' ? (
        <View style={styles.center}>
          <EmptyState
            icon={SmileyMeh}
            title="La session n’a pas pu démarrer."
            description="Réessaie dans un instant. Tes cartes sont intactes."
            actionLabel="Retour"
            onAction={() => router.replace('/')}
          />
        </View>
      ) : null}

      {card && (session.phase === 'question' || session.phase === 'feedback') ? (
        <Animated.View
          key={card.id}
          entering={reduceMotion ? FadeIn.duration(120) : FadeIn.duration(200)}
          style={styles.flex}
        >
          <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {card.type === 'mcq' || card.type === 'true_false' ? (
            <View style={styles.quiz}>
              <Txt variant="eyebrow" raw>
                {topic ? `${t('Quiz')} · ${topic}` : t('Quiz')}
              </Txt>
              <Rich variant="question" text={card.question} />
              <View style={styles.options}>
                {(card.choices ?? []).map((choice, index) => {
                  const isCorrect = checkAnswer(card, { kind: 'choice', index });
                  const answered = session.phase === 'feedback';
                  const state = !answered
                    ? selected === index
                      ? 'selected'
                      : 'idle'
                    : isCorrect
                      ? 'correct'
                      : selected === index
                        ? 'incorrect'
                        : 'idle';
                  return (
                    <QuizOption
                      key={`${card.id}-${index}`}
                      letter={LETTERS[index] ?? '?'}
                      label={choice}
                      state={state}
                      disabled={answered}
                      onPress={() => {
                        setSelected(index);
                        void answer(isCorrect);
                      }}
                    />
                  );
                })}
              </View>
            </View>
          ) : card.type === 'problem' ? (
            <ProblemSteps
              question={card.question}
              steps={card.steps ?? []}
              shown={stepsShown}
              solved={revealed}
              answer={card.answer}
              check={card.explanation}
              topic={topic}
            />
          ) : card.type === 'open' ? (
            <View style={styles.quiz}>
              <Rich variant="study" text={card.question} />
              <Input
                label="Explique cette notion avec tes propres mots"
                value={written}
                onChangeText={setWritten}
                multiline
                multilineHeight={120}
                editable={session.phase === 'question' && !revealed}
                placeholder="Écris ici…"
              />
              {revealed ? (
                <Surface style={styles.expected}>
                  <Txt variant="eyebrow" tone="primary">
                    RÉPONSE ATTENDUE
                  </Txt>
                  <Rich variant="bodySm" text={card.answer} />
                </Surface>
              ) : null}
            </View>
          ) : (
            <StudyCard
              question={card.question}
              answer={card.answer}
              formula={card.formula}
              topic={topic}
              // Cartes du fil : l'exemple est rangé dans `explanation`.
              example={card.type === 'flashcard' && card.id.startsWith(COURSE_PREFIX) ? card.explanation : undefined}
              revealed={revealed}
              onReveal={() => {
                haptics.select();
                setRevealed(true);
              }}
              onSwipe={
                session.phase === 'question' && card.type === 'flashcard'
                  ? (knew) => answer(checkAnswer(card, { kind: 'self', knew }))
                  : undefined
              }
            />
          )}

          {session.phase === 'feedback' && session.outcome ? (
            <FeedbackBar
              correct={session.outcome.correct}
              message={session.outcome.message}
              points={session.outcome.points}
              // Problème : la vérification est déjà affichée avec la réponse.
              explanation={card.type === 'problem' ? undefined : card.explanation}
              expectedAnswer={
                card.type === 'mcq' && !session.outcome.correct ? card.answer : undefined
              }
            />
          ) : null}

          {confused ? (
            <ExplanationPanel
              card={card}
              onSave={async (text) => {
                const result = await cardsService.update({ ...card, explanation: text });
                if (!result.ok) return result.message;
                session.replaceCard(result.value);
                return null;
              }}
            />
          ) : null}
          </ScrollView>
        </Animated.View>
      ) : null}

      {card ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.sm }]}>
          {!confused && card.type !== 'problem' && (session.phase === 'feedback' || revealed) ? (
            <Button
              label="Je n’ai pas compris"
              variant="secondary"
              icon={Lightbulb}
              iconColor={colors.warningStrong}
              accessibilityHint="Affiche une explication plus simple"
              onPress={() => setConfused(true)}
            />
          ) : null}
          {session.phase === 'feedback' ? (
            <Button label="Continuer" onPress={next} />
          ) : card.type === 'mcq' || card.type === 'true_false' ? (
            <Txt variant="meta" center>
              Choisis une réponse
            </Txt>
          ) : revealed ? (
            <View style={styles.selfCheck}>
              <View style={styles.half}>
                <Button label="À revoir" variant="warning" onPress={() => answer(checkAnswer(card, { kind: 'self', knew: false }))} />
              </View>
              <View style={styles.half}>
                <Button
                  label={card.type === 'problem' ? 'J’ai réussi' : 'Je savais'}
                  variant="success"
                  onPress={() => answer(checkAnswer(card, { kind: 'self', knew: true }))}
                />
              </View>
            </View>
          ) : card.type === 'problem' ? (
            <>
              {stepsShown < (card.steps?.length ?? 0) ? (
                <Button
                  label={stepsShown === 0 ? 'Voir la 1re étape' : t('Voir l’étape {0} sur {1}', stepsShown + 1, card.steps?.length ?? 0)}
                  variant="secondary"
                  onPress={() => {
                    haptics.select();
                    const next = stepsShown + 1;
                    setStepsShown(next);
                    if (next >= (card.steps?.length ?? 0)) setRevealed(true);
                  }}
                />
              ) : null}
              <Button
                label="Voir la réponse finale"
                variant="ghost"
                onPress={() => {
                  haptics.select();
                  setRevealed(true);
                }}
              />
            </>
          ) : (
            <Button
              label={card.type === 'open' ? 'Voir la réponse attendue' : 'Voir la réponse'}
              variant="secondary"
              onPress={() => {
                haptics.select();
                setRevealed(true);
              }}
            />
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md },
  progress: { flex: 1 },
  flex: { flex: 1 },
  body: { paddingHorizontal: spacing.md, paddingTop: spacing.lg, paddingBottom: spacing.lg, gap: spacing.md },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.md, gap: spacing.sm },
  quiz: { gap: spacing.md },
  options: { gap: spacing.xs },
  expected: { gap: spacing.xxs },
  footer: { paddingHorizontal: spacing.md, paddingTop: spacing.sm, gap: spacing.xs },
  selfCheck: { flexDirection: 'row', gap: spacing.xs },
  half: { flex: 1 },
});
