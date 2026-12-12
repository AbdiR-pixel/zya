import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COURSE_MOODS, FeedNotion, FeedQuiz } from '@/components/feed/FeedCard';
import { BookOpen, DiceFive, Menu } from '@/components/icons';
import { EmptyState, IconButton, PressableScale, Txt } from '@/components/kit';
import { TAB_BAR_SPACE } from '@/components/kit/FloatingTabBar';
import { UPCOMING } from '@/content';
import { radius, spacing } from '@/constants/spacing';
import type { FeedFilter, FeedItem } from '@/features/feed/feed.service';
import { chapterTitle, courseMeta, useFeed } from '@/hooks/useFeed';
import { t } from '@/i18n';
import { useTheme } from '@/theme';

const sameFilter = (a: FeedFilter, b: FeedFilter) =>
  typeof a === 'string' || typeof b === 'string' ? a === b : a.subjectId === b.subjectId;

/**
 * Fil : le cours en cartes plein écran, une par glissement, comme un fil Instagram.
 * Un quiz flash toutes les 4 cartes. Favori et « À revoir » à portée de pouce.
 */
export default function FeedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const feed = useFeed();
  const [pageHeight, setPageHeight] = useState(0);
  const listRef = useRef<FlatList<FeedItem>>(null);

  // Nouveau filtre ou mélange : retour en haut.
  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
  }, [feed.version]);

  const { markSeen } = feed;
  const onViewable = useRef(({ viewableItems }: { viewableItems: { item: FeedItem | null }[] }) => {
    for (const token of viewableItems) if (token.item && token.item.card.type === 'flashcard') markSeenRef.current(token.item.card);
  }).current;
  const markSeenRef = useRef(markSeen);
  markSeenRef.current = markSeen;

  const chips: { key: string; label: string; filter: FeedFilter; count?: number }[] = [
    { key: 'all', label: t('Tout'), filter: 'all' },
    ...feed.courses.map((course) => ({ key: course.subjectId, label: course.short, filter: { subjectId: course.subjectId } })),
    ...(feed.counts.fav > 0 ? [{ key: 'fav', label: t('Favoris'), filter: 'fav' as const, count: feed.counts.fav }] : []),
    ...(feed.counts.flagged > 0 ? [{ key: 'flagged', label: t('À revoir'), filter: 'flagged' as const, count: feed.counts.flagged }] : []),
  ];

  const total = feed.items.length;
  // La pilule flottante passe par-dessus le bas du fil : chaque page garde cette place libre.
  const bottomSpace = Math.max(insets.bottom, 12) + 8 + (TAB_BAR_SPACE - 40) + spacing.sm;
  const renderItem = useCallback(
    ({ item, index }: { item: FeedItem; index: number }) => {
      const meta = courseMeta(item.card.subjectId);
      const common = {
        card: item.card,
        courseShort: meta?.short ?? '',
        chapter: chapterTitle(item.card.documentId),
        mood: COURSE_MOODS[(meta?.index ?? 0) % COURSE_MOODS.length]!,
        position: index + 1,
        total,
      };
      return (
        <View style={[styles.page, { height: pageHeight, paddingBottom: bottomSpace }]}>
          {item.card.type === 'mcq' ? (
            <FeedQuiz {...common} onAnswer={(correct) => void feed.answerQuiz(item.card, correct)} />
          ) : (
            <FeedNotion {...common} onFavorite={() => void feed.toggleFavorite(item.card)} onFlag={() => void feed.toggleFlagged(item.card)} />
          )}
        </View>
      );
    },
    [bottomSpace, feed, pageHeight, total],
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas, paddingTop: insets.top + spacing.xs }]}>
      <View style={[styles.header, { paddingLeft: insets.left + spacing.md, paddingRight: insets.right + spacing.md }]}>
        <IconButton icon={Menu} label="Réglages" onPress={() => router.navigate('/settings')} />
        <Txt variant="sectionTitle" accessibilityRole="header">
          Fil
        </Txt>
        <IconButton icon={DiceFive} label="Mélanger le fil" onPress={feed.shuffle} />
      </View>

      {/* Une ScrollView horizontale grandit en hauteur par défaut (flexGrow: 1) : on la fige sur une rangée. */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipRow}
        contentContainerStyle={[styles.chips, { paddingLeft: insets.left + spacing.md }]}
      >
        {chips.map((chip) => {
          const selected = sameFilter(chip.filter, feed.filter);
          return (
            <PressableScale
              key={chip.key}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={chip.count ? `${chip.label}, ${chip.count}` : chip.label}
              onPress={() => feed.setFilter(chip.filter)}
              scaleTo={0.96}
              style={[
                styles.chip,
                { backgroundColor: selected ? colors.primarySoft : colors.surface, borderColor: selected ? colors.primary : colors.hairline },
              ]}
            >
              <Txt variant="bodySm" tone={selected ? 'primary' : 'default'} raw>
                {chip.count ? `${chip.label} · ${chip.count}` : chip.label}
              </Txt>
            </PressableScale>
          );
        })}
        {UPCOMING.map((course) => (
          <View
            key={course.id}
            accessible
            accessibilityLabel={t('{0}, bientôt', course.name)}
            style={[styles.chip, styles.soon, { borderColor: colors.hairline }]}
          >
            <Txt variant="bodySm" tone="faint" raw>
              {`${course.short} · ${t('bientôt')}`}
            </Txt>
          </View>
        ))}
      </ScrollView>

      <View style={styles.flex} onLayout={(event) => setPageHeight(event.nativeEvent.layout.height)}>
        {pageHeight > 0 && total > 0 ? (
          <FlatList
            ref={listRef}
            data={feed.items}
            keyExtractor={(item) => item.key}
            renderItem={renderItem}
            pagingEnabled
            snapToInterval={pageHeight}
            snapToAlignment="start"
            decelerationRate="fast"
            disableIntervalMomentum
            showsVerticalScrollIndicator={false}
            getItemLayout={(_, index) => ({ length: pageHeight, offset: pageHeight * index, index })}
            onViewableItemsChanged={onViewable}
            viewabilityConfig={{ itemVisiblePercentThreshold: 60, minimumViewTime: 600 }}
            windowSize={5}
            initialNumToRender={2}
            maxToRenderPerBatch={3}
          />
        ) : null}
        {feed.state === 'success' && total === 0 ? (
          <View style={[styles.empty, { paddingBottom: TAB_BAR_SPACE + insets.bottom }]}>
            <EmptyState
              mascot
              icon={BookOpen}
              title={feed.filter === 'fav' ? 'Aucun favori pour l’instant.' : feed.filter === 'flagged' ? 'Rien à revoir.' : 'Le fil est vide.'}
              description={
                feed.filter === 'fav'
                  ? 'Touche l’étoile d’une carte pour la garder ici.'
                  : feed.filter === 'flagged'
                    ? 'Les cartes marquées « À revoir » et les quiz ratés viendront ici.'
                    : 'Les cartes des cours apparaîtront ici.'
              }
              actionLabel={feed.filter === 'all' ? undefined : 'Voir tout le fil'}
              onAction={feed.filter === 'all' ? undefined : () => feed.setFilter('all')}
            />
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  chipRow: { flexGrow: 0, flexShrink: 0 },
  chips: { gap: spacing.xs, paddingVertical: spacing.sm, paddingRight: spacing.md, alignItems: 'center' },
  chip: { minHeight: 44, justifyContent: 'center', paddingHorizontal: spacing.md, borderRadius: radius.full, borderWidth: 1 },
  soon: { borderStyle: 'dashed' },
  // 7 : place du motif d'emboîtement (bloc décalé en bas à gauche).
  page: { paddingTop: spacing.xxs, paddingRight: spacing.md, paddingLeft: spacing.md },
  empty: { flex: 1, justifyContent: 'center', padding: spacing.md },
});
