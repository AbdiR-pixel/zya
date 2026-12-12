import React from 'react';
import { CaretRight, FilePdf, FileText, type Icon as AppIcon, PencilSimple } from '@/components/icons';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { PressableScale, Screen, Surface, Txt } from '@/components/kit';
import { radius, spacing } from '@/constants/spacing';
import { useTheme } from '@/theme';

type Method = { icon: AppIcon; title: string; description: string; route: string };

/**
 * Ajout de contenu (§11). Trois portes d'entrée explicites : on peut commencer
 * très simplement, sans jamais dépendre d'un traitement automatique.
 */
export default function AddContentScreen() {
  const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
  const router = useRouter();
  const { colors } = useTheme();

  const methods: Method[] = [
    {
      icon: FilePdf,
      title: 'Importer un PDF',
      description: 'Un cours au format PDF, lu directement sur le téléphone',
      route: `/content/import-pdf?subjectId=${subjectId}`,
    },
    {
      icon: FileText,
      title: 'Coller du texte',
      description: 'Un extrait, des notes, un résumé',
      route: `/content/import-text?subjectId=${subjectId}`,
    },
    {
      icon: PencilSimple,
      title: 'Créer une carte',
      description: 'Une question et sa réponse, à la main',
      route: `/content/manual-card?subjectId=${subjectId}`,
    },
  ];

  return (
    <Screen title="Ajouter du contenu" onBack={() => router.back()}>
      <View style={styles.list}>
        {methods.map((method) => (
          <PressableScale
            key={method.title}
            accessibilityRole="button"
            accessibilityLabel={method.title}
            accessibilityHint={method.description}
            onPress={() => router.push(method.route)}
            scaleTo={0.985}
          >
            <Surface style={styles.row}>
              <View style={[styles.tile, { backgroundColor: colors.primarySoft }]}>
                <method.icon size={24} color={colors.primary} />
              </View>
              <View style={styles.text}>
                <Txt variant="cardTitle">{method.title}</Txt>
                <Txt variant="caption" tone="muted">
                  {method.description}
                </Txt>
              </View>
              <CaretRight size={20} color={colors.inkMuted} />
            </Surface>
          </PressableScale>
        ))}
      </View>
      <Txt variant="caption" tone="faint">
        Les fichiers restent sur ton téléphone. Rien n’est envoyé sur Internet.
      </Txt>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  tile: { width: 48, height: 48, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 2 },
});
