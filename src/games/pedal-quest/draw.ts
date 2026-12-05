/** Canvas drawing for Shay's Bike Errands: sky, parallax landmarks, ground, props, the bike and the cast. */
import { CHARACTERS } from '../../shared/characters';
import type { Landmark, Level, Theme } from './levels';
import { Ride, WHEEL_BASE, WHEEL_R } from './sim';

export interface Cam { x: number; y: number; scale: number }
const SH = CHARACTERS.shai.colors;
const BEN = CHARACTERS.bentzi.colors;
const ROS = CHARACTERS.rosie.colors;

const GROUND: Record<Theme, { top: string; fill: string; deep: string }> = {
  work: { top: '#b9b3a8', fill: '#8e8a82', deep: '#6d6a64' },
  market: { top: '#c8bfae', fill: '#9b9486', deep: '#767064' },
  pilates: { top: '#d9c7a0', fill: '#b99a6a', deep: '#8c7249' },
  ceramics: { top: '#cdb89a', fill: '#a98763', deep: '#80664a' },
  pool: { top: '#b8c98a', fill: '#8aa062', deep: '#66784a' },
  beach: { top: '#f0dba0', fill: '#dcbf7c', deep: '#b99a58' },
  museum: { top: '#bfc7b0', fill: '#97a085', deep: '#6f7862' },
};

function poly(g: CanvasRenderingContext2D, pts: [number, number][], fill: string) {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fillStyle = fill;
  g.fill();
}
function line(g: CanvasRenderingContext2D, pts: number[], w: number, col: string) {
  g.beginPath();
  g.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
}
function ell(g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, col: string, rot = 0) {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = col; g.fill();
}
function rect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, col: string) { g.fillStyle = col; g.fillRect(x, y, w, h); }

// ---------- far landmarks: drawn in metres with the origin at the base, x centred ----------
function drawLandmark(g: CanvasRenderingContext2D, k: Landmark, t: number) {
  switch (k) {
    case 'clocktower': {
      rect(g, -2, -14, 4, 14, '#e4d6b4'); rect(g, -2.4, -15.2, 4.8, 1.4, '#c9b68a');
      ell(g, 0, -11, 1.3, 1.3, '#fffaf0'); line(g, [0, -11, 0, -12.1], 0.15, '#333'); line(g, [0, -11, 0.8, -10.8], 0.15, '#333');
      poly(g, [[-2.4, -15.2], [2.4, -15.2], [0, -19]], '#a9552f'); rect(g, -0.7, -5, 1.4, 2.8, '#6b5a40');
      break;
    }
    case 'minaret': {
      rect(g, -1.1, -16, 2.2, 16, '#f3efe6'); rect(g, -1.7, -11, 3.4, 0.6, '#d8d0bc');
      poly(g, [[-1.1, -16], [1.1, -16], [0, -19.5]], '#6aa7a0'); rect(g, -6, -4, 4, 4, '#e7dcc4'); ell(g, -4, -4, 2, 1.6, '#d9ceb0');
      rect(g, 2.5, -3, 5, 3, '#eadfca');
      break;
    }
    case 'stadium': {
      poly(g, [[-14, 0], [-14, -6], [-8, -9], [8, -9], [14, -6], [14, 0]], '#f2f4f6');
      for (let i = -12; i < 13; i += 2) line(g, [i, 0, i * 0.9, -8], 0.25, '#c7ccd2');
      poly(g, [[-10, -9], [-2, -15], [0, -9]], '#dfe3e8'); poly(g, [[10, -9], [2, -15], [0, -9]], '#dfe3e8');
      line(g, [-9, -9.5, 0, -15.5, 9, -9.5], 0.35, '#8e949c');
      break;
    }
    case 'lightrail': {
      for (let c = 0; c < 3; c++) {
        const x0 = -9 + c * 6.2;
        rect(g, x0, -3.4, 6, 3.2, '#f1efe9'); rect(g, x0, -2.2, 6, 0.55, '#d62f2f');
        for (let w = 0; w < 4; w++) rect(g, x0 + 0.5 + w * 1.4, -3.0, 1, 0.8, '#3a5470');
      }
      poly(g, [[9.2, -0.2], [9.2, -3.4], [10.8, -2.6], [10.8, -0.2]], '#d62f2f');
      break;
    }
    case 'palms': {
      for (const px of [-5, 0, 5]) {
        const lean = px * 0.05;
        line(g, [px, 0, px + lean, -5, px + lean * 2, -9 - Math.abs(px) * 0.1], 0.5, '#8b6b45');
        const tx = px + lean * 2, ty = -9 - Math.abs(px) * 0.1;
        for (let f = 0; f < 6; f++) {
          const a = -Math.PI + (f / 5) * Math.PI + Math.sin(t * 1.5 + px) * 0.05;
          line(g, [tx, ty, tx + Math.cos(a) * 2.6, ty + Math.sin(a) * 1.6 + 0.8], 0.35, '#3f8f3d');
        }
      }
      break;
    }
    case 'arches': {
      rect(g, -9, -6, 18, 6, '#e1cfa8');
      for (let i = -7; i <= 7; i += 3.5) { rect(g, i - 1, -3.6, 2, 3.6, '#7d6a4b'); ell(g, i, -3.6, 1, 1, '#7d6a4b'); }
      rect(g, -9, -6.6, 18, 0.7, '#c9b68a'); rect(g, -3, -9, 6, 2.4, '#d8c49a');
      break;
    }
    case 'towers': {
      rect(g, -9, -22, 4.4, 22, '#6f8fae'); rect(g, -3, -26, 5, 26, '#8aa6c0'); ell(g, 6.5, -24, 2.8, 2.8, '#7897b5'); rect(g, 3.7, -24, 5.6, 24, '#7897b5');
      poly(g, [[11, 0], [11, -20], [15, 0]], '#6c88a5');
      for (let r = 0; r < 8; r++) { line(g, [-9, -3 - r * 2.6, -4.6, -3 - r * 2.6], 0.12, 'rgba(255,255,255,0.35)'); line(g, [-3, -3 - r * 3, 2, -3 - r * 3], 0.12, 'rgba(255,255,255,0.35)'); }
      break;
    }
    case 'sea': {
      rect(g, -30, -2.2, 60, 2.2, '#4c9fd0');
      for (let i = -28; i < 28; i += 4) line(g, [i, -1.2, i + 1.2, -1.5, i + 2.4, -1.2], 0.12, '#cfe9f6');
      break;
    }
    case 'port': {
      rect(g, -10, -1.4, 20, 1.4, '#7e6a52'); rect(g, -9, -3, 3, 1.6, '#c5b8a0'); rect(g, 5, -2.4, 4, 1, '#c5b8a0');
      for (const bx of [-3, 1, 4]) { poly(g, [[bx - 1.4, -1.4], [bx + 1.4, -1.4], [bx + 0.8, -2.2], [bx - 0.8, -2.2]], '#f3f0ea'); line(g, [bx, -2.2, bx, -6], 0.15, '#555'); poly(g, [[bx, -6], [bx, -2.8], [bx + 1.6, -2.8]], '#fff'); }
      break;
    }
    case 'trees': {
      for (const px of [-6, -1, 5]) { rect(g, px - 0.3, -3, 0.6, 3, '#6b4e32'); ell(g, px, -5, 2.4, 2.4, '#3f7d3b'); ell(g, px + 0.6, -5.8, 1.7, 1.7, '#4f9448'); }
      break;
    }
    case 'shops': {
      const cols = ['#e9c9a0', '#d7a89a', '#b9c8d6', '#e7dca0'];
      for (let i = 0; i < 4; i++) {
        const x0 = -12 + i * 6;
        rect(g, x0, -8 - (i % 2) * 1.5, 5.8, 8 + (i % 2) * 1.5, cols[i]);
        rect(g, x0 + 0.5, -3, 4.8, 3, '#51606e'); rect(g, x0 + 0.3, -3.7, 5.2, 0.7, i % 2 ? '#d62f2f' : '#2f7fd6');
        for (let w = 0; w < 2; w++) rect(g, x0 + 0.9 + w * 2.4, -6.8, 1.2, 1.8, '#5d7a96');
      }
      break;
    }
  }
}

// ---------- destination props at the finish ----------
function drawDestination(g: CanvasRenderingContext2D, lv: Level, t: number, ready: boolean) {
  const th = lv.theme;
  const wall: Record<Theme, string> = { work: '#9fb3c8', market: '#f2e4c4', pilates: '#f4d9d0', ceramics: '#e8c9a8', pool: '#e6f3fb', beach: '#fff3d4', museum: '#f1f1ee' };
  if (th === 'beach') {
    rect(g, 2, -6, 0.2, 6, '#7a5a3a'); poly(g, [[-1, -5.8], [5, -5.8], [2, -8.4]], '#e84a4a'); poly(g, [[-1, -5.8], [2, -5.8], [2, -8.4]], '#fff');
    rect(g, 7, -2.6, 5, 2.6, '#e9a86a');
  } else if (th === 'pool') {
    rect(g, 0, -7, 14, 7, wall[th]); rect(g, 1, -3, 12, 3, '#4bb8e8');
    for (let i = 0; i < 6; i++) line(g, [1.2 + i * 2, -2, 2 + i * 2, -2.3, 2.8 + i * 2, -2], 0.12, '#d6f2ff');
    line(g, [12, -3, 12, -4.8, 13, -4.8], 0.2, '#999');
  } else if (th === 'museum') {
    poly(g, [[0, 0], [0, -9], [6, -12], [15, -9], [15, 0]], wall[th]); line(g, [0, -9, 6, -12, 15, -9], 0.3, '#c9ccd0');
    for (let i = 0; i < 5; i++) line(g, [2 + i * 2.6, 0, 2 + i * 2.6, -8.5], 0.15, '#d0d3d6');
    rect(g, 6, -4, 3, 4, '#3c4650');
  } else if (th === 'work') {
    rect(g, 0, -20, 10, 20, wall[th]);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) rect(g, 1 + c * 3, -18 + r * 3, 2, 2, '#e8f2fa');
    rect(g, 4, -3, 2.4, 3, '#2d3a48');
  } else if (th === 'market') {
    rect(g, 0, -7, 14, 7, wall[th]);
    for (let i = 0; i < 7; i++) poly(g, [[i * 2, -5], [i * 2 + 2, -5], [i * 2 + 2, -3.6], [i * 2, -3.6]], i % 2 ? '#fff' : '#d62f2f');
    rect(g, 1, -3.6, 12, 3.6, '#4b5d70'); rect(g, 5, -3.2, 3, 3.2, '#bcd4e6');
  } else if (th === 'ceramics') {
    rect(g, 0, -7, 12, 7, wall[th]); rect(g, 1.2, -3.2, 3, 3.2, '#3b2a1e');
    for (let i = 0; i < 4; i++) { const px = 5.4 + i * 1.7; ell(g, px, -1.2, 0.6 + (i % 2) * 0.2, 0.9, ['#d9663f', '#3f7fbf', '#e8c04a', '#7a9e5a'][i]); rect(g, px - 0.25, -2.4, 0.5, 0.5, '#a8704a'); }
  } else {
    rect(g, 0, -7, 12, 7, wall[th]); rect(g, 1, -5, 6, 3.4, '#cfe4ef');
    ell(g, 3, -2.1, 1.5, 0.35, '#c04a8a'); rect(g, 8.6, -3.4, 2, 3.4, '#6b4e3a');
  }
  // sign
  g.save();
  g.font = '800 1.1px Rubik, system-ui, sans-serif'; g.textAlign = 'left';
  const w = g.measureText(lv.dest).width + 1;
  rect(g, -0.5, -10.9 - (th === 'work' ? 12 : th === 'museum' ? 3 : 0), w, 1.6, '#fff8e6');
  g.fillStyle = '#2c2c3c';
  g.fillText(lv.dest, 0, -9.7 - (th === 'work' ? 12 : th === 'museum' ? 3 : 0));
  g.restore();
  // finish banner and gate
  line(g, [-1.5, 0, -1.5, -5], 0.2, '#555'); line(g, [-1.5, -5, -6, -5], 0.12, '#555');
  const wv = Math.sin(t * 4) * 0.2;
  poly(g, [[-1.5, -5], [-1.5, -3.6], [-3.5, -3.6 + wv], [-5.5, -3.7]], ready ? '#2fbf5f' : '#d94a4a');
}

// ---------- characters ----------
function drawBen(g: CanvasRenderingContext2D, t: number, wave: boolean) {
  ell(g, 0, 0, 0.55, 0.12, 'rgba(0,0,0,0.2)');
  rect(g, -0.32, -1.0, 0.26, 1.0, '#2e3240'); rect(g, 0.06, -1.0, 0.26, 1.0, '#262a36');
  ell(g, -0.2, -0.02, 0.26, 0.1, '#eee'); ell(g, 0.2, -0.02, 0.26, 0.1, '#eee');
  g.beginPath(); g.roundRect(-0.52, -2.0, 1.04, 1.1, 0.25); g.fillStyle = BEN.shirt; g.fill();
  line(g, [-0.45, -1.85, -0.6, -1.2, -0.55, -0.95], 0.26, BEN.shirt);
  const wv = wave ? Math.sin(t * 9) * 0.25 : 0;
  line(g, [0.45, -1.85, 0.8, -2.2, 0.9 + wv, -2.8], 0.26, BEN.shirt); ell(g, 0.9 + wv, -2.9, 0.15, 0.17, BEN.skin);
  ell(g, 0, -2.45, 0.42, 0.46, BEN.skin);
  g.beginPath(); g.ellipse(0, -2.3, 0.42, 0.38, 0, 0.1, Math.PI - 0.1); g.fillStyle = BEN.beard; g.fill();
  g.beginPath(); g.ellipse(0, -2.78, 0.42, 0.22, 0, Math.PI, 0); g.fillStyle = BEN.hair; g.fill();
  rect(g, -0.33, -2.98, 0.66, 0.1, BEN.shades); ell(g, -0.15, -2.9, 0.12, 0.07, '#111'); ell(g, 0.15, -2.9, 0.12, 0.07, '#111');
  ell(g, -0.14, -2.5, 0.05, 0.06, '#1a120d'); ell(g, 0.14, -2.5, 0.05, 0.06, '#1a120d');
  g.beginPath(); g.ellipse(0, -2.28, 0.14, 0.07, 0, 0, Math.PI); g.fillStyle = '#fff'; g.fill();
}
function drawRosie(g: CanvasRenderingContext2D, t: number) {
  const wag = Math.sin(t * 12) * 0.35;
  ell(g, 0, 0, 0.8, 0.12, 'rgba(0,0,0,0.2)');
  line(g, [-0.7, -0.95, -1.15, -1.3 + wag * 0.4, -1.3, -1.7 + wag], 0.1, ROS.coat);
  for (const lx of [-0.5, -0.35, 0.35, 0.5]) line(g, [lx, -0.8, lx, 0], 0.11, '#e9e6e0');
  ell(g, 0, -1.0, 0.85, 0.42, ROS.coat); ell(g, -0.55, -1.05, 0.28, 0.24, '#151515');
  for (let i = 0; i < 5; i++) ell(g, -0.2 + i * 0.15, -1.1 + (i % 2) * 0.1, 0.04, 0.04, ROS.ticking);
  line(g, [0.5, -1.2, 0.85, -1.6], 0.28, ROS.coat);
  ell(g, 0.95, -1.75, 0.34, 0.28, ROS.head); ell(g, 1.22, -1.7, 0.18, 0.13, '#f4f2ee'); ell(g, 1.34, -1.72, 0.05, 0.05, '#000');
  poly(g, [[0.8, -1.9], [0.7, -1.4], [0.98, -1.6]], '#0c0c0c');
  line(g, [0.58, -1.35, 0.78, -1.5], 0.09, ROS.harness);
}

function drawBike(g: CanvasRenderingContext2D, r: Ride) {
  const wr = r.wheelRot;
  const wheel = (cx: number, cy: number) => {
    g.lineWidth = 0.07; g.strokeStyle = '#1d1d22'; g.beginPath(); g.arc(cx, cy, WHEEL_R, 0, Math.PI * 2); g.stroke();
    for (let i = 0; i < 6; i++) { const a = wr + (i * Math.PI) / 3; line(g, [cx - Math.cos(a) * WHEEL_R, cy - Math.sin(a) * WHEEL_R, cx + Math.cos(a) * WHEEL_R, cy + Math.sin(a) * WHEEL_R], 0.025, '#9aa0a8'); }
  };
  const rh: [number, number] = [-WHEEL_BASE, 0.46], fh: [number, number] = [WHEEL_BASE, 0.46];
  const bb: [number, number] = [-0.05, 0.4], seat: [number, number] = [-0.3, -0.32], head: [number, number] = [0.42, -0.28];
  wheel(rh[0], rh[1]); wheel(fh[0], fh[1]);
  const FR = '#d9402f';
  line(g, [rh[0], rh[1], bb[0], bb[1], head[0], head[1], seat[0], seat[1], rh[0], rh[1]], 0.07, FR);
  line(g, [seat[0], seat[1], bb[0], bb[1]], 0.07, FR);
  line(g, [head[0], head[1], fh[0], fh[1]], 0.07, '#333');
  line(g, [head[0] - 0.04, head[1] - 0.12, head[0] + 0.12, head[1] - 0.16], 0.06, '#222');
  line(g, [seat[0] - 0.12, seat[1] - 0.05, seat[0] + 0.1, seat[1] - 0.05], 0.09, '#222');
  // Shay
  const ca = r.crank;
  const pedal = (a: number): [number, number] => [bb[0] + Math.cos(a) * 0.2, bb[1] + Math.sin(a) * 0.2];
  const hip: [number, number] = [-0.28, -0.42];
  const leg = (a: number, col: string) => {
    const p = pedal(a);
    const mx = (hip[0] + p[0]) / 2 + 0.16, my = (hip[1] + p[1]) / 2 - 0.05;
    line(g, [hip[0], hip[1], mx, my, p[0], p[1]], 0.13, col);
    ell(g, p[0] + 0.06, p[1] + 0.02, 0.12, 0.05, '#f2f2f2');
  };
  leg(ca + Math.PI, '#2d3644');
  const sh: [number, number] = [0.02, -0.82];
  line(g, [hip[0], hip[1], sh[0], sh[1]], 0.3, SH.shirt);
  leg(ca, '#3b4552');
  line(g, [sh[0], sh[1] + 0.02, 0.22, -0.5, head[0] + 0.05, head[1] - 0.14], 0.11, SH.skin);
  ell(g, 0.12, -1.02, 0.23, 0.25, SH.skin);
  g.beginPath(); g.ellipse(0.12, -0.96, 0.22, 0.2, 0, 0.1, Math.PI - 0.1); g.fillStyle = SH.beard; g.fill();
  g.beginPath(); g.ellipse(0.12, -1.1, 0.23, 0.15, 0, Math.PI, 0); g.fillStyle = SH.hair; g.fill();
  rect(g, 0.0, -1.2, 0.26, 0.05, SH.shades); ell(g, 0.08, -1.17, 0.06, 0.04, '#222'); ell(g, 0.2, -1.17, 0.06, 0.04, '#222');
  ell(g, 0.2, -1.05, 0.03, 0.035, '#1a120d');
  g.beginPath(); g.ellipse(0.17, -0.94, 0.07, 0.04, 0, 0, Math.PI); g.fillStyle = '#fff'; g.fill();
}

// ---------- world ----------
export function drawWorld(g: CanvasRenderingContext2D, W: number, H: number, lv: Level, r: Ride, cam: Cam, t: number, eggs: { ben: boolean; rosie: boolean }) {
  const sc = cam.scale;
  const horizon = H * 0.62;
  const sx = (wx: number, p = 1) => W / 2 + (wx - cam.x) * sc * p;
  const sy = (wy: number, p = 1) => horizon + (wy - cam.y) * sc * p;
  const sky = g.createLinearGradient(0, 0, 0, H * 0.75);
  sky.addColorStop(0, lv.sky[0]); sky.addColorStop(1, lv.sky[1]);
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  ell(g, W * 0.8, H * 0.14, sc * 1.6, sc * 1.6, 'rgba(255,248,214,0.85)');
  // distant clouds
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 7.3 + t * 0.4 - cam.x * 0.08) % 30 + 30) % 30 - 5;
    ell(g, cx * sc * 1.2, H * (0.1 + (i % 3) * 0.07), sc * 2.6, sc * 0.7, 'rgba(255,255,255,0.7)');
  }
  // haze hills and landmarks (parallax 0.5), base at world y = 0
  const gt = GROUND[lv.theme];
  g.beginPath(); g.moveTo(0, H);
  for (let px = 0; px <= W; px += 12) { const wx = cam.x + (px - W / 2) / (sc * 0.5); g.lineTo(px, sy(1.2 + Math.sin(wx * 0.07) * 1.2 + Math.sin(wx * 0.19) * 0.5, 0.5)); }
  g.lineTo(W, H); g.closePath(); g.fillStyle = 'rgba(150,175,150,0.55)'; g.fill();
  for (const [k, f] of lv.landmarks) {
    const wx = f * lv.length;
    const px = sx(wx, 0.5);
    if (px < -sc * 14 || px > W + sc * 14) continue;
    g.save(); g.translate(px, sy(1.6, 0.5)); g.scale(sc * 0.5, sc * 0.5); drawLandmark(g, k, t); g.restore();
  }
  // ground
  g.beginPath(); g.moveTo(0, H + 20);
  const step = 8;
  for (let px = -step; px <= W + step; px += step) { const wx = cam.x + (px - W / 2) / sc; g.lineTo(px, sy(lv.h(wx))); }
  g.lineTo(W + step, H + 20); g.closePath(); g.fillStyle = gt.fill; g.fill();
  g.beginPath();
  for (let px = -step; px <= W + step; px += step) { const wx = cam.x + (px - W / 2) / sc; const y = sy(lv.h(wx)); if (px === -step) g.moveTo(px, y); else g.lineTo(px, y); }
  g.lineWidth = sc * 0.42; g.strokeStyle = gt.top; g.lineCap = 'butt'; g.stroke();
  g.beginPath();
  for (let px = -step; px <= W + step; px += step) { const wx = cam.x + (px - W / 2) / sc; const y = sy(lv.h(wx)) + sc * 0.3; if (px === -step) g.moveTo(px, y); else g.lineTo(px, y); }
  g.lineWidth = Math.max(1, sc * 0.05); g.strokeStyle = gt.deep; g.stroke();
  // roadside props every few metres (lamps / palms / posts), only as scenery
  const x0 = Math.floor((cam.x - W / 2 / sc) / 9) * 9;
  for (let wx = x0; wx < cam.x + W / 2 / sc + 9; wx += 9) {
    const gy = lv.h(wx);
    const px = sx(wx), py = sy(gy);
    if (wx < -20 || wx > lv.length + 20) continue;
    g.save(); g.translate(px, py); g.scale(sc, sc);
    if (lv.theme === 'beach' || lv.theme === 'pool' || lv.theme === 'pilates') { line(g, [0, 0, 0.1, -3, 0.5, -4.4], 0.2, '#8b6b45'); for (let f = 0; f < 5; f++) { const a = -Math.PI + (f / 4) * Math.PI; line(g, [0.5, -4.4, 0.5 + Math.cos(a) * 1.4, -4.4 + Math.sin(a) * 0.8 + 0.5], 0.14, '#3f8f3d'); } }
    else { line(g, [0, 0, 0, -3.6, 0.7, -3.8], 0.1, '#4a4f58'); ell(g, 0.8, -3.75, 0.2, 0.1, '#ffe9a8'); }
    g.restore();
  }
  // finish, checkpoints
  const fx = sx(lv.length);
  g.save(); g.translate(fx, sy(lv.h(lv.length))); g.scale(sc, sc); drawDestination(g, lv, t, r.got.size >= lv.stars.length); g.restore();
  lv.checkpoints.forEach((cx, i) => {
    g.save(); g.translate(sx(cx), sy(lv.h(cx))); g.scale(sc, sc);
    line(g, [0, 0, 0, -3], 0.12, '#555'); poly(g, [[0, -3], [1.6, -2.6 + Math.sin(t * 5) * 0.1], [0, -2.1]], r.checkpoint > i ? '#2fbf5f' : '#f0f0f0'); g.restore();
  });
  // Ben and Rosie, easter eggs by the roadside
  const bx = lv.ben * lv.length, rx = lv.rosie * lv.length;
  g.save(); g.translate(sx(bx), sy(lv.h(bx))); g.scale(sc * 0.95, sc * 0.95); drawBen(g, t, Math.abs(r.x - bx) < 14); g.restore();
  g.save(); g.translate(sx(rx), sy(lv.h(rx))); g.scale(sc * 0.85, sc * 0.85); drawRosie(g, t); g.restore();
  const bubble = (wx: number, text: string, up: number) => {
    g.save(); g.font = `800 ${Math.round(sc * 0.55)}px Rubik, system-ui, sans-serif`; g.textAlign = 'center';
    const w = g.measureText(text).width + sc * 0.8;
    const x = sx(wx), y = sy(lv.h(wx)) - sc * up;
    g.beginPath(); g.roundRect(x - w / 2, y - sc * 0.6, w, sc * 1.1, sc * 0.5); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#333'; g.stroke();
    g.fillStyle = '#222'; g.fillText(text, x, y + sc * 0.15); g.restore();
  };
  if (eggs.ben) bubble(bx, 'Go Shay! Bring coffee!', 3.9);
  if (eggs.rosie) bubble(rx, 'Woof!', 2.6);
  // stars
  lv.stars.forEach((s, i) => {
    if (r.got.has(i)) return;
    const px = sx(s.x), py = sy(s.y + Math.sin(t * 3 + i) * 0.1);
    if (px < -40 || px > W + 40) return;
    g.save(); g.translate(px, py); g.rotate(Math.sin(t * 2 + i) * 0.2);
    const R = sc * 0.55;
    g.beginPath();
    for (let k = 0; k < 10; k++) { const rad = k % 2 ? R * 0.45 : R; const a = (k * Math.PI) / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); }
    g.closePath(); g.fillStyle = '#ffd23f'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#b8860b'; g.stroke();
    g.restore();
  });
  // the bike
  g.save(); g.translate(sx(r.x), sy(r.y)); g.scale(sc, sc); g.rotate(r.a); drawBike(g, r); g.restore();
}
