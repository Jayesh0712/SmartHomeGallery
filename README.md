# Smart Hero Gallery

A high-performance React Native gallery component for displaying images and videos in a 2-column layout with horizontal pagination.

## Features

- API Integration : Fetches gallery data from external API
- Smart Page Layout : 2-column layout (1 hero + 2 stacked tiles)
- Video Preference : Places videos in left column, closest to 9:16 aspect ratio
- Progressive Loading : Preview → Processed → Original fallback chain
- Video Controls : Autoplay with poster thumbnails and retry functionality
- Performance : Optimized for 100+ items with FlatList and memoization
- Prefetching : Preloads next page content (Extra 1)
- Viewability Control : Pauses videos when not visible (Extra 2)
- Page Indicator : Dots showing current page position (Extra 4)
- Nudge Button : First page scroll hint
- Fullscreen Modal : Carousel view with zoom functionality
- Error Handling : Robust fallbacks and retry mechanisms

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the app:
```bash
# Android
npm run android

# iOS
npm run ios
```

## Architecture

### buildPages Logic

The `buildPages` function creates a deterministic layout following these rules:

1.  Video Selection : For each page, selects the video with aspect ratio closest to 9:16 (0.5625) within a lookahead window
2.  Layout Priority :
   -  Column 1 (Left) : Selected video if available, otherwise an image
   -  Column 2 (Right) : Two images stacked with equal height
   -  Fallback : If not enough images, video moves to Column 2
3.  Order Preservation : Maintains API order while satisfying layout constraints

### Fallback Strategy

 Images : Preview placeholder → Processed mobile → Original
 Videos : Preview thumbnail → Processed thumbnail → Original thumbnail + Video file

### Performance Optimizations

-  FlatList : Horizontal list with paging and snap-to-page
-  Memoization : React.memo for components and useCallback for functions
-  Viewability : 60% threshold for video playback control
-  Prefetching : Loads next page content when current page is visible
-  Lazy Loading : Videos only render when page is visible

## API Integration

The app fetches from:
```
GET https://dev.iamalive.app/api/destinations/experience/learn-horse-riding-andtrot-down-a-private-forest-trail?fields=gallery
```

Response structure:
```typescript
{
  data: {
    gallery: GalleryItem[] // Array of images and videos
  }
}
```

## CDN Path Rules

 Images :
- Processed: `CDN_BASE + PROCESSED_MOBILE_PREFIX + src`
- Original: `CDN_BASE + "/" + src`
- Preview: `CDN_BASE + PREVIEW_PREFIX + src`

 Videos :
- Video: Same as images
- Thumbnails: `src + ".webp"` with same prefix structure

## Smart Cover Rule

Media fills tiles with minimal cropping:
- Uses `resizeMode="cover"` for tiles (fills container, may crop)
- Uses `resizeMode="contain"` for fullscreen modal (shows full content)
- Aspect ratios are preserved to minimize distortion

## Extras Implemented

1.  Prefetch : Preloads next page images and video thumbnails
2.  Viewability Control : Videos pause when page is <60% visible
4.  Page Indicator : Dot navigation showing current position

## Future Improvements

With more time, I would add:
- Pinch-to-zoom with pan gesture (reanimated integration)
- Unit tests for buildPages function
- Loading skeleton states
- Pull-to-refresh functionality
- Video playback controls (play/pause, progress bar)
- Image caching optimization
- Error boundary implementation

## Troubleshooting

 API Issues : If API fails, the app falls back to mock data for testing
 Video Playback : Videos show poster with retry on failure
 Performance : Monitor console logs for prefetch and viewability events

---

# Getting Started (React Native Setup)

> Note : Make sure you have completed the [React Native - Environment Setup](https://reactnative.dev/docs/environment-setup) instructions till "Creating a new application" step, before proceeding.

## Step 1: Start the Metro Server

First, you will need to start **Metro**, the JavaScript _bundler_ that ships _with_ React Native.

To start Metro, run the following command from the _root_ of your React Native project:

```bash
# using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Start your Application

Let Metro Bundler run in its _own_ terminal. Open a _new_ terminal from the _root_ of your React Native project. Run the following command to start your _Android_ or _iOS_ app:

### For Android

```bash
# using npm
npm run android

# OR using Yarn
yarn android
```

### For iOS

```bash
# using npm
npm run ios

# OR using Yarn
yarn ios
```
