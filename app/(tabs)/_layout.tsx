import React from 'react';
import { t } from '@/i18n';
import { StyleSheet, View } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { GearSix, House, Notebook, Stats, type Icon as AppIcon } from '@/components/icons';
import { FloatingTabBar } from '@/components/kit/FloatingTabBar';
import { CoachMarks } from '@/components/onboarding/CoachMarks';
import { useSettings } from '@/features/settings/settings.store';
import { subjectsRepository } from '@/db/subjects.repository';
import { nextToStudy } from '@/features/progress/buddy';

/**
 * Onglets de la barre, dans l'ordre : Accueil, Matières | lecture | Progrès, Réglages.
 * Le Fil reste un écran des onglets mais sort de la barre : on y entre depuis l'accueil.
 */
const PILL: Record<string, { label: string; icon: AppIcon }> = {
  index: { label: 'Accueil', icon: House },
  library: { label: 'Matières', icon: Notebook },
  progress: { label: 'Progrès', icon: Stats },
  settings: { label: 'Réglages', icon: GearSix },
};
const ORDER = ['index', 'library', 'progress', 'settings'];

export default function TabsLayout() {
  const { settings, update } = useSettings();
  const router = useRouter();

  // Bouton lecture : même chose que « Commencer » sur l'accueil.
  const startToday = async () => {
    const subject = nextToStudy(await subjectsRepository.listWithStats());
    if (subject) router.push(`/study/setup?subjectId=${subject.id}`);
    else router.navigate(`/library?create=${Date.now()}`);
  };

  return (
    <View style={styles.root}>
      <Tabs
        screenOptions={{ headerShown: false, animation: 'shift' }}
        tabBar={({ state, navigateToTab }) => {
          const active = state.routes[state.index];
          // Les autres pages (Fil, matière, révision) s’affichent sans barre.
          if (!active || !PILL[active.name]) return null;
          const items = state.routes
            .filter((route) => PILL[route.name])
            .sort((a, b) => ORDER.indexOf(a.name) - ORDER.indexOf(b.name))
            .map((route) => ({ key: route.key, label: t(PILL[route.name]?.label ?? ''), icon: PILL[route.name]!.icon }));
          return (
            <FloatingTabBar
              items={items}
              activeKey={active.key}
              onSelect={(key) => navigateToTab(key)}
              onPlay={() => void startToday()}
              playLabel="Lancer la révision du jour"
            />
          );
        }}
      >
        <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
        <Tabs.Screen name="library" options={{ title: 'Matières' }} />
        <Tabs.Screen name="progress" options={{ title: 'Progrès' }} />
        <Tabs.Screen name="feed" options={{ title: 'Fil' }} />
        <Tabs.Screen name="settings" options={{ title: 'Réglages' }} />
      </Tabs>
      {settings.coachSeen ? null : <CoachMarks onDone={() => update('coachSeen', true)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
