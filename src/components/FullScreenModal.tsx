import React, { useCallback, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { GalleryItem } from '../types/gallery';
import { ImageUrls, VideoUrls } from '../utils/cdn';
import { VideoTile } from './VideoTile';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

interface Props {
  items: GalleryItem[];
  initialIndex: number;
  onClose: () => void;
}

function ZoomableImage({ src }: { src: string }) {
  const [isZoomed, setIsZoomed] = useState(false);
  const imageUri = ImageUrls.original(src);
  
  const handleDoubleTap = () => {
    setIsZoomed(!isZoomed);
  };
  
  return (
    <TouchableOpacity 
      style={styles.fullScreenItem} 
      activeOpacity={1}
      onPress={handleDoubleTap}
    >
      <Image
        source={{ uri: imageUri }}
        style={[
          styles.fullImage,
          isZoomed && styles.zoomedImage
        ]}
        resizeMode={isZoomed ? "contain" : "contain"}
      />
    </TouchableOpacity>
  );
}

export function FullScreenModal({ items, initialIndex, onClose }: Props) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const flatRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useCallback(({ viewableItems }: any) => {
    if (viewableItems[0] != null) {
      setCurrentIndex(viewableItems[0].index ?? 0);
    }
  }, []);

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 }).current;

  const renderItem = useCallback(
    ({ item, index }: { item: GalleryItem; index: number }) => {
      const isVisible = index === currentIndex;
      if (item.type === 'video') {
        return (
          <View style={styles.fullScreenItem}>
            <VideoTile src={item.src} isPageVisible={isVisible} style={styles.fullVideo} />
          </View>
        );
      }
      return <ZoomableImage src={item.src} />;
    },
    [currentIndex],
  );

  const keyExtractor = useCallback((item: GalleryItem) => item._id, []);

  return (
    <Modal visible animationType="fade" statusBarTranslucent>
      <View style={styles.modalBg}>
        <FlatList
          ref={flatRef}
          data={items}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          horizontal
          pagingEnabled
          initialScrollIndex={initialIndex}
          getItemLayout={(_, index) => ({
            length: SCREEN_W,
            offset: SCREEN_W * index,
            index,
          })}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          showsHorizontalScrollIndicator={false}
        />
        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.counter}>
          {currentIndex + 1} / {items.length}
        </Text>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBg: {
    flex: 1,
    backgroundColor: '#000',
  },
  fullScreenItem: {
    width: SCREEN_W,
    height: SCREEN_H,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullImage: {
    width: SCREEN_W,
    height: SCREEN_H,
  },
  zoomedImage: {
    transform: [{ scale: 2 }],
  },
  fullVideo: {
    width: SCREEN_W,
    height: SCREEN_H,
  },
  closeBtn: {
    position: 'absolute',
    top: 48,
    right: 20,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  counter: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    color: '#fff',
    fontSize: 14,
    backgroundColor: 'rgba(0,0,0,0.4)',

  },
});
