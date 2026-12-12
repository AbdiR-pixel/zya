import React from 'react';
import { Platform, StyleSheet, View, ViewProps } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '@/theme';

export type GlassProps = ViewProps & {
  /** Force du flou : une grande surface paraît plus épaisse. */
  intensity?: number;
};

/**
 * Matière en verre dépoli pour ce qui flotte au-dessus du contenu (barre d'onglets,
 * barre d'actions). Arête claire en haut, comme la lumière qui accroche le verre.
 * « Réduire la transparence » ou Android : surface pleine, même couleur.
 */
export function Glass({ intensity = 40, style, children, ...rest }: GlassProps) {
  const { colors, isDark, reduceTransparency } = useTheme();
  const solid = reduceTransparency || Platform.OS === 'android';
  return (
    <View {...rest} style={[styles.base, { borderColor: colors.glassEdge }, style]}>
      {solid ? (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.raised }]} />
      ) : (
        <>
          <BlurView intensity={intensity} tint={isDark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.glass }]} />
        </>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: { overflow: 'hidden', borderTopWidth: StyleSheet.hairlineWidth, borderCurve: 'continuous' },
});
