import { t, tp } from '@/i18n';
import React, { useCallback, useEffect, useState } from 'react';
import { BookOpen, Menu, Stats } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { BottomSheet, EmptyState, Screen, useToast } from '@/components/kit';
import { SubjectCard } from '@/components/subjects/SubjectCard';
import { Txt } from '@/components/kit';
import { UPCOMING } from '@/content';
import { radius } from '@/constants/spacing';
import { useTheme } from '@/theme';
import { SubjectForm, SubjectFormValues } from '@/components/subjects/SubjectForm';
import { spacing } from '@/constants/spacing';
import { subjectService } from '@/features/subjects/subject.service';
import { useSubjects } from '@/hooks/useSubjects';
import { haptics } from '@/lib/haptics';

/** Bibliothèque (§9) : toutes les matières, et un seul point d'entrée pour en créer une. */
export default function LibraryScreen() {
  const router = useRouter();
  const toast = useToast();
  const { colors } = useTheme();
  const { subjects, refresh } = useSubjects();
  const params = useLocalSearchParams<{ create?: string }>();

  const [sheetOpen, setSheetOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | undefined>();

  // L'accueil peut demander l'ouverture directe du formulaire.
  useEffect(() => {
    if (params.create) {
      setSheetOpen(true);
      router.setParams({ create: undefined });
    }
  }, [params.create, router]);

  const handleCreate = useCallback(
    async (values: SubjectFormValues) => {
      setSubmitting(true);
      setError(undefined);
      const result = await subjectService.create(values);
      setSubmitting(false);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      haptics.success();
      setSheetOpen(false);
      await refresh();
      toast.show(t('{0} a été créée.', result.value.name), 'success');
    },
    [refresh, toast],
  );

  return (
    <Screen
      title="Tes cours"
      subtitle={subjects.length > 0 ? tp(subjects.length, '{0} matière', '{0} matières') : undefined}
      topLeft={{ icon: Menu, label: 'Réglages', onPress: () => router.navigate('/settings') }}
      topRight={{ icon: Stats, label: 'Tes progrès', onPress: () => router.navigate('/progress') }}
    >
      {subjects.length === 0 ? (
        <EmptyState
          mascot
          icon={BookOpen}
          title="Ta bibliothèque est vide."
          description="Ajoute une matière pour commencer."
          actionLabel="Ajouter une matière"
          onAction={() => setSheetOpen(true)}
        />
      ) : (
        <View style={styles.list}>
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              onPress={() => router.push(`/subject/${subject.id}`)}
            />
          ))}
          {/* Cours annoncés : ils arriveront avec une mise à jour de l'app (voir src/content). */}
          {UPCOMING.map((course) => (
            <View
              key={course.id}
              accessible
              accessibilityLabel={t('{0}, bientôt', course.name)}
              style={[styles.soon, { borderColor: colors.hairline }]}
            >
              <Txt variant="bodyStrong" tone="muted" raw>
                {course.name}
              </Txt>
              <Txt variant="caption" tone="faint">
                bientôt
              </Txt>
            </View>
          ))}
        </View>
      )}

      <BottomSheet
        visible={sheetOpen}
        title="Nouvelle matière"
        onClose={() => {
          setSheetOpen(false);
          setError(undefined);
        }}
      >
        <SubjectForm submitLabel="Créer" submitting={submitting} error={error} onSubmit={handleCreate} />
      </BottomSheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  soon: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 56, paddingHorizontal: spacing.md, borderRadius: radius.lg, borderWidth: 1, borderStyle: 'dashed' },
});
