import React from 'react';
import { CHARACTERS } from '../../shared/characters';

/**
 * Chess pieces drawn as the house cast (same traits and colors as src/shared/characters.ts):
 * king = the player's own character (Bentzi or Shai), queen = Rosie, bishop = bunny, knight = rooster,
 * rook = turtle, pawn = hedgehog. Each sprite sits on a round badge so the two sides read at a glance:
 * White = bright cream badge with a gold ring, Black = deep navy badge with a teal ring.
 */
export type Who = 'bentzi' | 'shai';
const C = CHARACTERS;
const INK = '#1c1a30';

const SIDE = {
  w: { fill: '#fff8e1', ring: '#f0b400' },
  b: { fill: '#1f2a52', ring: '#3fd0c9' },
} as const;

const Crown = ({ y = 1 }: { y?: number }) => (
  <g transform={`translate(0 ${y})`}>
    <path d="M10 6 L10.5 1.5 L13.3 4 L16 0.8 L18.7 4 L21.5 1.5 L22 6 Z" fill="#f4c20d" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
  </g>
);

function Hedgehog() {
  const spikes = 'M5 21 L3.5 15 L7.5 17 L7 10.5 L11 14 L12 7.5 L15 12.5 L17.5 7 L19 13 L22.5 8.5 L22.5 14.5 L27 12 L25.5 18 L28.5 21 Z';
  return (
    <g>
      <path d={spikes} fill="#4a3322" stroke={INK} strokeWidth="0.8" strokeLinejoin="round" />
      <ellipse cx="16" cy="21" rx="9.5" ry="7" fill="#7a5a3a" stroke={INK} strokeWidth="0.8" />
      <ellipse cx="16" cy="22.5" rx="6" ry="5" fill="#ecd0a6" />
      <circle cx="13.3" cy="21" r="1.1" fill={INK} />
      <circle cx="18.7" cy="21" r="1.1" fill={INK} />
      <ellipse cx="16" cy="24" rx="1.6" ry="1.2" fill={INK} />
    </g>
  );
}

function Turtle() {
  const { shell, skin, stripe, ear } = C.turtles.colors;
  return (
    <g>
      <ellipse cx="7" cy="23" rx="3" ry="2.2" fill={skin} stroke={INK} strokeWidth="0.7" />
      <ellipse cx="25" cy="23" rx="3" ry="2.2" fill={skin} stroke={INK} strokeWidth="0.7" />
      <path d="M5 22 Q5 11 16 11 Q27 11 27 22 Q27 26 16 26 Q5 26 5 22 Z" fill={shell} stroke={INK} strokeWidth="0.9" />
      <path d="M16 11.5 V25.5 M8 16 H24 M9 21 Q16 18 23 21" stroke="#8c8a4a" strokeWidth="1" fill="none" />
      <circle cx="16" cy="7.5" r="5" fill={skin} stroke={INK} strokeWidth="0.8" />
      <path d="M11.5 6.8 H20.5" stroke={stripe} strokeWidth="1.3" />
      <circle cx="11.3" cy="8.8" r="1.4" fill={ear} />
      <circle cx="20.7" cy="8.8" r="1.4" fill={ear} />
      <circle cx="14" cy="7.6" r="0.9" fill={INK} />
      <circle cx="18" cy="7.6" r="0.9" fill={INK} />
    </g>
  );
}

function Bunny() {
  const { fur, ear, eye } = C.bunnies[0].colors;
  return (
    <g>
      <ellipse cx="11.5" cy="8" rx="3" ry="7.2" fill={fur} stroke={INK} strokeWidth="0.8" transform="rotate(-8 11.5 8)" />
      <ellipse cx="20.5" cy="8" rx="3" ry="7.2" fill={fur} stroke={INK} strokeWidth="0.8" transform="rotate(8 20.5 8)" />
      <ellipse cx="11.5" cy="8.5" rx="1.4" ry="5" fill={ear} transform="rotate(-8 11.5 8.5)" />
      <ellipse cx="20.5" cy="8.5" rx="1.4" ry="5" fill={ear} transform="rotate(8 20.5 8.5)" />
      <circle cx="16" cy="20" r="8.5" fill={fur} stroke={INK} strokeWidth="0.9" />
      <circle cx="12.7" cy="18.5" r="1.4" fill={eye} />
      <circle cx="19.3" cy="18.5" r="1.4" fill={eye} />
      <path d="M14.6 22 L17.4 22 L16 23.6 Z" fill="#f08aa0" />
      <path d="M16 23.6 V25 M13.8 25.2 Q16 26.6 18.2 25.2" stroke={INK} strokeWidth="0.6" fill="none" />
    </g>
  );
}

function Rooster() {
  return (
    <g>
      <circle cx="12.5" cy="7.5" r="2.6" fill="#d93a3a" stroke={INK} strokeWidth="0.7" />
      <circle cx="16" cy="5.8" r="3" fill="#d93a3a" stroke={INK} strokeWidth="0.7" />
      <circle cx="19.5" cy="7.5" r="2.6" fill="#d93a3a" stroke={INK} strokeWidth="0.7" />
      <path d="M7 27 Q6 14 16 12 Q26 14 25 27 Z" fill="#b5651d" stroke={INK} strokeWidth="0.9" />
      <circle cx="16" cy="16.5" r="7" fill="#c8741f" stroke={INK} strokeWidth="0.9" />
      <circle cx="13" cy="15.2" r="1.7" fill="#fff" />
      <circle cx="19" cy="15.2" r="1.7" fill="#fff" />
      <circle cx="13" cy="15.4" r="0.9" fill={INK} />
      <circle cx="19" cy="15.4" r="0.9" fill={INK} />
      <path d="M13.6 18 L18.4 18 L16 22 Z" fill="#f2a31b" stroke={INK} strokeWidth="0.6" strokeLinejoin="round" />
      <ellipse cx="16" cy="24" rx="2" ry="2.6" fill="#d93a3a" stroke={INK} strokeWidth="0.6" />
      <path d="M9 26 Q12 22 14.5 26 M17.5 26 Q20 22 23 26" stroke="#5e3410" strokeWidth="1" fill="none" />
    </g>
  );
}

function Rosie() {
  const { head, coat, collar } = C.rosie.colors;
  return (
    <g>
      <ellipse cx="7.5" cy="15" rx="3.4" ry="6.5" fill={head} stroke={INK} strokeWidth="0.7" transform="rotate(14 7.5 15)" />
      <ellipse cx="24.5" cy="15" rx="3.4" ry="6.5" fill={head} stroke={INK} strokeWidth="0.7" transform="rotate(-14 24.5 15)" />
      <circle cx="16" cy="17" r="8" fill={head} stroke={INK} strokeWidth="0.8" />
      <path d="M14.2 9.5 Q16 8 17.8 9.5 L18.6 24 L13.4 24 Z" fill={coat} />
      <ellipse cx="16" cy="22.5" rx="4.6" ry="3.6" fill={coat} />
      <circle cx="12" cy="16.3" r="1.5" fill="#fff" />
      <circle cx="20" cy="16.3" r="1.5" fill="#fff" />
      <circle cx="12.2" cy="16.5" r="0.8" fill={INK} />
      <circle cx="19.8" cy="16.5" r="0.8" fill={INK} />
      <ellipse cx="16" cy="21.2" rx="1.9" ry="1.4" fill="#0a0a0a" />
      <path d="M8.5 27 Q16 30 23.5 27 L23.5 29.5 Q16 32 8.5 29.5 Z" fill={collar} />
      <Crown y={-1.5} />
    </g>
  );
}

function Person({ who }: { who: Who }) {
  const c = C[who].colors;
  const shai = who === 'shai';
  return (
    <g>
      <path d={shai ? 'M6 31 Q6 24 16 24 Q26 24 26 31 Z' : 'M3.5 31 Q3.5 23.5 16 23.5 Q28.5 23.5 28.5 31 Z'} fill={c.shirt} stroke={INK} strokeWidth="0.8" />
      <ellipse cx="16" cy="16" rx={shai ? 6 : 7} ry={shai ? 7.5 : 7} fill={c.skin} stroke={INK} strokeWidth="0.8" />
      <path d={shai ? 'M9.8 14 Q10 8.2 16 8.2 Q22 8.2 22.2 14 Q16 11 9.8 14 Z' : 'M8.8 14 Q8.8 8.2 16 8.2 Q23.2 8.2 23.2 14 Q16 10.8 8.8 14 Z'} fill={c.hair} />
      <rect x="10.2" y="8.4" width="5" height="2.6" rx="1.1" fill={c.shades} stroke="#666" strokeWidth="0.4" />
      <rect x="16.8" y="8.4" width="5" height="2.6" rx="1.1" fill={c.shades} stroke="#666" strokeWidth="0.4" />
      <circle cx="13.3" cy="15" r="0.9" fill={INK} />
      <circle cx="18.7" cy="15" r="0.9" fill={INK} />
      {shai ? (
        <>
          <path d="M10.5 18.2 Q16 25 21.5 18.2 Q16 20.5 10.5 18.2 Z" fill={c.beard} />
          <path d="M12.6 19.4 Q16 23 19.4 19.4 Z" fill="#fff" />
        </>
      ) : (
        <>
          <path d="M8.9 16.5 Q9 24.5 16 24.5 Q23 24.5 23.1 16.5 Q21 20 16 20 Q11 20 8.9 16.5 Z" fill={c.beard} />
          <path d="M13.6 21 Q16 22.2 18.4 21" stroke="#e8b48f" strokeWidth="0.9" fill="none" />
        </>
      )}
      <Crown y={-3} />
    </g>
  );
}

export function Piece({ ch, who, size = '86%' }: { ch: string; who: Who; size?: string }) {
  const side = ch === ch.toUpperCase() ? 'w' : 'b';
  const t = ch.toLowerCase();
  const s = SIDE[side];
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} data-piece={ch} aria-label={`${side === 'w' ? 'white' : 'black'} ${t}`} style={{ display: 'block' }}>
      <circle cx="16" cy="16" r="14.6" fill={s.fill} stroke={s.ring} strokeWidth="2.2" />
      <g transform="translate(4.2 4.2) scale(0.74)">
        {t === 'p' && <Hedgehog />}
        {t === 'r' && <Turtle />}
        {t === 'b' && <Bunny />}
        {t === 'n' && <Rooster />}
        {t === 'q' && <Rosie />}
        {t === 'k' && <Person who={who} />}
      </g>
    </svg>
  );
}
