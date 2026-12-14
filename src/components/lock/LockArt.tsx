import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Bloub } from '@/components/brand/Bloub';
import type { BloubMood } from '@/components/brand/bloub-moods';
import { Lock } from '@/components/icons';
import { useTheme } from '@/theme';

/** Bloub devant un bloc soleil qui porte un cadenas (maquette « Garde Zya privée »). */
export function LockArt({ mood = 'happy' }: { mood?: BloubMood }) {
  const { colors } = useTheme();
  return (
    <View style={styles.art} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={[styles.block, { backgroundColor: colors.mood.sun.fill, borderColor: colors.ink }]}>
        <Lock size={44} color={colors.ink} />
      </View>
      <Bloub size={156} mood={mood} ink />
    </View>
  );
}

const styles = StyleSheet.create({
  art: { height: 170, alignItems: 'center', justifyContent: 'center' },
  block: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 28,
    borderWidth: 2,
    right: '16%',
    top: 8,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '10deg' }],
  },
});
