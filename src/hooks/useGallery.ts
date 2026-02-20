import { useEffect, useState } from 'react';
import type { GalleryItem } from '../types/gallery';

const API_URL =
  'https://dev.iamalive.app/api/destinations/experience/learn-horse-riding-andtrot-down-a-private-forest-trail?fields=gallery';

const USE_MOCK_DATA = false; 

type FetchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; items: GalleryItem[] };

const MOCK_DATA: GalleryItem[] = [
  { _id: "67179056525907b5bd765c80", type: "image", src: "Embassy shortlist-069_20241022114515551Z.jpg", alt: "Ride glorious race horses under expert supervision.", aspectRatio: 1.5 },
  { _id: "67178fb30d028bc89ed71509", type: "image", src: "5_20241022113726985Z.png", alt: "Feel the bond as you care for these majestic horses.", aspectRatio: 1 },
  { _id: "670a3a7a02512f90ad05113a", type: "image", src: "learn riding_20241012085530620Z.jpg", alt: "Learn from the best at India's top equestrian sports schools.", aspectRatio: 1 },
  { _id: "670a3a7a02512f90ad051140", type: "image", src: "forest trail_20241012085530691Z.jpg", alt: "Ride quietly down a picturesque forest trail set within the campus. ", aspectRatio: 1 },
  { _id: "670a3a7a02512f90ad05113d", type: "image", src: "about property_20241012085530601Z.jpg", alt: "Enjoy exploring the 240-acre campus with arenas, a ranch and stable blocks.", aspectRatio: 1 },
  { _id: "670a3a7a02512f90ad05113c", type: "image", src: "silva storai design_20241012085530585Z.jpg", alt: "This learning encounter has been specially designed by two-time derby winner Silva Storai.", aspectRatio: 1 },
  { _id: "670a3a7a02512f90ad05113b", type: "image", src: "meal_20241012085530550Z.jpg", alt: "Enjoy a four-course Italian feast at on-property restaurant Ai Cavalli. ", aspectRatio: 1 },
  { _id: "671792e2c92a984815365894", type: "image", src: "Untitled design_20241022115510196Z.png", alt: "EIRS is home to the finest breeds of 100+ ponies and horses from around the world. ", aspectRatio: 1 },
  { _id: "670aa2ca13aea0af5f5fbc30", type: "image", src: "7_20241012162347674Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "670aa2ca13aea0af5f5fbc35", type: "image", src: "9_20241012162347651Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "6710ae11b2a0bfbf9421fece", type: "image", src: "horse compressed-1_20241017062613185Z.jpg", alt: "", aspectRatio: 0.8 },
  { _id: "67178fb30d028bc89ed71513", type: "image", src: "4_20241022113723773Z.png", alt: "Share the silence with friends in the lush woods close to, but tucked away, from the city. ", aspectRatio: 1 },
  { _id: "67179034b4e50e17aef87e4d", type: "image", src: "Embassy shortlist-034_20241022114443714Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e4e", type: "image", src: "Embassy shortlist-004_20241022114443638Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e4f", type: "image", src: "Embassy shortlist-046_20241022114443691Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e50", type: "image", src: "Embassy shortlist-002_20241022114443610Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e51", type: "image", src: "Embassy shortlist-003_20241022114443591Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e52", type: "image", src: "Embassy shortlist-019_20241022114443752Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e53", type: "image", src: "Embassy shortlist-013_20241022114443839Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e54", type: "image", src: "Embassy shortlist-058_20241022114443744Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e57", type: "image", src: "Embassy shortlist-053_20241022114443756Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e58", type: "image", src: "Embassy shortlist-060_20241022114443841Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e59", type: "image", src: "Embassy shortlist-032_20241022114443782Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e5a", type: "image", src: "Embassy shortlist-048_20241022114443751Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e5b", type: "image", src: "Embassy shortlist-033_20241022114443750Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179034b4e50e17aef87e5c", type: "image", src: "Embassy shortlist-011_20241022114443732Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c73", type: "image", src: "Embassy shortlist-082_20241022114515355Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c74", type: "image", src: "Embassy shortlist-110_20241022114515344Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c75", type: "image", src: "Embassy shortlist-133_20241022114515386Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "67179056525907b5bd765c77", type: "image", src: "Embassy shortlist-067_20241022114515363Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c78", type: "image", src: "Embassy shortlist-087_20241022114515350Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c79", type: "image", src: "Embassy shortlist-109_20241022114515348Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c7a", type: "image", src: "Embassy shortlist-116_20241022114515351Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "67179056525907b5bd765c7b", type: "image", src: "Embassy shortlist-115_20241022114515350Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c7e", type: "image", src: "Embassy shortlist-103_20241022114515353Z.jpg", alt: "", aspectRatio: 1.53 },
  { _id: "67179056525907b5bd765c7f", type: "image", src: "Embassy shortlist-129_20241022114515360Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "67179056525907b5bd765c81", type: "image", src: "Embassy shortlist-081_20241022114515414Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c82", type: "image", src: "Embassy shortlist-128_20241022114515351Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "67179056525907b5bd765c83", type: "image", src: "Embassy shortlist-104_20241022114515389Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c84", type: "image", src: "Embassy shortlist-114_20241022114515416Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c85", type: "image", src: "Embassy shortlist-121_20241022114515648Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "67179056525907b5bd765c86", type: "image", src: "Embassy shortlist-120_20241022114515338Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "67179056525907b5bd765c87", type: "image", src: "Embassy shortlist-085_20241022114515364Z.jpg", alt: "", aspectRatio: 1.5 },
  { _id: "67179056525907b5bd765c89", type: "image", src: "Embassy shortlist-130_20241022114515442Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "67179056525907b5bd765c8a", type: "image", src: "Embassy shortlist-125_20241022114515514Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "6717907203f698f33f638169", type: "image", src: "Embassy shortlist-158_20241022114547412Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "6717907203f698f33f63816a", type: "image", src: "Embassy shortlist-169_20241022114547411Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "6717907203f698f33f63816b", type: "image", src: "Embassy shortlist-165_20241022114547417Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "6717907203f698f33f63816c", type: "image", src: "Embassy shortlist-157_20241022114547413Z.jpg", alt: "", aspectRatio: 0.56 },
  { _id: "6717907203f698f33f63816d", type: "image", src: "Embassy shortlist-166_20241022114547422Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "6717907203f698f33f63816e", type: "image", src: "Embassy shortlist-168_20241022114547426Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "6717907203f698f33f63816f", type: "image", src: "Embassy shortlist-135_20241022114547475Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "6717907203f698f33f638170", type: "image", src: "Embassy shortlist-159_20241022114547411Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "67179405082882a65eb38f57", type: "image", src: "thumbnail 16.9_20241022120030276Z.jpg", alt: "", aspectRatio: 1.78 },
  { _id: "6718a4541dc7e91f72094727", type: "image", src: "DSC04000 (1)_20241023072239011Z.jpg", alt: "", aspectRatio: 0.8 },
  { _id: "678397fd35ba1919f65f2d5d", type: "image", src: "Untitled-1_0003_Embassy-02_20250112102223067Z.jpg", alt: "", aspectRatio: 0.8 },
  { _id: "67d2e1fcc5a837a00482b401", type: "video", src: "Embassy forest safari reel (1)_20250313134731745Z.mp4", alt: "", aspectRatio: 0.56 }
];

export function useGallery(): FetchState {
  const [state, setState] = useState<FetchState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    
    if (USE_MOCK_DATA) {
      setTimeout(() => {
        if (!cancelled) {
          setState({ status: 'success', items: MOCK_DATA });
        }
      }, 500); 
      return;
    }

    fetch(API_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cache-Control': 'no-cache',
      },
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        return res.json();
      })
      .then((json: any) => {
        if (cancelled) return;
        const items: GalleryItem[] = json?.data?.gallery ?? [];
        
        if (items.length === 0) {
          setState({ status: 'success', items: MOCK_DATA });
        } else {
          setState({ status: 'success', items });
        }
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setState({ status: 'success', items: MOCK_DATA });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
