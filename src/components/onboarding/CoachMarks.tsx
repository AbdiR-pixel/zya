import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HandNote, Txt } from '@/components/kit';
import { spacing } from '@/constants/spacing';

/** Hauteur de la barre flottante au-dessus de la zone système. */
const NAV_OFFSET = 96;

/**
 * Visite guidée de l'accueil, affichée une seule fois. Elle couvre tout l'écran le temps
 * d'être lue, puis disparaît complètement au premier appui : plus rien ne reste au-dessus de l'app.
 */
export function CoachMarks({ onDone }: { onDone: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <Animated.View entering={FadeIn.duration(200)} exiting={FadeOut.duration(150)} style={styles.layer}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Visite de l’accueil : réglages en haut à gauche, ta série en haut à droite, matières, révision du jour et fil en bas. Touche pour fermer."
        onPress={onDone}
        style={styles.fill}
      >
        <View style={[styles.top, { top: insets.top + 56 }]}>
          <HandNote text="Tes réglages" arrow="upLeft" arrowFirst color="#ffffff" />
          <HandNote text="Ta série" arrow="upRight" arrowFirst color="#ffffff" />
        </View>
        <View style={[styles.bottom, { bottom: insets.bottom + NAV_OFFSET }]}>
          <HandNote text="Tes matières" arrow="downLeft" color="#ffffff" />
          <HandNote text="Le fil de tes cours" arrow="downRight" color="#ffffff" />
        </View>
        <View style={styles.center}>
          <Txt variant="bodySm" center style={styles.hint}>
            Touche l’écran pour commencer
          </Txt>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  layer: { ...StyleSheet.absoluteFill, zIndex: 60, backgroundColor: 'rgba(0,0,0,0.72)' },
  fill: { flex: 1 },
  top: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bottom: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hint: { color: '#ffffff' },
});
