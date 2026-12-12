import React, { useEffect } from 'react';
import { t } from '@/i18n';
import { Keyboard, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKeyboard } from '@/components/primitives/keyboard';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';

export type BottomSheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

/** Marges autour du contenu défilant : titre, cadre et bord haut de l'écran. */
const SHEET_CHROME = 88;

/**
 * Feuille modale qui entre et sort par le bas, geste de fermeture compris.
 * Le contenu garde sa marge sur tous les côtés, remonte au-dessus du clavier et défile si l'écran est petit.
 */
export function BottomSheet({ visible, title, onClose, children }: BottomSheetProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const keyboard = useKeyboard();
  const lift = Math.max(0, keyboard.height - insets.bottom);

  // Sans ça, le clavier reste ouvert après la fermeture et recouvre la navigation du bas.
  useEffect(() => {
    if (!visible) Keyboard.dismiss();
  }, [visible]);

  const maxHeight = Math.max(200, height - insets.top - insets.bottom - lift - SHEET_CHROME);
  return (
    <Sheet open={visible} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="bottom" closeLabel={t('Fermer')} style={{ marginBottom: lift }}>
        <SheetHeader>
          <SheetTitle style={typography.cardTitle}>{t(title)}</SheetTitle>
        </SheetHeader>
        <ScrollView
          style={{ maxHeight }}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </SheetContent>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg },
});
