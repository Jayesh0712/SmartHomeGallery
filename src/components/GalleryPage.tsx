import React, { useCallback } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import type { GalleryItem, PageLayout } from '../types/gallery';
import { ProgressiveImage } from './ProgressiveImage';
import { VideoTile } from './VideoTile';

interface Props {
  page: PageLayout;
  pageIndex: number;
  pageWidth: number;
  pageHeight: number;
  isVisible: boolean;
  onItemPress: (item: GalleryItem, globalIndex: number) => void;
  globalOffset: number; // index of left tile in flattened list
}

function MediaTile({
  item,
  style,
  isVisible,
  onPress,
}: {
  item: GalleryItem;
  style: object;
  isVisible: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity activeOpacity={0.9} style={style} onPress={onPress}>
      {item.type === 'video' ? (
        <VideoTile src={item.src} isPageVisible={isVisible} style={StyleSheet.absoluteFill} />
      ) : (
        <ProgressiveImage src={item.src} style={StyleSheet.absoluteFill} />
      )}
    </TouchableOpacity>
  );
}

export const GalleryPage = React.memo(
  ({ page, pageWidth, pageHeight, isVisible, onItemPress, globalOffset }: Props) => {
    const colWidth = pageWidth / 2;
    const rowHeight = pageHeight / 2;

    const onPressLeft = useCallback(
      () => onItemPress(page.left, globalOffset),
      [onItemPress, page.left, globalOffset],
    );
    const onPressRightTop = useCallback(
      () => onItemPress(page.rightTop, globalOffset + 1),
      [onItemPress, page.rightTop, globalOffset],
    );
    const onPressRightBottom = useCallback(
      () => onItemPress(page.rightBottom, globalOffset + 2),
      [onItemPress, page.rightBottom, globalOffset],
    );

    return (
      <View style={[styles.page, { width: pageWidth, height: pageHeight }]}>
        <MediaTile
          item={page.left}
          style={[styles.tile, { width: colWidth, height: pageHeight }]}
          isVisible={isVisible}
          onPress={onPressLeft}
        />
        <View style={styles.divider1} />
        <View style={[styles.column, { width: colWidth }]}>
          <MediaTile
            item={page.rightTop}
            style={[styles.tile, { height: rowHeight }]}
            isVisible={isVisible}
            onPress={onPressRightTop}
          />
          <View style={styles.divider} />
          <MediaTile
            item={page.rightBottom}
            style={[styles.tile, { height: rowHeight }]}
            isVisible={isVisible}
            onPress={onPressRightBottom}
          />
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    overflow: 'hidden',
    // padding: 8,
    backgroundColor: '#f5f5f5',
  },
  column: {
    flexDirection: 'column',
  },
  tile: {
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#ffffff',
    // borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  divider: {
    height: 4,
  },
  divider1:{
    width:4,
  },
});
