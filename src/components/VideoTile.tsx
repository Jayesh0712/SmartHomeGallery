import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Video, { OnLoadData } from 'react-native-video';
import { VideoUrls } from '../utils/cdn';

interface Props {
  src: string;
  isPageVisible: boolean;
  style?: object;
}

type PosterState = 'preview' | 'processed' | 'original' | 'none';

export const VideoTile = React.memo(({ src, isPageVisible, style }: Props) => {
  const isExternalUrl = src.startsWith('http');
  
  const previewThumb = isExternalUrl ? src : VideoUrls.thumbnailPreview(src);
  const processedThumb = isExternalUrl ? src : VideoUrls.thumbnailProcessed(src);
  const originalThumb = isExternalUrl ? src : VideoUrls.thumbnailOriginal(src);
  const processedVideo = isExternalUrl ? src : VideoUrls.processed(src);
  const originalVideo = isExternalUrl ? src : VideoUrls.original(src);

  const [videoUri, setVideoUri] = useState(processedVideo);
  const [posterUri, setPosterUri] = useState(previewThumb);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const posterOpacity = useRef(new Animated.Value(1)).current;

  const onVideoLoad = useCallback((_data: OnLoadData) => {
    Animated.timing(posterOpacity, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
    setHasError(false);
    setIsLoading(false);
  }, [posterOpacity]);

  const onVideoError = useCallback(() => {
    setIsLoading(false);
    if (!isExternalUrl && videoUri === processedVideo) {
      setVideoUri(originalVideo);
      posterOpacity.setValue(1);
    } else {
      setHasError(true);
    }
  }, [isExternalUrl, videoUri, processedVideo, originalVideo, posterOpacity]);

  const onPosterError = useCallback(() => {
    if (!isExternalUrl && posterUri === previewThumb) {
      setPosterUri(processedThumb);
    } else if (!isExternalUrl && posterUri === processedThumb) {
      setPosterUri(originalThumb);
    }
  }, [isExternalUrl, posterUri, previewThumb, processedThumb, originalThumb]);

  const onRetry = useCallback(() => {
    setHasError(false);
    setIsLoading(true);
    setVideoUri(processedVideo);
    posterOpacity.setValue(1);
    setRetryKey(k => k + 1);
  }, [processedVideo, posterOpacity]);

  const onVideoLoadStart = useCallback(() => {
    setIsLoading(true);
  }, []);

  return (
    <View style={[styles.container, style]}>
      {isPageVisible && !hasError && (
        <Video
          key={retryKey}
          source={{ uri: videoUri }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          muted
          repeat
          playInBackground={false}
          paused={!isPageVisible}
          onLoad={onVideoLoad}
          onLoadStart={onVideoLoadStart}
          onError={onVideoError}
        />
      )}

      <Animated.Image
        source={{ uri: posterUri }}
        style={[StyleSheet.absoluteFill, styles.poster, { opacity: posterOpacity }]}
        resizeMode="cover"
        onError={onPosterError}
      />

      {hasError && (
        <TouchableOpacity style={styles.retryOverlay} onPress={onRetry}>
          <Text style={styles.retryText}>Tap to retry</Text>
        </TouchableOpacity>
      )}

      {isLoading && !hasError && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#eb5270" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  retryOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  retryText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  loadingText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
});
