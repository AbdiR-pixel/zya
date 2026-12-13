import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { fontFamilies } from '@/constants/typography';
import { t } from '@/i18n';
import { useTheme } from '@/theme';
import { Txt } from './Txt';

export type TagProps = {
  label: string;
  /** Fond : blanc par défaut ; une humeur pour le sens (À revoir soleil, Nouvelle ciel…). */
  color?: string;
  /** Texte venant du contenu (nom de chapitre) : pas de traduction. */
  raw?: boolean;
  style?: ViewStyle;
};

/** Étiquette de la maquette ASH : coins de 9, bordure d'encre de 2 px, Figtree 800 / 11. */
export function Tag({ label, color, raw, style }: TagProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.tag, { backgroundColor: color ?? colors.raised, borderColor: colors.ink }, style]}>
      <Txt raw numberOfLines={1} style={[styles.label, { color: colors.ink }]}>
        {raw ? label : t(label)}
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { alignSelf: 'flex-start', borderRadius: 9, borderWidth: 2, paddingVertical: 3, paddingHorizontal: 8 },
  label: { fontFamily: fontFamilies.bodyBlack, fontSize: 11, lineHeight: 14 },
});
