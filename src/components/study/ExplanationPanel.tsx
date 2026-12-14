import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { Bloub } from '@/components/brand/Bloub';
import { Rich } from '@/components/content/Rich';
import { Lightbulb } from '@/components/icons';
import { Button, Input, Txt } from '@/components/kit';
import { radius, spacing } from '@/constants/spacing';
import { findDetail } from '@/content/details';
import { useAccount } from '@/features/account/useAccount';
import {
  aiExplanationProvider,
  localExplanationProvider,
  type Explanation,
} from '@/features/study/explanation.provider';
import { getLanguage } from '@/i18n';
import { useTheme } from '@/theme';
import type { Card } from '@/types';

export type ExplanationPanelProps = {
  card: Card;
  /** Enregistre le texte. Renvoie un message d'erreur en cas d'échec. */
  onSave: (text: string) => Promise<string | null>;
};

/**
 * Carte orange clair de « Je n'ai pas compris » : le sens passe aussi par l'ampoule et le titre.
 * Avec un compte, Bloub demande à l'IA une explication plus simple quand la carte n'en a pas ;
 * elle reste modifiable et ne devient celle de la carte que si l'utilisatrice la garde.
 */
export function ExplanationPanel({ card, onSave }: ExplanationPanelProps) {
  const { colors, reduceMotion } = useTheme();
  const router = useRouter();
  // Carte du fil avec une fiche : on montre son résumé, et écrire la sienne devient facultatif.
  const fiche = findDetail(card.id);
  const [writeOwn, setWriteOwn] = useState(false);
  const account = useAccount();
  const provider = account.signedIn ? aiExplanationProvider : localExplanationProvider;
  const [explanation, setExplanation] = useState<Explanation | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(fiche ? '' : (card.explanation ?? ''));
  const [error, setError] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Avec une fiche, pas besoin de chercher (ni d'appeler l'IA) : on écrit seulement si on veut.
    if (fiche) {
      setLoading(false);
      setEditing(true);
      return;
    }
    let alive = true;
    setLoading(true);
    provider
      .explain(card)
      .then((value) => {
        if (!alive) return;
        setExplanation(value);
        if (value) setDraft(value.text);
        setEditing(value === null);
      })
      .catch(() => {
        if (alive) setEditing(true);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [card, provider, fiche]);

  const save = async (text = draft) => {
    if (!text.trim()) {
      setError('Écris au moins une phrase pour enregistrer cette explication.');
      return;
    }
    setSaving(true);
    const failure = await onSave(text.trim());
    setSaving(false);
    setError(failure ?? undefined);
    if (!failure) {
      setExplanation({ text: text.trim(), source: 'user' });
      setEditing(false);
    }
  };

  return (
    <Animated.View
      entering={reduceMotion ? FadeIn.duration(120) : FadeInUp.duration(180)}
      accessibilityLiveRegion="polite"
      style={[styles.panel, { backgroundColor: colors.warningSoft, borderColor: colors.warning }]}
    >
      <View style={styles.title}>
        <Bloub size={44} mood="questioning" />
        <Lightbulb size={24} color={colors.warningStrong} weight="fill" />
        <Txt variant="cardTitle" accessibilityRole="header">
          Une explication plus simple
        </Txt>
      </View>

      {fiche && !writeOwn ? (
        <>
          <Rich variant="bodyStrong" text={fiche.detail[getLanguage()].lead} />
          <Rich variant="bodySm" text={fiche.detail[getLanguage()].definition} />
          <Button label="Lire la fiche" variant="secondary" onPress={() => router.push(`/notion/${card.id}`)} />
          <Button label="Écrire ma propre explication" variant="ghost" onPress={() => setWriteOwn(true)} />
        </>
      ) : loading ? (
        <Txt variant="bodySm" tone="muted">
          Bloub cherche une explication plus simple…
        </Txt>
      ) : editing ? (
        <>
          {explanation === null && !fiche ? (
            <Txt variant="bodySm">
              {account.signedIn
                ? 'Bloub n’a pas trouvé d’explication cette fois. Écris la tienne, avec tes mots, pour la prochaine fois.'
                : 'Cette carte n’a pas encore d’explication. Sans compte, l’app n’utilise pas d’IA et n’invente rien : écris la tienne, avec tes mots.'}
            </Txt>
          ) : null}
          <Input
            label="Ton explication"
            value={draft}
            onChangeText={setDraft}
            multiline
            multilineHeight={120}
            error={error}
            placeholder="Par exemple : c’est comme…"
          />
          <Button label="Enregistrer l’explication" variant="secondary" onPress={() => void save()} loading={saving} />
        </>
      ) : (
        <>
          <Txt variant="body" raw>
            {explanation?.text ?? card.explanation}
          </Txt>
          {explanation?.source === 'ai' ? (
            <>
              <Txt variant="caption" tone="muted">
                Écrite par l’IA à partir de la carte. Garde-la si elle t’aide, ou corrige-la.
              </Txt>
              <Button
                label="Garder cette explication"
                variant="secondary"
                onPress={() => void save(explanation.text)}
                loading={saving}
              />
            </>
          ) : null}
          <Button label="Modifier l’explication" variant="ghost" onPress={() => setEditing(true)} />
        </>
      )}
      {error && !editing ? (
        <Txt variant="caption" tone="danger">
          {error}
        </Txt>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  panel: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.md, gap: spacing.sm },
  title: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
