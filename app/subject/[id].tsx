import { t, tp } from '@/i18n';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BookOpen, Brain, CaretLeft, CaretRight, Exam, FileText, PencilSimple, Plus, Target, type Icon as AppIcon } from '@/components/icons';
import { Rich } from '@/components/content/Rich';
import { EmptyState, IconButton, Segmented, Txt, confirmDestructive, useToast } from '@/components/kit';
import { HardShadow, SHADOW } from '@/components/kit/HardShadow';
import { subjectMood } from '@/components/subjects/SubjectIcon';
import { fontFamilies } from '@/constants/typography';
import { COURSES } from '@/content';
import { courseSubjectId, isCourseSubject } from '@/features/content/course.mapper';
import { useSettings } from '@/features/settings/settings.store';
import { subjectService } from '@/features/subjects/subject.service';
import { useSubject } from '@/hooks/useSubject';
import { useTheme } from '@/theme';
import type { MoodColor } from '@/constants/colors';
import type { Card } from '@/types';

type Tab = 'chapters' | 'cards';
type CardTag = { label: string; mood: MoodColor } | null;

/** Étiquette d'une carte : maîtrisée (box 3), nouvelle (jamais revue), à revoir (due). */
function cardTag(card: Card, now: number): CardTag {
  if (card.box >= 3) return { label: 'Maîtrisée', mood: 'moss' };
  if (!card.lastReviewedAt) return { label: 'Nouvelle', mood: 'sky' };
  if (card.nextReviewAt <= now) return { label: 'À revoir', mood: 'sun' };
  return null;
}

/**
 * Page d'un cours (maquette ASH « A subject ») : la pile « aujourd'hui » dans la couleur du
 * cours, l'action principale juste dessous, deux modes, les problèmes, puis chapitres ou cartes.
 */
export default function SubjectScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const toast = useToast();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { subject, documents, cards, due, mastered, state } = useSubject(id);
  const [tab, setTab] = useState<Tab>('chapters');
  const sessionSize = useSettings().settings.sessionSize;

  const back = () => (router.canGoBack() ? router.back() : router.navigate('/library'));
  const padding = {
    paddingTop: insets.top + 16,
    paddingBottom: insets.bottom + 20,
    paddingLeft: insets.left + 20,
    paddingRight: insets.right + 20,
  };

  if (!subject) {
    return (
      <View style={[styles.root, { backgroundColor: colors.canvas }]}>
        <View style={[styles.content, padding]}>
          <View style={styles.topBar}>
            <IconButton icon={CaretLeft} label="Revenir en arrière" onPress={back} size={42} />
          </View>
          <Txt variant="bodySm" tone="muted">
            {state === 'loading' || state === 'idle' ? 'Chargement…' : 'Cette matière n’existe plus.'}
          </Txt>
        </View>
      </View>
    );
  }

  // Cours intégré : contenu fourni par l'app, ni renommé, ni complété, ni supprimé.
  const builtIn = isCourseSubject(subject.id);
  const course = COURSES.find((item) => courseSubjectId(item.id) === subject.id);
  const mood = colors.mood[subjectMood(subject)];
  const problems = cards.filter((card) => card.type === 'problem').length;
  const percent = cards.length === 0 ? 0 : Math.round((mastered / cards.length) * 100);
  const now = Date.now();
  const add = () => router.push(`/content/add?subjectId=${subject.id}`);
  // Sans mode : le sélecteur. Avec un mode : la session démarre tout de suite, au rythme choisi (5/10/20).
  const study = (mode?: 'learn' | 'quiz' | 'problems') =>
    router.push(
      !mode
        ? `/study/setup?subjectId=${subject.id}`
        : mode === 'learn'
          ? `/study/learn?subjectId=${subject.id}&size=${sessionSize}`
          : `/study/session?subjectId=${subject.id}&mode=${mode}&size=${sessionSize}`,
    );

  const handleDelete = () => {
    confirmDestructive({
      title: `Supprimer « ${subject.name} » ?`,
      message: 'Toutes ses cartes et son historique seront supprimés de cet appareil.',
      confirmLabel: 'Supprimer',
      onConfirm: async () => {
        await subjectService.remove(subject.id);
        toast.show(t('{0} a été supprimée.', subject.name), 'success');
        router.replace('/library');
      },
    });
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas }]}>
      <ScrollView contentContainerStyle={[styles.content, padding]} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <IconButton icon={CaretLeft} label="Revenir en arrière" onPress={back} size={42} />
          <Txt variant="largeTitle" raw numberOfLines={1} accessibilityRole="header" style={styles.title}>
            {course?.short ?? subject.name}
          </Txt>
          {builtIn ? null : (
            <>
              <IconButton icon={Plus} label="Ajouter du contenu" onPress={add} size={42} />
              <IconButton icon={PencilSimple} label="Modifier la matière" onPress={() => router.push(`/subject/edit/${subject.id}`)} size={42} />
            </>
          )}
        </View>

        {/* Pile « aujourd'hui » : une carte blanche inclinée derrière, la carte du cours devant. */}
        <View style={styles.stack} accessible accessibilityLabel={`${due > 0 ? tp(due, '{0} carte à revoir', '{0} cartes à revoir') : t('Tout est à jour')}. ${t('{0} cartes', cards.length)}, ${t('{0} % maîtrisées', percent)}`}>
          <View style={[styles.stackBack, { backgroundColor: colors.raised, borderColor: colors.ink }]} />
          <HardShadow offset={SHADOW.big} radius={28} color={mood.fill} haptic={false} style={styles.today}>
            <Txt raw style={[styles.todayEyebrow, { color: colors.ink }]}>
              {t('AUJOURD’HUI')}
            </Txt>
            <Txt raw style={[styles.todayValue, { color: colors.ink }]}>
              {due > 0 ? tp(due, '{0} carte à revoir', '{0} cartes à revoir') : t('Tout est à jour')}
            </Txt>
            <Txt raw style={[styles.todayMeta, { color: colors.ink }]}>
              {`${t('{0} cartes', cards.length)} · ${t('{0} % maîtrisées', percent)}`}
            </Txt>
          </HardShadow>
        </View>

        <HardShadow
          accessibilityRole="button"
          accessibilityLabel={cards.length > 0 ? t('Réviser maintenant') : t('Ajouter du contenu')}
          accessibilityHint={cards.length > 0 ? t('Choisis un mode et lance une session') : undefined}
          onPress={cards.length > 0 ? () => study() : add}
          offset={SHADOW.regular}
          radius={20}
          color={colors.primary}
          style={styles.cta}
        >
          <Txt raw style={[styles.ctaLabel, { color: colors.onPrimary }]}>
            {cards.length > 0 ? t('Réviser maintenant') : t('Ajouter du contenu')}
          </Txt>
        </HardShadow>

        {cards.length > 0 ? (
          <View style={styles.modes}>
            <ModeTile icon={BookOpen} label="Apprendre" color={colors.mood.sky.fill} onPress={() => study('learn')} />
            <ModeTile icon={Target} label="Quiz" color={colors.mood.sun.fill} onPress={() => study('quiz')} />
          </View>
        ) : null}

        {problems > 0 ? (
          <StickerRow
            icon={Brain}
            color={colors.mood.coral.fill}
            title="Problèmes difficiles"
            detail={t('{0} problèmes en plusieurs étapes', problems)}
            hint="Des problèmes en plusieurs étapes, solution dévoilée pas à pas"
            onPress={() => study('problems')}
          />
        ) : null}

        {cards.length > 0 ? (
          <StickerRow
            icon={Exam}
            color={colors.raised}
            title="Examen blanc"
            detail="Teste-toi sur tout le cours"
            onPress={() => router.push(`/exam/${subject.id}`)}
          />
        ) : null}

        {documents.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="Aucun cours importé."
            description="Importe un PDF, colle ton cours ou crée une carte à la main."
            actionLabel="Ajouter du contenu"
            onAction={add}
          />
        ) : (
          <>
            <Segmented<Tab>
              value={tab}
              onChange={setTab}
              options={[
                { value: 'chapters', label: t(builtIn ? 'Chapitres ({0})' : 'Contenu ({0})', documents.length) },
                { value: 'cards', label: t('Cartes ({0})', cards.length) },
              ]}
            />
            <View style={styles.list}>
              {tab === 'chapters'
                ? documents.map((document) => (
                    <ListRow
                      key={document.id}
                      accessibilityLabel={`${document.title}, ${tp(document.cards, '{0} carte', '{0} cartes')}`}
                      onPress={() => router.push(`/cards/${subject.id}?documentId=${document.id}`)}
                      tag={{ label: tp(document.cards, '{0} carte', '{0} cartes'), color: mood.soft }}
                    >
                      <Txt raw numberOfLines={2} style={styles.rowTitle}>
                        {document.title}
                      </Txt>
                    </ListRow>
                  ))
                : cards.map((card) => {
                    const tag = cardTag(card, now);
                    return (
                      <ListRow
                        key={card.id}
                        accessibilityLabel={tag ? `${t(tag.label)}. ` : ''}
                        onPress={() => router.push(`/cards/${subject.id}${card.documentId ? `?documentId=${card.documentId}` : ''}`)}
                        tag={tag ? { label: t(tag.label), color: colors.mood[tag.mood].fill } : null}
                      >
                        <Rich text={card.question} numberOfLines={2} style={styles.rowTitle} />
                      </ListRow>
                    );
                  })}
            </View>
          </>
        )}

        {builtIn ? null : (
          <HardShadow
            accessibilityRole="button"
            accessibilityLabel={t('Supprimer la matière')}
            onPress={handleDelete}
            offset={0}
            radius={18}
            color="transparent"
            dashed
            style={styles.delete}
          >
            <Txt variant="chip" style={{ color: colors.dangerStrong }}>
              Supprimer la matière
            </Txt>
          </HardShadow>
        )}
      </ScrollView>
    </View>
  );
}

function ModeTile({ icon: Glyph, label, color, onPress }: { icon: AppIcon; label: string; color: string; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <HardShadow accessibilityRole="button" accessibilityLabel={t(label)} onPress={onPress} offset={SHADOW.regular} radius={20} color={color} style={styles.modeTile}>
      <View style={[styles.iconTile, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
        <Glyph size={20} color={colors.ink} />
      </View>
      <Txt raw style={[styles.modeLabel, { color: colors.ink }]}>
        {t(label)}
      </Txt>
    </HardShadow>
  );
}

function StickerRow({
  icon: Glyph,
  color,
  title,
  detail,
  hint,
  onPress,
}: {
  icon: AppIcon;
  color: string;
  title: string;
  detail: string;
  hint?: string;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  return (
    <HardShadow
      accessibilityRole="button"
      accessibilityLabel={`${t(title)}. ${detail}`}
      accessibilityHint={hint ? t(hint) : undefined}
      onPress={onPress}
      offset={SHADOW.regular}
      radius={20}
      color={color}
      style={styles.sticker}
    >
      <View style={[styles.iconTile, { backgroundColor: colors.raised, borderColor: colors.ink }]}>
        <Glyph size={20} color={colors.ink} />
      </View>
      <View style={styles.flex}>
        <Txt raw style={[styles.modeLabel, { color: colors.ink }]}>
          {t(title)}
        </Txt>
        <Txt variant="meta" raw style={{ color: colors.ink }}>
          {detail}
        </Txt>
      </View>
      <CaretRight size={20} color={colors.ink} weight="bold" />
    </HardShadow>
  );
}

function ListRow({
  accessibilityLabel,
  onPress,
  tag,
  children,
}: {
  accessibilityLabel: string;
  onPress: () => void;
  tag: { label: string; color: string } | null;
  children: React.ReactNode;
}) {
  const { colors } = useTheme();
  return (
    <HardShadow accessibilityRole="button" accessibilityLabel={accessibilityLabel || undefined} onPress={onPress} offset={SHADOW.small} radius={18} color={colors.raised} style={styles.row}>
      <View style={styles.flex}>{children}</View>
      {tag ? (
        <View style={[styles.tag, { backgroundColor: tag.color }]}>
          <Txt raw style={[styles.tagLabel, { color: colors.ink }]}>
            {tag.label}
          </Txt>
        </View>
      ) : null}
    </HardShadow>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  content: { gap: 14 },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { flex: 1, fontFamily: fontFamilies.display, fontSize: 26, lineHeight: 30, letterSpacing: -0.5 },
  stack: { height: 186, justifyContent: 'center', alignItems: 'center' },
  stackBack: {
    position: 'absolute',
    width: 270,
    height: 170,
    borderRadius: 28,
    borderWidth: 2,
    borderCurve: 'continuous',
    transform: [{ rotate: '-5deg' }],
  },
  today: { width: 280, maxWidth: '100%', height: 170, padding: 18, gap: 4, justifyContent: 'flex-end' },
  todayEyebrow: { fontFamily: fontFamilies.bodyBold, fontSize: 11, lineHeight: 14, letterSpacing: 0.9 },
  todayValue: { fontFamily: fontFamilies.display, fontSize: 26, lineHeight: 29, letterSpacing: -0.5 },
  todayMeta: { fontFamily: fontFamilies.bodyStrong, fontSize: 13, lineHeight: 17 },
  cta: { height: 54, alignItems: 'center', justifyContent: 'center' },
  ctaLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 19 },
  modes: { flexDirection: 'row', gap: 8 },
  modeTile: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 },
  iconTile: { width: 36, height: 36, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  modeLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 15, lineHeight: 19 },
  sticker: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  list: { gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14 },
  rowTitle: { fontFamily: fontFamilies.bodyStrong, fontSize: 14, lineHeight: 19 },
  tag: { borderRadius: 9, paddingVertical: 3, paddingHorizontal: 8 },
  tagLabel: { fontFamily: fontFamilies.bodyBlack, fontSize: 11, lineHeight: 14 },
  delete: { minHeight: 48, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
});
