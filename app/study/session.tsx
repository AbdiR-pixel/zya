import React, { useCallback, useEffect, useRef, useState } from 'react';
import { t } from '@/i18n';
import { checkAnswer } from '@/features/study/answer.service';
import { MODE_MOODS } from '@/features/study/study.service';
import { CheckCircle, Lightbulb, SmileyMeh, X } from '@/components/icons';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, EmptyState, HardShadow, IconButton, Input, Surface, Txt, confirmDestructive } from '@/components/kit';
import { useAccount } from '@/features/account/useAccount';
import { fontFamilies } from '@/constants/typography';
import { ExplanationPanel } from '@/components/study/ExplanationPanel';
import { FeedbackBar } from '@/components/study/FeedbackBar';
import { ProblemSteps } from '@/components/study/ProblemSteps';
import { QuizOption } from '@/components/study/QuizOption';
import { Bi } from '@/components/content/Bilingual';
import { Rich } from '@/components/content/Rich';
import { COURSE_PREFIX, courseSubjectId } from '@/features/content/course.mapper';
import { COURSES } from '@/content';
import { QuizScore } from '@/components/study/QuizScore';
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

  const mode = (params.mode as StudyMode) ?? 'quick';
  const isQuiz = mode === 'quiz';
  const isRevise = mode === 'quick';
  const { me } = useAccount();
  const [revealed, setRevealed] = useState(false);
  /** Bonnes réponses / réponses données, pour la pastille du quiz et l'écran de score. */
  const [score, setScore] = useState({ right: 0, done: 0 });
  const [selected, setSelected] = useState<number | null>(null);
  const [written, setWritten] = useState('');
  const [confused, setConfused] = useState(false);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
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
  // Quiz : l'écran de score passe d'abord (maquette ASH), le récap suit.
  useEffect(() => {
    if (session.phase === 'finished' && !isQuiz) goRecap();
  }, [goRecap, isQuiz, session.phase]);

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
    setScore((value) => ({ right: value.right + (correct ? 1 : 0), done: value.done + 1 }));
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

  // Carte glissée : la note est donnée, on passe tout de suite à la suivante.
  const swipe = async (knew: boolean) => {
    if (!session.card || session.phase !== 'question') return;
    await answer(checkAnswer(session.card, { kind: 'self', knew }));
    await next();
  };

  const card = session.card;
  // Chaque mode a sa couleur d'humeur (maquette ASH) ; le sur-titre de la carte nomme le chapitre.
  const modeMood = colors.mood[MODE_MOODS[mode] ?? 'lilac'];
  const short = COURSES.find((item) => courseSubjectId(item.id) === params.subjectId)?.short ?? subject?.name ?? '';
  const topic = card
    ? (documents.find((d) => d.id === card.documentId)?.title ?? subject?.name)
    : undefined;

  return (
    <View style={[styles.root, { backgroundColor: session.phase === 'finished' && isQuiz ? colors.mood.moss.fill : modeMood.fill, paddingTop: insets.top + spacing.xs }]}>
      {session.phase === 'finished' && isQuiz ? null : isQuiz ? (
        <View style={styles.header}>
          <IconButton icon={X} label="Arrêter la session" onPress={quit} />
          <Txt raw style={[styles.quizCount, { color: colors.ink }]}>
            {t('Question {0} sur {1}', Math.min(session.index + 1, Math.max(session.total, 1)), session.total)}
          </Txt>
          <View
            style={[styles.scorePill, { backgroundColor: colors.raised, borderColor: colors.ink }]}
            accessibilityLabel={t('{0} bonnes réponses sur {1}', score.right, score.done)}
          >
            <Txt raw style={[styles.scorePillLabel, { color: colors.ink }]}>{`${score.right}/${score.done}`}</Txt>
          </View>
        </View>
      ) : (
        <View style={styles.header}>
          {isRevise ? (
            <HardShadow accessibilityRole="button" accessibilityLabel={t('Arrêter la session')} onPress={quit} offset={0} radius={14} hitSlop={4} style={styles.flatClose}>
              <X size={20} color={colors.ink} />
            </HardShadow>
          ) : (
            <IconButton icon={X} label="Arrêter la session" onPress={quit} />
          )}
          <View style={styles.progress}>
            <SessionProgress
              current={session.index + (session.phase === 'feedback' ? 1 : 0)}
              total={session.total}
              subjectName={subject?.name ?? 'Révision'}
              fill={isRevise ? colors.primary : undefined}
            />
          </View>
        </View>
      )}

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
          <ScrollView ref={scroll} contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {card.type === 'mcq' || card.type === 'true_false' ? (
            <View style={styles.quiz}>
              <Bi text={card.question} style={styles.quizQuestion} />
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
              chapter={topic ? chapterShort(topic) : undefined}
              onRevealNext={
                session.phase === 'question'
                  ? () => {
                      const total = card.steps?.length ?? 0;
                      if (stepsShown < total) setStepsShown(stepsShown + 1);
                      else setRevealed(true);
                    }
                  : undefined
              }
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
              onSwipe={session.phase === 'question' && card.type === 'flashcard' ? (knew) => void swipe(knew) : undefined}
              compact={confused}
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

      {session.phase === 'finished' && isQuiz && session.result ? (
        <QuizScore
          right={session.result.session.correctAnswers}
          total={session.result.session.cardsReviewed}
          firstName={me?.user.name?.trim().split(/\s+/)[0] || undefined}
          courseName={short}
          onRetry={() => {
            const result = session.result;
            if (!result) return;
            const missed = result.session.cardsReviewed - result.session.correctAnswers;
            router.replace(
              `/study/session?subjectId=${params.subjectId}&mode=quick&size=${Math.max(missed, 1)}&retryOf=${result.session.id}`,
            );
          }}
          onRecap={goRecap}
          onCourse={() => router.replace(`/subject/${params.subjectId}`)}
        />
      ) : null}

      {card && (session.phase === 'question' || session.phase === 'feedback') ? (
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.sm }]}>
          {!confused && card.type !== 'problem' && (session.phase === 'feedback' || revealed) ? (
            <Button
              label="Je n’ai pas compris"
              variant="secondary"
              icon={Lightbulb}
              iconColor={colors.warningStrong}
              accessibilityHint="Affiche une explication plus simple"
              onPress={() => {
                // La carte rétrécit et la page revient en haut : la question reste visible.
                setConfused(true);
                scroll.current?.scrollTo({ y: 0, animated: !reduceMotion });
              }}
            />
          ) : null}
          {session.phase === 'feedback' ? (
            isQuiz ? (
              <HardShadow accessibilityRole="button" accessibilityLabel={t('Question suivante')} onPress={next} offset={4} radius={20} style={styles.nextButton}>
                <Txt raw style={[styles.nextLabel, { color: colors.ink }]}>
                  {t('Question suivante')}
                </Txt>
              </HardShadow>
            ) : (
              <Button label="Continuer" onPress={next} />
            )
          ) : card.type === 'mcq' || card.type === 'true_false' ? (
            <Txt variant="meta" center>
              Choisis une réponse
            </Txt>
          ) : card.type === 'flashcard' && !reduceMotion ? null : revealed && card.type === 'problem' ? (
            <View style={styles.selfCheck}>
              <HardShadow
                accessibilityRole="button"
                accessibilityLabel={t('À revoir')}
                onPress={() => answer(checkAnswer(card, { kind: 'self', knew: false }))}
                offset={4}
                radius={20}
                color={colors.mood.coral.soft}
                style={styles.gradeButton}
              >
                <Txt raw style={[styles.nextLabel, { color: colors.mood.coral.strong }]}>
                  {t('À revoir')}
                </Txt>
              </HardShadow>
              <HardShadow
                accessibilityRole="button"
                accessibilityLabel={t('J’ai réussi')}
                onPress={() => answer(checkAnswer(card, { kind: 'self', knew: true }))}
                offset={4}
                radius={20}
                color={colors.mood.moss.strong}
                style={styles.gradeButton}
              >
                <Txt raw style={[styles.nextLabel, { color: '#FFFFFF' }]}>
                  {t('J’ai réussi')}
                </Txt>
              </HardShadow>
            </View>
          ) : revealed ? (
            // Fiche à glisser : pas de boutons (sauf mouvement réduit, où l'on ne lance pas la carte).
            <View style={styles.selfCheck}>
              <View style={styles.half}>
                <Button label="À revoir" variant="warning" onPress={() => answer(checkAnswer(card, { kind: 'self', knew: false }))} />
              </View>
              <View style={styles.half}>
                <Button label="Je savais" variant="success" onPress={() => answer(checkAnswer(card, { kind: 'self', knew: true }))} />
              </View>
            </View>
          ) : card.type === 'problem' ? (
            // Les étapes se dévoilent dans la liste ; ici, un raccourci vers la réponse.
            <Button
              label="Voir la réponse finale"
              variant="ghost"
              onPress={() => {
                haptics.select();
                setRevealed(true);
              }}
            />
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

/** « Ch. 5 · Théorème de Thévenin » → « Ch. 5 ». */
function chapterShort(title: string): string {
  const cut = title.indexOf(' · ');
  return cut > 0 && cut <= 8 ? title.slice(0, cut) : title;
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
  flatClose: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  quizCount: { flex: 1, fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 20 },
  scorePill: { borderRadius: 12, borderWidth: 2, paddingVertical: 6, paddingHorizontal: 10 },
  scorePillLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 13, lineHeight: 17 },
  quizQuestion: { fontFamily: fontFamilies.display, fontSize: 26, lineHeight: 30, letterSpacing: -0.5 },
  gradeButton: { flex: 1, height: 54, alignItems: 'center', justifyContent: 'center' },
  nextButton: { height: 54, alignItems: 'center', justifyContent: 'center' },
  nextLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 19 },
});
