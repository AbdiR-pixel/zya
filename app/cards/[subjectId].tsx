import { Rich } from '@/components/content/Rich';
import { COURSE_PREFIX } from '@/features/content/course.mapper';
import React, { useMemo } from 'react';
import { t, tp } from '@/i18n';
import { Cards, PencilSimple, Trash } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Badge,
  Button,
  EmptyState,
  IconButton,
  Screen,
  Surface,
  Txt,
  confirmDestructive,
  useToast,
} from '@/components/kit';
import { MASTERY_LABELS } from '@/constants/levels';
import { spacing } from '@/constants/spacing';
import { cardsService } from '@/features/content/cards.service';
import { useSubject } from '@/hooks/useSubject';
import { relativeDay } from '@/lib/dates';

/** Consultation des cartes (§10) : voir, modifier, supprimer. */
export default function CardsScreen() {
  const { subjectId, documentId } = useLocalSearchParams<{ subjectId: string; documentId?: string }>();
  const router = useRouter();
  const toast = useToast();
  const { subject, cards, refresh } = useSubject(subjectId);

  const visible = useMemo(
    () => (documentId ? cards.filter((card) => card.documentId === documentId) : cards),
    [cards, documentId],
  );

  return (
    <Screen
      title="Cartes"
      subtitle={subject ? `${subject.name} · ${tp(visible.length, '{0} carte', '{0} cartes')}` : undefined}
      onBack={() => router.back()}
      footer={
        <Button
          label="+ Créer une carte"
          variant="secondary"
          onPress={() => router.push(`/content/manual-card?subjectId=${subjectId}`)}
        />
      }
    >
      {visible.length === 0 ? (
        <EmptyState
          icon={Cards}
          title="Aucune carte ici."
          description="Crée une carte à la main ou importe un cours."
          actionLabel="Créer une carte"
          onAction={() => router.push(`/content/manual-card?subjectId=${subjectId}`)}
        />
      ) : (
        <View style={styles.list}>
          {visible.map((card) => (
            <Surface key={card.id} style={styles.card}>
              <View style={styles.head}>
                <Badge label={card.type === 'mcq' ? 'QCM' : card.type === 'problem' ? 'PROBLÈME' : 'FICHE'} tone="primary" />
                <Badge label={MASTERY_LABELS[card.level] ?? 'Découverte'} />
                <View style={styles.spacer} />
                {/* Cartes d'un cours intégré : le texte vient de l'app, il n'est ni modifié ni supprimé ici. */}
                {card.id.startsWith(COURSE_PREFIX) ? null : (
                <>
                <IconButton
                  icon={PencilSimple}
                  label="Modifier cette carte"
                  onPress={() => router.push(`/content/manual-card?subjectId=${subjectId}&cardId=${card.id}`)}
                />
                <IconButton
                  icon={Trash}
                  label="Supprimer cette carte"
                  tone="danger"
                  onPress={() =>
                    confirmDestructive({
                      title: 'Supprimer cette carte ?',
                      message: 'Son historique de révision sera également supprimé.',
                      confirmLabel: 'Supprimer',
                      onConfirm: async () => {
                        await cardsService.remove(card);
                        await refresh();
                        toast.show('Carte supprimée.', 'success');
                      },
                    })
                  }
                />
                </>
                )}
              </View>
              <Rich variant="cardTitle" text={card.question} />
              <Rich variant="bodySm" tone="muted" text={card.answer} numberOfLines={4} />
              <Txt variant="caption" tone="faint">
                Box {card.box} · {relativeDay(card.nextReviewAt)}
              </Txt>
            </Surface>
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  card: { gap: spacing.xxs },
  head: { flexDirection: 'row', alignItems: 'center', gap: spacing.xxs },
  spacer: { flex: 1 },
});
