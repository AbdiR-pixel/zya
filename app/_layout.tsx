import React, { useEffect, useState } from 'react';
import { setLanguage, type Language } from '@/i18n';
import { View } from 'react-native';
import { useFonts } from 'expo-font';
import { Caveat_500Medium } from '@expo-google-fonts/caveat/500Medium';
import { BricolageGrotesque_600SemiBold } from '@expo-google-fonts/bricolage-grotesque/600SemiBold';
import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque/800ExtraBold';
import { Figtree_400Regular } from '@expo-google-fonts/figtree/400Regular';
import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import { Figtree_600SemiBold } from '@expo-google-fonts/figtree/600SemiBold';
import { Figtree_700Bold } from '@expo-google-fonts/figtree/700Bold';
import { Figtree_800ExtraBold } from '@expo-google-fonts/figtree/800ExtraBold';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ToastProvider } from '@/components/kit';
import { LaunchScreen } from '@/components/motion/LaunchScreen';
import { fonts } from '@/components/primitives/font';
import { PortalHost } from '@/components/primitives/portal';
import { fontFamilies } from '@/constants/typography';
import { getDatabase } from '@/db/database';
import { SettingsProvider, useSettings } from '@/features/settings/settings.store';
import { ThemeProvider, useTheme } from '@/theme';

fonts.sans = fontFamilies.body;
fonts.heading = fontFamilies.heading;

/** Ouvre la base une fois au lancement pour que le premier écran soit déjà chaud. */
function useDatabaseReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    getDatabase()
      .catch(() => undefined)
      .finally(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, []);
  return ready;
}

function RootNavigator() {
  const { colors, isDark } = useTheme();
  const { settings, ready: settingsReady } = useSettings();
  const databaseReady = useDatabaseReady();
  const [launching, setLaunching] = useState(true);
  // En cas d'échec de chargement, l'app continue avec la police système.
  const [fontsLoaded, fontsError] = useFonts({
    BricolageGrotesque_600SemiBold,
    BricolageGrotesque_700Bold,
    BricolageGrotesque_800ExtraBold,
    Caveat_500Medium,
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
    Figtree_800ExtraBold,
  });
  const ready = settingsReady && databaseReady && (fontsLoaded || Boolean(fontsError));

  // Zya : ses cours sont en français, toute l'interface aussi, quelle que soit la langue du téléphone.
  // (ASH suivait la langue du téléphone ; les traductions anglaises restent dans src/i18n.)
  const language: Language = 'fr';
  setLanguage(language);

  // Sans consentement enregistré, l'onboarding s'affiche, même avec un ancien drapeau `onboarded`.
  const needsOnboarding = !settings.onboarded || settings.consentAt === null;

  if (!ready) {
    // Même couleur que l'écran natif : aucun saut avant l'écran de lancement.
    return <View style={{ flex: 1, backgroundColor: colors.launchTop }} />;
  }

  return (
    // Le fond suit le thème : aucun éclair blanc pendant le passage d'un écran à l'autre.
    <View key={language} style={{ flex: 1, backgroundColor: colors.canvas }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.canvas },
          animation: 'slide_from_right',
          animationDuration: 200,
        }}
      >
        <Stack.Protected guard={!needsOnboarding}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="study/session" options={{ animation: 'fade', gestureEnabled: false }} />
          <Stack.Screen name="study/recap" options={{ animation: 'fade', gestureEnabled: false }} />
          {/* Protégé lui aussi : sinon, sans consentement, le routeur ouvre « Compte » au lieu de l'onboarding. */}
          <Stack.Screen name="account" />
          <Stack.Screen name="progress" />
        </Stack.Protected>
        <Stack.Protected guard={needsOnboarding}>
          <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        </Stack.Protected>
      </Stack>
      {launching ? <LaunchScreen onDone={() => setLaunching(false)} /> : null}
    </View>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <SettingsProvider>
          <ThemeProvider>
            <ToastProvider>
              <RootNavigator />
              <PortalHost />
            </ToastProvider>
          </ThemeProvider>
        </SettingsProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
