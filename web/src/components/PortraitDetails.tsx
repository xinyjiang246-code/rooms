import type { ReactNode } from 'react';
import './portrait-details.css';

// The same cutouts sit beside the face in the picker and on the title page.
const cream = '#fff4d8';
const ink = '#523931';
const red = '#bc422b';
const star = 'M0 -7Q1 -1 5 0Q1 1 0 7Q-1 1 -5 0Q-1 -1 0 -7';
const script = 'M0 0q3 -4 4 -1t4 -1q1 3 5 0t5 0l4 -1m-22 6q5 -3 7 -1t5 -1l4 1';

function Spark({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><path className="glint" d={star} /></g>;
}

const sky = (
  <g fill="#ffe093">
    <circle cx="60" cy="60" r="60" fill="#2f425a" />
    <path d="M14 38L26 23L48 10L76 12L95 25L106 44" stroke="#fce9b6" strokeOpacity=".46" strokeWidth="1" fill="none" pathLength="1" className="pen-line" />
    <Spark x={14} y={38} scale={0.72} /><Spark x={26} y={23} /><Spark x={48} y={10} scale={0.6} />
    <Spark x={76} y={12} scale={0.65} /><Spark x={95} y={25} scale={1.25} /><Spark x={106} y={44} scale={0.55} />
    <Spark x={22} y={88} scale={0.78} /><Spark x={94} y={90} />
    <path d="M9 68h.1M33 96h.1M68 110h.1M84 102h.1M110 62h.1M61 6h.1M36 19h.1" stroke={cream} strokeWidth="2.4" />
  </g>
);

// A reply arrives. The back flap rises first, then a line of handwriting
// appears above the fold. The whole envelope slips back below the paper edge.
const letter = (
  <g transform="translate(87 91) rotate(-18)">
    <g className="paper-up" stroke="#754531" strokeWidth="1.5">
      <path d="M-18 -3L-1 -17Q0 -18 2 -17L18 -3V19H-18Z" fill="#ce8d55" />
      <g className="letter-sheet">
        <path d="M-15 6V-18H15V6" fill={cream} />
        <path transform="translate(-11 -11)" fill="none" d={script} className="pen-line" pathLength="1" />
      </g>
      <path d="M-18 -3L0 8L18 -3V19H-18Z" fill="#edbf7e" />
      <path d="M-18 18L-2 5Q0 4 2 5L18 18" fill="#fad79b" />
      <circle cy="6" r="3.4" fill={red} stroke="none" />
    </g>
  </g>
);

const moth = (
  <g className="flutter" fill={cream} stroke="#6a4836" strokeWidth="1.1">
    <path className="wings" d="M0 0C-20 -17 -14 3 -7 3Q-11 12 0 5Q10 12 8 3C16 2 17 -16 0 0Z" />
    <path d="M0 6V-1L-3 -5M0 -1L3 -5" fill="none" />
  </g>
);

const snow = (
  <g fill={cream}>
    <circle cx="60" cy="60" r="60" fill="#65848b" />
    {[9, 18, 26, 37, 58, 78, 94, 102, 110].map((x, i) =>
      <g key={x} className="snowfall" style={{ animationDelay: `-${i * 0.35}s` }}>
        {[0, 30, 60, 90, 120].map(y => <circle key={y} cx={x} cy={y} r={i % 2 ? 2.4 : 1.5} />)}
      </g>)}
  </g>
);

const pages = (
  <g className="paper-up" fill={cream} stroke={ink} strokeWidth="1.4">
    <path d="M35 122V99Q47 94 60 101Q71 94 85 99V122" />
    <path d="M60 120V101M40 104Q46 102 54 106M66 106Q71 103 80 104M40 109L51 111M66 111L79 109" fill="none" />
    <path d="M73 97V110L76 107L79 109V97" fill={red} stroke="none" />
  </g>
);

const maze = (
  <g fill="none" stroke="#3f5467" strokeWidth="2">
    <path className="pen-line" pathLength="1" d="M60 119V108H35V100H25V92H15V77H6V48H14V31H25V19H39V10H72V5H54M82 113V104H94V91H104V78H114V39H103V29H92V17H75V11H89M47 116V101H35V93H24V81H14V61H20V39H30V27H45V17H67M66 117V106H78V97H90V84H97V71H107V54H98V37H85V24H70" />
  </g>
);

const chalk = (
  <g fill="none" stroke={cream} strokeWidth="1.7">
    <circle cx="60" cy="60" r="60" stroke="none" fill="#46615d" />
    <path className="pen-line" pathLength="1" d="M7 65L61 4L115 65ZM55 11L61 17L67 11M7 65L11 68.5M38 93L61 113L115 65M36 85L86 34M36 32L91 86" />
  </g>
);

const notes = (
  <g transform="translate(0 4) rotate(-12 60 60)" fill="none" stroke="#855948" strokeWidth="1.45">
    {[26, 45, 64, 83].map(y => <path key={y} transform={`translate(6 ${y}) scale(1.3)`} className="pen-line" pathLength="1" d={script} />)}
    {[18, 37, 56, 75].map(y => <path key={y} transform={`translate(104 ${y}) rotate(90)`} className="pen-line" pathLength="1" d={script} />)}
  </g>
);

const lamp = (
  <g>
    <circle cx="60" cy="60" r="60" fill="#38444a" />
    <g className="lamplight" fill="#fdd076">
      <circle cx="21" cy="44" r="28" opacity=".22" /><circle cx="21" cy="44" r="17" opacity=".32" />
      <circle cx="21" cy="44" r="6" fill={cream} />
    </g>
    <path d="M21 0V34" stroke={ink} strokeWidth="2" />
    <path d="M9 42L17 31H25L33 42Z" fill="#c37440" stroke={ink} strokeWidth="1.6" />
  </g>
);

export const backdrops: Record<string, ReactNode> = {
  kant: sky,
  hegel: chalk,
  schopenhauer: <g className="colour-study" opacity=".8">
    <circle cx="20" cy="72" r="46" fill="#578c94" /><circle cx="90" cy="82" r="44" fill="#d57552" />
    <circle cx="66" cy="5" r="48" fill="#efd36a" />
  </g>,
  kafka: lamp,
  borges: maze,
  kawabata: snow,
  austen: notes,
  poe: <g>
    <circle cx="60" cy="60" r="60" fill="#393447" />
    <g className="moonrise"><circle cx="22" cy="32" r="13" fill={cream} /><circle cx="27" cy="27" r="12" fill="#393447" /></g>
  </g>,
  hemingway: <path d="M9 51L10 69M14 49L15 68M19 49L20 67M24 48L25 66M6 66L27 51" className="pen-line" fill="none" stroke="#4e5147" strokeWidth="2.2" pathLength="1" />,
};

function Tea() {
  return <g className="paper-up" transform="translate(0 0)">
    <path d="M78 92Q78 111 91 111Q104 110 103 92Z" fill={cream} stroke={ink} strokeWidth="1.6" />
    <path d="M103 94C114 92 110 103 101 102M76 111H103" fill="none" stroke={ink} strokeWidth="1.8" />
    <ellipse cx="90.5" cy="92" rx="12.5" ry="2.4" fill="#99572f" stroke={cream} strokeWidth="1.6" />
    <Vapour x={92} y={89} />
  </g>;
}

// Kant's fob watch, swung out on its chain: the walk he never cut short.
const watch = (
  <g transform="translate(82 96)" stroke={ink} fill="none" strokeWidth="1.3">
    <g className="swing">
      <path d="M-6 -8Q-2 -3 2 2" strokeOpacity=".45" />
      <circle cx="2" cy="1" r="1.4" strokeOpacity=".6" />
      <circle cx="5" cy="7" r="5.6" fill={cream} strokeOpacity=".7" />
      <circle cx="5" cy="7" r="3.6" strokeOpacity=".28" strokeWidth=".7" />
      <path d="M5 3.6V7L7.4 8.4" strokeWidth=".9" strokeOpacity=".7" />
    </g>
  </g>
);

// Atma, sitting on the shoulder. The long ear and black nose stay distinct
// from the white curls, even at the size used on the wall.
const poodle = (
  <g transform="translate(93 91.5) scale(.95)">
    <g className="poodle" stroke={ink} strokeWidth="1.2" fill={cream}>
      <g className="tail">
        <path d="M-4 8Q-11 8 -10 2" fill="none" strokeWidth="1.7"/>
        <path d="M-13 1Q-14 -2 -11 -2Q-9 -5 -7 -2Q-4 -1 -6 1Q-6 4 -9 3Q-13 5 -13 1Z"/>
      </g>
      <path d="M-6 4Q-8 -1 -3 -3L4 -4Q10 -2 7 3L6 9Q9 9 8 12H-6C-11 12 -10 5 -6 4Z"/>
      <path d="M-6 4Q1 3 -1 10Q2 10 2 12M4 4L3 11" fill="none"/>
      <path d="M-3 -4L5 -5" stroke="#a73422" strokeWidth="2.8"/>
      <circle cx="4" cy="-3" r="1.35" fill="#ffc353" stroke="none"/>
      <path d="M-4 -12Q-5 -16 0 -16Q2 -20 6 -17Q11 -17 10 -12L14 -10Q13 -5 6 -6Q1 -3 -4 -7Z"/>
      <path d="M0 -12C-4 -14 -9 -8 -6 -4Q-4 -1 -1 -3Q3 -5 2 -10Z" fill="#be784b"/>
      <path d="M2 -13Q4 -11 6 -13Q10 -12 10 -14" fill="none" strokeWidth="1"/>
      <circle cx="6.8" cy="-10.3" r="1.12" fill="#241d21" stroke="none"/>
      <ellipse cx="13.5" cy="-10" rx="1.7" ry="1.5" stroke="none" fill="#241d21"/>
    </g>
  </g>
);

// Minerva's owl. The two light facial discs must read even on the picker.
const owl = (
  <g transform="translate(22.8 87.8) scale(.95)">
    <path d="M-5 14Q1 13 11 14" fill="none" stroke="#372925" strokeWidth="2.1"/>
    <path d="M-10 -3Q-13 8 -3 13L2 16L5 12Q13 7 10 -4Z" fill="#633722"/>
    <path d="M-8 0Q-8 12 0 12Q8 11 8 0Z" fill="#ebbe7e"/>
    <path d="M-8 -3Q-14 0 -10 10Q-6 8 -6 2M8 -3Q14 0 10 10Q6 8 6 2" fill="#a15b37" stroke="#4a3026" strokeWidth="1.15"/>
    <path d="M-4 5l1.6 1.4L-1 5M1 5l1.5 1.4L4 5M-1.5 8L0 9.3L1.5 8" stroke="#93502b" strokeWidth="1.2" fill="none"/>
    <path d="M-4 13l.6 -1.6M-2 13l.3 -1.3M2 13l.3 -1.3M4 13l-.3 -1.6" stroke="#ffbc50" strokeWidth="1.5"/>
    <g className="owl">
      <path d="M-10 -7L-12 -16L-5 -12Q0 -14 5 -12L12 -16L10 -7C14 6 -13 7 -10 -7Z" fill="#83422d" stroke="#392423" strokeWidth="1.15"/>
      <path d="M0 -6Q-3 -10 -10 -12L-8 -9C-13 -3 -7 3 0 3C8 3 13 -3 8 -9L10 -12Q3 -10 0 -6" fill={cream}/>
      {[-1,1].map(side=><g key={side} transform={`translate(${side*4.5} -4.3)`}>
        <circle r="4" fill="#f1a42f"/>
        <circle r="2.85" fill="#291d1e"/>
        <circle cx="-.85" cy="-.95" r=".85" fill="white"/>
      </g>)}
      <path d="M-1.8 -1.6L0 -3L1.8 -1.6L0 2Z" fill="#542b1d"/>
    </g>
  </g>
);

// The raven has a long bill and a folded blue-black wing against Poe's coat.
const raven = (
  <g transform="translate(27.5 92.8)">
    <path d="M-1 8L0 14L-2 15M4 8L6 13L4 14" stroke="#f3bd76" strokeWidth="1.35" fill="none"/>
    <g className="raven">
      <path d="M-9 -7Q-8 -14 -2 -14Q4 -14 5 -7C5 -3 13 0 13 6L19 15L9 11L6 8Q2 12 -4 8Q-9 5 -8 -2L-10 -4L-16 -4Q-14 -7 -9 -7Z"
        fill="#171725" stroke="#f5dcb8" strokeWidth="1.1"/>
      <path d="M-16 -4Q-13 -7 -8 -7L-6 -4Z" fill="#dfac68"/>
      <path d="M-7 -10Q-2 -16 3 -9L-2 -10Z" fill="#555476"/>
      <path d="M-3 -3Q4 -7 10 2L14 9Q3 7 -3 -3" fill="#595b88"/>
      <path d="M0 0Q4 4 10 5M1 -2L7 1" fill="none" stroke="#24243c" strokeWidth="1.15"/>
      <circle cx="-5.1" cy="-8" r="1.45" fill="#ffc55c"/>
      <circle cx="-5.35" cy="-8" r=".67" fill="#1b1722"/>
    </g>
  </g>
);

// Gregor climbs into the lamplight. Keep the joints outside the shell.
const beetle = (
  <g transform="translate(91.6 92) rotate(33) scale(.93)">
    <g className="beetle">
      {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
        <path d="M1 -9Q2 -14 6.5 -15.5" stroke="#ffdba3" fill="none" strokeWidth="1.3"/>
        <circle cx="6.5" cy="-15.5" r="1.15" fill="#ffbc65"/>
        <path className="legs" d="M4 -5L8 -8L8 -11M6 0L11 -2L13 -1M5 5L10 7L10 11" stroke="#ffd99d" strokeWidth="1.65" fill="none"/>
      </g>)}
      <path d="M-3.4 -7Q-3.4 -14 0 -13Q3.4 -14 3.4 -7" fill="#211d21" stroke="#ffe0a7" strokeWidth="1"/>
      <path d="M-6 -3Q-5 -9 0 -9Q5 -9 6 -3L0 0Z" fill="#35232a" stroke="#efb674" strokeWidth="1.15"/>
      <path d="M0 -3C-10 -9 -10 12 0 12C10 12 10 -9 0 -3Z" fill="#b95328" stroke="#ffe0a5" strokeWidth="1.25"/>
      <path d="M0 -3C-9 -8 -8.8 10 0 11Z" fill="#f0a03f"/>
      <path d="M0 -3V11M-5 -4L0 -.6L5 -4" stroke="#2b2024" strokeWidth="1.65" fill="none"/>
      <path d="M-4.2 -.6Q-5 2 -3.8 5" fill="none" stroke="#fff0b8" strokeWidth="1.55"/>
      <path d="M4 .5Q5 5 2.8 8" stroke="#713025" strokeWidth="1.2" fill="none"/>
    </g>
  </g>
);

// The blue back, sail and forked tail echo the fish on the book jacket.
const catchLine = (
  <g>
    <path d="M105 43Q110 65 86 87" stroke="#53665f" strokeWidth="1" fill="none"/>
    <path d="M86 97q3 -1.8 6 0t6 0t6 0M91 100q2 -1 4 0" fill="none" stroke="#497679" strokeWidth="1.2"/>
    <g transform="translate(86 87) rotate(-13) scale(.88)">
      <g className="bobber">
        <path d="M7 -1L11 -7Q17 -6 19 0Z" fill="#326477"/>
        <path d="M0 0L6 -1Q13 -5 21 3L26 1L23 5L24 10L19 5Q10 7 6 1Z" fill="#1c4d60" stroke="#173b4b" strokeWidth="1"/>
        <path d="M6 .4Q13 0 20 4Q11 6.5 6 .4Z" fill={cream}/>
        <path d="M12 2L16 6L11 4Z" fill="#295b68"/>
        <circle cx="8.5" cy="-.2" r=".95" fill="#ffcd74"/>
      </g>
    </g>
  </g>
);

// Wilde's green carnation, worn on the lapel: ruffled petals in three rings.
const flower = (
  <g transform="translate(28 104) rotate(-14)">
    <path d="M1.6 -.4C1.8 -3.4 .4 -7 -.2 -11" fill="none" stroke="#3d6b4d" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M1 -1.2C4.6 -3.8 8.8 -2.2 12 2.6C8 3.4 3 2.2 1 -1.2Z" fill="#5f9b6a" stroke="#2f5a3f" strokeWidth="1" />
    <path d="M0 -.6C-3.8 -3.4 -7.8 -1.8 -10.4 2.2C-6.6 3.2 -2 2 0 -.6Z" fill="#4f8a5c" stroke="#2f5a3f" strokeWidth="1" />
    <path d="M0 -11.4L-3.6 -12.6L0 -16.2L3.6 -12.6Z" fill="#4a7d55" stroke="#2f5a3f" strokeWidth="1" />
    <g transform="translate(0 -15)" stroke="#2f5a3f" strokeWidth="1.15" strokeLinejoin="round">
      <g className="blossom">
      <path fill="#7cb57f" d="M0.0 -8.6Q5.2 -14.3 5.5 -6.6Q13.1 -7.6 8.5 -1.5Q14.9 2.6 7.4 4.3Q9.8 11.6 2.9 8.1Q0.0 15.2 -2.9 8.1Q-9.8 11.6 -7.4 4.3Q-14.9 2.6 -8.5 -1.5Q-13.1 -7.6 -5.5 -6.6Q-5.2 -14.3 0.0 -8.6Z" />
      <path fill="#94c48f" d="M2.0 -5.0Q7.4 -6.7 5.2 -1.5Q9.8 1.6 4.4 3.1Q4.9 8.7 0.3 5.4Q-3.7 9.2 -4.0 3.6Q-9.5 2.8 -5.3 -0.9Q-8.2 -5.7 -2.7 -4.7Q-0.6 -9.9 2.0 -5.0Z" />
      <path fill="#b1d6a6" d="M-0.3 -3.0Q2.9 -5.0 2.7 -1.2Q5.7 1.2 2.0 2.2Q0.6 5.8 -1.5 2.6Q-5.3 2.4 -2.9 -0.6Q-3.9 -4.3 -0.3 -3.0Z" />
      <path fill="none" strokeWidth=".85" strokeLinecap="round" d="M-3.8 .8L-1.8 1.6M2.4 -.8L4.2 .2M-1 -4.8L.8 -5.8M-.6 4.6L-1.2 5.6" />
      </g>
    </g>
  </g>
);

const pencil = (
  <g className="paper-up" fill="none" stroke={ink} strokeWidth="1.5">
    <path className="pen-line" d="M31 102Q50 99 67 102L38 108L77 105" pathLength="1" stroke={red} strokeWidth="2.6" />
    <path d="M79 105L82 95L101 76L107 82L88 101Z" fill="#efb44f" />
    <path d="M79 105L82 95L88 101Z" fill={cream} /><path d="M79 105L80 100L84 103Z" fill={ink} />
  </g>
);

const manuscript = (
  <g transform="rotate(15 87 96)">
    <g className="paper-up" fill={cream} stroke="#7e493d" strokeWidth="1.3">
      <path d="M68 88L91 82L99 118L76 123Z" />
      <path d="M77 81H103V121H77Z" />
      <path d="M97 87V104M92 87V101M87 87V104M82 87V97" className="pen-line" pathLength="1" />
      <path d="M81 101H86V106H81Z" fill={red} stroke="none" />
    </g>
  </g>
);

const reflection = <g className="lens-light" stroke={cream} strokeWidth="2.5">
  <path d="M39 64L44 56M44 65L48 59M72 64L77 56M77 65L81 59" />
</g>;

export const foregrounds: Record<string, ReactNode> = {
  kant: watch,
  hegel: owl,
  schopenhauer: poodle,
  kafka: beetle,
  hemingway: catchLine,
  poe: raven,
  dostoevsky: letter,
  woolf: <g transform="translate(98 67)"><g transform="scale(.84)">{moth}</g></g>,
  marquez: <g fill="#ffda35">
    <g transform="translate(23 91)">{moth}</g>
    <g transform="translate(98 57) scale(.72)">{moth}</g>
  </g>,
  beauvoir: <Tea />,
  wilde: flower,
  calvino: pencil,
  tolstoy: pages,
  mishima: manuscript,
  // Cream, not the ink of the coat: three dots and a question mark cut out of
  // the dark cloth like a line just struck.
  nietzsche: <g fill={cream} fontFamily="Georgia, 'Times New Roman', serif" fontWeight="bold" fontSize="20" transform="rotate(-8 65 111)">
    {['.', '.', '.', '?'].map((c, i) => <text key={i} className="type-key" x={42 + i * 11.5} y="114" style={{ animationDelay: `${i * 0.18}s` }}>{c}</text>)}
  </g>,
  sontag: <g className="viewfinder" fill="none" stroke={cream} strokeWidth="3">
    <path d="M24 40V25H39M81 25H96V40M96 80V95H81M39 95H24V80" />
  </g>,
};

// The glasses rotate with their frames, as do the tobacco tips below.
export const reflections: Record<string, ReactNode> = {
  benjamin: <g fill={cream}>{reflection}<Spark x={84} y={50} /></g>,
  foucault: <g fill={cream}><Spark x={33} y={55} /><Spark x={88} y={55} scale={0.7} /></g>,
  husserl: reflection,
};

function Vapour({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} className="vapour" fill="none" strokeWidth="2.1">
    <path pathLength="1" d="M0 0C-6 -8 9 -12 3 -21S-1 -33 4 -39" />
    <path pathLength="1" d="M0 0C6 -9 -4 -13 0 -20S10 -31 6 -36" />
  </g>;
}

// `lit` is false when the pipe is cold, 'idle' while the portrait rests on a
// page, 'rest' while it stands still beside a line of talk — the ember is on
// in every case but the first.
export function Tobacco({ x, y, lit, pipe = false }: { x: number; y: number; lit: boolean | 'idle' | 'rest'; pipe?: boolean }) {
  return <g transform={`translate(${x} ${y})`}>
    {pipe ? <path d="M-5 1L6 -1" stroke={ink} strokeWidth="3" /> : <>
      <path d="M-23 -5L0 0" stroke={cream} strokeWidth="3.6" />
      <circle r="1.9" fill="#826e62" />
    </>}
    {lit && <g className={'portrait-fx' + (lit === 'idle' ? ' portrait-idle' : lit === 'rest' ? ' portrait-rest' : '')}>
      <g className="ember">
        <circle r="6.7" fill="#fc7426" opacity=".34" />
        <ellipse rx={pipe ? 5 : 2.7} ry="2.6" fill="#d63c19" />
        <circle r="1.55" fill="#ffdf77" />
      </g>
      <Vapour x={0} y={-1} />
    </g>}
  </g>;
}
