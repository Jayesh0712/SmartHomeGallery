import React, { useCallback, useRef, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { ImageUrls } from '../utils/cdn';

interface Props {
  src: string;
  style?: object;
}


export const ProgressiveImage = React.memo(({ src, style }: Props) => {
  const isExternalUrl = src.startsWith('http');
  
  const previewUri = isExternalUrl ? src : ImageUrls.preview(src);
  const processedUri = isExternalUrl ? src : ImageUrls.processed(src);
  const originalUri = isExternalUrl ? src : ImageUrls.original(src);

  const [mainUri, setMainUri] = useState(processedUri);
  const mainOpacity = useRef(new Animated.Value(0)).current;

  const onPreviewLoad = useCallback(() => {
    // Preview loaded — fine, main image will fade in on top
  }, []);

  const onMainLoad = useCallback(() => {
    Animated.timing(mainOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [mainOpacity]);

  const onMainError = useCallback(() => {
    if (!isExternalUrl && mainUri === processedUri) {
      setMainUri(originalUri);
      mainOpacity.setValue(0);
    }
  }, [isExternalUrl, mainUri, processedUri, originalUri, mainOpacity]);

  return (
    <View style={[styles.container, style]}>
      {/* Preview placeholder */}
      <Animated.Image
        source={{ uri: previewUri }}
        style={[StyleSheet.absoluteFill, styles.image]}
        resizeMode="cover"
        onLoad={onPreviewLoad}
      />
      {/* Main image fades in on top */}
      <Animated.Image
        source={{ uri: mainUri }}
        style={[StyleSheet.absoluteFill, styles.image, { opacity: mainOpacity }]}
        resizeMode="cover"
        onLoad={onMainLoad}
        onError={onMainError}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
