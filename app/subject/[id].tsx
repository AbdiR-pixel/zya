import { t, tp } from '@/i18n';
import React from 'react';
import { SubjectIcon } from '@/components/subjects/SubjectIcon';
import { BookOpen, Brain, Cards, CaretRight, Exam, FilePdf, FileText, PencilSimple, Trash } from '@/components/icons';
import { isCourseSubject } from '@/features/content/course.mapper';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Button,
  EmptyState,
  IconButton,
  PressableScale,
  ProgressBar,
  Screen,
  SectionHeader,
  Surface,
  Txt,
  confirmDestructive,
  useToast,
} from '@/components/kit';
import { spacing } from '@/constants/spacing';
import { subjectService } from '@/features/subjects/subject.service';
import { useSubject } from '@/hooks/useSubject';
import { useTheme } from '@/theme';

/** Page d'une matière (§10) : un chiffre utile, une action évidente, puis le contenu. */
export default function SubjectScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const toast = useToast();
  const { colors } = useTheme();
  const { subject, documents, cards, due, mastered, state } = useSubject(id);

  if (!subject) {
    return (
      <Screen title="Matière" onBack={() => router.back()}>
        <Txt variant="bodySm" tone="muted">
          {state === 'loading' || state === 'idle' ? 'Chargement…' : 'Cette matière n’existe plus.'}
        </Txt>
      </Screen>
    );
  }

  // Cours intégré : contenu fourni par l'app, ni renommé ni supprimé ; ses problèmes difficiles ont un accès direct.
  const builtIn = isCourseSubject(subject.id);
  const problems = cards.filter((card) => card.type === 'problem').length;

  const handleDelete = () => {
    confirmDestructive({
      title: `Supprimer « ${subject.name} » ?`,
      message: 'Toutes ses cartes et son historique seront supprimés de cet appareil.',
      confirmLabel: 'Supprimer',
      onConfirm: async () => {
        await subjectService.remove(subject.id);
        toast.show(t('{0} a été supprimée.', subject.name), 'success');
        router.replace('/library');
      },
    });
  };

  return (
    <Screen
      title={subject.name}
      rawTitle
      leading={<SubjectIcon value={subject.emoji} filled />}
      subtitle={subject.description}
      onBack={() => router.back()}
      footer={
        cards.length > 0 ? (
          <Button
            label="Réviser maintenant"
            onPress={() => router.push(`/study/setup?subjectId=${subject.id}`)}
            accessibilityHint="Choisis un mode et lance une session"
          />
        ) : (
          <Button
            label="Ajouter du contenu"
            onPress={() => router.push(`/content/add?subjectId=${subject.id}`)}
          />
        )
      }
    >
      <Surface style={styles.summary}>
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Txt variant="sectionTitle">{cards.length}</Txt>
            <Txt variant="caption" tone="muted">
              carte{cards.length > 1 ? 's' : ''}
            </Txt>
          </View>
          <View style={styles.summaryItem}>
            <Txt variant="sectionTitle">{due}</Txt>
            <Txt variant="caption" tone="muted">
              à revoir
            </Txt>
          </View>
          <View style={styles.summaryItem}>
            <Txt variant="sectionTitle">{mastered}</Txt>
            <Txt variant="caption" tone="muted">
              maîtrisée{mastered > 1 ? 's' : ''}
            </Txt>
          </View>
        </View>
        <ProgressBar
          value={cards.length === 0 ? 0 : mastered / cards.length}
          label={t('Maîtrise de {0}', subject.name)}
        />
      </Surface>

      <View style={styles.actions}>
        {builtIn ? null : (
          <IconButton icon={PencilSimple} label="Modifier la matière" onPress={() => router.push(`/subject/edit/${subject.id}`)} />
        )}
        <IconButton icon={Cards} label="Consulter les cartes" onPress={() => router.push(`/cards/${subject.id}`)} />
        <IconButton icon={Exam} label="Passer un examen" onPress={() => router.push(`/exam/${subject.id}`)} />
        {builtIn ? null : <IconButton icon={Trash} label="Supprimer la matière" tone="danger" onPress={handleDelete} />}
      </View>

      {problems > 0 ? (
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel={t('Problèmes difficiles, {0}', problems)}
          accessibilityHint="Des problèmes en plusieurs étapes, solution dévoilée pas à pas"
          onPress={() => router.push(`/study/setup?subjectId=${subject.id}&mode=problems`)}
          scaleTo={0.985}
        >
          <Surface tone="lilac" style={styles.docRow}>
            <Brain size={24} color={colors.mood.lilac.strong} />
            <View style={styles.docText}>
              <Txt variant="cardTitle">Problèmes difficiles</Txt>
              <Txt variant="caption" tone="muted">
                {t('{0} problèmes en plusieurs étapes', problems)}
              </Txt>
            </View>
            <CaretRight size={20} color={colors.inkMuted} />
          </Surface>
        </PressableScale>
      ) : null}

      <View style={styles.block}>
        <SectionHeader
          title={builtIn ? 'Chapitres' : 'Contenu'}
          actionLabel="+ Ajouter"
          onAction={() => router.push(`/content/add?subjectId=${subject.id}`)}
        />
        {documents.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="Aucun cours importé."
            description="Importe un PDF, colle ton cours ou crée une carte à la main."
            actionLabel="Ajouter du contenu"
            onAction={() => router.push(`/content/add?subjectId=${subject.id}`)}
          />
        ) : (
          <View style={styles.list}>
            {documents.map((document) => (
              <PressableScale
                key={document.id}
                accessibilityRole="button"
                accessibilityLabel={`${document.title}, ${t('{0} cartes', document.cards)}`}
                onPress={() => router.push(`/cards/${subject.id}?documentId=${document.id}`)}
                scaleTo={0.985}
              >
                <Surface style={styles.docRow}>
                  {document.type === 'course' ? (
                    <BookOpen size={24} color={colors.primary} />
                  ) : document.type === 'pdf' ? (
                    <FilePdf size={24} color={colors.dangerStrong} />
                  ) : (
                    <FileText size={24} color={colors.primary} />
                  )}
                  <View style={styles.docText}>
                    <Txt variant="cardTitle" numberOfLines={1} raw>
                      {document.title}
                    </Txt>
                    <Txt variant="caption" tone="muted">
                      {document.cards} carte{document.cards > 1 ? 's' : ''}
                    </Txt>
                  </View>
                  <CaretRight size={20} color={colors.inkMuted} />
                </Surface>
              </PressableScale>
            ))}
          </View>
        )}
      </View>

      {cards.length > 0 ? (
        <PressableScale
          accessibilityRole="button"
          accessibilityLabel={t('Consulter les {0} cartes', cards.length)}
          onPress={() => router.push(`/cards/${subject.id}`)}
          scaleTo={0.985}
          style={[styles.allCards, { borderColor: colors.hairline }]}
        >
          <Txt variant="bodySm" tone="primary">
            {t('Consulter les {0} cartes', cards.length)}
          </Txt>
        </PressableScale>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: { gap: spacing.sm },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryItem: { alignItems: 'center', flex: 1, gap: 2 },
  actions: { flexDirection: 'row', gap: spacing.xs },
  block: { gap: spacing.sm },
  list: { gap: spacing.xs },
  docRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  docText: { flex: 1, gap: 2 },
  allCards: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
});
