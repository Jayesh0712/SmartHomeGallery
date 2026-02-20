import type { GalleryItem, PageLayout } from '../types/gallery';

const TARGET_ASPECT_RATIO = 9 / 16; 


function pickBestVideoIndex(pool: GalleryItem[], lookahead: number): number {
  const window = pool.slice(0, lookahead);
  let bestIdx = -1;
  let bestDist = Infinity;

  for (let i = 0; i < window.length; i++) {
    const item = window[i];
    if (item.type !== 'video') continue;
    const ar = item.aspectRatio ?? TARGET_ASPECT_RATIO;
    const dist = Math.abs(ar - TARGET_ASPECT_RATIO);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

export function buildPages(
  items: GalleryItem[],
  opts?: { lookahead?: number },
): PageLayout[] {
  const lookahead = opts?.lookahead ?? 12;
  const pages: PageLayout[] = [];
  const pool = [...items];

  while (pool.length >= 3) {
    const videoIdx = pickBestVideoIndex(pool, lookahead);
    let video: GalleryItem | null = null;

    if (videoIdx !== -1) {
      video = pool.splice(videoIdx, 1)[0];
    }

    const imageIndices: number[] = [];
    for (let i = 0; i < pool.length && imageIndices.length < 2; i++) {
      if (pool[i].type === 'image') {
        imageIndices.push(i);
      }
    }

    const images: GalleryItem[] = [];
    for (let i = imageIndices.length - 1; i >= 0; i--) {
      images.unshift(pool.splice(imageIndices[i], 1)[0]);
    }

    let left: GalleryItem;
    let rightTop: GalleryItem;
    let rightBottom: GalleryItem;

    if (video && images.length >= 2) {
      left = video;
      rightTop = images[0];
      rightBottom = images[1];
    } else if (video && images.length === 1) {
      const filler = pool.shift();
      if (!filler) break; 
      left = images[0];
      rightTop = video;
      rightBottom = filler;
    } else if (video && images.length === 0) {
      const item1 = pool.shift();
      const item2 = pool.shift();
      if (!item1 || !item2) break;
      left = video;
      rightTop = item1;
      rightBottom = item2;
    } else {
      if (images.length >= 2) {
        const filler = pool.shift();
        if (!filler) break;
        left = filler;
        rightTop = images[0];
        rightBottom = images[1];
      } else {
        const a = pool.shift();
        const b = pool.shift();
        const c = pool.shift();
        if (!a || !b || !c) break;
        left = a;
        rightTop = b;
        rightBottom = c;
      }
    }

    pages.push({ left, rightTop, rightBottom });
  }

  return pages;
}
