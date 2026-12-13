import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GoogleG } from '@/components/brand/GoogleG';
import { CaretRight } from '@/components/icons';
import { HardShadow, Txt } from '@/components/kit';
import { fontFamilies } from '@/constants/typography';
import { useTheme } from '@/theme';

/**
 * Rangée « Google » de la maquette ASH (écran « Garde tes cartes partout ») : bloc blanc bordé
 * d'encre, tuile sel avec le logo Google en couleurs, une ligne d'explication, flèche à droite.
 */
export function GoogleButton({ onPress, busy, hint = 'Avec ton compte Google' }: { onPress: () => void; busy?: boolean; hint?: string }) {
  const { colors } = useTheme();
  return (
    <HardShadow
      accessibilityRole="button"
      accessibilityLabel="Continuer avec Google"
      accessibilityHint={hint}
      accessibilityState={{ busy: Boolean(busy), disabled: Boolean(busy) }}
      disabled={busy}
      onPress={onPress}
      offset={4}
      radius={22}
      color={colors.raised}
      style={styles.row}
    >
      <View style={[styles.logo, { borderColor: colors.ink, backgroundColor: colors.canvas }]}>
        <GoogleG size={22} />
      </View>
      <View style={styles.text}>
        <Txt raw style={[styles.title, { color: colors.ink }]}>
          Google
        </Txt>
        <Txt raw style={[styles.hint, { color: colors.inkMuted }]}>
          {hint}
        </Txt>
      </View>
      {busy ? <ActivityIndicator color={colors.ink} /> : <CaretRight size={20} color={colors.ink} />}
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, paddingHorizontal: 16 },
  logo: { width: 40, height: 40, borderRadius: 14, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 1 },
  title: { fontFamily: fontFamilies.bodyBold, fontSize: 16, lineHeight: 20 },
  hint: { fontFamily: fontFamilies.body, fontSize: 13, lineHeight: 17 },
});
