import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { GoogleG } from '@/components/brand/GoogleG';
import { CaretRight } from '@/components/icons';
import { HardShadow, SHADOW, Txt } from '@/components/kit';
import { useTheme } from '@/theme';

/**
 * Rangée « Google » de la maquette ASH (écran « Synchronise tes cartes ») : bloc blanc bordé
 * d'encre, logo Google en couleurs, une ligne d'explication, flèche à droite.
 */
export function GoogleButton({ onPress, busy, hint = 'Avec ton compte Google' }: { onPress: () => void; busy?: boolean; hint?: string }) {
  const { colors } = useTheme();
  return (
    <HardShadow
      accessibilityRole="button"
      accessibilityLabel="Continuer avec Google"
      accessibilityState={{ busy: Boolean(busy), disabled: Boolean(busy) }}
      disabled={busy}
      onPress={onPress}
      offset={SHADOW.regular}
      radius={18}
      style={styles.row}
    >
      <View style={[styles.logo, { borderColor: colors.ink }]}>
        <GoogleG size={18} />
      </View>
      <View style={styles.text}>
        <Txt variant="name">Continuer avec Google</Txt>
        <Txt variant="meta" tone="muted">
          {hint}
        </Txt>
      </View>
      {busy ? <ActivityIndicator color={colors.ink} /> : <CaretRight size={18} color={colors.ink} />}
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 10 },
  logo: { width: 36, height: 36, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' },
  text: { flex: 1 },
});
