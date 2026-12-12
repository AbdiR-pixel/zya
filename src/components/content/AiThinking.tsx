import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Bloub } from '@/components/brand/Bloub';
import { Sparkles } from '@/components/icons';
import { Surface, Txt } from '@/components/kit';
import { AsciiReveal } from '@/components/motion/AsciiReveal';
import { radius, spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';

/** Pendant la génération : Bloub lit le cours. Annoncé aux lecteurs d'écran. */
export function AiThinking({ ai }: { ai: boolean }) {
  return (
    <Surface style={styles.thinking} accessibilityLiveRegion="polite">
      <Bloub size={88} mood="questioning" />
      <View style={styles.text}>
        <AsciiReveal text={ai ? 'Bloub lit ton cours' : 'Préparation des cartes'} variant="cardTitle" loop />
        <Txt variant="bodySm" tone="muted" center>
          {ai
            ? 'L’IA écrit des questions, des QCM et des explications simples. Ça peut prendre une demi-minute.'
            : 'Les cartes sont préparées sur ton téléphone, sans connexion.'}
        </Txt>
      </View>
    </Surface>
  );
}

/** Petite étiquette braise : ces cartes viennent de l'IA, elles se relisent avant d'être gardées. */
export function AiBadge() {
  const { colors } = useTheme();
  return (
    <View style={[styles.badge, { backgroundColor: colors.primarySoft }]}>
      <Sparkles size={16} color={colors.primaryStrong} weight="fill" />
      <Txt variant="caption" style={{ color: colors.primaryStrong }}>
        Cartes écrites par l’IA · relis-les avant de les garder
      </Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  thinking: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xl },
  text: { alignItems: 'center', gap: spacing.xs },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs + 2,
  },
});
