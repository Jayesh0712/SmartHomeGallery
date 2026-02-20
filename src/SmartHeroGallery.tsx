import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { GalleryPage } from './components/GalleryPage';
import { FullScreenModal } from './components/FullScreenModal';
import { useGallery } from './hooks/useGallery';
import { buildPages } from './utils/buildPages';
import type { GalleryItem, PageLayout } from './types/gallery';
import { ImageUrls, VideoUrls } from './utils/cdn';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const GALLERY_HEIGHT = SCREEN_H * 0.55;

const AliveLogo = () => (
  <View style={styles.aliveLogo}>
    <Image 
      source={require('./utils/aliveLogo.png')}
      style={styles.aliveLogoImage}
    />
  </View>
);

const ShareIcon = () => (
  <View style={styles.shareIcon}>
    <Image 
      source={{ uri: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNlYjUyNzAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNOCA5aC0xYTIgMiAwIDAgMCAtMiAydjhhMiAyIDAgMCAwIDIgMmgxMGEyIDIgMCAwIDAgMiAtMnYtOGEyIDIgMCAwIDAgMiAtMmgtMSI+PC9wYXRoPjxwYXRoIGQ9Ik0xMiAxNHYtMTEiPjwvcGF0aD48cGF0aCBkPSJNNiA2bDMgLTNsMyAzIj48L3BhdGg+PC9zdmc+' }}
      style={styles.shareIconImage}
    />
  </View>
);

const BurgerMenu = () => (
  <TouchableOpacity style={styles.burgerMenu}>
    <View style={styles.burgerLines}>
      <View style={[styles.burgerLine, { backgroundColor: '#eb5270' }]} />
      <View style={[styles.burgerLine, { backgroundColor: '#eb5270' }]} />
      <View style={[styles.burgerLine, { backgroundColor: '#eb5270' }]} />
    </View>
  </TouchableOpacity>
);

const GooglePlayBadge = () => (
  <View style={styles.googlePlayBadge}>
    <Image 
      source={{ uri: 'https://www.iamalive.app/_next/static/media/google-play-store.922692a7.webp' }}
      style={styles.badgeImage}
      resizeMode="contain"
    />
  </View>
);

const AboutAlive = () => (
  <View style={styles.aboutSection}>
    <View style={styles.aboutContent}>
      <Text style={styles.aboutTitle}>About Alive</Text>
      <Text style={styles.aboutSubtitle}>What is unique and exclusive about Alive?</Text>
      <Text style={styles.aboutDescription}>
        Alive creates new and multi layered experiences. They combine learning and relaxation with core experience to provide a fulfilling and satisfying experience. We also offer home pick up and drop cab service to ensure a delightful and pleasant experience all along.
      </Text>
      <TouchableOpacity style={styles.learnMoreBtn}>
        <Text style={styles.learnMoreText}>Learn More</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const NudgeButton = React.memo(({ onPress }: { onPress: () => void }) => (
  <TouchableOpacity style={styles.nudgeBtn} onPress={onPress} activeOpacity={0.8}>
    <Text style={styles.nudgeArrow}>›</Text>
  </TouchableOpacity>
));

const DotsIndicator = React.memo(
  ({ count, current }: { count: number; current: number }) => (
    <View style={styles.dots}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={[styles.dot, i === current && styles.dotActive]}
        />
      ))}
    </View>
  ),
);

export default function SmartHeroGallery() {
  const galleryState = useGallery();
  const flatRef = useRef<FlatList<PageLayout>>(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [showNudge, setShowNudge] = useState(true);
  const [modalItem, setModalItem] = useState<{
    items: GalleryItem[];
    index: number;
  } | null>(null);

  const pages = useMemo(() => {
    if (galleryState.status !== 'success') return [];
    return buildPages(galleryState.items, { lookahead: 12 });
  }, [galleryState]);

  const allItems = useMemo(() => {
    return pages.flatMap(p => [p.left, p.rightTop, p.rightBottom]);
  }, [pages]);

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 60,
  }).current;

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: any[] }) => {
      if (viewableItems.length > 0) {
        const idx = viewableItems[0].index ?? 0;
        setCurrentPage(idx);
        if (idx > 0) setShowNudge(false);
      }
    },
    [],
  );

  const onNudgePress = useCallback(() => {
    console.log('Nudge button pressed, pages.length:', pages.length);
    if (pages.length > 1) {
      try {
        flatRef.current?.scrollToIndex({ 
          index: 1, 
          animated: true,
          viewPosition: 0
        });
      } catch (error) {
        flatRef.current?.scrollToOffset({ 
          offset: SCREEN_W, 
          animated: true 
        });
      }
    }
    setShowNudge(false);
  }, [pages.length]);

  const onItemPress = useCallback(
    (item: GalleryItem, globalIndex: number) => {
      setModalItem({ items: allItems, index: globalIndex });
    },
    [allItems],
  );

  const closeModal = useCallback(() => setModalItem(null), []);

  const prefetchForPage = useCallback(
    (pageIdx: number) => {
      const nextPage = pages[pageIdx + 1];
      if (!nextPage) return;
      [nextPage.left, nextPage.rightTop, nextPage.rightBottom].forEach(item => {
        if (item.type === 'image') {
          Image.prefetch(ImageUrls.processed(item.src)).catch(() =>
            Image.prefetch(ImageUrls.original(item.src)).catch(() => {}),
          );
        } else if (item.type === 'video') {
          Image.prefetch(VideoUrls.thumbnailProcessed(item.src)).catch(() =>
            Image.prefetch(VideoUrls.thumbnailOriginal(item.src)).catch(() => {}),
          );
        }
      });
    },
    [pages],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: PageLayout; index: number }) => {
      const isVisible = index === currentPage;
      if (isVisible) prefetchForPage(index);
      return (
        <GalleryPage
          page={item}
          pageIndex={index}
          pageWidth={SCREEN_W}
          pageHeight={GALLERY_HEIGHT}
          isVisible={isVisible}
          onItemPress={onItemPress}
          globalOffset={index * 3}
        />
      );
    },
    [currentPage, onItemPress, prefetchForPage],
  );

  const keyExtractor = useCallback(
    (_: PageLayout, index: number) => String(index),
    [],
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: SCREEN_W,
      offset: SCREEN_W * index,
      index,
    }),
    [],
  );

  if (galleryState.status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e74c3c" />
      </View>
    );
  }

  if (galleryState.status === 'error') {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Failed to load gallery</Text>
        <Text style={styles.errorSub}>{galleryState.error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <AliveLogo />
          <View style={styles.headerRight}>
            <GooglePlayBadge />
            <BurgerMenu />
          </View>
        </View>

        <FlatList
          ref={flatRef}
          data={pages}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          getItemLayout={getItemLayout}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          removeClippedSubviews={false}
          maxToRenderPerBatch={2}
          windowSize={3}
          initialNumToRender={1}
          decelerationRate="fast"
          snapToInterval={SCREEN_W}
          snapToAlignment="center"
        />
        {pages.length > 1 && (
          <DotsIndicator count={pages.length} current={currentPage} />
        )}

        {showNudge && pages.length > 1 && (
          <NudgeButton onPress={onNudgePress} />
        )}

        <AboutAlive />
      </ScrollView>

      {modalItem && (
        <FullScreenModal
          items={modalItem.items}
          initialIndex={modalItem.index}
          onClose={closeModal}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  center: {
    height: GALLERY_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  errorText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  errorSub: {
    color: '#666',
    fontSize: 13,
  },
  nudgeBtn: {
    position: 'absolute',
    right: 16,
    top: GALLERY_HEIGHT/2,
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: '#f3d9d9ff',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 6,
    zIndex: 10,
  },
  nudgeArrow: {
    fontSize: 35,
    color: '#e74c3c',
    fontWeight: '700',
  },
  dots: {
    position: 'absolute',
    bottom: 340,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  dotActive: {
    backgroundColor: '#333',
    width: 20,
    borderRadius: 4,
  },
  // Header styles
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 100,
    backgroundColor: 'transparent',
  },
  aliveLogo: {
    opacity: 1,
  },
  aliveLogoImage: {
    width: 100,
    height: 48,
    resizeMode: 'contain',
  },
  svgImage: {
    width: 100,
    height: 48,
    resizeMode: 'contain',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  shareIcon: {
    opacity: 0.8,
  },
  shareIconImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  burgerMenu: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  burgerLines: {
    gap: 3,
  },
  burgerLine: {
    width: 20,
    height: 2,
    borderRadius: 1,
  },
  googlePlayBadge: {
    width: 100,
    height: 42,
  },
  badgeImage: {
    width: '100%',
    height: '100%',
  },
  aboutSection: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 4,
    paddingVertical: 25,
    marginTop: 10,
    marginHorizontal: 3,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  aboutContent: {
    alignItems: 'center',
  },
  aboutTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    textAlign: 'center',
  },
  aboutSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#eb5270',
    marginBottom: 16,
    textAlign: 'center',
  },
  aboutDescription: {
    fontSize: 14,
    lineHeight: 22,
    color: '#5a6c7d',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  learnMoreBtn: {
    backgroundColor: '#eb5270',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#eb5270',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  learnMoreText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
