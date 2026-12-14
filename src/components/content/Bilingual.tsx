import React from 'react';
import { StyleSheet, View } from 'react-native';
import { englishOf, sameWords } from '@/content/english';
import { useSettings } from '@/features/settings/settings.store';
import { Rich, type RichProps } from './Rich';

/**
 * Texte de cours en révision bilingue : l'anglais en grand (pour retenir), le français juste
 * dessous, plus petit et plus clair (pour comprendre). Sans traduction, ou réglage coupé : le
 * français seul, comme avant. Quand seuls les nombres changent, l'anglais seul.
 */
export function Bi({ text, ...rest }: RichProps) {
  const { settings } = useSettings();
  const english = settings.bilingual ? englishOf(text) : undefined;
  if (!english) return <Rich text={text} {...rest} />;
  // Seuls les nombres changent (1,5 → 1.5) : l'anglais seul suffit.
  if (sameWords(text, english)) return <Rich text={english} {...rest} />;
  return (
    <View style={styles.stack}>
      <Rich text={english} {...rest} />
      <Rich variant="caption" tone="muted" text={text} center={rest.center} />
    </View>
  );
}

const styles = StyleSheet.create({ stack: { gap: 4 } });
