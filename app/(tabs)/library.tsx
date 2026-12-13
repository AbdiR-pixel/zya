import { t, tp } from '@/i18n';
import React, { useCallback, useEffect, useState } from 'react';
import { BookOpen, Plus, Search } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { BottomSheet, EmptyState, HardShadow, IconButton, Input, Screen, SHADOW, useToast } from '@/components/kit';
import { subjectMood } from '@/components/subjects/SubjectIcon';
import type { SubjectWithStats } from '@/types';
import { Txt } from '@/components/kit';
import { UPCOMING } from '@/content';
import { useTheme } from '@/theme';
import { SubjectForm, SubjectFormValues } from '@/components/subjects/SubjectForm';
import { subjectService } from '@/features/subjects/subject.service';
import { useSubjects } from '@/hooks/useSubjects';
import { haptics } from '@/lib/haptics';

/** Matières : grille de piles (une par matière), recherche, et le « + » pour en créer une. */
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

  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');
  const needle = query.trim().toLocaleLowerCase();
  const shown = needle ? subjects.filter((subject) => subject.name.toLocaleLowerCase().includes(needle)) : subjects;
  const upcoming = needle ? UPCOMING.filter((course) => course.name.toLocaleLowerCase().includes(needle)) : UPCOMING;

  return (
    <Screen tabBar>
      <View style={styles.header}>
        <Txt variant="largeTitle" accessibilityRole="header" style={styles.flex}>
          Matières
        </Txt>
        <IconButton
          icon={Search}
          label={searching ? 'Fermer la recherche' : 'Chercher une matière'}
          onPress={() => {
            setSearching((value) => !value);
            setQuery('');
          }}
        />
        <IconButton icon={Plus} label="Ajouter une matière" tone="primary" onPress={() => setSheetOpen(true)} />
      </View>

      {searching ? <Input label="Chercher une matière" value={query} onChangeText={setQuery} placeholder="Nom de la matière" autoFocus /> : null}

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
        <View style={styles.grid}>
          {shown.map((subject) => (
            <SubjectStack key={subject.id} subject={subject} onPress={() => router.push(`/subject/${subject.id}`)} />
          ))}
          {/* Cours annoncés : ils arriveront avec une mise à jour de l'app (voir src/content). */}
          {upcoming.map((course) => (
            <View key={course.id} style={styles.cell}>
              <HardShadow dashed radius={22} accessible accessibilityLabel={t('{0}, bientôt', course.name)} style={styles.dashed}>
                <Txt variant="name" raw numberOfLines={2} style={styles.name}>
                  {course.name}
                </Txt>
                <Txt variant="meta" tone="muted">
                  bientôt
                </Txt>
              </HardShadow>
            </View>
          ))}
          {needle ? null : (
            <View style={styles.cell}>
              <HardShadow
                dashed
                radius={22}
                accessibilityRole="button"
                accessibilityLabel={t('Nouvelle matière')}
                onPress={() => setSheetOpen(true)}
                style={[styles.dashed, styles.center]}
              >
                <Plus size={24} color={colors.ink} />
                <Txt variant="name">Nouvelle matière</Txt>
              </HardShadow>
            </View>
          )}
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

/** Une matière en pile : carte blanche inclinée derrière, carte de la couleur du cours devant. */
function SubjectStack({ subject, onPress }: { subject: SubjectWithStats; onPress: () => void }) {
  const { colors } = useTheme();
  const { stats } = subject;
  const meta = `${tp(stats.cards, '{0} carte', '{0} cartes')} · ${Math.round(stats.progress * 100)} %`;
  return (
    <View style={styles.cell}>
      <View style={[styles.back, { backgroundColor: colors.raised, borderColor: colors.ink }]} />
      <HardShadow
        accessibilityRole="button"
        accessibilityLabel={`${subject.name}. ${meta}. ${t('{0} à revoir', stats.due)}`}
        onPress={onPress}
        offset={SHADOW.regular}
        radius={22}
        color={colors.mood[subjectMood(subject)].fill}
        style={styles.front}
      >
        <Txt variant="name" raw numberOfLines={3} style={[styles.name, longWord(subject.name) && styles.nameSmall]}>
          {subject.name}
        </Txt>
        <Txt variant="meta" style={styles.metaText}>
          {meta}
        </Txt>
      </HardShadow>
      {stats.due > 0 ? (
        <View pointerEvents="none" style={[styles.badge, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
          <Txt variant="badge">{t('{0} à revoir', stats.due)}</Txt>
        </View>
      ) : null}
    </View>
  );
}

const CARD_W = 148;
const CARD_H = 126;

/** Un mot trop long pour la tuile (« instrumentation ») se couperait au milieu : on réduit le titre. */
const longWord = (name: string) => name.split(/\s+/).some((word) => word.length > 13);

const styles = StyleSheet.create({
  nameSmall: { fontSize: 13, lineHeight: 17 },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  cell: { width: '48%', maxWidth: 154, height: 136 + 8, alignItems: 'flex-start', justifyContent: 'flex-end' },
  back: { position: 'absolute', left: 4, bottom: 10, width: CARD_W, height: CARD_H, borderRadius: 22, borderWidth: 2, borderCurve: 'continuous', transform: [{ rotate: '4deg' }] },
  front: { width: CARD_W, height: CARD_H, padding: 14, gap: 4, justifyContent: 'flex-end' },
  dashed: { width: CARD_W, height: CARD_H, padding: 14, gap: 4, justifyContent: 'flex-end', marginBottom: 4 },
  center: { alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 16, lineHeight: 20 },
  metaText: { fontFamily: 'Figtree_600SemiBold' },
  badge: { position: 'absolute', top: 0, right: 0, borderRadius: 10, borderWidth: 2, paddingHorizontal: 8, paddingVertical: 3, borderCurve: 'continuous' },
});
