import React, { useState } from 'react';
import { t } from '@/i18n';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Switch } from '@/components/ui/switch';
import Animated, { FadeIn, FadeInDown, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell, CaretLeft, Check, Fingerprint } from '@/components/icons';
import { HardShadow, SHADOW, Txt, useToast } from '@/components/kit';
import { fontFamilies } from '@/constants/typography';
import { Bloub } from '@/components/brand/Bloub';
import { GoogleButton } from '@/components/account/GoogleButton';
import { LockArt } from '@/components/lock/LockArt';
import { COURSES, UPCOMING } from '@/content';
import { LEGAL_LINKS } from '@/constants/links';
import type { MoodColor } from '@/constants/colors';
import { MIN_TOUCH } from '@/constants/spacing';
import { useAccount } from '@/features/account/useAccount';
import { downloadAndRestore } from '@/features/account/backup.service';
import { googleEnabled, signInWithGoogle } from '@/features/account/google';
import { canLock } from '@/features/settings/app-lock';
import { enableDailyReminder } from '@/features/settings/notifications.service';
import { useSettings } from '@/features/settings/settings.store';
import { SESSION_SIZES, type SessionSize } from '@/features/study/session-size';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';

/**
 * Premier lancement, d'après la maquette ASH « Mood Blocks » : un écran = une couleur d'humeur,
 * un titre, une action. Accueil (soleil), essai d'une carte (lilas), rythme (ciel), cours et
 * conditions (mousse), « Garde Zya privée » (lilas, verrou par empreinte, visage ou code du téléphone),
 * puis sauvegarde facultative (lilas) si le serveur est configuré.
 * « Passer » mène à l'écran des cours, dont le bouton vaut acceptation des conditions (ligne sous le bouton).
 */
type StepKey = 'welcome' | 'try' | 'pace' | 'courses' | 'privacy' | 'sync';

const STEPS: { key: StepKey; mood: MoodColor }[] = [
  { key: 'welcome', mood: 'sun' },
  { key: 'try', mood: 'lilac' },
  { key: 'pace', mood: 'sky' },
  { key: 'courses', mood: 'moss' },
  { key: 'privacy', mood: 'lilac' },
  ...(googleEnabled ? [{ key: 'sync' as const, mood: 'lilac' as const }] : []),
];
const CONSENT_STEP = STEPS.findIndex((step) => step.key === 'courses');

/** Une carte de son cours de circuits, pour essayer le geste. */
const DEMO = {
  topic: 'Circuits électriques',
  question: 'Une source de 12 V en série avec 4 Ω équivaut à :',
  answer: 'Une source de 3 A en parallèle avec 4 Ω (I = 12 / 4).',
};

const INK_TODO = 'rgba(22,20,15,0.18)';

/** Texte en Bricolage (titres) ou Figtree (corps), à la taille de la maquette. */
function T({ font, size, color, style, ...rest }: React.ComponentProps<typeof Txt> & { font: string; size: number; color?: string }) {
  const { colors } = useTheme();
  return <Txt {...rest} style={[{ fontFamily: font, fontSize: size, lineHeight: Math.round(size * 1.25), color: color ?? colors.ink }, style]} />;
}

function Title({ children, size = 34 }: { children: string; size?: number }) {
  return (
    <T font={fontFamilies.display} size={size} style={{ lineHeight: Math.round(size * 1.08), letterSpacing: -0.5 }} accessibilityRole="header">
      {children}
    </T>
  );
}

/** Écran 2 : une carte à retourner, puis « À revoir » ou « Je savais ». Bloub dépasse derrière. */
function TryCard() {
  const { colors } = useTheme();
  const [flipped, setFlipped] = useState(false);
  const [grade, setGrade] = useState<'again' | 'knew' | null>(null);
  return (
    <View style={styles.tryWrap}>
      <View style={styles.tryStage}>
        <View style={styles.tryBloub} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Bloub size={100} ink mood={grade === 'knew' ? 'happy' : grade === 'again' ? 'curious' : flipped ? 'thinking' : 'idle'} />
        </View>
        <HardShadow
          offset={8}
          radius={32}
          accessibilityRole="button"
          accessibilityLabel={flipped ? `${DEMO.question} ${DEMO.answer}` : DEMO.question}
          accessibilityHint={flipped ? undefined : t('Retourne la carte')}
          onPress={() => setFlipped(true)}
          style={[styles.tryCard, { transform: [{ rotate: '-3deg' }] }]}
        >
          <T font={fontFamilies.bodyBold} size={11} color={colors.mood.lilac.strong} style={styles.eyebrow}>
            {t('Question · {0}', DEMO.topic)}
          </T>
          <T font={fontFamilies.heading} size={23} raw>
            {DEMO.question}
          </T>
          <View style={[styles.divider, { backgroundColor: colors.mood.lilac.soft }]} />
          {flipped ? (
            <Animated.View entering={FadeIn.duration(180)}>
              <T font={fontFamilies.body} size={15} raw>
                {DEMO.answer}
              </T>
            </Animated.View>
          ) : (
            <T font={fontFamilies.body} size={15} color={colors.inkMuted}>
              Touche la carte pour voir la réponse
            </T>
          )}
          {flipped ? (
            <View style={styles.gradeRow}>
              <HardShadow
                offset={3}
                radius={17}
                color={colors.mood.coral.soft}
                accessibilityRole="button"
                accessibilityState={{ selected: grade === 'again' }}
                accessibilityLabel="À revoir"
                onPress={() => setGrade('again')}
                style={styles.grade}
              >
                <T font={fontFamilies.bodyBlack} size={15} color={colors.mood.coral.strong}>
                  À revoir
                </T>
              </HardShadow>
              <HardShadow
                offset={3}
                radius={17}
                color={colors.mood.moss.strong}
                accessibilityRole="button"
                accessibilityState={{ selected: grade === 'knew' }}
                accessibilityLabel="Je savais"
                onPress={() => setGrade('knew')}
                style={styles.grade}
              >
                <T font={fontFamilies.bodyBlack} size={15} color="#FFFFFF">
                  Je savais
                </T>
              </HardShadow>
            </View>
          ) : null}
        </HardShadow>
      </View>
      <T font={fontFamilies.body} size={13} accessibilityLiveRegion="polite">
        {grade === 'knew'
          ? 'Bien joué : cette carte reviendra plus tard.'
          : grade === 'again'
            ? 'Pas grave : elle revient vite, jusqu’à ce que tu la saches.'
            : '« Je savais » éloigne la carte. « À revoir » la ramène vite.'}
      </T>
    </View>
  );
}

const PACE_HEIGHTS = [140, 205, 270];

/** Écran 3 : trois colonnes de hauteur croissante, Bloub s'assoit sur celle qu'on choisit. */
function PacePicker({ value, onChange }: { value: SessionSize; onChange: (next: SessionSize) => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.pace} accessibilityRole="radiogroup">
      {SESSION_SIZES.map((size, index) => {
        const selected = size === value;
        const height = PACE_HEIGHTS[index] ?? 140;
        const text = selected ? colors.canvas : colors.ink;
        return (
          <View key={size} style={styles.paceCol}>
            {selected ? (
              <Animated.View
                entering={FadeInDown.duration(220)}
                style={[styles.paceBloub, { bottom: height - 4 }]}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                <Bloub size={112} mood="happy" ink />
              </Animated.View>
            ) : null}
            <HardShadow
              offset={5}
              radius={26}
              color={selected ? colors.ink : colors.raised}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={t('{0} cartes par session', size)}
              onPress={() => {
                haptics.select();
                onChange(size);
              }}
              style={[styles.paceBlock, { height }]}
            >
              <T font={fontFamilies.display} size={21} color={text}>
                {t('{0} cartes', size)}
              </T>
              <T font={fontFamilies.bodyStrong} size={13} color={text}>
                par session
              </T>
            </HardShadow>
          </View>
        );
      })}
    </View>
  );
}

export default function OnboardingScreen() {
  const { colors, reduceMotion } = useTheme();
  const { settings, update } = useSettings();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const account = useAccount();
  const [index, setIndex] = useState(0);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  // Le verrou est proposé allumé ; il n'est enregistré qu'au « Continuer ».
  const [lockChoice, setLockChoice] = useState(true);
  const step = STEPS[index]!;
  const isLast = index === STEPS.length - 1;
  // Connectée : l'écran de fin passe au soleil.
  const done = step.key === 'sync' && signedIn;
  const mood = colors.mood[done ? 'sun' : step.mood].fill;
  const firstName = account.me?.user.name?.trim().split(/\s+/)[0];

  const finish = (then?: () => void) => {
    update('consentAt', Date.now());
    update('onboarded', true);
    if (then) setTimeout(then, 50);
  };

  const next = async () => {
    if (step.key === 'courses') update('consentAt', Date.now());
    if (step.key === 'privacy') {
      const possible = lockChoice && (await canLock());
      update('appLock', possible);
      if (lockChoice && !possible) toast.show('Ton téléphone n’a ni code ni empreinte : ajoute-en un, puis allume le verrou dans Réglages.', 'error');
    }
    if (isLast) finish();
    else setIndex(index + 1);
  };

  const skipPrivacy = () => {
    update('appLock', false);
    if (isLast) finish();
    else setIndex(index + 1);
  };

  const toggleReminder = async (on: boolean) => {
    if (!on) {
      update('notifications', false);
      return;
    }
    const granted = await enableDailyReminder();
    update('notifications', granted);
    if (!granted) toast.show('Autorise les notifications dans les réglages du téléphone pour recevoir le rappel.', 'error');
  };

  const google = async () => {
    setGoogleBusy(true);
    const result = await signInWithGoogle('/');
    if (!result.ok) {
      setGoogleBusy(false);
      if (!result.cancelled) toast.show(result.message, 'error');
      return;
    }
    haptics.success();
    // Une sauvegarde existe déjà sur ce compte (autre téléphone) : on la récupère tout de suite.
    const restored = await downloadAndRestore();
    if (restored.ok) toast.show(restored.message, 'success');
    else if (!restored.missing) toast.show(restored.message, 'error');
    account.refresh();
    setGoogleBusy(false);
    setSignedIn(true);
  };

  const entering = reduceMotion ? FadeIn.duration(120) : FadeInDown.duration(260);
  const ctaLabel = step.key === 'welcome' ? 'C’est parti' : done ? 'On y va' : isLast ? 'Commencer à réviser' : 'Continuer';
  const openLink = (url: string) => void Linking.openURL(url);
  const [privacy, terms] = LEGAL_LINKS;

  return (
    <View style={[styles.root, { backgroundColor: mood }]}>
      <View style={[styles.top, { paddingTop: insets.top + 16 }]}>
        {index > 0 ? (
          <HardShadow
            offset={0}
            radius={14}
            hitSlop={4}
            accessibilityRole="button"
            accessibilityLabel={t('Revenir en arrière')}
            onPress={() => setIndex(index - 1)}
            style={styles.back}
          >
            <CaretLeft size={18} color={colors.ink} weight="bold" />
          </HardShadow>
        ) : null}
        <View style={styles.dashes} accessible accessibilityLabel={t('Étape {0} sur {1}', index + 1, STEPS.length)}>
          {STEPS.map((item, position) => (
            <View key={item.key} style={[styles.dash, { backgroundColor: position <= index ? colors.ink : INK_TODO }]} />
          ))}
        </View>
        {step.key === 'privacy' ? (
          <Pressable accessibilityRole="button" onPress={skipPrivacy} style={styles.skip} hitSlop={8}>
            <T font={fontFamilies.bodyBold} size={15}>
              Pas maintenant
            </T>
          </Pressable>
        ) : done ? null : step.key === 'sync' ? (
          <Pressable accessibilityRole="button" onPress={() => finish()} style={styles.skip} hitSlop={8}>
            <T font={fontFamilies.bodyBold} size={15}>
              Plus tard
            </T>
          </Pressable>
        ) : index < CONSENT_STEP ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t('Passer la présentation')} onPress={() => setIndex(CONSENT_STEP)} style={styles.skip} hitSlop={8}>
            <T font={fontFamilies.bodyBold} size={15}>
              Passer
            </T>
          </Pressable>
        ) : null}
      </View>

      <Animated.View key={step.key} entering={entering} exiting={FadeOut.duration(100)} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {step.key === 'welcome' ? (
            <>
              <View style={styles.hero} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                <View style={[styles.heroBack, { backgroundColor: colors.canvas, borderColor: colors.ink }]} />
                <View style={[styles.heroTeal, { backgroundColor: colors.primary, borderColor: colors.ink }]} />
                <Bloub size={270} mood="hello" ink pokable />
              </View>
              <View style={styles.flexEnd}>
                <Title size={38}>Tes cours, en cartes qui restent.</Title>
                <T font={fontFamilies.body} size={15}>
                  Circuits, statistique : Zya les découpe en cartes et te les ramène juste avant que tu oublies.
                </T>
              </View>
            </>
          ) : null}

          {step.key === 'try' ? (
            <>
              <Title>Essaie. Une carte, un geste.</Title>
              <TryCard />
            </>
          ) : null}

          {step.key === 'pace' ? (
            <>
              <Title>Choisis ton rythme.</Title>
              <View style={styles.flexEnd}>
                <PacePicker value={settings.sessionSize} onChange={(size) => update('sessionSize', size)} />
                <HardShadow offset={4} radius={20} style={styles.reminder}>
                  <Bell size={22} color={colors.ink} />
                  <T font={fontFamilies.bodyBold} size={15} style={styles.flex}>
                    Rappel à 18 h
                  </T>
                  <Switch accessibilityLabel={t('Rappel à 18 h')} checked={settings.notifications} onCheckedChange={(on) => void toggleReminder(on)} />
                </HardShadow>
              </View>
            </>
          ) : null}

          {step.key === 'courses' ? (
            <>
              <Title size={32}>Tes cours sont déjà là.</Title>
              <View style={styles.coursesBloub} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                <Bloub size={190} mood="success" ink />
              </View>
              <View style={styles.courses}>
                {COURSES.map((course) => (
                  <HardShadow key={course.id} offset={0} radius={18} color={colors.ink} style={styles.course} accessible accessibilityLabel={t('{0}, installé', course.name)}>
                    <Check size={16} color={colors.canvas} weight="bold" />
                    <T font={fontFamilies.bodyBlack} size={15} color={colors.canvas} raw style={styles.flex} numberOfLines={1}>
                      {course.short}
                    </T>
                  </HardShadow>
                ))}
                {UPCOMING.map((course) => (
                  <HardShadow key={course.id} offset={0} dashed radius={18} color="transparent" style={styles.course} accessible accessibilityLabel={t('{0}, bientôt', course.name)}>
                    <T font={fontFamilies.bodyBlack} size={15} raw style={styles.flex} numberOfLines={1}>
                      {course.short}
                    </T>
                    <T font={fontFamilies.bodyStrong} size={12}>
                      bientôt
                    </T>
                  </HardShadow>
                ))}
              </View>
            </>
          ) : null}

          {step.key === 'privacy' ? (
            <>
              <Title size={36}>Garde Zya privée.</Title>
              <T font={fontFamilies.body} size={15}>
                Ouvre Zya avec ton empreinte ou ton visage. Personne d’autre ne voit tes cours.
              </T>
              <LockArt />
              <View style={styles.flexEnd}>
                <HardShadow offset={4} radius={22} style={styles.lockRow}>
                  <View style={[styles.lockTile, { backgroundColor: colors.canvas }]}>
                    <Fingerprint size={22} color={colors.ink} />
                  </View>
                  <View style={styles.flex}>
                    <T font={fontFamilies.bodyBlack} size={16}>
                      Empreinte ou visage
                    </T>
                    <T font={fontFamilies.body} size={13} color={colors.inkMuted}>
                      Code du téléphone si besoin
                    </T>
                  </View>
                  <Switch accessibilityLabel={t('Verrouiller avec empreinte ou visage')} checked={lockChoice} onCheckedChange={setLockChoice} />
                </HardShadow>
              </View>
            </>
          ) : null}

          {step.key === 'sync' ? (
            signedIn ? (
              <>
                <View style={styles.doneBloub} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                  <Bloub size={220} mood="happy" ink />
                </View>
                <Title size={40}>{firstName ? t('C’est bon, {0} !', firstName) : t('C’est bon !')}</Title>
                <T font={fontFamilies.body} size={15}>
                  Tes cartes sont sauvegardées. On commence ?
                </T>
              </>
            ) : (
              <>
                <Title size={36}>Garde tes cartes partout.</Title>
                <T font={fontFamilies.body} size={15}>
                  Un compte, tous tes appareils. Tu peux passer : tout marche déjà hors ligne.
                </T>
                <View style={styles.syncArt} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                  <View style={[styles.syncBlock, { backgroundColor: colors.mood.sun.fill, borderColor: colors.ink }]} />
                  <Bloub size={156} mood="happy" ink />
                </View>
                <View style={styles.flexEnd}>
                  <GoogleButton onPress={() => void google()} busy={googleBusy} />
                </View>
              </>
            )
          ) : null}
        </ScrollView>
      </Animated.View>

      {step.key === 'sync' && !signedIn ? (
        <View style={{ paddingBottom: insets.bottom + 12 }} />
      ) : (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 28 }]}>
          <HardShadow
            offset={5}
            radius={22}
            color={step.key === 'privacy' ? colors.primary : colors.raised}
            accessibilityRole="button"
            accessibilityLabel={t(ctaLabel)}
            onPress={() => void next()}
            style={styles.cta}
          >
            <T font={fontFamilies.bodyBlack} size={16}>
              {ctaLabel}
            </T>
          </HardShadow>
          {step.key === 'welcome' ? (
            <T font={fontFamilies.body} size={13} center>
              Marche hors ligne · sans compte
            </T>
          ) : null}
          {step.key === 'privacy' ? (
            <T font={fontFamilies.body} size={12} center>
              Tu peux changer ça plus tard dans Réglages.
            </T>
          ) : null}
          {step.key === 'courses' ? (
            <T font={fontFamilies.body} size={12} center raw>
              {t('En continuant, tu acceptes les ')}
              <T font={fontFamilies.bodyBold} size={12} raw style={styles.underline} accessibilityRole="link" onPress={() => openLink(terms.url)}>
                {t('Conditions')}
              </T>
              {t(' et la ')}
              <T font={fontFamilies.bodyBold} size={12} raw style={styles.underline} accessibilityRole="link" onPress={() => openLink(privacy.url)}>
                {t('Politique de confidentialité')}
              </T>
              .
            </T>
          ) : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  flexEnd: { flexGrow: 1, justifyContent: 'flex-end', gap: 16 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 24, minHeight: 40 },
  back: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  dashes: { flex: 1, flexDirection: 'row', gap: 6 },
  dash: { flex: 1, height: 6, borderRadius: 3 },
  skip: { minHeight: MIN_TOUCH, justifyContent: 'center' },
  underline: { textDecorationLine: 'underline' },
  body: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16, gap: 16 },
  hero: { height: 300, alignItems: 'center', justifyContent: 'center' },
  heroBack: { position: 'absolute', left: '2%', top: 20, width: 180, height: 180, borderRadius: 50, borderWidth: 2, transform: [{ rotate: '-8deg' }] },
  heroTeal: { position: 'absolute', right: '4%', top: 8, width: 100, height: 100, borderRadius: 30, borderWidth: 2, transform: [{ rotate: '10deg' }] },
  eyebrow: { letterSpacing: 0.8, textTransform: 'uppercase' },
  tryWrap: { gap: 20 },
  tryStage: { paddingTop: 56 },
  tryBloub: { position: 'absolute', top: 0, right: 10 },
  tryCard: { padding: 22, gap: 12 },
  divider: { height: 2, borderRadius: 1 },
  gradeRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  grade: { flex: 1, height: 46, alignItems: 'center', justifyContent: 'center' },
  pace: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, paddingTop: 96 },
  paceCol: { flex: 1, alignItems: 'center' },
  paceBloub: { position: 'absolute', zIndex: 1 },
  paceBlock: { alignSelf: 'stretch', justifyContent: 'flex-end', paddingVertical: 14, paddingHorizontal: 12 },
  reminder: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14 },
  coursesBloub: { alignItems: 'center', flexGrow: 1, justifyContent: 'center' },
  courses: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  course: { width: '48%', flexGrow: 1, height: 56, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14 },
  lockRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, paddingHorizontal: 16 },
  lockTile: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  syncArt: { height: 150, alignItems: 'center', justifyContent: 'center' },
  syncBlock: { position: 'absolute', width: 96, height: 96, borderRadius: 28, borderWidth: 2, right: '18%', top: 0, transform: [{ rotate: '10deg' }] },
  doneBloub: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  footer: { paddingHorizontal: 24, gap: 10 },
  cta: { height: 56, alignItems: 'center', justifyContent: 'center' },
});
