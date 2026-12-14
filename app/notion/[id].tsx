import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Rich } from '@/components/content/Rich';
import { CaretLeft, XCircle } from '@/components/icons';
import { Button, EmptyState, IconButton, Segmented, Txt } from '@/components/kit';
import { COURSE_NAME_EN, findDetail, readingMinutes } from '@/content/details';
import { fontFamilies } from '@/constants/typography';
import { useTheme } from '@/theme';

type Lang = 'fr' | 'en';

const HEADINGS: Record<Lang, [string, string, string, string]> = {
  fr: ['I. Définition', 'II. Comment l’utiliser', 'III. Où on l’applique', 'IV. Exemple'],
  en: ['I. Definition', 'II. How to use it', 'III. Where it is used', 'IV. Worked example'],
};

/**
 * Fiche détaillée d'une notion du fil (option A de la maquette) : couverture pleine couleur du cours
 * avec le titre et la formule, puis un article en prose (définition, usage, applications, exemple),
 * en français ou en anglais.
 */
export default function NotionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [lang, setLang] = useState<Lang>('fr');
  const entry = id ? findDetail(id) : undefined;
  const back = () => (router.canGoBack() ? router.back() : router.navigate('/feed'));

  if (!entry) {
    return (
      <View style={[styles.root, styles.missing, { backgroundColor: colors.canvas, paddingTop: insets.top }]}>
        <EmptyState icon={XCircle} mascot title="Cette fiche n’existe pas." description="La carte n’a pas encore de fiche détaillée." actionLabel="Retour au fil" onAction={back} />
      </View>
    );
  }

  const { course, chapter, card, detail } = entry;
  const text = detail[lang];
  const title = lang === 'en' ? detail.en.title : card.t;
  const chapterLabel = chapter.title.split('·')[0]?.trim() ?? chapter.title;
  const courseName = lang === 'en' ? (COURSE_NAME_EN[course.id] ?? course.name) : course.name;
  const mood = colors.mood[course.mood];
  const paragraphs = [text.definition, text.use, text.fields, text.example];
  const minutes = readingMinutes([text.lead, ...paragraphs]);
  const reference =
    lang === 'en' ? `[1] ${courseName}, ${chapterLabel}, course notes.` : `[1] ${course.name}, ${chapter.title}, notes de cours.`;

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }} showsVerticalScrollIndicator={false}>
        <View style={[styles.cover, { backgroundColor: mood.fill, paddingTop: insets.top + 8 }]}>
          <View style={styles.topBar}>
            <IconButton icon={CaretLeft} size={42} label={lang === 'en' ? 'Back' : 'Revenir'} onPress={back} />
            <Segmented
              options={[
                { value: 'fr', label: 'FR' },
                { value: 'en', label: 'EN' },
              ]}
              value={lang}
              onChange={setLang}
              style={styles.toggle}
            />
          </View>
          <View style={styles.coverText}>
            <Txt raw style={[styles.eyebrow, { color: colors.ink }]}>
              {`${courseName} · ${chapterLabel}`.toUpperCase()}
            </Txt>
            <Rich variant="largeTitle" text={title} accessibilityRole="header" style={{ color: colors.ink }} />
            <Rich variant="bodyLarge" text={text.lead} style={{ color: colors.ink }} />
            {card.f ? (
              <View style={[styles.chip, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
                <Rich variant="cardTitle" text={card.f} style={{ color: colors.ink }} />
              </View>
            ) : null}
          </View>
        </View>

        <View style={styles.article}>
          <Txt variant="caption" tone="muted" raw>
            {lang === 'en' ? `${minutes} min read` : `Lecture ${minutes} min`}
          </Txt>
          {paragraphs.map((paragraph, index) => (
            <View key={HEADINGS[lang][index]} style={styles.section}>
              <Txt raw accessibilityRole="header" style={[styles.heading, { color: colors.ink }]}>
                {HEADINGS[lang][index]}
              </Txt>
              <Rich variant="bodyLarge" text={paragraph} />
              {index === 0 && card.f ? (
                <View style={[styles.equation, { backgroundColor: colors.raised, borderColor: colors.hairline }]}>
                  <View style={styles.flex}>
                    <Rich variant="cardTitle" center text={card.f} />
                  </View>
                  <Txt variant="caption" tone="muted" raw>
                    (1)
                  </Txt>
                </View>
              ) : null}
            </View>
          ))}
          <Txt variant="caption" tone="muted" raw>
            {reference}
          </Txt>
          <Button label={lang === 'en' ? 'Back to feed' : 'Retour au fil'} onPress={back} style={styles.button} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  missing: { justifyContent: 'center', padding: 24 },
  flex: { flex: 1 },
  cover: { paddingBottom: 32, gap: 8 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 },
  toggle: { width: 124 },
  coverText: { gap: 14, paddingTop: 28, paddingHorizontal: 22 },
  eyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 12, lineHeight: 16, letterSpacing: 0.8 },
  chip: { alignSelf: 'flex-start', borderWidth: 2, borderRadius: 14, borderCurve: 'continuous', paddingVertical: 10, paddingHorizontal: 14 },
  article: { gap: 22, paddingTop: 26, paddingHorizontal: 22 },
  section: { gap: 12 },
  heading: { fontFamily: fontFamilies.heading, fontSize: 21, lineHeight: 26, letterSpacing: -0.2 },
  equation: { flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderRadius: 16, borderCurve: 'continuous', paddingVertical: 14, paddingHorizontal: 16 },
  button: { marginTop: 8 },
});
