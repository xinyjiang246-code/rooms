import type { Scene } from './types';

// Paris, a café table with the street behind it. Placeholder art in code.
// What tells you it is Paris is small and local: bentwood-style round table,
// cream limestone with iron balconies, black bollards on cobbles, a blue
// street plate, a green bookseller's box, low raking sun. No Eiffel Tower.

const W = 1600;
const H = 900;

const Far = (
  <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="p-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bcd0dc" />
        <stop offset="1" stopColor="#f3e2c4" />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#p-sky)" />
    {/* cream limestone facades across the street */}
    <g>
      <rect x="40" y="120" width="360" height="470" fill="#ead9b4" />
      <rect x="400" y="60" width="330" height="530" fill="#e2cfa6" />
      <rect x="730" y="150" width="300" height="440" fill="#eddcb8" />
      <rect x="1030" y="90" width="340" height="500" fill="#e4d1a9" />
      <rect x="1370" y="140" width="260" height="450" fill="#ead9b4" />
      {/* mansard roofs */}
      {[40, 400, 730, 1030, 1370].map((x, i) => (
        <path key={x} d={`M${x} ${[120, 60, 150, 90, 140][i]} l30 -50 h${[300, 270, 240, 280, 200][i]} l30 50z`} fill="#7c8590" />
      ))}
      {/* windows with iron balconies */}
      {[70, 170, 270, 430, 530, 630, 760, 860, 960, 1060, 1160, 1260, 1400, 1500].flatMap((x) =>
        [190, 300, 410].map((y) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="52" height="84" fill="#9bb0c0" />
            <rect x={x - 6} y={y + 60} width="64" height="6" fill="#3b3b40" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={x - 4 + i * 14} y={y + 66} width="1.6" height="16" fill="#3b3b40" />
            ))}
          </g>
        )),
      )}
    </g>
  </svg>
);

const Mid = (
  <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
    {/* street surface, cobbles */}
    <rect x="0" y="560" width={W} height="340" fill="#b9a58a" />
    {Array.from({ length: 9 }, (_, r) =>
      Array.from({ length: 30 }, (_, c) => (
        <rect key={`${r}-${c}`} x={c * 56 + (r % 2) * 28} y={575 + r * 34} width="50" height="28" rx="6" fill="#a8947a" opacity={0.35 + ((r * 7 + c * 3) % 5) * 0.08} />
      )),
    )}
    {/* black bollards */}
    {[180, 360, 540, 1180, 1330].map((x, i) => (
      <g key={x}>
        <rect x={x} y={500 + i * 2} width="14" height="82" rx="6" fill="#2b2a2e" />
        <ellipse cx={x + 7} cy={500 + i * 2} rx="8" ry="4" fill="#2b2a2e" />
      </g>
    ))}
    {/* blue street plate, white letters */}
    <g>
      <rect x="1198" y="262" width="190" height="52" rx="8" fill="#1f4f8a" />
      <rect x="1203" y="267" width="180" height="42" rx="5" fill="none" stroke="#f5f1e6" strokeWidth="2" />
      <text x="1293" y="296" textAnchor="middle" fontSize="19" fontWeight="700" fill="#f5f1e6" fontFamily="Georgia, serif" letterSpacing="1.5">RUE DU BAC</text>
    </g>
    {/* the green bookseller's box on the quay wall */}
    <g>
      <rect x="610" y="430" width="300" height="130" fill="#3f6b4a" />
      <rect x="600" y="422" width="320" height="14" fill="#2f5238" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
        <rect key={i} x={622 + i * 24} y={448 + (i % 3) * 2} width="19" height={96 - (i % 3) * 8} fill={['#c98b52', '#8d3b2f', '#e4d2a0', '#53707f', '#a8793c', '#6d4a3a'][i % 6]} />
      ))}
    </g>
    {/* a bicycle passing */}
    <g transform="translate(1000 470)">
      <circle cx="30" cy="80" r="34" fill="none" stroke="#c0392b" strokeWidth="5" />
      <circle cx="140" cy="80" r="34" fill="none" stroke="#c0392b" strokeWidth="5" />
      <path d="M30 80 L70 30 L120 30 L140 80 M70 30 L90 80 L30 80 M90 80 L120 30" fill="none" stroke="#c0392b" strokeWidth="5" />
    </g>
  </svg>
);

const Near = (
  <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
    {/* café table edge and round marble top, seen from slightly above */}
    <ellipse cx="800" cy="800" rx="720" ry="150" fill="#e9dfcb" stroke="#2a2622" strokeWidth="2" />
    <ellipse cx="800" cy="794" rx="690" ry="128" fill="#f3ecdc" />
    {/* shadow cast by the sun across the table */}
    <path d="M60 800 C300 700 700 700 900 840 L860 900 L80 900Z" fill="#8a7a5c" opacity="0.18" />

    {/* bentwood chair back, left edge */}
    <path d="M0 560 C70 540 140 600 150 700 L150 900 L0 900Z" fill="#3a2a22" />
    <path d="M24 590 C80 590 118 640 122 700" fill="none" stroke="#6b4a36" strokeWidth="6" />

    {/* cup of hot chocolate on its saucer */}
    <g transform="translate(560 690)">
      <ellipse cx="0" cy="68" rx="110" ry="26" fill="#f7f2e6" stroke="#2a2622" strokeWidth="1.6" />
      <path d="M-62 -10 C-62 50 -40 70 0 70 C40 70 62 50 62 -10Z" fill="#f7f2e6" stroke="#2a2622" strokeWidth="1.6" />
      <ellipse cx="0" cy="-10" rx="62" ry="16" fill="#4a2c20" stroke="#2a2622" strokeWidth="1.6" />
      <path d="M62 8 C100 4 100 52 60 48" fill="none" stroke="#2a2622" strokeWidth="1.6" />
    </g>

    {/* croissant */}
    <g transform="translate(900 700)">
      <ellipse cx="0" cy="56" rx="120" ry="28" fill="#f7f2e6" stroke="#2a2622" strokeWidth="1.6" />
      <path d="M-84 40 C-60 -22 60 -22 84 40 C60 22 -60 22 -84 40Z" fill="#d79a4a" stroke="#2a2622" strokeWidth="1.6" />
      <path d="M-40 14 L-34 40 M-8 4 L-6 34 M24 10 L22 36 M52 22 L46 40" stroke="#a96a28" strokeWidth="3" />
    </g>

    {/* a paperback, face down, with a thumb-worn spine */}
    <g transform="translate(1180 730) rotate(-8)">
      <rect x="-90" y="-16" width="180" height="104" rx="4" fill="#2b4a6e" stroke="#2a2622" strokeWidth="1.6" />
      <rect x="-90" y="-16" width="14" height="104" fill="#1d3550" />
      <rect x="-60" y="14" width="120" height="8" fill="#e8d9a8" />
      <rect x="-60" y="34" width="90" height="6" fill="#e8d9a8" opacity=".7" />
    </g>

    {/* sugar and a spoon, small things that tell you someone sat here */}
    <g transform="translate(370 760)">
      <rect x="-18" y="-10" width="36" height="22" rx="3" fill="#fbf7ee" stroke="#2a2622" strokeWidth="1.2" />
      <path d="M-40 26 L40 10" stroke="#8a8a90" strokeWidth="5" strokeLinecap="round" />
    </g>
  </svg>
);

export const parisCafe: Scene = {
  cityId: 'paris',
  aspect: W / H,
  tint: 'rgba(255, 196, 120, 0.18)',
  layers: [
    { id: 'far', depth: 0.25, node: Far },
    { id: 'mid', depth: 0.6, node: Mid },
    { id: 'near', depth: 1, node: Near },
  ],
  hotspots: [
    {
      id: 'cup', x: 35, y: 80, r: 5.5,
      zh: { label: '那杯可可', prompt: '桌上那杯可可，慢慢凉下去。' },
      en: { label: 'The hot chocolate', prompt: 'The cup of hot chocolate, going cold.' },
    },
    {
      id: 'croissant', x: 56.5, y: 80, r: 5.5,
      zh: { label: '可颂', prompt: '一个吃了一半的早餐。' },
      en: { label: 'The croissant', prompt: 'Half a breakfast.' },
    },
    {
      id: 'book', x: 74, y: 82, r: 5.5,
      zh: { label: '翻扣的书', prompt: '一本翻开扣着的书，读到哪一页了。' },
      en: { label: 'The face-down book', prompt: 'A book left open, face down. Where did they stop?' },
    },
    {
      id: 'bookbox', x: 47.5, y: 54, r: 6,
      zh: { label: '河边的书摊', prompt: '河边绿色的旧书摊，很多人的旧书。' },
      en: { label: 'The bookseller’s box', prompt: 'The green box by the river, full of other people’s books.' },
    },
    {
      id: 'plate', x: 80.5, y: 32, r: 5,
      zh: { label: '街牌', prompt: '蓝底白字的街牌，这条街叫什么。' },
      en: { label: 'The street plate', prompt: 'The blue plate. What the street is called.' },
    },
    {
      id: 'bike', x: 68, y: 60, r: 5.5,
      zh: { label: '路过的自行车', prompt: '有人骑车从窗外过去了。' },
      en: { label: 'A passing bicycle', prompt: 'Someone cycles past outside.' },
    },
  ],
};
