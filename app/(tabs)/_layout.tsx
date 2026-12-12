import React from 'react';
import { t } from '@/i18n';
import { StyleSheet, View } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { BookOpen, House, Play, type Icon as AppIcon } from '@/components/icons';
import { FloatingTabBar } from '@/components/kit/FloatingTabBar';
import { CoachMarks } from '@/components/onboarding/CoachMarks';
import { useSettings } from '@/features/settings/settings.store';
import { useTheme } from '@/theme';

/** Les zones de la pilule. Progrès et Réglages s'ouvrent depuis le haut de l'accueil. */
const PILL: Record<string, { label: string; icon: AppIcon }> = {
  index: { label: 'Accueil', icon: House },
  feed: { label: 'Fil', icon: Play },
  library: { label: 'Cours', icon: BookOpen },
};

export default function TabsLayout() {
  const { colors } = useTheme();
  const { settings, update } = useSettings();
  const router = useRouter();

  return (
    <View style={styles.root}>
      <Tabs
        screenOptions={{ headerShown: false, animation: 'shift' }}
        tabBar={({ state, navigateToTab }) => {
          const active = state.routes[state.index];
          // Progrès et Réglages sont des pages pleines, avec un retour en haut.
          if (!active || !PILL[active.name]) return null;
          const items = state.routes
            .filter((route) => PILL[route.name])
            .map((route) => ({ key: route.key, label: t(PILL[route.name]?.label ?? ''), icon: PILL[route.name]!.icon }));
          return (
            <FloatingTabBar
              items={items}
              activeKey={active.key}
              onSelect={(key) => navigateToTab(key)}
              onAdd={() => router.navigate(`/library?create=${Date.now()}`)}
              addLabel="Ajouter une matière"
            />
          );
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
        <Tabs.Screen name="feed" options={{ title: 'Fil' }} />
        <Tabs.Screen name="library" options={{ title: 'Cours' }} />
        <Tabs.Screen name="progress" options={{ title: 'Progrès' }} />
        <Tabs.Screen name="settings" options={{ title: 'Réglages' }} />
      </Tabs>
      {settings.coachSeen ? null : <CoachMarks onDone={() => update('coachSeen', true)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
