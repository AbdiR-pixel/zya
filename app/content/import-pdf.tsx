import { t, tp } from '@/i18n';
import React, { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, Input, Screen, SectionHeader, Surface, Txt, useToast } from '@/components/kit';
import { DraftList } from '@/components/content/DraftList';
import { AsciiReveal } from '@/components/motion/AsciiReveal';
import { spacing } from '@/constants/spacing';
import { cardsService } from '@/features/content/cards.service';
import { AiBadge, AiThinking } from '@/components/content/AiThinking';
import { useAccount } from '@/features/account/useAccount';
import { generateSmart } from '@/features/content/ai-generator';
import { extractTextFromPdf, pickPdf, type PickedPdf } from '@/features/content/pdf.service';
import { haptics } from '@/lib/haptics';
import type { DraftCard, LoadState } from '@/types';

type Step = 'pick' | 'reading' | 'preview' | 'failed';

/**
 * Import PDF (§12).
 * Parcours : choisir → lire → extraire → prévisualiser → sélectionner → créer.
 * L'état de chargement est toujours dit à voix haute : aucun écran muet (§45).
 */
export default function ImportPdfScreen() {
  const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
  const router = useRouter();
  const toast = useToast();

  const [step, setStep] = useState<Step>('pick');
  const [state, setState] = useState<LoadState>('idle');
  const [file, setFile] = useState<PickedPdf | null>(null);
  const [title, setTitle] = useState('');
  const [rawText, setRawText] = useState('');
  const [drafts, setDrafts] = useState<DraftCard[]>([]);
  const [message, setMessage] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [source, setSource] = useState<'ai' | 'local'>('local');
  const account = useAccount();

  const selectedCount = useMemo(() => drafts.filter((d) => d.selected).length, [drafts]);

  const start = useCallback(async () => {
    setMessage(undefined);
    const picked = await pickPdf();
    if (!picked) return;
    setFile(picked);
    setStep('reading');
    setState('loading');

    // Le parseur est synchrone : on laisse d'abord l'écran de chargement se peindre.
    await new Promise((resolve) => setTimeout(resolve, 50));
    const extraction = await extractTextFromPdf(picked.uri, picked.size);
    if (extraction.status === 'error') {
      setState('error');
      setStep('failed');
      setMessage(extraction.message);
      return;
    }
    setGenerating(true);
    const summary = await generateSmart(extraction.text, account.aiReady);
    setGenerating(false);
    if (summary.notice) toast.show(t('{0} Cartes préparées hors ligne.', summary.notice), 'neutral');
    if (summary.drafts.length === 0) {
      setState('error');
      setStep('failed');
      setMessage('Le texte a été lu, mais je n’ai pas réussi à en tirer des cartes.');
      return;
    }
    setRawText(extraction.text);
    setSource(summary.source);
    setDrafts(summary.drafts);
    setTitle(picked.name.replace(/\.pdf$/i, '').slice(0, 40));
    setState('success');
    setStep('preview');
    haptics.success();
  }, [account.aiReady, toast]);

  const toggle = useCallback((tempId: string) => {
    setDrafts((current) =>
      current.map((draft) => (draft.tempId === tempId ? { ...draft, selected: !draft.selected } : draft)),
    );
  }, []);

  const save = useCallback(async () => {
    if (!subjectId) return;
    setSaving(true);
    const result = await cardsService.saveImport({
      subjectId,
      title: title.trim() || 'Cours importé',
      type: 'pdf',
      rawText,
      localUri: file?.uri,
      drafts,
    });
    setSaving(false);
    if (!result.ok) {
      setMessage(result.message);
      return;
    }
    haptics.success();
    toast.show(t('{0} cartes créées.', result.value.created), 'success');
    router.replace(`/subject/${subjectId}`);
  }, [drafts, file?.uri, rawText, router, subjectId, title, toast]);

  return (
    <Screen
      title="Importer un PDF"
      onBack={() => router.back()}
      footer={
        step === 'preview' ? (
          <Button
            label={tp(selectedCount, 'Créer {0} carte', 'Créer {0} cartes')}
            onPress={save}
            loading={saving}
            disabled={selectedCount === 0}
          />
        ) : step === 'failed' ? (
          <Button
            label="Coller le texte"
            onPress={() => router.replace(`/content/import-text?subjectId=${subjectId}`)}
          />
        ) : (
          <Button label="Choisir un fichier" onPress={start} loading={state === 'loading'} />
        )
      }
    >
      {step === 'pick' ? (
        <Surface style={styles.block}>
          <Txt variant="cardTitle">Ce qui fonctionne le mieux</Txt>
          <Txt variant="bodySm" tone="muted">
            Un PDF dont le texte est sélectionnable — un cours exporté depuis un traitement de texte,
            des diapositives, un polycopié numérique.
          </Txt>
          <Txt variant="bodySm" tone="muted">
            Un PDF scanné est une image : il n’y a pas de texte à lire. Le texte lu s’affiche avant la création des cartes, pour que tu puisses vérifier.
          </Txt>
        </Surface>
      ) : null}

      {step === 'reading' && generating ? <AiThinking ai={account.aiReady} /> : null}

      {step === 'reading' && !generating ? (
        <Surface style={styles.block}>
          <AsciiReveal text="Lecture du PDF" variant="cardTitle" loop />
          <Txt variant="bodySm" tone="muted">
            {file?.name}
          </Txt>
        </Surface>
      ) : null}

      {step === 'failed' ? (
        <Surface style={styles.block}>
          <Txt variant="cardTitle">Impossible de lire correctement ce PDF.</Txt>
          <Txt variant="bodySm" tone="muted">
            {message}
          </Txt>
          <Button label="Choisir un autre fichier" variant="secondary" onPress={start} />
        </Surface>
      ) : null}

      {step === 'preview' ? (
        <View style={styles.block}>
          {source === 'ai' ? <AiBadge /> : null}
          <Txt variant="bodySm" tone="success">
            Analyse terminée · {rawText.length.toLocaleString('fr-FR')} caractères lus
          </Txt>
          <Input label="Titre du cours" value={title} onChangeText={setTitle} maxLength={40} />
          <SectionHeader title={t('{0} cartes proposées', drafts.length)} />
          <Txt variant="caption" tone="muted">
            Touche une carte pour la retirer. Tu pourras toutes les modifier ensuite.
          </Txt>
          <DraftList drafts={drafts} onToggle={toggle} />
          {message ? (
            <Txt variant="caption" tone="danger">
              {message}
            </Txt>
          ) : null}
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  block: { gap: spacing.sm },
});
