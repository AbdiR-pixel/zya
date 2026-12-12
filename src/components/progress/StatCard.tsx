import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { Icon as AppIcon } from '@/components/icons';
import { Surface, Txt } from '@/components/kit';
import type { TintName } from '@/constants/colors';
import { radius, spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';

export type StatCardProps = { icon: AppIcon; label: string; value: string; tint?: TintName };

export function StatCard({ icon: StatIcon, label, value, tint = 'blue' }: StatCardProps) {
  const { colors } = useTheme();
  return (
    <Surface style={styles.card} accessible accessibilityLabel={`${label} : ${value}`}>
      <View style={[styles.icon, { backgroundColor: colors.tints[tint].soft }]}>
        <StatIcon size={20} color={colors.tints[tint].strong} weight="fill" />
      </View>
      <Txt variant="sectionTitle">{value}</Txt>
      <Txt variant="caption" tone="muted">
        {label}
      </Txt>
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: { flexGrow: 1, flexBasis: '46%', gap: 4 },
  icon: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
});
