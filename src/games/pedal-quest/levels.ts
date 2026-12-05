/**
 * Levels for Shay's Bike Errands. Each level is one destination Shay bikes to from the house. The house's
 * location is deliberately not shown anywhere: levels start at "Home" and use only public landmarks
 * between Jaffa and the destination. Pure data and terrain maths, no DOM.
 */

export type Theme = 'work' | 'pilates' | 'pool' | 'ceramics' | 'beach' | 'museum' | 'market';
export type Landmark =
  | 'clocktower' | 'minaret' | 'stadium' | 'lightrail' | 'palms' | 'arches' | 'towers' | 'sea' | 'port' | 'trees' | 'shops';

export interface LevelDef {
  id: string;
  theme: Theme;
  title: string;
  dest: string;
  /** one line about the route */
  route: string;
  length: number; // metres from start to the destination
  roughness: number; // 0..1, how big the hills are
  seed: number;
  sky: [string, string];
  /** far-away landmarks, parallax layer: [kind, position as a fraction of the level] */
  landmarks: [Landmark, number][];
  /** Ben stands by the road here and Rosie sits beside him (fractions of the level) */
  ben: number;
  rosie: number;
  par: number; // seconds for a gold medal
  starCount: number;
}

export const LEVELS: LevelDef[] = [
  { id: 'work', theme: 'work', title: 'To work', dest: 'The office', route: 'Along the light rail past the stadium', length: 260, roughness: 0.25, seed: 11,
    sky: ['#9fd3f0', '#fbeed2'], landmarks: [['lightrail', 0.12], ['stadium', 0.4], ['towers', 0.9]], ben: 0.3, rosie: 0.62, par: 34, starCount: 8 },
  { id: 'supermarket', theme: 'market', title: 'Supermarket run', dest: 'The supermarket', route: 'Down the boulevard, shops on both sides', length: 280, roughness: 0.35, seed: 23,
    sky: ['#a8dcf5', '#fff3d8'], landmarks: [['shops', 0.15], ['lightrail', 0.5], ['shops', 0.8]], ben: 0.45, rosie: 0.2, par: 36, starCount: 9 },
  { id: 'pilates', theme: 'pilates', title: 'Pilates', dest: 'The pilates studio', route: 'Through the old Jaffa streets', length: 300, roughness: 0.45, seed: 37,
    sky: ['#f7c9a8', '#fff0d6'], landmarks: [['minaret', 0.2], ['arches', 0.5], ['palms', 0.85]], ben: 0.55, rosie: 0.28, par: 40, starCount: 9 },
  { id: 'ceramics', theme: 'ceramics', title: 'Ceramics class', dest: 'The ceramics studio', route: 'Past the flea market arches', length: 320, roughness: 0.5, seed: 41,
    sky: ['#e8c3e0', '#ffe9cf'], landmarks: [['arches', 0.2], ['clocktower', 0.45], ['trees', 0.8]], ben: 0.35, rosie: 0.7, par: 44, starCount: 10 },
  { id: 'pool', theme: 'pool', title: 'Swimming pool', dest: 'The pool', route: 'Up the coast road and into the stadium quarter', length: 340, roughness: 0.55, seed: 53,
    sky: ['#7cc4ee', '#e9f7ff'], landmarks: [['stadium', 0.25], ['palms', 0.55], ['towers', 0.85]], ben: 0.5, rosie: 0.8, par: 46, starCount: 10 },
  { id: 'beach', theme: 'beach', title: 'The beach', dest: 'The beach', route: 'Clock tower, the port, Charles Clore park, then sand', length: 380, roughness: 0.65, seed: 67,
    sky: ['#ffb98c', '#ffe6b8'], landmarks: [['clocktower', 0.1], ['port', 0.35], ['sea', 0.7], ['palms', 0.9]], ben: 0.62, rosie: 0.4, par: 52, starCount: 11 },
  { id: 'museum', theme: 'museum', title: 'Tel Aviv Museum of Art', dest: 'The Tel Aviv Museum of Art', route: 'North through the city, towers ahead', length: 420, roughness: 0.7, seed: 79,
    sky: ['#9bb7f0', '#f6e3f2'], landmarks: [['palms', 0.15], ['towers', 0.5], ['trees', 0.75]], ben: 0.4, rosie: 0.85, par: 58, starCount: 12 },
];

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Level extends LevelDef {
  start: number;
  /** ground height (y down, metres) */
  h: (x: number) => number;
  slope: (x: number) => number;
  stars: { x: number; y: number }[];
  checkpoints: number[];
  /** the ground has bumps/hills; kerb jumps are drawn as ramps */
  nodesX: number[];
  nodesY: number[];
}

export function buildLevel(def: LevelDef): Level {
  const r = rng(def.seed);
  const start = 0;
  const end = def.length;
  const nodesX: number[] = [];
  const nodesY: number[] = [];
  let x = -40;
  let y = 0;
  let k = 0;
  const amp = 0.8 + def.roughness * 2.6; // metres of height change per node
  while (x < end + 60) {
    nodesX.push(x);
    const flat = x < 12 || x > end - 18;
    if (!flat) {
      // random walk that is pulled back towards 0, so levels stay on one band
      y = y * 0.55 + (r() * 2 - 1) * amp;
      if (k % 7 === 5) y -= amp * 0.9; // an occasional proper hill
      y = Math.max(-6, Math.min(3, y));
    } else y = y * 0.5;
    nodesY.push(y);
    x += 7 + r() * 5;
    k++;
  }
  const h = (px: number) => {
    if (px <= nodesX[0]) return nodesY[0];
    const last = nodesX.length - 1;
    if (px >= nodesX[last]) return nodesY[last];
    let lo = 0, hi = last;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (nodesX[mid] <= px) lo = mid; else hi = mid; }
    const t = (px - nodesX[lo]) / (nodesX[hi] - nodesX[lo]);
    const s = (1 - Math.cos(Math.PI * t)) / 2;
    return nodesY[lo] + (nodesY[hi] - nodesY[lo]) * s;
  };
  const slope = (px: number) => (h(px + 0.06) - h(px - 0.06)) / 0.12;
  const stars: { x: number; y: number }[] = [];
  for (let i = 0; i < def.starCount; i++) {
    const sx = 18 + ((end - 40) * (i + 0.5)) / def.starCount;
    stars.push({ x: sx, y: h(sx) - 0.85 });
  }
  const checkpoints = [Math.round(end / 3), Math.round((2 * end) / 3)];
  return { ...def, start, h, slope, stars, checkpoints, nodesX, nodesY };
}
