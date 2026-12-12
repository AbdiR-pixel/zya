import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Bloub, type BloubMood } from '@/components/brand/Bloub';
import type { Icon as AppIcon } from '@/components/icons';
import { spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';
import { Button } from './Button';
import { Surface } from './Surface';
import { Txt } from './Txt';

export type EmptyStateProps = {
  icon: AppIcon;
  title: string;
  description: string;
  actionLabel?: string;
  /** Montre Bloub à la place de l'icône. */
  mascot?: boolean;
  /** Humeur de Bloub quand il est montré. */
  mood?: BloubMood;
  onAction?: () => void;
};

/** Un écran vide explique quoi faire ensuite et propose l'action. Bloub y est curieux, pas triste. */
export function EmptyState({ icon: Glyph, title, description, actionLabel, onAction, mascot, mood = 'curious' }: EmptyStateProps) {
  const { colors } = useTheme();
  return (
    <Surface tone="card" interlock="sun" style={styles.container}>
      {mascot ? (
        <Bloub size={96} mood={mood} pokable />
      ) : (
        <View style={[styles.window, { backgroundColor: colors.mood.lagoon.soft }]}>
          <Glyph size={28} color={colors.primaryStrong} weight="fill" />
        </View>
      )}
      <View style={styles.text}>
        <Txt variant="cardTitle" center accessibilityRole="header">
          {title}
        </Txt>
        <Txt variant="bodySm" tone="muted" center>
          {description}
        </Txt>
      </View>
      {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} fullWidth={false} style={styles.action} /> : null}
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xl, paddingHorizontal: spacing.lg },
  window: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  text: { gap: spacing.xs, alignItems: 'center' },
  action: { alignSelf: 'center' },
});
