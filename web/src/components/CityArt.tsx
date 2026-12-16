import { SCENES } from '../scenes';
import { useId, type ReactElement } from 'react';

// Flat-painted city scenes in the manner of the references: a grainy gradient
// sky, solid silhouettes, a few lit windows. Stylised, not real views.
type Scene = { sky: [string, string, string]; ground: string; body: string; glow: string; draw: () => ReactElement };

const windows = (xs: number[], ys: number[], c: string) =>
  xs.flatMap((x) => ys.map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="3.2" height="4.2" fill={c} opacity={((x * 7 + y * 3) % 5) < 3 ? 0.95 : 0.25} />));

const scenes: Record<string, Scene> = {
  paris: {
    sky: ['#3b2a6b', '#c0508a', '#f4b183'], ground: '#1d1b3a', body: '#26233f', glow: '#ffd98a',
    draw: () => (
      <g>
        <path d="M150 30 L146 78 L138 130 L128 160 L172 160 L162 130 L154 78 Z" fill="#26233f" />
        <path d="M134 118 Q150 100 166 118" stroke="#f4b183" strokeWidth="1.6" fill="none" />
        <rect x="0" y="118" width="300" height="42" fill="#26233f" />
        {[0, 42, 84, 210, 252].map((x) => <path key={x} d={`M${x} 118 L${x + 6} 104 L${x + 36} 104 L${x + 42} 118Z`} fill="#322e52" />)}
        {windows([8, 18, 28, 54, 64, 94, 104, 218, 228, 262, 272, 282], [124, 134, 144], '#ffd98a')}
      </g>
    ),
  },
  beijing: {
    sky: ['#2b4a73', '#d98a5e', '#f7d49a'], ground: '#2a1c18', body: '#33231d', glow: '#ffd27a',
    draw: () => (
      <g>
        <rect x="0" y="108" width="300" height="52" fill="#33231d" />
        <rect x="0" y="92" width="300" height="20" fill="#a8422c" />
        <path d="M0 92 q15 -10 30 0 q15 -10 30 0 q15 -10 30 0 q15 -10 30 0 q15 -10 30 0 q15 -10 30 0 q15 -10 30 0 q15 -10 30 0 q15 -10 30 0 q15 -10 30 0 z" fill="#3a3a40" />
        {[30, 120, 215].map((x) => <path key={x} d={`M${x} 160 V120 q18 -22 36 0 V160z`} fill="#1d1411" />)}
        <path d="M232 20 q6 6 10 0 q4 6 10 0" stroke="#33231d" strokeWidth="1.4" fill="none" />
        <path d="M200 34 q5 5 8 0 q3 5 8 0" stroke="#33231d" strokeWidth="1.4" fill="none" />
        {windows([46, 140, 232], [128, 138], '#ffd27a')}
      </g>
    ),
  },
  tokyo: {
    sky: ['#17356b', '#3f78b4', '#f7c58a'], ground: '#0d1b35', body: '#0f2040', glow: '#ffd27a',
    draw: () => (
      <g>
        <path d="M228 26 L224 70 L214 120 L204 160 L252 160 L242 120 L232 70Z" fill="#e0542f" />
        {[60, 90, 120].map((y) => <path key={y} d={`M${228 - (160 - y) * 0.02 - 4} ${y} H${232 + (160 - y) * 0.02 + 4}`} stroke="#fff3df" strokeWidth="1.3" />)}
        <path d="M228 8 V26" stroke="#e0542f" strokeWidth="1.4" />
        {[0, 28, 58, 96, 130, 160, 262].map((x, i) => <rect key={x} x={x} y={90 - (i % 4) * 12} width={24 + (i % 2) * 8} height={70 + (i % 4) * 12} fill="#13264b" />)}
        {windows([4, 14, 32, 42, 62, 72, 100, 110, 134, 144, 164, 174, 266, 276], [100, 110, 120, 130, 140, 150], '#ffd27a')}
      </g>
    ),
  },
};

export function CityArt({ id }: { id: string }) {
  const uid = useId().replace(/:/g, '');
  if (SCENES[id]?.image) return <img className="city-art" src={import.meta.env.BASE_URL + SCENES[id].image.replace(/^\//, '')} alt="" />;
  const s = scenes[id] ?? scenes.paris;
  return (
    <svg viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`sky${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.sky[0]} /><stop offset="0.55" stopColor={s.sky[1]} /><stop offset="1" stopColor={s.sky[2]} />
        </linearGradient>
        <filter id={`grain${uid}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 -0.35" />
        </filter>
      </defs>
      <rect width="300" height="160" fill={`url(#sky${uid})`} />
      <rect width="300" height="160" filter={`url(#grain${uid})`} opacity="0.5" style={{ mixBlendMode: 'overlay' }} />
      <circle cx="46" cy="38" r="9" fill="#fff6dc" opacity="0.85" />
      {s.draw()}
    </svg>
  );
}
