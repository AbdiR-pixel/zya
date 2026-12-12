import { t } from '@/i18n';
import React, { useCallback, useEffect, useState } from 'react';
import { Check } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, Input, PressableScale, Screen, Surface, Txt, useToast, Segmented } from '@/components/kit';
import { radius, spacing } from '@/constants/spacing';
import { cardsRepository } from '@/db/cards.repository';
import { cardsService } from '@/features/content/cards.service';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import type { Card, Difficulty } from '@/types';

const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: 'Facile' },
  { value: 'medium', label: 'Moyenne' },
  { value: 'hard', label: 'Difficile' },
];

const LETTERS = ['A', 'B', 'C', 'D'];

/**
 * Création / édition manuelle d'une carte (§14).
 * Chaque champ garde son état local ici ; la validation et l'écriture passent
 * par `cardsService` (§34).
 */
export default function ManualCardScreen() {
  const { subjectId, cardId } = useLocalSearchParams<{ subjectId: string; cardId?: string }>();
  const router = useRouter();
  const toast = useToast();
  const { colors } = useTheme();

  const [mode, setMode] = useState<'flashcard' | 'mcq'>('flashcard');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [choices, setChoices] = useState(['', '', '', '']);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [existing, setExisting] = useState<Card | null>(null);
  const [error, setError] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!cardId) return;
    let alive = true;
    void cardsRepository.find(cardId).then((card) => {
      if (!alive || !card) return;
      setExisting(card);
      setMode(card.type === 'mcq' ? 'mcq' : 'flashcard');
      setQuestion(card.question);
      setAnswer(card.answer);
      setChoices(card.choices ?? ['', '', '', '']);
      setCorrectIndex(card.correctIndex ?? 0);
      setExplanation(card.explanation ?? '');
      setDifficulty(card.difficulty);
    });
    return () => {
      alive = false;
    };
  }, [cardId]);

  const setChoice = useCallback((index: number, value: string) => {
    setChoices((current) => current.map((choice, i) => (i === index ? value : choice)));
  }, []);

  const submit = useCallback(async () => {
    if (!subjectId) return;
    setSaving(true);
    setError(undefined);

    const result = existing
      ? await cardsService.update({
          ...existing,
          type: mode,
          question,
          answer: mode === 'mcq' ? (choices[correctIndex] ?? '') : answer,
          choices: mode === 'mcq' ? choices : undefined,
          correctIndex: mode === 'mcq' ? correctIndex : undefined,
          explanation: explanation || undefined,
          difficulty,
        })
      : mode === 'mcq'
        ? await cardsService.createMcq({
            subjectId,
            question,
            answer: choices[correctIndex] ?? '',
            choices,
            correctIndex,
            explanation,
            difficulty,
          })
        : await cardsService.createFlashcard({ subjectId, question, answer, difficulty });

    setSaving(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    haptics.success();
    toast.show(existing ? 'Carte enregistrée.' : 'Carte ajoutée.', 'success');
    router.back();
  }, [answer, choices, correctIndex, difficulty, existing, explanation, mode, question, router, subjectId, toast]);

  return (
    <Screen
      title={existing ? 'Modifier la carte' : 'Créer une carte'}
      onBack={() => router.back()}
      footer={<Button label={existing ? 'Enregistrer' : 'Ajouter'} onPress={submit} loading={saving} />}
    >
      <Segmented
        options={[
          { value: 'flashcard', label: 'Fiche' },
          { value: 'mcq', label: 'QCM' },
        ]}
        value={mode}
        onChange={setMode}
      />

      <Input
        label="Question"
        value={question}
        onChangeText={setQuestion}
        placeholder="Qu’est-ce qu’une dérivée ?"
        multiline
        multilineHeight={90}
        error={error}
      />

      {mode === 'flashcard' ? (
        <Input
          label="Réponse"
          value={answer}
          onChangeText={setAnswer}
          placeholder="La limite du taux d’accroissement…"
          multiline
          multilineHeight={120}
        />
      ) : (
        <View style={styles.block}>
          {choices.map((choice, index) => (
            <View key={LETTERS[index]} style={styles.choiceRow}>
              <PressableScale
                accessibilityRole="radio"
                accessibilityState={{ selected: correctIndex === index }}
                accessibilityLabel={t('Proposition {0} : bonne réponse', LETTERS[index])}
                onPress={() => setCorrectIndex(index)}
                scaleTo={0.9}
                style={[
                  styles.letter,
                  {
                    borderColor: correctIndex === index ? colors.primary : colors.hairline,
                    backgroundColor: correctIndex === index ? colors.primarySoft : colors.surface,
                  },
                ]}
              >
                {correctIndex === index ? (
                  <Check size={20} color={colors.ink} weight="bold" />
                ) : (
                  <Txt variant="eyebrow" tone="muted">
                    {LETTERS[index]}
                  </Txt>
                )}
              </PressableScale>
              <View style={styles.choiceInput}>
                <Input
                  label={`Proposition ${LETTERS[index]}`}
                  value={choice}
                  onChangeText={(value) => setChoice(index, value)}
                  placeholder="…"
                />
              </View>
            </View>
          ))}
          <Txt variant="caption" tone="muted">
            Touche la pastille pour désigner la bonne réponse.
          </Txt>
          <Input
            label="Explication (facultatif)"
            value={explanation}
            onChangeText={setExplanation}
            placeholder="Pourquoi cette réponse est la bonne"
            multiline
            multilineHeight={80}
          />
        </View>
      )}

      <View style={styles.block}>
        <Txt variant="eyebrow" tone="muted">
          Difficulté
        </Txt>
        <Segmented options={DIFFICULTIES} value={difficulty} onChange={setDifficulty} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  block: { gap: spacing.sm },
  segment: { flexDirection: 'row', gap: spacing.xxs, padding: spacing.xxs },
  segmentItem: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 44, borderRadius: radius.md },
  choiceRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.xs },
  choiceInput: { flex: 1 },
  letter: {
    width: 44,
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
