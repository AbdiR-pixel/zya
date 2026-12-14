import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FeedNotion, FeedQuiz } from '@/components/feed/FeedCard';
import { BookOpen, CaretLeft, DiceFive } from '@/components/icons';
import { useRouter } from 'expo-router';
import { EmptyState, HardShadow, IconButton, SHADOW, Txt } from '@/components/kit';
import { UPCOMING } from '@/content';
import { hasDetail } from '@/content/details';
import { spacing } from '@/constants/spacing';
import { fontFamilies } from '@/constants/typography';
import type { FeedFilter, FeedItem } from '@/features/feed/feed.service';
import { chapterShort, chapterTitle, courseMeta, useFeed } from '@/hooks/useFeed';
import { t } from '@/i18n';
import { useTheme } from '@/theme';

const sameFilter = (a: FeedFilter, b: FeedFilter) =>
  typeof a === 'string' || typeof b === 'string' ? a === b : a.subjectId === b.subjectId;

/**
 * Fil : le cours en cartes plein écran, une par glissement, comme un fil Instagram.
 * Un quiz flash toutes les 4 cartes. Favori et « À revoir » à portée de pouce.
 */
export default function FeedScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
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
  // Plus de barre d'onglets sur le Fil : seule la zone sûre du bas reste à laisser libre.
  const bottomSpace = Math.max(insets.bottom, 12) + spacing.sm;
  const renderItem = useCallback(
    ({ item, index }: { item: FeedItem; index: number }) => {
      const meta = courseMeta(item.card.subjectId);
      const common = {
        card: item.card,
        courseShort: meta?.short ?? '',
        chapter: chapterTitle(item.card.documentId),
        chapterLabel: chapterShort(item.card.documentId),
        mood: meta?.mood ?? 'sun',
        position: index + 1,
        total,
      };
      return (
        <View style={[styles.page, { height: pageHeight, paddingBottom: bottomSpace }]}>
          {item.card.type === 'mcq' ? (
            <FeedQuiz
              {...common}
              onAnswer={(correct) => void feed.answerQuiz(item.card, correct)}
              onNext={index + 1 < total ? () => listRef.current?.scrollToIndex({ index: index + 1, animated: true }) : undefined}
            />
          ) : (
            <FeedNotion
              {...common}
              onFavorite={() => void feed.toggleFavorite(item.card)}
              onFlag={() => void feed.toggleFlagged(item.card)}
              onOpen={hasDetail(item.card.id) ? () => router.push(`/notion/${item.card.id}`) : undefined}
            />
          )}
        </View>
      );
    },
    [bottomSpace, feed, pageHeight, router, total],
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas, paddingTop: insets.top + spacing.xs }]}>
      <View style={[styles.header, { paddingLeft: insets.left + 20, paddingRight: insets.right + 20 }]}>
        {/* Le Fil n'est plus dans la barre d'onglets : on revient à l'accueil d'ici. */}
        <IconButton icon={CaretLeft} size={42} label="Revenir à l’accueil" onPress={() => router.navigate('/')} />
        <Txt accessibilityRole="header" style={[styles.headerTitle, { color: colors.ink }]}>
          Le fil
        </Txt>
        <IconButton icon={DiceFive} label="Mélanger le fil" onPress={feed.shuffle} />
      </View>

      {/* Une ScrollView horizontale grandit en hauteur par défaut (flexGrow: 1) : on la fige sur une rangée. */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipRow}
        contentContainerStyle={[styles.chips, { paddingLeft: insets.left + 20, paddingRight: insets.right + 20 }]}
      >
        {chips.map((chip) => {
          const selected = sameFilter(chip.filter, feed.filter);
          return (
            <HardShadow
              key={chip.key}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={chip.count ? `${chip.label}, ${chip.count}` : chip.label}
              onPress={() => feed.setFilter(chip.filter)}
              offset={SHADOW.small}
              radius={15}
              color={selected ? colors.primary : colors.raised}
              style={styles.chip}
            >
              <Txt variant="chip" raw>
                {chip.count ? `${chip.label} · ${chip.count}` : chip.label}
              </Txt>
            </HardShadow>
          );
        })}
        {UPCOMING.map((course) => (
          <HardShadow key={course.id} dashed radius={15} accessible accessibilityLabel={t('{0}, bientôt', course.name)} style={styles.chip}>
            <Txt variant="chip" tone="muted" raw>
              {`${course.short} · ${t('bientôt')}`}
            </Txt>
          </HardShadow>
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
          <View style={[styles.empty, { paddingBottom: insets.bottom + spacing.lg }]}>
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
  headerTitle: { flex: 1, fontFamily: fontFamilies.display, fontSize: 26, lineHeight: 30, letterSpacing: -0.5 },
  root: { flex: 1 },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  chipRow: { flexGrow: 0, flexShrink: 0 },
  chips: { gap: spacing.xs, paddingTop: spacing.sm, paddingBottom: spacing.sm, alignItems: 'flex-start' },
  chip: { height: 40, justifyContent: 'center', paddingHorizontal: 14 },
  page: { paddingTop: spacing.xxs, paddingRight: 20, paddingLeft: 20 },
  empty: { flex: 1, justifyContent: 'center', padding: spacing.md },
});
