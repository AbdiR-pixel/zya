import React, { useState } from 'react';
import { t } from '@/i18n';
import { Linking, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CaretLeft, Check } from '@/components/icons';
import { Button, IconButton, PressableScale, Surface, TwoTone, Txt } from '@/components/kit';
import { Bloub } from '@/components/brand/Bloub';
import { Aurora } from '@/components/motion/Aurora';
import { DemoVideo } from '@/components/onboarding/DemoVideo';
import { FloatingCards, HeatScene, ImportScene, PhoneScene } from '@/components/onboarding/OnboardingScenes';
import { SUBJECT_ICONS, SubjectIcon } from '@/components/subjects/SubjectIcon';
import { Checkbox } from '@/components/ui/checkbox';
import { LEGAL_LINKS } from '@/constants/links';
import { MIN_TOUCH, radius, spacing } from '@/constants/spacing';
import { useSettings } from '@/features/settings/settings.store';
import { subjectService } from '@/features/subjects/subject.service';
import { useTheme } from '@/theme';

/** ASH proposait de créer des matières ici. Zya arrive avec ses cours : le choix est masqué. */
const SHOW_SUBJECT_CHOICES = false;

type StepKey = 'welcome' | 'hook' | 'demo' | 'import' | 'progress' | 'subjects' | 'ready';

type Step = { key: StepKey; dim: string; bright: string; cta: string };

const STEPS: Step[] = [
  { key: 'welcome', dim: 'Bienvenue sur Zya', bright: 'Tes cours deviennent des cartes', cta: 'C’est parti' },
  { key: 'hook', dim: 'Tu relis tes cours', bright: 'et le lendemain, tout s’est envolé ?', cta: 'Montre-moi' },
  { key: 'demo', dim: 'Zya en action', bright: 'Choisis, importe, révise', cta: 'Continuer' },
  { key: 'import', dim: 'Importe un cours', bright: 'les cartes se préparent toutes seules', cta: 'Continuer' },
  { key: 'progress', dim: 'Chaque session compte', bright: 'et tes progrès se voient', cta: 'Continuer' },
  // Zya : pas d'étape « Qu'est-ce que tu révises ? », ses cours (circuits, statistique) sont déjà installés.
  { key: 'subjects', dim: 'Tes cours sont déjà là', bright: 'Fais défiler le fil, puis attaque les problèmes', cta: 'Continuer' },
  { key: 'ready', dim: 'Tout est prêt', bright: 'À toi de jouer', cta: 'Commencer à réviser' },
];

const SUBJECT_CHOICES: { icon: string; name: string }[] = [
  { icon: 'math', name: 'Maths' },
  { icon: 'physics', name: 'Physique' },
  { icon: 'computer', name: 'Informatique' },
  { icon: 'chemistry', name: 'Chimie' },
  { icon: 'languages', name: 'Langues' },
  { icon: 'biology', name: 'Biologie' },
];

const LAST = STEPS.length - 1;
/** Sous cette hauteur, le dernier écran retire l'aperçu : la case de consentement doit rester visible. */
const COMPACT_HEIGHT = 700;

function SubjectChoice({ icon, name, selected, onToggle }: { icon: string; name: string; selected: boolean; onToggle: () => void }) {
  const { colors } = useTheme();
  const tint = colors.tints[SUBJECT_ICONS.find((option) => option.key === icon)?.tint ?? 'blue'];
  return (
    <PressableScale
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={name}
      onPress={onToggle}
      scaleTo={0.97}
      style={[
        styles.choice,
        {
          backgroundColor: selected ? tint.soft : colors.surface,
          borderColor: selected ? tint.strong : colors.hairline,
        },
      ]}
    >
      <SubjectIcon value={icon} size={36} filled={selected} onCard={selected} />
      <Txt variant="cardTitle" style={styles.choiceName}>
        {name}
      </Txt>
      <View style={[styles.tick, { backgroundColor: selected ? tint.strong : colors.surfaceMuted }]}>
        {selected ? <Check size={16} color={tint.soft} weight="bold" /> : null}
      </View>
    </PressableScale>
  );
}

/**
 * Parcours d'accueil : quelques écrans courts, un titre en deux tons, une seule action.
 * Le consentement reste obligatoire : « Passer » mène au dernier écran, jamais à l'app.
 */
export default function OnboardingScreen() {
  const { colors, reduceMotion } = useTheme();
  const { update } = useSettings();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);
  const step = STEPS[index] as Step;
  const isLast = index === LAST;

  const toggleSubject = (icon: string) =>
    setChosen((current) => (current.includes(icon) ? current.filter((item) => item !== icon) : [...current, icon]));

  const finish = async () => {
    // Les matières choisies sont créées ici. Un échec n'empêche pas d'entrer dans l'app.
    for (const choice of SUBJECT_CHOICES) {
      if (chosen.includes(choice.icon)) {
        await subjectService.create({ name: t(choice.name), emoji: choice.icon }).catch(() => undefined);
      }
    }
    update('consentAt', Date.now());
    update('onboarded', true);
  };

  const onCta = () => {
    if (isLast) void finish();
    else setIndex(index + 1);
  };

  const entering = reduceMotion ? FadeIn.duration(120) : FadeInDown.duration(260);
  const showPhone = height >= COMPACT_HEIGHT;

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas }]}>
      <Aurora />

      {step.key === 'welcome' ? (
        <View
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={StyleSheet.absoluteFill}
        >
          <FloatingCards />
        </View>
      ) : null}

      <View style={[styles.top, { paddingTop: insets.top + spacing.xs }]}>
        {index > 0 ? (
          <IconButton icon={CaretLeft} label="Revenir en arrière" tone="plain" onPress={() => setIndex(index - 1)} />
        ) : (
          <View style={styles.topSpacer} />
        )}
        {index > 0 && !isLast ? (
          <PressableScale
            accessibilityRole="button"
            accessibilityLabel="Passer la présentation"
            onPress={() => setIndex(LAST)}
            scaleTo={0.96}
            style={styles.skip}
          >
            <Txt variant="bodyStrong" tone="muted">
              Passer
            </Txt>
          </PressableScale>
        ) : null}
      </View>

      <Animated.View key={step.key} entering={entering} exiting={FadeOut.duration(100)} style={styles.flex}>
        <ScrollView
          contentContainerStyle={[styles.body, step.key === 'subjects' && SHOW_SUBJECT_CHOICES && styles.bodyTop]}
          showsVerticalScrollIndicator={false}
        >
          {step.key === 'demo' ? <DemoVideo /> : null}
          {step.key === 'import' ? <ImportScene /> : null}
          {step.key === 'progress' ? <HeatScene /> : null}
          {step.key === 'ready' && showPhone ? <PhoneScene /> : null}

          {step.key === 'welcome' ? <Bloub size={112} mood="hello" pokable /> : null}
          <TwoTone dim={step.dim} bright={step.bright} center={step.key === 'subjects' && SHOW_SUBJECT_CHOICES} />

          {step.key === 'subjects' && SHOW_SUBJECT_CHOICES ? (
            <View style={styles.choices}>
              {SUBJECT_CHOICES.map((choice) => (
                <SubjectChoice
                  key={choice.icon}
                  icon={choice.icon}
                  name={choice.name}
                  selected={chosen.includes(choice.icon)}
                  onToggle={() => toggleSubject(choice.icon)}
                />
              ))}
              <Txt variant="caption" tone="muted" center>
                Choisis-en autant que tu veux. Tu pourras en ajouter plus tard.
              </Txt>
            </View>
          ) : null}

          {step.key === 'ready' ? (
            <Surface style={styles.legal}>
              <View style={styles.links}>
                {LEGAL_LINKS.map((link) => (
                  <PressableScale
                    key={link.url}
                    accessibilityRole="link"
                    accessibilityLabel={link.label}
                    accessibilityHint="Ouvre la page dans le navigateur"
                    onPress={() => void Linking.openURL(link.url)}
                    style={styles.link}
                  >
                    <Txt variant="caption" style={[styles.linkText, { textDecorationColor: colors.ink }]}>
                      {link.label}
                    </Txt>
                  </PressableScale>
                ))}
              </View>
              <View style={styles.consent}>
                <Checkbox
                  checked={accepted}
                  onCheckedChange={(next) => setAccepted(Boolean(next))}
                  accessibilityLabel="J’accepte les conditions d’utilisation et j’ai lu la politique de confidentialité."
                />
                <Pressable
                  style={styles.consentLabel}
                  onPress={() => setAccepted((value) => !value)}
                  accessible={false}
                  importantForAccessibility="no-hide-descendants"
                >
                  <Txt variant="bodySm">J’accepte les conditions d’utilisation et j’ai lu la politique de confidentialité.</Txt>
                </Pressable>
              </View>
            </Surface>
          ) : null}
        </ScrollView>
      </Animated.View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        {isLast && !accepted ? (
          <Txt variant="caption" center accessibilityLiveRegion="polite" style={{ color: colors.ink }}>
            Coche la case pour continuer.
          </Txt>
        ) : null}
        <Button label={step.cta} variant="hero" onPress={onCta} disabled={isLast && !accepted} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
    minHeight: MIN_TOUCH,
  },
  topSpacer: { width: MIN_TOUCH, height: MIN_TOUCH },
  skip: { minHeight: MIN_TOUCH, justifyContent: 'center', paddingHorizontal: spacing.sm },
  body: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: spacing.lg, gap: spacing.lg, paddingBottom: spacing.md },
  bodyTop: { justifyContent: 'flex-start' },
  choices: { gap: spacing.xs },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 60,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  choiceName: { flex: 1 },
  tick: { width: 28, height: 28, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
  legal: { gap: spacing.xs },
  links: { flexDirection: 'row', flexWrap: 'wrap', columnGap: spacing.sm },
  link: { minHeight: 36, justifyContent: 'center' },
  linkText: { textDecorationLine: 'underline' },
  consent: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  consentLabel: { flex: 1 },
  footer: { paddingHorizontal: spacing.lg, gap: spacing.xs },
});
