import { t } from '@/i18n';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bi } from '@/components/content/Bilingual';
import { Rich } from '@/components/content/Rich';
import { CaretLeft, CaretRight, Cards, X } from '@/components/icons';
import { Button, EmptyState, HardShadow, IconButton, Txt } from '@/components/kit';
import { hasDetail } from '@/content/details';
import { Spinner } from '@/components/ui/spinner';
import { SessionProgress } from '@/components/study/SessionProgress';
import { fontFamilies } from '@/constants/typography';
import { COURSE_PREFIX } from '@/features/content/course.mapper';
import { buildQueue, DEFAULT_SESSION_SIZE } from '@/features/study/study.service';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';
import type { Card } from '@/types';

/**
 * Apprendre (maquette ASH « Learn ») : les cartes une à une sur fond ciel, on les retourne et on
 * avance, sans se noter. Rien n'est enregistré : c'est la lecture, la révision vient après.
 */
export default function LearnScreen() {
  const params = useLocalSearchParams<{ subjectId: string; size?: string; documentId?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, reduceMotion } = useTheme();
  const [cards, setCards] = useState<Card[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const squish = useSharedValue(1);

  useEffect(() => {
    let alive = true;
    const size = Number(params.size) || DEFAULT_SESSION_SIZE;
    buildQueue(params.subjectId, 'flashcards', size, Date.now(), params.documentId || undefined)
      .then((queue) => alive && setCards(queue))
      .catch(() => alive && setCards([]));
    return () => {
      alive = false;
    };
  }, [params.subjectId, params.size, params.documentId]);

  // Retournement : la carte s'écrase puis s'ouvre sur l'autre face ; mouvement réduit : rien ne bouge.
  const cardMotion = useAnimatedStyle(() => ({ transform: [{ scaleX: squish.value }] }));
  const animate = () => {
    if (reduceMotion) return;
    squish.value = 0.2;
    squish.value = withTiming(1, { duration: 180 });
  };

  const close = () => (router.canGoBack() ? router.back() : router.navigate('/'));
  const flip = () => {
    haptics.select();
    setFlipped((value) => !value);
    animate();
  };
  const go = (step: 1 | -1) => {
    if (!cards) return;
    const target = index + step;
    if (target >= cards.length) return close();
    if (target < 0) return;
    haptics.tap();
    setIndex(target);
    setFlipped(false);
    animate();
  };

  const card = cards?.[index];
  const padding = { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 28, paddingLeft: insets.left + 20, paddingRight: insets.right + 20 };
  // Cartes du fil : l'exemple est rangé dans `explanation`.
  const example = card && card.type === 'flashcard' && card.id.startsWith(COURSE_PREFIX) ? card.explanation : undefined;

  return (
    <View style={[styles.root, padding, { backgroundColor: colors.mood.sky.fill }]}>
      <View style={styles.topBar}>
        <IconButton icon={X} label="Fermer" onPress={close} />
        <View style={styles.flex}>
          <SessionProgress current={cards && cards.length > 0 ? index + 1 : 0} total={cards?.length ?? 0} subjectName={t('Apprendre')} />
        </View>
      </View>

      {cards === null ? (
        <View style={styles.center}>
          <Spinner size={24} color={colors.ink} accessibilityLabel={t('Préparation des cartes')} />
        </View>
      ) : !card ? (
        <View style={styles.center}>
          <EmptyState
            icon={Cards}
            title="Aucune carte à apprendre ici."
            description="Ce chapitre n’a pas de fiche. Essaie le quiz ou un autre chapitre."
            actionLabel="Retour"
            onAction={close}
          />
        </View>
      ) : (
        <>
          <Animated.View style={[styles.cardWrap, cardMotion]}>
            <HardShadow
              accessibilityRole="button"
              accessibilityLabel={flipped ? t('Réponse') : t('Question')}
              accessibilityHint={flipped ? t('Touche pour revoir la question') : t('Touche pour voir la réponse')}
              onPress={flip}
              haptic={false}
              offset={7}
              radius={30}
              color={flipped ? colors.mood.lilac.soft : colors.raised}
              style={styles.card}
            >
              <Txt raw style={[styles.eyebrow, { color: colors.primaryStrong }]}>
                {flipped ? t('RÉPONSE') : t('QUESTION')}
              </Txt>
              <ScrollView style={styles.flex} contentContainerStyle={styles.cardBody} showsVerticalScrollIndicator={false}>
                {/* Le défilement ne doit pas avaler le toucher : un appui court retourne la carte. */}
                <Pressable onPress={flip} accessible={false}>
                  {flipped ? (
                    <View style={styles.answer}>
                      <Bi text={card.answer} style={[styles.answerText, card.answer.length > 140 && styles.answerLong]} />
                      {card.formula ? (
                        <View style={[styles.formula, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
                          <Bi variant="bodyStrong" center text={card.formula} />
                        </View>
                      ) : null}
                      {example ? <Rich variant="bodySm" text={example} /> : null}
                    </View>
                  ) : (
                    <Bi text={card.question} style={styles.question} />
                  )}
                </Pressable>
                {flipped && hasDetail(card.id) ? (
                  // Même fiche que dans le fil ; rangée à part pour garder un bouton de taille normale.
                  <View style={styles.openRow}>
                    <Button label="Lire la fiche" size="md" variant="secondary" fullWidth={false} onPress={() => router.push(`/notion/${card.id}`)} />
                  </View>
                ) : null}
              </ScrollView>
              <Txt raw style={[styles.hint, { color: colors.inkMuted }]}>
                {flipped ? t('Touche pour revoir la question') : t('→ Touche pour voir la réponse')}
              </Txt>
            </HardShadow>
          </Animated.View>

          <View style={styles.bottom}>
            <HardShadow
              accessibilityRole="button"
              accessibilityLabel={t('Carte précédente')}
              accessibilityState={{ disabled: index === 0 }}
              disabled={index === 0}
              onPress={() => go(-1)}
              offset={3}
              radius={15}
              style={[styles.arrow, index === 0 && styles.off]}
            >
              <CaretLeft size={22} color={colors.ink} weight="bold" />
            </HardShadow>
            <HardShadow accessibilityRole="button" accessibilityLabel={t('Retourner')} onPress={flip} haptic={false} offset={4} radius={20} style={styles.turn}>
              <Txt raw style={[styles.turnLabel, { color: colors.ink }]}>
                {t('Retourner')}
              </Txt>
            </HardShadow>
            <HardShadow
              accessibilityRole="button"
              accessibilityLabel={index === cards.length - 1 ? t('Terminer') : t('Carte suivante')}
              onPress={() => go(1)}
              offset={3}
              radius={15}
              style={styles.arrow}
            >
              <CaretRight size={22} color={colors.ink} weight="bold" />
            </HardShadow>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, gap: 16 },
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  // 430 de haut comme la maquette (plus l'ombre de 7), moins sur les petits écrans.
  cardWrap: { flex: 1, maxHeight: 437 },
  card: { flex: 1, padding: 24, gap: 12 },
  cardBody: { flexGrow: 1 },
  openRow: { flexDirection: 'row', marginTop: 12 },
  eyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 11, lineHeight: 14, letterSpacing: 0.9 },
  question: { fontFamily: fontFamilies.display, fontSize: 28, lineHeight: 32, letterSpacing: -0.5 },
  answer: { gap: 12 },
  answerText: { fontFamily: fontFamilies.display, fontSize: 24, lineHeight: 28, letterSpacing: -0.4 },
  answerLong: { fontFamily: fontFamilies.bodyStrong, fontSize: 17, lineHeight: 24, letterSpacing: 0 },
  formula: { borderRadius: 14, borderWidth: 2, padding: 12 },
  hint: { fontFamily: fontFamilies.bodyStrong, fontSize: 13, lineHeight: 17 },
  bottom: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 'auto' },
  arrow: { width: 54, height: 54, alignItems: 'center', justifyContent: 'center' },
  off: { opacity: 0.45 },
  turn: { flex: 1, height: 54, alignItems: 'center', justifyContent: 'center' },
  turnLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 19 },
});
