import React, { useState } from 'react';
import { t } from '@/i18n';
import { Linking, Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { CaretLeft, CaretRight, Check, CloudUpload, Envelope, Fire } from '@/components/icons';
import { Button, HardShadow, IconButton, SHADOW, Txt, useToast } from '@/components/kit';
import { Bloub } from '@/components/brand/Bloub';
import { GoogleButton } from '@/components/account/GoogleButton';
import { COURSES, UPCOMING } from '@/content';
import { LEGAL_LINKS } from '@/constants/links';
import type { MoodColor } from '@/constants/colors';
import { MIN_TOUCH } from '@/constants/spacing';
import { accountsEnabled } from '@/features/account/auth-client';
import { downloadAndRestore } from '@/features/account/backup.service';
import { googleEnabled, signInWithGoogle } from '@/features/account/google';
import { enableDailyReminder } from '@/features/settings/notifications.service';
import { useSettings } from '@/features/settings/settings.store';
import { SESSION_SIZES, type SessionSize } from '@/features/study/session-size';
import { haptics } from '@/lib/haptics';
import { useTheme } from '@/theme';

/**
 * Premier lancement, d'après la maquette ASH « Mood Blocks » : un écran = une couleur d'humeur,
 * un titre, une action. Accueil (soleil), essai d'une carte (lilas), rythme (ciel), cours et
 * conditions (mousse), puis sauvegarde facultative (lilas) si le serveur est configuré.
 * Le consentement reste obligatoire : « Passer » mène à l'écran des conditions, jamais à l'app.
 */
type StepKey = 'welcome' | 'try' | 'pace' | 'courses' | 'sync';

const STEPS: { key: StepKey; mood: MoodColor }[] = [
  { key: 'welcome', mood: 'sun' },
  { key: 'try', mood: 'lilac' },
  { key: 'pace', mood: 'sky' },
  { key: 'courses', mood: 'moss' },
  ...(accountsEnabled ? [{ key: 'sync' as const, mood: 'lilac' as const }] : []),
];
const CONSENT_STEP = STEPS.findIndex((step) => step.key === 'courses');

/** Une carte de son cours de circuits, pour essayer le geste. */
const DEMO = {
  topic: 'Circuits électriques',
  question: 'Une source de 12 V en série avec 4 Ω équivaut à :',
  answer: 'Une source de 3 A en parallèle avec 4 Ω (I = 12 / 4).',
};

const PACE_MINUTES: Record<SessionSize, number> = { 5: 5, 10: 10, 20: 20 };

function Title({ children }: { children: string }) {
  return (
    <Txt variant="largeTitle" accessibilityRole="header">
      {children}
    </Txt>
  );
}

/** Écran 2 : une carte à retourner, puis « À revoir » ou « Je savais ». Bloub réagit. */
function TryCard() {
  const { colors } = useTheme();
  const [flipped, setFlipped] = useState(false);
  const [grade, setGrade] = useState<'again' | 'knew' | null>(null);
  return (
    <View style={styles.tryWrap}>
      <View style={styles.tryBloub}>
        <Bloub size={64} ink mood={grade === 'knew' ? 'happy' : grade === 'again' ? 'curious' : flipped ? 'thinking' : 'idle'} />
      </View>
      <HardShadow
        offset={SHADOW.big}
        radius={24}
        accessibilityRole="button"
        accessibilityLabel={flipped ? `${DEMO.question} ${DEMO.answer}` : DEMO.question}
        accessibilityHint={flipped ? undefined : t('Retourne la carte')}
        onPress={() => setFlipped(true)}
        style={[styles.tryCard, { transform: [{ rotate: '-2deg' }] }]}
      >
        <Txt variant="eyebrow" tone="primary">
          {t('Question · {0}', DEMO.topic)}
        </Txt>
        <Txt variant="question" raw>
          {DEMO.question}
        </Txt>
        {flipped ? (
          <Animated.View entering={FadeIn.duration(180)} style={[styles.answer, { borderTopColor: colors.ink }]}>
            <Txt variant="eyebrow" tone="muted">
              Réponse
            </Txt>
            <Txt variant="bodySm" raw>
              {DEMO.answer}
            </Txt>
          </Animated.View>
        ) : (
          <Txt variant="meta" tone="muted">
            Touche la carte pour voir la réponse
          </Txt>
        )}
        {flipped ? (
          <View style={styles.gradeRow}>
            <HardShadow
              offset={SHADOW.regular}
              radius={14}
              color={grade === 'again' ? colors.mood.coral.fill : colors.mood.coral.soft}
              accessibilityRole="button"
              accessibilityState={{ selected: grade === 'again' }}
              accessibilityLabel="À revoir"
              onPress={() => setGrade('again')}
              style={styles.grade}
            >
              <Txt variant="chip">À revoir</Txt>
            </HardShadow>
            <HardShadow
              offset={SHADOW.regular}
              radius={14}
              color={grade === 'knew' ? colors.mood.moss.fill : colors.mood.moss.soft}
              accessibilityRole="button"
              accessibilityState={{ selected: grade === 'knew' }}
              accessibilityLabel="Je savais"
              onPress={() => setGrade('knew')}
              style={styles.grade}
            >
              <Txt variant="chip">Je savais</Txt>
            </HardShadow>
          </View>
        ) : null}
      </HardShadow>
      <Txt variant="bodySm">
        {grade === 'knew'
          ? 'Bien joué : cette carte reviendra plus tard.'
          : grade === 'again'
            ? 'Pas grave : elle revient demain, juste avant que tu oublies.'
            : '« Je savais » éloigne la carte. « À revoir » la ramène demain.'}
      </Txt>
    </View>
  );
}

/** Écran 3 : trois colonnes de hauteur croissante, Bloub saute sur celle qu'on choisit. */
function PacePicker({ value, onChange }: { value: SessionSize; onChange: (next: SessionSize) => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.pace} accessibilityRole="radiogroup">
      {SESSION_SIZES.map((size, index) => {
        const selected = size === value;
        return (
          <View key={size} style={styles.paceCol}>
            {selected ? (
              <Animated.View entering={FadeInDown.duration(220)} style={styles.paceBloub}>
                <Bloub size={44} mood="happy" ink />
              </Animated.View>
            ) : null}
            <HardShadow
              offset={SHADOW.regular}
              radius={18}
              color={selected ? colors.ink : colors.raised}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={t('{0} minutes par jour, {1} cartes', PACE_MINUTES[size], size)}
              onPress={() => {
                haptics.select();
                onChange(size);
              }}
              style={[styles.paceBlock, { height: 120 + index * 50 }]}
            >
              <Txt variant="statValue" style={{ color: selected ? colors.raised : colors.ink }}>
                {t('{0} min', PACE_MINUTES[size])}
              </Txt>
              <Txt variant="meta" style={{ color: selected ? colors.raised : colors.ink }}>
                {t('{0} cartes', size)}
              </Txt>
            </HardShadow>
          </View>
        );
      })}
    </View>
  );
}

/** Rangée blanche avec icône, deux lignes et une flèche : rappel, e-mail. */
function RowButton({ icon: Glyph, title, hint, onPress }: { icon: typeof Envelope; title: string; hint: string; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <HardShadow accessibilityRole="button" accessibilityLabel={t(title)} onPress={onPress} offset={SHADOW.regular} radius={18} style={styles.rowButton}>
      <View style={[styles.rowIcon, { borderColor: colors.ink }]}>
        <Glyph size={18} color={colors.ink} />
      </View>
      <View style={styles.flex}>
        <Txt variant="name">{title}</Txt>
        <Txt variant="meta" tone="muted">
          {hint}
        </Txt>
      </View>
      <CaretRight size={18} color={colors.ink} />
    </HardShadow>
  );
}

export default function OnboardingScreen() {
  const { colors, reduceMotion } = useTheme();
  const { settings, update } = useSettings();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const toast = useToast();
  const [index, setIndex] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const step = STEPS[index]!;
  const isLast = index === STEPS.length - 1;
  const mood = colors.mood[step.mood].fill;

  const finish = (then?: () => void) => {
    update('consentAt', Date.now());
    update('onboarded', true);
    if (then) setTimeout(then, 50);
  };

  const next = () => {
    if (step.key === 'courses') update('consentAt', Date.now());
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
    setGoogleBusy(false);
    if (result.ok) {
      haptics.success();
      setSignedIn(true);
    } else if (!result.cancelled) {
      toast.show(result.message, 'error');
    }
  };

  const restore = async () => {
    setRestoring(true);
    const result = await downloadAndRestore();
    setRestoring(false);
    toast.show(result.message, result.ok ? 'success' : 'error');
    if (result.ok) finish();
  };

  const entering = reduceMotion ? FadeIn.duration(120) : FadeInDown.duration(260);
  const blocked = step.key === 'courses' && !accepted;
  const ctaLabel = step.key === 'welcome' ? 'C’est parti' : isLast ? 'Commencer à réviser' : 'Continuer';

  return (
    <View style={[styles.root, { backgroundColor: mood }]}>
      <View style={[styles.top, { paddingTop: insets.top + 8 }]}>
        {index > 0 ? (
          <IconButton icon={CaretLeft} label="Revenir en arrière" onPress={() => setIndex(index - 1)} />
        ) : (
          <View style={styles.topSpacer} />
        )}
        <View style={styles.dashes} accessible accessibilityLabel={t('Étape {0} sur {1}', index + 1, STEPS.length)}>
          {STEPS.map((item, position) => (
            <View
              key={item.key}
              style={[styles.dash, { backgroundColor: colors.ink, opacity: position <= index ? 1 : 0.2 }]}
            />
          ))}
        </View>
        {step.key === 'sync' ? (
          <Pressable accessibilityRole="button" onPress={() => finish()} style={styles.skip} hitSlop={8}>
            <Txt variant="chip" style={styles.underline}>
              Pas maintenant
            </Txt>
          </Pressable>
        ) : index < CONSENT_STEP ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t('Passer la présentation')} onPress={() => setIndex(CONSENT_STEP)} style={styles.skip} hitSlop={8}>
            <Txt variant="chip">Passer</Txt>
          </Pressable>
        ) : (
          <View style={styles.topSpacer} />
        )}
      </View>

      <Animated.View key={step.key} entering={entering} exiting={FadeOut.duration(100)} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          {step.key === 'welcome' ? (
            <>
              <View style={styles.hero} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                <View style={[styles.heroBack, { backgroundColor: colors.raised, borderColor: colors.ink }]} />
                <View style={[styles.heroTeal, { backgroundColor: colors.primary, borderColor: colors.ink }]} />
                <View style={styles.heroBloub}>
                  <Bloub size={150} mood="hello" ink pokable />
                </View>
              </View>
              <View style={styles.flexEnd}>
                <Title>Tes cours, en cartes qui restent.</Title>
                <Txt variant="body">
                  Circuits, statistique : Zya les découpe en cartes et te les ramène juste avant que tu oublies.
                </Txt>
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
              <Txt variant="bodySm">Tu pourras le changer à chaque session.</Txt>
              <View style={styles.flexEnd}>
                <PacePicker value={settings.sessionSize} onChange={(size) => update('sessionSize', size)} />
                <HardShadow offset={SHADOW.regular} radius={18} style={styles.reminder}>
                  <Fire size={18} color={colors.ink} />
                  <Txt variant="chip" style={styles.flex}>
                    Rappel à 18 h
                  </Txt>
                  <Switch
                    accessibilityLabel={t('Rappel à 18 h')}
                    value={settings.notifications}
                    onValueChange={(on) => void toggleReminder(on)}
                    trackColor={{ true: colors.ink, false: colors.hairline }}
                    thumbColor={colors.raised}
                  />
                </HardShadow>
              </View>
            </>
          ) : null}

          {step.key === 'courses' ? (
            <>
              <Title>Tes cours sont déjà là.</Title>
              <Txt variant="bodySm">Fais défiler le Fil, réponds aux quiz, puis attaque les problèmes difficiles.</Txt>
              <View style={styles.courses}>
                {COURSES.map((course) => (
                  <HardShadow key={course.id} offset={SHADOW.regular} radius={18} color={colors.mood[course.mood].fill} style={styles.course}>
                    <Check size={16} color={colors.ink} weight="bold" />
                    <Txt variant="name" raw style={styles.flex} numberOfLines={2}>
                      {course.name}
                    </Txt>
                  </HardShadow>
                ))}
                {UPCOMING.map((course) => (
                  <HardShadow key={course.id} dashed radius={18} style={styles.course}>
                    <Txt variant="name" raw style={styles.flex} numberOfLines={2}>
                      {course.name}
                    </Txt>
                    <Txt variant="meta">bientôt</Txt>
                  </HardShadow>
                ))}
              </View>
              <HardShadow
                offset={SHADOW.regular}
                radius={18}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: accepted }}
                accessibilityLabel={t('J’accepte les conditions d’utilisation et j’ai lu la politique de confidentialité.')}
                onPress={() => setAccepted((value) => !value)}
                style={styles.consent}
              >
                <View style={[styles.box, { borderColor: colors.ink, backgroundColor: accepted ? colors.ink : colors.raised }]}>
                  {accepted ? <Check size={14} color={colors.raised} weight="bold" /> : null}
                </View>
                <Txt variant="bodySm" style={styles.flex}>
                  J’accepte les conditions d’utilisation et j’ai lu la politique de confidentialité.
                </Txt>
              </HardShadow>
              <View style={styles.links}>
                {LEGAL_LINKS.map((link) => (
                  <Pressable
                    key={link.url}
                    accessibilityRole="link"
                    accessibilityLabel={link.label}
                    accessibilityHint={t('Ouvre la page dans le navigateur')}
                    onPress={() => void Linking.openURL(link.url)}
                    style={styles.link}
                  >
                    <Txt variant="meta" style={styles.underline}>
                      {link.label}
                    </Txt>
                  </Pressable>
                ))}
              </View>
            </>
          ) : null}

          {step.key === 'sync' ? (
            signedIn ? (
              <>
                <Title>Te voilà connectée.</Title>
                <Txt variant="body">
                  Tes cartes et ta progression seront sauvegardées sur ton compte après chaque session. Tu changes de téléphone ? Récupère ta sauvegarde.
                </Txt>
                <View style={styles.flexEnd}>
                  <Bloub size={110} mood="party" ink />
                </View>
                <RowButton icon={CloudUpload} title="Récupérer ma sauvegarde" hint="Remplace les données de ce téléphone" onPress={() => void restore()} />
                {restoring ? <Txt variant="meta">Récupération…</Txt> : null}
              </>
            ) : (
              <>
                <Title>Sauvegarde tes cartes.</Title>
                <Txt variant="body">Un compte garde ta progression à l’abri et la retrouve sur un autre téléphone. Tu peux passer : tout marche déjà hors ligne.</Txt>
                <View style={[styles.flexEnd, styles.syncArt]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                  <View style={[styles.syncBlock, { backgroundColor: colors.mood.sun.fill, borderColor: colors.ink }]} />
                  <View style={styles.syncBloub}>
                    <Bloub size={96} mood="happy" ink />
                  </View>
                </View>
                <View style={styles.signIn}>
                  {googleEnabled ? <GoogleButton onPress={() => void google()} busy={googleBusy} /> : null}
                  <RowButton icon={Envelope} title="E-mail" hint="Avec un mot de passe" onPress={() => finish(() => router.push('/account'))} />
                </View>
              </>
            )
          ) : null}
        </ScrollView>
      </Animated.View>

      {step.key === 'sync' && !signedIn ? (
        <View style={{ paddingBottom: insets.bottom + 16 }} />
      ) : (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          {blocked ? (
            <Txt variant="meta" center accessibilityLiveRegion="polite">
              Coche la case pour continuer.
            </Txt>
          ) : null}
          <Button label={ctaLabel} variant="secondary" onPress={next} disabled={blocked} />
          {step.key === 'welcome' ? (
            <Txt variant="meta" center>
              Marche hors ligne · aucun compte nécessaire
            </Txt>
          ) : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  flexEnd: { flexGrow: 1, justifyContent: 'flex-end', gap: 12 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, minHeight: MIN_TOUCH },
  topSpacer: { width: 44, height: 44 },
  dashes: { flex: 1, flexDirection: 'row', gap: 6 },
  dash: { flex: 1, height: 4, borderRadius: 2 },
  skip: { minHeight: MIN_TOUCH, justifyContent: 'center' },
  underline: { textDecorationLine: 'underline' },
  body: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12, gap: 16 },
  hero: { height: 280, alignItems: 'center', justifyContent: 'center' },
  heroBack: { position: 'absolute', left: '6%', top: 40, width: 170, height: 170, borderRadius: 34, borderWidth: 2, transform: [{ rotate: '-8deg' }] },
  heroTeal: { position: 'absolute', right: '8%', top: 0, width: 110, height: 110, borderRadius: 24, borderWidth: 2, transform: [{ rotate: '10deg' }] },
  heroBloub: { marginTop: 40 },
  tryWrap: { gap: 16 },
  tryBloub: { alignSelf: 'flex-end', marginBottom: -36, marginRight: 8, zIndex: 1 },
  tryCard: { padding: 18, gap: 12 },
  answer: { borderTopWidth: 2, paddingTop: 10, gap: 4 },
  gradeRow: { flexDirection: 'row', gap: 10 },
  grade: { flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  pace: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  paceCol: { flex: 1, alignItems: 'center', gap: 6 },
  paceBloub: { marginBottom: -4 },
  paceBlock: { alignSelf: 'stretch', justifyContent: 'flex-end', padding: 10 },
  reminder: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  courses: { gap: 10 },
  course: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  consent: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  box: { width: 24, height: 24, borderRadius: 7, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  links: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16 },
  link: { minHeight: 36, justifyContent: 'center' },
  syncArt: { alignItems: 'center', minHeight: 160 },
  syncBlock: { position: 'absolute', width: 120, height: 100, borderRadius: 24, borderWidth: 2, right: '24%', bottom: 30, transform: [{ rotate: '8deg' }] },
  syncBloub: { marginRight: 60 },
  signIn: { gap: 12 },
  rowButton: { minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 10 },
  rowIcon: { width: 36, height: 36, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  footer: { paddingHorizontal: 20, gap: 8 },
});
