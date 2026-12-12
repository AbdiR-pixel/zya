import React, { useCallback, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, Txt, useToast } from '@/components/kit';
import { SubjectForm, SubjectFormValues } from '@/components/subjects/SubjectForm';
import { subjectService } from '@/features/subjects/subject.service';
import { useSubject } from '@/hooks/useSubject';
import { haptics } from '@/lib/haptics';

export default function EditSubjectScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const toast = useToast();
  const { subject } = useSubject(id);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const handleSubmit = useCallback(
    async (values: SubjectFormValues) => {
      if (!id) return;
      setSubmitting(true);
      setError(undefined);
      const result = await subjectService.update(id, values);
      setSubmitting(false);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      haptics.success();
      toast.show('Modifications enregistrées.', 'success');
      router.back();
    },
    [id, router, toast],
  );

  return (
    <Screen title="Modifier la matière" onBack={() => router.back()}>
      {subject ? (
        <SubjectForm
          initial={{ name: subject.name, description: subject.description ?? '', emoji: subject.emoji ?? '📘' }}
          submitLabel="Enregistrer"
          submitting={submitting}
          error={error}
          onSubmit={handleSubmit}
        />
      ) : (
        <Txt variant="bodySm" tone="muted">
          Chargement…
        </Txt>
      )}
    </Screen>
  );
}
