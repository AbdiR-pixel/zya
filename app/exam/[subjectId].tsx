import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bi } from '@/components/content/Bilingual';
import { Rich } from '@/components/content/Rich';
import { Bloub } from '@/components/brand/Bloub';
import { CheckCircle, X, XCircle } from '@/components/icons';
import { Button, EmptyState, HardShadow, IconButton, Txt } from '@/components/kit';
import { hasDetail } from '@/content/details';
import { FeedbackBar } from '@/components/study/FeedbackBar';
import { QuizOption } from '@/components/study/QuizOption';
import { fontFamilies } from '@/constants/typography';
import { COURSES } from '@/content';
import { courseSubjectId } from '@/features/content/course.mapper';
import { EXAM_MIN, localExamProvider, type ExamQuestion } from '@/features/exam/exam.generator';
import { examMood } from '@/features/study/mood';
import { useSubject } from '@/hooks/useSubject';
import { t, tp } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';

const LETTERS = ['A', 'B', 'C', 'D'];

type Phase = 'setup' | 'question' | 'result';

/**
 * Examen blanc (maquette ASH, fond framboise) : jusqu'à dix questions tirées uniquement des cartes
 * du cours, une réponse à la fois avec la correction tout de suite, puis le bilan question par question.
 */
export default function ExamScreen() {
  const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { subject, cards, state } = useSubject(subjectId);

  const [phase, setPhase] = useState<Phase>('setup');
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [index, setIndex] = useState(0);

  // Taille de l'examen pour ce cours (même calcul que celui qui cache la ligne « Examen blanc »).
  const available = useMemo(() => localExamProvider.generate({ cards, seed: 1 }).length, [cards]);
  const score = questions.filter((question, i) => answers[i] === question.correctIndex).length;
  const answered = answers.filter((value) => value !== null).length;
  const short = COURSES.find((course) => courseSubjectId(course.id) === subjectId)?.short ?? subject?.name ?? '';
  const berry = colors.mood.berry;

  const start = () => {
    const generated = localExamProvider.generate({ cards, seed: Date.now() % 2147483647 });
    setQuestions(generated);
    setAnswers(generated.map(() => null));
    setIndex(0);
    setPhase('question');
  };

  const choose = (choice: number) => {
    const question = questions[index];
    if (!question || answers[index] !== null) return;
    if (choice === question.correctIndex) haptics.success();
    else haptics.warning();
    setAnswers((current) => current.map((value, q) => (q === index ? choice : value)));
  };

  const close = <IconButton icon={X} label="Fermer l’examen" onPress={() => router.back()} />;

  if (phase === 'setup') {
    const enough = available >= EXAM_MIN;
    return (
      <View style={[styles.root, { backgroundColor: berry.fill, paddingTop: insets.top + 8 }]}>
        <View style={styles.header}>{close}</View>
        {state === 'success' && !enough ? (
          <View style={styles.center}>
            <EmptyState icon={XCircle} title="Pas encore d’examen pour ce cours." description="Ce cours n’a pas encore assez de questions pour un examen blanc." />
          </View>
        ) : (
          <>
            <View style={styles.setup}>
              <Bloub size={140} mood="happy" ink />
              <Txt raw accessibilityRole="header" style={[styles.setupTitle, { color: colors.ink }]}>
                {short}
              </Txt>
              <Txt raw style={[styles.setupSub, { color: colors.ink }]}>
                {t('{0} questions de ton cours', available)}
              </Txt>
            </View>
            <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
              <HardShadow
                accessibilityRole="button"
                accessibilityLabel={t('Commencer')}
                accessibilityState={{ disabled: !enough }}
                disabled={!enough}
                onPress={start}
                offset={4}
                radius={20}
                color={colors.raised}
                style={styles.cta}
              >
                <Txt raw style={[styles.ctaLabel, { color: colors.ink }]}>
                  {t('Commencer')}
                </Txt>
              </HardShadow>
            </View>
          </>
        )}
      </View>
    );
  }

  if (phase === 'question') {
    const question = questions[index];
    if (!question) return null;
    const isLast = index === questions.length - 1;
    const chosen = answers[index] ?? null;
    const done = chosen !== null;
    const right = chosen === question.correctIndex;
    return (
      <View style={[styles.root, { backgroundColor: berry.fill, paddingTop: insets.top + 8 }]}>
        <View style={styles.header}>
          {close}
          <Txt raw style={[styles.count, { color: colors.ink }]}>
            {t('Question {0} sur {1}', index + 1, questions.length)}
          </Txt>
          <View
            style={[styles.pill, { backgroundColor: colors.raised, borderColor: colors.ink }]}
            accessibilityLabel={t('{0} bonnes réponses sur {1}', score, answered)}
          >
            <Txt raw style={[styles.pillLabel, { color: colors.ink }]}>{`${score}/${answered}`}</Txt>
          </View>
        </View>
        <ScrollView contentContainerStyle={styles.body}>
          <Bi text={question.prompt} style={[styles.question, { color: colors.ink }]} />
          <View style={styles.options}>
            {question.choices.map((choice, i) => (
              <QuizOption
                key={`${question.id}-${i}`}
                letter={LETTERS[i] ?? '?'}
                label={choice}
                state={!done ? 'idle' : i === question.correctIndex ? 'correct' : i === chosen ? 'incorrect' : 'idle'}
                disabled={done}
                onPress={() => choose(i)}
              />
            ))}
          </View>
          {done ? (
            <FeedbackBar
              correct={right}
              message={question.explanation}
              expectedAnswer={right ? undefined : question.choices[question.correctIndex]}
            />
          ) : null}
          {done && hasDetail(question.cardId) ? (
            // La fiche de la carte d'où vient la question ; l'examen reste où il en est au retour.
            <View style={styles.openRow}>
              <Button label="Lire la fiche" size="md" variant="secondary" fullWidth={false} onPress={() => router.push(`/notion/${question.cardId}`)} />
            </View>
          ) : null}
        </ScrollView>
        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          {done ? (
            <HardShadow
              accessibilityRole="button"
              accessibilityLabel={isLast ? t('Voir la correction') : t('Question suivante')}
              onPress={() => (isLast ? setPhase('result') : setIndex(index + 1))}
              offset={4}
              radius={20}
              color={colors.raised}
              style={styles.cta}
            >
              <Txt raw style={[styles.ctaLabel, { color: colors.ink }]}>
                {isLast ? t('Voir la correction') : t('Question suivante')}
              </Txt>
            </HardShadow>
          ) : (
            <Txt variant="meta" center>
              Choisis une réponse
            </Txt>
          )}
        </View>
      </View>
    );
  }

  const ratio = questions.length > 0 ? score / questions.length : 0;
  const verdict = ratio >= 0.8 ? 'Très bien' : ratio >= 0.5 ? 'Presque' : 'À retravailler';
  const wrong = questions.length - score;

  return (
    <View style={[styles.root, { backgroundColor: berry.fill, paddingTop: insets.top + 8 }]}>
      <View style={styles.header}>
        {close}
        <Txt raw accessibilityRole="header" style={[styles.count, { color: colors.ink }]}>
          {t('Ta correction')}
        </Txt>
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        <HardShadow
          offset={5}
          radius={24}
          accessible
          accessibilityLabel={t('{0} bonnes réponses sur {1}. {2}.', score, questions.length, t(verdict))}
          style={styles.summary}
        >
          <View style={styles.flex}>
            <Txt raw style={[styles.score, { color: colors.ink }]}>{`${score}/${questions.length}`}</Txt>
            <Txt raw style={[styles.ctaLabel, { color: colors.ink }]}>
              {t(verdict)}
            </Txt>
            <View style={styles.counts}>
              <View style={styles.countRow}>
                <CheckCircle size={18} color={colors.mood.moss.strong} weight="fill" />
                <Txt variant="bodySm">{tp(score, '{0} correcte', '{0} correctes')}</Txt>
              </View>
              <View style={styles.countRow}>
                <XCircle size={18} color={colors.mood.coral.strong} weight="fill" />
                <Txt variant="bodySm">{t('{0} à revoir', wrong)}</Txt>
              </View>
            </View>
          </View>
          <Bloub size={72} mood={examMood(ratio)} ink />
        </HardShadow>
        {questions.map((question, i) => {
          const given = answers[i] ?? null;
          const correct = given === question.correctIndex;
          const tone = correct ? colors.mood.moss : colors.mood.coral;
          const Icon = correct ? CheckCircle : XCircle;
          return (
            <HardShadow key={question.id} offset={5} radius={24} style={styles.correction}>
              <View style={styles.badgeRow}>
                <View style={[styles.badge, { backgroundColor: tone.soft }]}>
                  <Icon size={16} color={tone.strong} weight="fill" />
                  <Txt raw style={[styles.badgeLabel, { color: tone.strong }]}>
                    {correct ? t('CORRECT') : given === null ? t('SANS RÉPONSE') : t('INCORRECT')}
                  </Txt>
                </View>
                <Txt variant="caption" tone="muted">
                  {t('Question {0}', i + 1)}
                </Txt>
              </View>
              <Bi variant="bodyStrong" text={question.prompt} />
              {!correct && given !== null ? (
                <Rich variant="bodySm" style={{ color: colors.mood.coral.strong }} text={t('Ta réponse : {0}. {1}', LETTERS[given], question.choices[given])} />
              ) : null}
              <Rich variant="bodySm" style={{ color: colors.mood.moss.strong }} text={t('Bonne réponse : {0}. {1}', LETTERS[question.correctIndex], question.choices[question.correctIndex])} />
              <Rich variant="bodySm" tone="muted" text={question.explanation} />
            </HardShadow>
          );
        })}
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <HardShadow accessibilityRole="button" accessibilityLabel={t('Refaire un examen')} onPress={() => setPhase('setup')} offset={4} radius={20} color={colors.raised} style={styles.cta}>
          <Txt raw style={[styles.ctaLabel, { color: colors.ink }]}>
            {t('Refaire un examen')}
          </Txt>
        </HardShadow>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  openRow: { flexDirection: 'row' },
  root: { flex: 1 },
  flex: { flex: 1, gap: 4 },
  center: { flex: 1, justifyContent: 'center', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, minHeight: 44 },
  count: { flex: 1, fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 20 },
  pill: { borderRadius: 12, borderWidth: 2, paddingVertical: 6, paddingHorizontal: 10 },
  pillLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 13, lineHeight: 17 },
  body: { padding: 20, gap: 16 },
  question: { fontFamily: fontFamilies.display, fontSize: 26, lineHeight: 30, letterSpacing: -0.5 },
  options: { gap: 10 },
  footer: { paddingHorizontal: 20, paddingTop: 8 },
  cta: { height: 54, alignItems: 'center', justifyContent: 'center' },
  ctaLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 19 },
  setup: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: 24 },
  setupTitle: { fontFamily: fontFamilies.display, fontSize: 34, lineHeight: 38, letterSpacing: -0.5, textAlign: 'center' },
  setupSub: { fontFamily: fontFamilies.bodyBold, fontSize: 16, lineHeight: 22, textAlign: 'center' },
  summary: { flexDirection: 'row', alignItems: 'center', padding: 18, gap: 12 },
  score: { fontFamily: fontFamilies.display, fontSize: 44, lineHeight: 48 },
  counts: { flexDirection: 'row', gap: 16, marginTop: 4 },
  countRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  correction: { padding: 16, gap: 8 },
  badgeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4 },
  badgeLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 11, lineHeight: 14, letterSpacing: 0.6 },
});
