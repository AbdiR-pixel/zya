import React from 'react';
import { StyleSheet, View } from 'react-native';
import { englishOf } from '@/content/english';
import { useSettings } from '@/features/settings/settings.store';
import { Rich, type RichProps } from './Rich';

/**
 * Texte de cours en révision bilingue : l'anglais en grand (pour retenir), le français juste
 * dessous, plus petit et plus clair (pour comprendre). Sans traduction, ou réglage coupé : le
 * français seul, comme avant.
 */
export function Bi({ text, ...rest }: RichProps) {
  const { settings } = useSettings();
  const english = settings.bilingual ? englishOf(text) : undefined;
  if (!english) return <Rich text={text} {...rest} />;
  return (
    <View style={styles.stack}>
      <Rich text={english} {...rest} />
      <Rich variant="caption" tone="muted" text={text} center={rest.center} />
    </View>
  );
}

const styles = StyleSheet.create({ stack: { gap: 4 } });
