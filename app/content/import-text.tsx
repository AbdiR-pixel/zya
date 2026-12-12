import { t, tp } from '@/i18n';
import React, { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, Input, Screen, SectionHeader, Surface, Txt, useToast } from '@/components/kit';
import { AiBadge } from '@/components/content/AiThinking';
import { DraftList } from '@/components/content/DraftList';
import { spacing } from '@/constants/spacing';
import { cardsService } from '@/features/content/cards.service';
import { AiThinking } from '@/components/content/AiThinking';
import { useAccount } from '@/features/account/useAccount';
import { generateSmart } from '@/features/content/ai-generator';
import { haptics } from '@/lib/haptics';
import type { DraftCard } from '@/types';

/** Import de texte (§13) : coller → prévisualiser → choisir → créer. */
export default function ImportTextScreen() {
  const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
  const router = useRouter();
  const toast = useToast();

  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [drafts, setDrafts] = useState<DraftCard[] | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [generating, setGenerating] = useState(false);
  const [source, setSource] = useState<'ai' | 'local'>('local');
  const account = useAccount();

  const selectedCount = useMemo(() => drafts?.filter((d) => d.selected).length ?? 0, [drafts]);

  const analyse = useCallback(async () => {
    const clean = text.trim();
    if (clean.length < 40) {
      setError('Colle un peu plus de texte : il en faut quelques phrases pour fabriquer des cartes.');
      return;
    }
    setError(undefined);
    setGenerating(true);
    const summary = await generateSmart(clean, account.aiReady);
    setGenerating(false);
    if (summary.notice) toast.show(t('{0} Cartes préparées hors ligne.', summary.notice), 'neutral');
    if (summary.drafts.length === 0) {
      setError('Je n’ai pas réussi à découper ce texte. Essaie un extrait avec des définitions ou des phrases complètes.');
      return;
    }
    setSource(summary.source);
    setDrafts(summary.drafts);
    if (!title) setTitle(summary.suggestedTitle);
    haptics.success();
  }, [account.aiReady, text, title, toast]);

  const toggle = useCallback((tempId: string) => {
    setDrafts((current) =>
      current?.map((draft) => (draft.tempId === tempId ? { ...draft, selected: !draft.selected } : draft)) ?? null,
    );
  }, []);

  const save = useCallback(async () => {
    if (!drafts || !subjectId) return;
    setSaving(true);
    const result = await cardsService.saveImport({
      subjectId,
      title: title.trim() || 'Nouveau cours',
      type: 'text',
      rawText: text.trim(),
      drafts,
    });
    setSaving(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    haptics.success();
    toast.show(t('{0} cartes créées.', result.value.created), 'success');
    router.replace(`/subject/${subjectId}`);
  }, [drafts, router, subjectId, text, title, toast]);

  return (
    <Screen
      title="Colle ton cours"
      onBack={() => router.back()}
      footer={
        drafts ? (
          <Button
            label={tp(selectedCount, 'Créer {0} carte', 'Créer {0} cartes')}
            onPress={save}
            loading={saving}
            disabled={selectedCount === 0}
          />
        ) : (
          <Button
            label={account.aiReady ? 'Créer mes cartes avec l’IA' : 'Créer mes supports'}
            onPress={analyse}
            loading={generating}
            disabled={text.trim().length === 0}
          />
        )
      }
    >
      {generating ? (
        <AiThinking ai={account.aiReady} />
      ) : drafts ? (
        <View style={styles.block}>
          {source === 'ai' ? <AiBadge /> : null}
          <Input label="Titre du cours" value={title} onChangeText={setTitle} maxLength={40} />
          <SectionHeader title={t('{0} cartes proposées', drafts.length)} />
          <Txt variant="caption" tone="muted">
            Touche une carte pour la retirer. Rien n’est enregistré tant que tu n’as pas validé.
          </Txt>
          <DraftList drafts={drafts} onToggle={toggle} />
        </View>
      ) : (
        <View style={styles.block}>
          <Input
            label="Ton cours"
            value={text}
            onChangeText={setText}
            multiline
            multilineHeight={220}
            placeholder="Colle ici un extrait, des notes, un résumé…"
            error={error}
          />
          <Surface style={styles.tip}>
            <Txt variant="bodySm" tone="secondary">
              Astuce : les lignes du type « Terme : définition » donnent les meilleures cartes.
            </Txt>
          </Surface>
        </View>
      )}
      {drafts && error ? (
        <Txt variant="caption" tone="danger">
          {error}
        </Txt>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  block: { gap: spacing.sm },
  tip: { gap: spacing.xxs },
});
