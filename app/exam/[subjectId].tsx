import { Rich } from '@/components/content/Rich';
import { COURSE_PREFIX } from '@/features/content/course.mapper';
import { hasMarkup } from '@/features/content/rich';
import type { Card } from '@/types';
import { t, tp } from '@/i18n';
import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, PressableScale, ProgressBar, Screen, Surface, Txt } from '@/components/kit';
import { QuizOption } from '@/components/study/QuizOption';
import { radius, spacing } from '@/constants/spacing';
import { EXAM_LEVELS, localExamProvider, type ExamLevel, type ExamQuestion } from '@/features/exam/exam.generator';
import { useSubject } from '@/hooks/useSubject';
import { CheckCircle, XCircle } from '@/components/icons';
import { Bloub } from '@/components/brand/Bloub';
import { examMood } from '@/features/study/mood';
import { useTheme } from '@/theme';

const LETTERS = ['A', 'B', 'C', 'D'];

type Phase = 'setup' | 'question' | 'result';

/** Examen à choix multiples : un niveau, dix questions, la correction expliquée à la fin. */
/**
 * Cours intégrés : les problèmes difficiles et les cartes du fil (longs paragraphes) feraient de mauvais
 * leurres ; l'examen y puise seulement les QCM. Les cartes de l'utilisatrice restent toutes utilisées.
 */
function examCards(cards: Card[]): Card[] {
  return cards.filter((card) => card.type !== 'problem' && !(card.id.startsWith(COURSE_PREFIX) && card.type === 'flashcard'));
}

export default function ExamScreen() {
  const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { cards } = useSubject(subjectId);

  const [phase, setPhase] = useState<Phase>('setup');
  const [level, setLevel] = useState<ExamLevel>('easy');
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [index, setIndex] = useState(0);

  const score = useMemo(
    () => questions.filter((question, i) => answers[i] === question.correctIndex).length,
    [answers, questions],
  );

  const start = () => {
    const generated = localExamProvider.generate({ level, cards: examCards(cards), seed: Date.now() % 2147483647 });
    setQuestions(generated);
    setAnswers(generated.map(() => null));
    setIndex(0);
    setPhase('question');
  };

  if (phase === 'setup') {
    return (
      <Screen
        title="Examen"
        subtitle="10 questions à choix multiples"
        onBack={() => router.back()}
        footer={<Button label="Commencer l’examen" onPress={start} />}
      >
        <View style={styles.list} accessibilityRole="radiogroup">
          {EXAM_LEVELS.map((item) => {
            const selected = item.value === level;
            return (
              <PressableScale
                key={item.value}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`${item.label}. ${item.description}`}
                onPress={() => setLevel(item.value)}
                scaleTo={0.985}
                style={[
                  styles.level,
                  {
                    backgroundColor: selected ? colors.primarySoft : colors.surface,
                    borderColor: selected ? colors.primary : colors.hairline,
                    borderWidth: selected ? 2 : 1,
                  },
                ]}
              >
                <Txt variant="bodyStrong">{item.label}</Txt>
                <Txt variant="caption" tone="muted">
                  {item.description}
                </Txt>
              </PressableScale>
            );
          })}
        </View>
        <Txt variant="caption" tone="muted">
          Questions créées sur ton téléphone, sans IA : des problèmes de calcul, et de la théorie tirée de tes cartes
          quand cette matière en contient au moins quatre.
        </Txt>
      </Screen>
    );
  }

  if (phase === 'question') {
    const question = questions[index];
    if (!question) return null;
    const isLast = index === questions.length - 1;
    const chosen = answers[index] ?? null;
    return (
      <Screen
        title={`Question ${index + 1} / ${questions.length}`}
        onBack={() => setPhase('setup')}
        footer={
          <Button
            label={isLast ? 'Voir la correction' : 'Question suivante'}
            disabled={chosen === null}
            onPress={() => (isLast ? setPhase('result') : setIndex(index + 1))}
          />
        }
      >
        <ProgressBar value={(index + 1) / questions.length} label="Avancement de l’examen" />
        {hasMarkup(question.prompt) ? <Rich variant="study" text={question.prompt} /> : <Txt variant="study">{question.prompt}</Txt>}
        <View style={styles.list}>
          {question.choices.map((choice, i) => (
            <QuizOption
              key={`${question.id}-${i}`}
              letter={LETTERS[i] ?? '?'}
              label={choice}
              state={chosen === i ? 'selected' : 'idle'}
              disabled={false}
              onPress={() => setAnswers((current) => current.map((value, q) => (q === index ? i : value)))}
            />
          ))}
        </View>
      </Screen>
    );
  }

  const ratio = questions.length > 0 ? score / questions.length : 0;
  // Trois paliers lisibles d'un coup d'œil ; le mot accompagne toujours la couleur.
  const verdict =
    ratio >= 0.8
      ? { label: 'Très bien', soft: colors.successSoft, strong: colors.successStrong }
      : ratio >= 0.5
        ? { label: 'Presque', soft: colors.warningSoft, strong: colors.warningStrong }
        : { label: 'À retravailler', soft: colors.dangerSoft, strong: colors.dangerStrong };
  const wrong = questions.length - score;

  return (
    <Screen
      title="Ta correction"
      subtitle="Question par question"
      onBack={() => router.back()}
      footer={<Button label="Refaire un examen" onPress={() => setPhase('setup')} />}
    >
      <View
        accessible
        accessibilityLabel={t('{0} bonnes réponses sur {1}. {2}.', score, questions.length, verdict.label)}
        style={[styles.summary, { backgroundColor: verdict.soft, borderColor: verdict.strong }]}
      >
        <View style={styles.summaryMascot}>
          <Bloub size={72} mood={examMood(ratio)} />
        </View>
        <Txt variant="largeTitle" style={{ color: verdict.strong }}>
          {score} / {questions.length}
        </Txt>
        <Txt variant="bodyStrong" style={{ color: verdict.strong }}>
          {verdict.label}
        </Txt>
        <View style={styles.counts}>
          <View style={styles.count}>
            <CheckCircle size={18} color={colors.successStrong} weight="fill" />
            <Txt variant="bodySm">{tp(score, '{0} correcte', '{0} correctes')}</Txt>
          </View>
          <View style={styles.count}>
            <XCircle size={18} color={colors.dangerStrong} weight="fill" />
            <Txt variant="bodySm">{wrong} à revoir</Txt>
          </View>
        </View>
      </View>
      {questions.map((question, i) => {
        const given = answers[i] ?? null;
        const correct = given === question.correctIndex;
        const tone = correct
          ? { soft: colors.successSoft, strong: colors.successStrong, Icon: CheckCircle }
          : { soft: colors.dangerSoft, strong: colors.dangerStrong, Icon: XCircle };
        return (
          <Surface
            key={question.id}
            style={[styles.correction, { borderLeftWidth: 4, borderLeftColor: tone.strong }]}
          >
            <View style={styles.badgeRow}>
              <View style={[styles.badge, { backgroundColor: tone.soft }]}>
                <tone.Icon size={16} color={tone.strong} weight="fill" />
                <Txt variant="eyebrow" style={{ color: tone.strong }}>
                  {correct ? 'CORRECT' : given === null ? 'SANS RÉPONSE' : 'INCORRECT'}
                </Txt>
              </View>
              <Txt variant="caption" tone="muted">
                Question {i + 1}
              </Txt>
            </View>
            {hasMarkup(question.prompt) ? <Rich variant="bodyStrong" text={question.prompt} /> : <Txt variant="bodyStrong">{question.prompt}</Txt>}
            {!correct && given !== null ? (
              <Rich variant="bodySm" tone="danger" text={t('Ta réponse : {0}. {1}', LETTERS[given], question.choices[given])} />
            ) : null}
            <Rich variant="bodySm" tone="success" text={t('Bonne réponse : {0}. {1}', LETTERS[question.correctIndex], question.choices[question.correctIndex])} />
            {hasMarkup(question.explanation) ? (
              <Rich variant="bodySm" tone="muted" text={question.explanation} />
            ) : (
              <Txt variant="bodySm" tone="muted">
                {question.explanation}
              </Txt>
            )}
          </Surface>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.xs },
  level: { borderRadius: radius.lg, padding: spacing.md, gap: spacing.xxs, minHeight: 56 },
  correction: { gap: spacing.xs },
  summary: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.md, gap: spacing.xxs, alignItems: 'flex-start' },
  counts: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xxs },
  summaryMascot: { position: 'absolute', right: spacing.md, top: spacing.md },
  count: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
  badgeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    borderRadius: radius.full,
    paddingHorizontal: spacing.xs,
    paddingVertical: 4,
  },
});
