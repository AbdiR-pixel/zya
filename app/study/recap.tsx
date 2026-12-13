import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bloub } from '@/components/brand/Bloub';
import { CaretRight, Fire, XCircle } from '@/components/icons';
import { Button, Txt } from '@/components/kit';
import { HardShadow, SHADOW } from '@/components/kit/HardShadow';
import { Rich } from '@/components/content/Rich';
import { BadgeTile } from '@/components/progress/BadgeTile';
import { badgeById } from '@/constants/badges';
import { spacing } from '@/constants/spacing';
import { cardsRepository } from '@/db/cards.repository';
import { backupIfDue } from '@/features/account/backup.service';
import { useAccount } from '@/features/account/useAccount';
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

  const { signedIn } = useAccount();

  useEffect(() => {
    haptics.success();
  }, []);

  // Compte connecté : sauvegarde automatique après la session (au plus toutes les 10 minutes).
  useEffect(() => {
    if (signedIn) void backupIfDue().catch(() => undefined);
  }, [signedIn]);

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
        { backgroundColor: colors.mood.sky.fill, paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.md },
      ]}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={reduceMotion ? undefined : FadeInDown.duration(200)} style={styles.content}>
          {/* Moment de série (maquette ASH « Streak moment · sky ») : bloc flamme, grand chiffre, trois puces. */}
          <View style={styles.hero}>
            <View style={styles.flameRow}>
              <HardShadow offset={SHADOW.big} radius={48} color={colors.mood.sun.fill} haptic={false} style={styles.flame}>
                <Fire size={72} color={colors.ink} weight="fill" />
              </HardShadow>
              <View style={styles.bloub}>
                <Bloub size={72} mood={mood} />
              </View>
            </View>
            <Txt variant="statValue" center raw style={styles.bigNumber} accessibilityRole="header">
              {String(streak)}
            </Txt>
            <Txt variant="deckTitle" center>
              {tp(streak, 'jour d’affilée !', 'jours d’affilée !')}
            </Txt>
            <Txt variant="bodyStrong" center>
              {headline}
            </Txt>
          </View>

          <View style={styles.chips} accessible accessibilityLabel={t('{0} cartes, {1} je savais, {2} XP', total, correct, points)}>
            <RecapChip color={colors.raised} value={String(total)} label={t('cartes')} />
            <RecapChip color={colors.mood.moss.fill} value={`${correct}`} label={t('je savais')} />
            <RecapChip color={colors.mood.lilac.fill} value={`+${points}`} label={t('XP')} />
          </View>

          {newBadges.length > 0 ? (
            <HardShadow offset={SHADOW.regular} radius={24} color={colors.raised} haptic={false} style={styles.block}>
              <Txt variant="eyebrow">{t('Nouveau badge')}</Txt>
              <View style={styles.badgeRow}>
                {newBadges.map((id) => {
                  const badge = badgeById(id);
                  return badge ? <BadgeTile key={id} badge={badge} earned celebrate /> : null;
                })}
              </View>
            </HardShadow>
          ) : null}

          {missed.length > 0 ? (
            <HardShadow offset={SHADOW.regular} radius={24} color={colors.raised} haptic={false} style={styles.block}>
              <Txt variant="name" accessibilityRole="header">
                {tp(missed.length, '{0} carte à revoir', '{0} cartes à revoir')}
              </Txt>
              {missed.map((card) => (
                <View key={card.id} style={[styles.missed, { backgroundColor: colors.mood.coral.soft, borderColor: colors.ink }]}>
                  <View style={styles.missedHead}>
                    <XCircle size={18} color={colors.ink} weight="fill" />
                    <Rich variant="bodyStrong" style={styles.flex} text={card.question} />
                  </View>
                  <Rich variant="bodySm" text={t('Bonne réponse : {0}', card.answer)} />
                </View>
              ))}
              <Button
                label={tp(missed.length, 'Revoir cette carte', 'Revoir ces {0} cartes')}
                variant="warning"
                onPress={retry}
              />
            </HardShadow>
          ) : total > 0 ? (
            <HardShadow offset={SHADOW.regular} radius={24} color={colors.mood.moss.soft} haptic={false} style={styles.block}>
              <Txt variant="bodyStrong">{t('Aucune erreur : rien à revoir.')}</Txt>
            </HardShadow>
          ) : null}

          <View style={styles.next}>
            <Txt variant="section" accessibilityRole="header">
              {t('Et maintenant ?')}
            </Txt>
            {sessionSuggestions(ratio).map((suggestion) => (
              <HardShadow
                key={suggestion.target}
                accessibilityRole="button"
                accessibilityLabel={`${t(suggestion.title)}. ${t(suggestion.detail)}`}
                onPress={() => open(suggestion.target)}
                offset={SHADOW.regular}
                radius={18}
                color={colors.raised}
                style={styles.suggestion}
              >
                <View style={styles.flex}>
                  <Txt variant="bodyStrong">{t(suggestion.title)}</Txt>
                  <Txt variant="caption" tone="muted">
                    {t(suggestion.detail)}
                  </Txt>
                </View>
                <CaretRight size={18} color={colors.ink} weight="bold" />
              </HardShadow>
            ))}
          </View>
        </Animated.View>
      </ScrollView>

      <View style={styles.actions}>
        <Button label={t('Continuer')} variant="sun" onPress={() => router.replace('/')} />
      </View>
    </View>
  );
}

function RecapChip({ color, value, label }: { color: string; value: string; label: string }) {
  return (
    <HardShadow offset={SHADOW.regular} radius={18} color={color} haptic={false} style={styles.chip}>
      <Txt variant="name" raw>
        {value}
      </Txt>
      <Txt variant="meta" raw>
        {label}
      </Txt>
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: spacing.md, justifyContent: 'space-between' },
  scroll: { flexGrow: 1, paddingBottom: spacing.md },
  content: { gap: spacing.lg },
  hero: { alignItems: 'center', gap: spacing.xxs },
  flameRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: spacing.sm },
  flame: { width: 150, height: 150, alignItems: 'center', justifyContent: 'center' },
  bloub: { marginLeft: -spacing.md, marginBottom: -spacing.xs },
  bigNumber: { fontSize: 72, lineHeight: 80 },
  chips: { flexDirection: 'row', gap: spacing.xs },
  chip: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, gap: 2 },
  block: { gap: spacing.xs, padding: spacing.md },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  missed: { gap: spacing.xxs, borderWidth: 2, borderRadius: 14, padding: spacing.sm },
  missedHead: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.xs },
  next: { gap: spacing.xs },
  suggestion: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md },
  flex: { flex: 1 },
  actions: { gap: spacing.xs },
});
