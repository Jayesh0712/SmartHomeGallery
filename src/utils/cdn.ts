const CDN_BASE = 'https://cdn.iamalive.app';
const PROCESSED_MOBILE_PREFIX = '/processed/mobile/';
const PREVIEW_PREFIX = '/processed/preview/';

export const ImageUrls = {
  processed: (src: string) => `${CDN_BASE}${PROCESSED_MOBILE_PREFIX}${src}`,
  original: (src: string) => `${CDN_BASE}/${src}`,
  preview: (src: string) => `${CDN_BASE}${PREVIEW_PREFIX}${src}`,
};

export const VideoUrls = {
  processed: (src: string) => `${CDN_BASE}${PROCESSED_MOBILE_PREFIX}${src}`,
  original: (src: string) => `${CDN_BASE}/${src}`,
  thumbnailProcessed: (src: string) =>
    `${CDN_BASE}${PROCESSED_MOBILE_PREFIX}${src}.webp`,
  thumbnailOriginal: (src: string) => `${CDN_BASE}/${src}.webp`,
  thumbnailPreview: (src: string) => `${CDN_BASE}${PREVIEW_PREFIX}${src}.webp`,
};
