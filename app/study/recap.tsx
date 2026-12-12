import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bloub } from '@/components/brand/Bloub';
import { XCircle } from '@/components/icons';
import { Button, PressableScale, Surface, Txt } from '@/components/kit';
import { BadgeTile } from '@/components/progress/BadgeTile';
import { badgeById } from '@/constants/badges';
import { radius, spacing } from '@/constants/spacing';
import { cardsRepository } from '@/db/cards.repository';
import { sessionSuggestions, type Suggestion } from '@/features/progress/activity';
import { recapMood } from '@/features/study/mood';
import { t, tp } from '@/i18n';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import type { Card } from '@/types';

/**
 * Récapitulatif (§27) : le score, ce qu'il faut revoir avec la bonne réponse,
 * et un bouton pour rejouer seulement les cartes ratées.
 */
export default function RecapScreen() {
  const params = useLocalSearchParams<{
    subjectId?: string;
    points?: string;
    correct?: string;
    total?: string;
    streak?: string;
    badges?: string;
    sessionId?: string;
    streakUp?: string;
  }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, reduceMotion } = useTheme();
  const [missed, setMissed] = useState<Card[]>([]);

  const points = Number(params.points ?? 0);
  const correct = Number(params.correct ?? 0);
  const total = Number(params.total ?? 0);
  const streak = Number(params.streak ?? 0);
  const streakUp = params.streakUp === '1';
  const newBadges = (params.badges ?? '').split(',').filter(Boolean);

  useEffect(() => {
    haptics.success();
  }, []);

  useEffect(() => {
    if (!params.sessionId) return;
    let alive = true;
    cardsRepository
      .missedInSession(params.sessionId)
      .then((cards) => {
        if (alive) setMissed(cards);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [params.sessionId]);

  const ratio = total === 0 ? 0 : correct / total;
  const mood = recapMood(ratio, streakUp, newBadges.length);
  const headline = streakUp
    ? tp(streak, 'Série de {0} jour !', 'Série de {0} jours !')
    : ratio >= 0.8
      ? t('Bravo, tu maîtrises.')
      : ratio >= 0.5
        ? t('Tu avances bien.')
        : t('C’est en se trompant qu’on retient.');

  const open = (target: Suggestion['target']) => {
    const id = params.subjectId;
    if (target === 'review') router.replace(`/study/setup?subjectId=${id}`);
    else if (target === 'exam') router.replace(`/exam/${id}`);
    else router.replace(`/content/add?subjectId=${id}`);
  };

  const retry = () =>
    router.replace(
      `/study/session?subjectId=${params.subjectId}&mode=quick&size=${Math.max(missed.length, 1)}&retryOf=${params.sessionId}`,
    );

  return (
    <View
      style={[
        styles.root,
        { backgroundColor: colors.canvas, paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.md },
      ]}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={reduceMotion ? undefined : FadeInDown.duration(200)} style={styles.content}>
          <View style={styles.hero}>
            <Bloub size={120} mood={mood} />
            <Txt variant="largeTitle" center accessibilityRole="header">
              {t('Session terminée')}
            </Txt>
            <Txt variant="bodyStrong" tone="secondary" center>
              {headline}
            </Txt>
          </View>

          <Surface style={styles.stats}>
            <View style={styles.statRow}>
              <Txt variant="body" tone="muted">
                {t('XP gagnés')}
              </Txt>
              <Txt variant="sectionTitle" tone="primary">
                +{points}
              </Txt>
            </View>
            <View style={styles.statRow}>
              <Txt variant="body" tone="muted">
                {t('Bonnes réponses')}
              </Txt>
              <Txt variant="cardTitle" tone={ratio >= 0.8 ? 'success' : ratio < 0.5 ? 'danger' : 'warning'}>
                {correct} / {total}
              </Txt>
            </View>
            <View style={styles.statRow}>
              <Txt variant="body" tone="muted">
                {t('Série')}
              </Txt>
              <Txt variant="cardTitle">{tp(streak, '{0} jour', '{0} jours')}</Txt>
            </View>
          </Surface>

          {newBadges.length > 0 ? (
            <View style={styles.block}>
              <Txt variant="eyebrow" tone="muted">
                {t('NOUVEAU BADGE')}
              </Txt>
              <View style={styles.badgeRow}>
                {newBadges.map((id) => {
                  const badge = badgeById(id);
                  return badge ? <BadgeTile key={id} badge={badge} earned celebrate /> : null;
                })}
              </View>
            </View>
          ) : null}

          {missed.length > 0 ? (
            <View style={styles.block}>
              <Txt variant="cardTitle" accessibilityRole="header">
                {tp(missed.length, '{0} carte à revoir', '{0} cartes à revoir')}
              </Txt>
              {missed.map((card) => (
                <Surface key={card.id} style={[styles.missed, { borderLeftColor: colors.dangerStrong }]}>
                  <View style={styles.missedHead}>
                    <XCircle size={18} color={colors.dangerStrong} weight="fill" />
                    <Txt variant="bodyStrong" style={styles.flex} raw>
                      {card.question}
                    </Txt>
                  </View>
                  <Txt variant="bodySm" tone="success">
                    {t('Bonne réponse : {0}', card.answer)}
                  </Txt>
                </Surface>
              ))}
              <Button
                label={tp(missed.length, 'Revoir cette carte', 'Revoir ces {0} cartes')}
                variant="warning"
                onPress={retry}
              />
            </View>
          ) : total > 0 ? (
            <Surface style={[styles.allGood, { backgroundColor: colors.successSoft }]}>
              <Txt variant="bodyStrong" tone="success">
                {t('Aucune erreur : rien à revoir.')}
              </Txt>
            </Surface>
          ) : null}

          <View style={styles.block}>
            <Txt variant="cardTitle" accessibilityRole="header">
              {t('Et maintenant ?')}
            </Txt>
            {sessionSuggestions(ratio).map((suggestion) => (
              <PressableScale
                key={suggestion.target}
                accessibilityRole="button"
                accessibilityLabel={`${t(suggestion.title)}. ${t(suggestion.detail)}`}
                onPress={() => open(suggestion.target)}
                scaleTo={0.985}
              >
                <Surface style={styles.suggestion}>
                  <Txt variant="bodyStrong">{t(suggestion.title)}</Txt>
                  <Txt variant="caption" tone="muted">
                    {t(suggestion.detail)}
                  </Txt>
                </Surface>
              </PressableScale>
            ))}
          </View>
        </Animated.View>
      </ScrollView>

      <View style={styles.actions}>
        <Button label={t('Retour à l’accueil')} onPress={() => router.replace('/')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: spacing.md, justifyContent: 'space-between' },
  scroll: { flexGrow: 1, paddingBottom: spacing.md },
  content: { gap: spacing.lg },
  hero: { alignItems: 'center', gap: spacing.xs },
  suggestion: { gap: spacing.xxs },
  stats: { gap: spacing.sm },
  statRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  block: { gap: spacing.xs },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  missed: { gap: spacing.xxs, borderLeftWidth: 4, borderRadius: radius.lg },
  missedHead: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.xs },
  flex: { flex: 1 },
  allGood: { borderRadius: radius.lg, padding: spacing.md },
  actions: { gap: spacing.xs },
});
