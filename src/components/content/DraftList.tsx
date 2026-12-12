import React from 'react';
import { Check } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { Badge, PressableScale, Surface, Txt } from '@/components/kit';
import { radius, spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';
import type { DraftCard } from '@/types';

export type DraftListProps = {
  drafts: DraftCard[];
  onToggle: (tempId: string) => void;
};

/**
 * Prévisualisation avant création (§12.1).
 * Rien n'est enregistré tant que l'utilisatrice n'a pas choisi : elle garde la main
 * sur chaque carte, une par une.
 */
export function DraftList({ drafts, onToggle }: DraftListProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.list}>
      {drafts.map((draft) => (
        <PressableScale
          key={draft.tempId}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: draft.selected }}
          accessibilityLabel={draft.question}
          accessibilityHint={draft.selected ? 'Ne pas créer cette carte' : 'Créer cette carte'}
          onPress={() => onToggle(draft.tempId)}
          scaleTo={0.99}
        >
          <Surface
            style={[
              styles.card,
              { borderColor: draft.selected ? colors.primary : colors.hairline },
            ]}
          >
            <View style={styles.head}>
              <Badge label={draft.type === 'mcq' ? 'QCM' : 'FICHE'} tone="primary" />
              <View style={styles.spacer} />
              <View
                style={[
                  styles.check,
                  {
                    borderColor: draft.selected ? colors.primary : colors.hairline,
                    backgroundColor: draft.selected ? colors.primary : 'transparent',
                  },
                ]}
              >
                {draft.selected ? <Check size={20} color={colors.onPrimary} weight="bold" /> : null}
              </View>
            </View>
            <Txt variant="bodyStrong" raw>{draft.question}</Txt>
            <Txt variant="bodySm" tone="muted" numberOfLines={3} raw>
              {draft.answer}
            </Txt>
          </Surface>
        </PressableScale>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.xs },
  card: { gap: spacing.xxs },
  head: { flexDirection: 'row', alignItems: 'center' },
  spacer: { flex: 1 },
  check: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
