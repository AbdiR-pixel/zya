import { useVideoPlayer, VideoView } from 'expo-video';
import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { radius } from '@/constants/spacing';
import { useTheme } from '@/theme';

const SOURCE = require('../../../assets/onboarding/demo.mp4');

/** Rapport largeur / hauteur de l'enregistrement. */
const ASPECT = 720 / 1480;
/** Hauteur réservée au titre, au bouton et aux marges de la page. */
const RESERVED_HEIGHT = 330;
const MAX_WIDTH = 240;

/**
 * Démonstration de l'app dans un cadre de téléphone : muette, en boucle, embarquée pour marcher
 * hors ligne. Avec mouvement réduit, elle reste sur sa première image.
 * Le texte de la page dit ce que montre la vidéo : elle n'est pas nécessaire pour comprendre.
 */
export function DemoVideo() {
  const { colors, reduceMotion } = useTheme();
  const { height } = useWindowDimensions();
  const player = useVideoPlayer(SOURCE, (instance) => {
    instance.loop = true;
    instance.muted = true;
    if (!reduceMotion) instance.play();
  });
  const frameHeight = Math.max(240, Math.min(height - RESERVED_HEIGHT, MAX_WIDTH / ASPECT));

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Démonstration : on change de cours, on importe un PDF, puis on révise une carte."
      style={[
        styles.frame,
        { height: frameHeight, width: frameHeight * ASPECT, borderColor: colors.surfaceMuted, backgroundColor: colors.canvas },
      ]}
    >
      <VideoView player={player} style={styles.video} contentFit="cover" nativeControls={false} surfaceType="textureView" />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { alignSelf: 'center', borderRadius: radius.xxl, borderWidth: 6, overflow: 'hidden' },
  video: { flex: 1 },
});
