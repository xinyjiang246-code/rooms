import { useEffect, useId, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { backdrops, foregrounds, reflections, Tobacco } from './PortraitDetails';

// All heads are drawn on a 120-unit square. The eyes sit just below the
// centre, leaving room for hair above and a full chin or beard below.
// A face's own features are mixed from its skin tone rather than picked from a
// fixed palette: the nose and lips of a tan face and of a pale one should not be
// the same red, and a man's mouth should not wear the same carmine as a
// lipsticked one.
const mix = (a: string, b: string, t: number) => '#' + [1, 3, 5].map(i =>
  Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
    .toString(16).padStart(2, '0')).join('');

const ink = '#282123';
const ivory = '#fff5de';
const silver = '#c3b8a5';
const chestnut = '#643d30';
const umber = '#49302b';

const faces = {
  oval: 'M29 57C27 33 41 21 61 21Q93 21 91 57L89 72Q85 91 68 99Q55 105 42 93Q29 82 29 57Z',
  lean: 'M31 56Q29 22 60 21C82 21 92 32 89 61L85 81Q82 90 68 100Q61 104 52 100L38 87Q32 80 31 56Z',
  square: 'M28 55Q25 20 59 21C83 20 94 35 92 58L89 82Q88 89 73 97Q66 101 48 98L33 87Q28 81 28 55Z',
  broad: 'M26 55C25 29 40 21 60 21C82 20 95 35 94 56L93 71Q91 85 76 94Q58 105 40 94Q24 83 26 55Z',
  heart: 'M29 59Q24 21 60 20Q94 20 91 58L88 72Q87 79 70 95Q62 103 53 99Q35 87 31 72Z',
  high: 'M28 59Q26 39 32 31C43 12 75 11 86 29Q95 39 92 61L88 78Q85 86 73 94Q64 100 48 96Q28 86 28 59Z',
};

const noses = {
  long: 'M59 56Q56 67 52 74Q50 78 61 79L66 77',
  straight: 'M59 57L55 74Q57 77 65 75',
  hooked: 'M59 56C58 65 49 71 52 75Q56 80 66 74',
  short: 'M60 59L55 71Q58 75 65 72',
  wide: 'M57 58Q57 65 51 72Q49 76 59 77Q66 77 69 74',
};

const eyes = {
  alert: 'M40 60Q46 56 51 60L49 60C49 65 42 66 43 60ZM70 60Q75 56 80 60L78 60C78 65 71 65 72 60Z',
  curious: 'M43 60C42 55 48 54 48 59Q49 63 46 63Q43 63 43 60M73 60C73 55 79 56 78 59Q78 63 76 63Q73 63 73 60',
  tired: 'M37 59Q44 56 53 60L47 60Q45 65 41 61ZM68 60Q73 56 82 59L78 60Q76 65 72 61Z',
  side: 'M37 60L42 59Q48 57 53 60L50 60Q49 65 45 63L44 60ZM68 60Q75 57 82 59L80 60Q79 64 75 63L74 60Z',
  soft: 'M39 60Q44 56 51 60L46 61Q44 65 42 61ZM69 60Q75 56 81 59L77 61Q75 65 73 61Z',
  heavy: 'M37 58Q44 57 52 60L48 60Q47 66 43 63L42 60ZM68 60Q76 57 83 58L78 60Q77 64 73 63L72 60Z',
  glance: 'M38 60Q45 57 52 60L46 60Q43 65 40 60ZM68 60Q76 56 82 59L75 60Q72 65 70 60Z',
  open: 'M39 59Q44 54 50 59L48 59C49 66 41 66 42 59ZM70 59Q75 53 81 59L79 59C80 66 71 66 72 59Z',
  smile: 'M37 62Q43 53 52 61Q45 59 37 62M68 61Q76 53 84 61Q77 59 68 61',
};

const lips = {
  firm: 'M48 85Q55 83 61 84L72 85Q61 88 48 85',
  wry: 'M48 84Q62 86 73 81Q66 90 48 84',
  small: 'M52 85L60 83L68 84Q64 89 52 85',
  frown: 'M48 87Q58 80 73 86L60 85Z',
  red: 'M48 84L57 81L61 82L65 81L73 83Q62 94 48 84',
  bow: 'M49 85L58 82L61 83L66 81L72 84Q61 90 49 85',
};

const spectacles = {
  benjamin: 'M32 59C31 43 56 45 56 59C56 76 31 75 32 59M65 59C65 43 89 45 89 59C90 75 65 76 65 59M56 57Q60 54 65 57M32 55L25 52M89 55L96 52',
  husserl: 'M33 62C32 53 56 52 56 62C56 73 33 74 33 62M65 62C64 52 87 52 88 61C89 72 65 74 65 62M56 61Q60 57 65 61M33 60L27 55M88 59L93 54',
  sartre: 'M29 55Q30 51 53 54Q57 55 55 64Q54 71 45 71Q32 71 31 65ZM65 55Q76 52 91 54L89 65Q87 71 76 71Q66 71 65 65ZM55 57Q60 55 65 57M29 55L25 53M91 55L95 53',
  foucault: 'M30 55Q40 51 55 55C58 67 53 72 44 72Q30 72 30 55M65 55Q77 51 90 55Q90 71 77 72Q63 72 65 55M55 57L65 57M30 55L24 53M90 55L96 53',
};

type Portrait = {
  face: keyof typeof faces;
  skin: string;
  hair: string;
  tilt: number;
  /** Cloth on the shoulders: the one colour that tells two busts apart at 28px. */
  wear: string;
  /** Neckline: a jacket over a shirt (v), a round blouse (round), a roll neck (high). */
  neck?: 'v' | 'round' | 'high';
  /** The shirt or blouse showing at the collar; required for v and round. */
  shirt?: string;
  /** Overrides the lip colour the skin would otherwise suggest. */
  lip?: string;
  behind?: string;
  fringe?: string;
  brows: string;
  browColor?: string;
  eyes: keyof typeof eyes;
  nose: keyof typeof noses;
  lips?: keyof typeof lips;
  glasses?: keyof typeof spectacles;
  details?: ReactNode;
  lift?: number;
  ears?: number;
  tip?: { x: number; y: number; pipe?: boolean };
};

const portraits: Record<string, Portrait> = {
  kant: {
    wear: '#3c4a5a', neck: 'v', shirt: '#efe7d6',
    face: 'lean', skin: '#ffc695', hair: ivory, tilt: -5,
    behind: 'M33 77Q10 77 18 66Q7 59 17 50C12 36 26 33 29 26Q38 13 53 15C71 11 88 18 93 33Q107 40 103 52Q114 61 102 65Q109 79 86 77Z',
    fringe: 'M26 62L21 46Q31 13 60 17Q91 15 97 51L89 65L84 47Q79 28 60 34Q39 28 35 46L31 65Z',
    brows: 'M35 51Q43 45 53 52Q42 49 35 51M68 51Q77 44 86 51Q77 48 68 51',
    eyes: 'side', nose: 'long', lips: 'small',
    details: <path stroke={silver} d="M17 51Q22 55 28 53M18 65Q23 68 29 66M92 53Q98 55 103 52M93 66L102 65M48 21L51 28M59 19L60 28M71 21L68 28" />,
  },
  hegel: {
    wear: '#4a3d31', neck: 'v', shirt: '#e8dfc8',
    face: 'square', skin: '#f4aa77', hair: '#70514a', tilt: 4,
    behind: 'M32 75L16 68L22 68L13 58Q22 59 24 39Q30 15 60 16Q90 15 95 47Q97 59 107 62L99 63L105 70L89 76Z',
    fringe: 'M27 57C20 32 33 16 58 16Q94 12 95 57L89 68L84 45Q80 27 67 22Q73 29 72 41Q69 29 62 23L60 39L58 22Q47 27 41 40L44 28Q35 33 33 57L31 72Z',
    brows: 'M33 53Q36 48 43 49L55 51L52 54Q41 51 33 53M66 51Q81 43 87 52Q81 48 68 54Z',
    eyes: 'tired', nose: 'hooked', lips: 'frown',
    details: <path stroke="#ba6343" d="M39 66L49 68M71 68L81 65M47 76L42 85M72 75L78 84M46 42Q55 39 68 42" />,
  },
  schopenhauer: {
    wear: '#2f3b3a', neck: 'v', shirt: '#ece4d0',
    face: 'broad', skin: '#f4ac82', hair: ivory, tilt: -3,
    behind: 'M29 67Q11 62 9 44L15 47Q6 35 18 26L18 32Q24 16 38 18L35 22Q52 19 55 30L67 29Q80 12 96 24L93 19Q109 24 106 39L111 34Q114 57 91 66Z',
    fringe: 'M29 72Q24 49 17 42Q29 46 36 33Q47 17 65 21Q46 23 38 39L32 58L36 76ZM71 23Q91 25 93 45L105 39Q97 59 85 78L87 54Q86 33 71 23',
    brows: 'M32 49Q41 46 55 53L54 57L45 53L46 55ZM65 54L77 48L75 51L88 49L77 55L78 53L66 57Z',
    eyes: 'heavy', nose: 'wide', lips: 'frown',
    details: <path stroke="#b06143" d="M45 40Q58 37 74 40M41 66L49 68M70 68L81 66M47 75L41 83M72 75L79 83" />,
  },
  nietzsche: {
    wear: '#2e2a38', neck: 'high',
    face: 'square', skin: '#ffa073', hair: umber, tilt: 5,
    fringe: 'M27 62Q19 39 32 29L26 29Q38 13 56 17L51 12Q80 10 90 30L91 23Q99 38 90 65L85 49Q80 29 59 34Q38 28 32 49L31 64Z',
    brows: 'M32 51L38 46Q43 45 56 50L54 55Q42 50 32 51M65 51Q80 42 87 51L79 50L66 55Z',
    eyes: 'alert', nose: 'straight',
    details: <>
      <path fill={umber} d="M60 78C76 69 82 84 97 90L91 90L94 94Q71 96 60 85Q50 95 25 95L30 91L23 92C37 83 44 70 60 78" />
      <path stroke="#94614a" d="M36 30Q45 19 58 21M54 27L69 30M72 20L83 29M50 81L37 89M72 81L85 89" />
    </>,
  },
  husserl: {
    wear: '#3b3c44', neck: 'v', shirt: '#ebe2cd',
    face: 'lean', skin: '#efa272', hair: ivory, tilt: -4, lift: 4,
    fringe: 'M30 62Q21 22 48 21L43 26Q31 31 34 55ZM68 22Q85 19 90 35L94 33L89 65L84 39Q82 27 68 22M41 26Q49 17 69 21L54 23Z',
    brows: 'M34 52Q44 45 54 53L44 51L39 53ZM68 51Q81 44 86 51L78 50L68 55Z',
    browColor: '#806550', eyes: 'curious', nose: 'long', glasses: 'husserl',
    details: <>
      <path fill={ivory} d="M33 70L46 85L60 83L76 86L87 70Q85 91 72 99L62 111L61 107L57 111Q37 96 33 70M60 79Q71 74 83 87L61 84L42 88Q46 78 60 79" />
      <path stroke="#936348" d="M52 87Q60 85 68 87M53 94L58 101M67 93L64 102" />
    </>,
  },
  benjamin: {
    wear: '#2c2c31', neck: 'v', shirt: '#eadfc6',
    face: 'oval', skin: '#f7b779', hair: '#332a2e', tilt: 7,
    fringe: 'M29 64Q18 58 21 40Q14 30 25 25Q23 15 40 18Q50 5 62 15Q78 9 83 21Q97 22 95 36Q103 45 89 64L87 47Q82 42 81 32Q67 37 58 29Q49 44 31 38L33 51Z',
    brows: 'M33 48Q40 42 54 47L53 50Q44 46 33 48M67 48Q79 39 88 48L77 46L68 51Z',
    eyes: 'curious', nose: 'hooked', glasses: 'benjamin', lips: 'firm',
    details: <>
      <path fill="#332a2e" d="M43 83Q50 75 59 78L66 77Q76 78 78 84L60 81Z" />
      <path stroke="#896451" d="M28 29Q38 36 49 25M62 21Q75 19 77 28M88 32L92 41" />
    </>,
  },
  sartre: {
    wear: '#35383e', neck: 'v', shirt: '#ddd3bd',
    face: 'broad', skin: '#ffb488', hair: '#58413a', tilt: -6,
    fringe: 'M27 60Q18 31 34 26Q37 16 66 18L63 15Q90 15 94 37L92 61L86 49Q83 33 67 35C49 39 36 31 32 45Z',
    brows: 'M32 49Q42 41 54 49L51 51L41 47ZM69 50Q78 43 87 50L76 48L68 53Z',
    eyes: 'glance', nose: 'short', glasses: 'sartre', lips: 'wry',
    details: <>
      <path stroke="#b79778" d="M35 29Q46 23 61 28L77 31M50 21L73 25" />
      <path stroke={umber} strokeWidth="3" d="M69 84L90 92" />
      <path fill={umber} d="M86 84L100 82L99 92Q95 99 88 94Z" />
    </>,
    tip: { x: 93, y: 83, pipe: true },
  },
  arendt: {
    wear: '#3a3641', neck: 'round', shirt: '#e9dfc8',
    face: 'oval', skin: '#f69c70', hair: ink, tilt: 6,
    behind: 'M31 74Q15 63 18 46Q9 35 25 31Q21 24 40 21Q43 9 57 14Q66 5 78 18Q96 12 97 31Q110 37 95 60L88 74Z',
    fringe: 'M24 53L21 36Q29 20 53 18Q85 9 96 38L89 64Q83 53 80 37Q62 32 56 30Q49 42 36 43L30 61Z',
    brows: 'M33 52Q36 45 44 46L56 49L54 52L41 49ZM67 50Q83 44 88 54L80 49L68 53Z',
    eyes: 'alert', nose: 'hooked', lips: 'bow',
    details: <>
      <path stroke="#755447" d="M25 38Q31 29 43 32M50 23Q59 11 67 25M76 20L88 29" />
      <path stroke="#b95236" d="M41 65L48 67M70 66L77 65M73 74L78 81" />
    </>,
    tip: { x: 95, y: 91 },
  },
  beauvoir: {
    wear: '#44333d', neck: 'round', shirt: '#f0e2cf', lip: '#af3325',
    face: 'lean', skin: '#ffbf96', hair: umber, tilt: -6,
    behind: 'M32 67Q12 32 34 22C39 7 77 6 88 23Q106 37 87 67Z',
    fringe: 'M26 49L23 34Q54 2 93 30L91 59L84 46Q80 33 71 34L45 37Q36 37 31 62Z',
    brows: 'M34 51Q44 43 54 50L43 48ZM67 51Q81 42 86 49L79 48L68 53Z',
    eyes: 'side', nose: 'long', lips: 'red',
    details: <>
      <path fill="#943931" d="M22 37Q45 20 68 23L83 22Q96 23 97 41Q83 29 63 31Q43 31 23 46Z" />
      <path stroke="#f6c599" d="M25 39Q62 17 94 35" />
      <path stroke="#a57c62" d="M40 21L49 24M54 15L59 21M74 15L68 21" />
    </>,
  },
  foucault: {
    wear: '#2b3034', neck: 'high',
    face: 'high', skin: '#ffa97a', hair: '#704a37', tilt: 6, ears: 8,
    brows: 'M34 50Q44 43 53 50L43 48ZM69 49Q78 42 87 49L78 47Z',
    eyes: 'smile', nose: 'hooked', glasses: 'foucault',
    details: <>
      <path fill="#a43525" d="M44 81Q61 86 77 79Q62 99 44 81" />
      <path fill={ivory} d="M48 83Q63 86 73 81Q62 91 48 83" />
      <path stroke="#bb593b" d="M44 75L40 81M73 73L80 78" />
    </>,
  },
  sontag: {
    wear: '#2a2c32', neck: 'v', shirt: '#e8dfc7', lip: '#af3325',
    face: 'square', skin: '#ffad95', hair: ink, tilt: -5,
    behind: 'M32 99Q17 96 12 85Q19 85 15 66Q16 23 39 18Q60 7 79 18Q102 24 101 73L108 90L95 87L97 98L75 93L46 90L27 101Z',
    fringe: 'M25 71Q12 34 39 21Q70 4 89 27L96 71L86 55Q86 38 71 32Q52 44 36 42L32 61L29 57Z',
    brows: 'M34 52Q37 45 44 46L55 50L53 53L41 49ZM66 51Q77 43 86 50L76 49L68 54Z',
    eyes: 'heavy', nose: 'straight', lips: 'red',
    details: <path fill={ivory} d="M71 15Q61 26 44 26Q31 27 24 49Q34 40 46 39L41 43Q60 41 71 15" />,
  },
  dostoevsky: {
    wear: '#3a3730', neck: 'v', shirt: '#e8dec7',
    face: 'high', skin: '#f8b07e', hair: '#794832', tilt: 3, lift: 4,
    fringe: 'M29 63Q20 31 38 24L52 20Q34 27 34 42L33 61ZM70 19Q96 22 94 57L88 67L85 42Q84 24 70 19',
    brows: 'M32 50L41 47L56 52L53 56L40 51ZM66 53L79 47L88 51L78 51L68 56Z',
    eyes: 'tired', nose: 'long',
    details: <>
      <path fill="#76432f" d="M30 61L38 75L44 82L51 78L60 80Q71 74 78 82L89 62L89 88L84 85Q84 100 70 109L70 105L60 114L49 109L48 112Q34 100 33 88L29 91Z" />
      <path stroke="#44271e" d="M52 86L68 86M41 87L47 99M53 94L57 106M71 93L66 105M80 87L77 94" />
    </>,
  },
  luxun: {
    wear: '#2a2a2d', neck: 'high',
    face: 'square', skin: '#f5a263', hair: '#211e20', tilt: -3,
    fringe: 'M27 63L23 39L26 27L29 28L30 22L35 24L39 16L41 20L48 14L49 18L54 13L56 17L67 13L67 17L76 14L78 18L85 17L85 21L91 21L90 25L95 27L94 52L89 65L85 42L77 33L39 36L33 42L31 64Z',
    brows: 'M33 52L41 47Q50 47 54 51L52 54L44 51ZM67 51L75 47L87 50L87 53L76 51L68 54Z',
    eyes: 'heavy', nose: 'wide',
    details: <>
      <path fill="#211e20" d="M40 80L48 77L61 78L70 77L80 80L82 87L72 85L71 86L48 84L38 86Z" />
      <path stroke="#9f422c" d="M49 89L69 89M39 65L48 66M73 66L82 64" />
    </>,
    tip: { x: 94, y: 94 },
  },
  woolf: {
    wear: '#41363c', neck: 'round', shirt: '#f0e2ce',
    face: 'lean', skin: '#ffbb99', hair: '#70402e', tilt: 6,
    behind: 'M28 59Q21 34 36 23Q63 6 83 25Q101 36 95 57C117 64 101 94 84 88L69 77Z',
    fringe: 'M28 64Q12 29 49 19Q82 8 95 40L94 62Q75 55 53 31L44 40L45 35Q36 46 28 64',
    brows: 'M34 50Q42 44 53 52L41 48ZM68 51Q76 44 86 52L77 49Z',
    eyes: 'glance', nose: 'long', lips: 'bow',
    details: <path stroke="#b16e50" d="M58 23Q71 38 89 43M47 26L33 38M96 69L92 79" />,
  },
  kafka: {
    wear: '#2a2c33', neck: 'v', shirt: '#ebe2cb',
    face: 'heart', skin: '#ffbd96', hair: ink, tilt: -2, ears: 10,
    fringe: 'M29 58L24 38L27 39Q24 23 42 19L39 15L55 17L53 13Q77 11 84 22L89 20L94 37L89 62L84 44L77 34L66 34L60 38L61 34L42 35L35 42L31 60Z',
    brows: 'M32 50Q39 43 55 49L57 53L42 50ZM64 49Q80 42 88 50L77 49L65 53Z',
    eyes: 'open', nose: 'straight', lips: 'firm',
    details: <path stroke="#be6040" d="M39 66Q46 70 51 67M69 67Q75 69 81 65" />,
  },
  hemingway: {
    wear: '#3b423c', neck: 'high',
    face: 'broad', skin: '#eb895a', hair: ivory, tilt: -5,
    fringe: 'M27 61Q22 47 26 30L30 34Q32 19 55 16L51 13Q84 10 92 28L96 24L93 60L88 48Q86 30 70 30L74 33Q53 28 43 35L44 31L33 39Z',
    brows: 'M32 53L38 47L55 49L53 53L41 51ZM66 49L81 46L89 51L78 50L68 53Z',
    eyes: 'soft', nose: 'wide',
    details: <>
      <path fill={ivory} d="M26 59Q33 72 43 81Q49 76 59 78Q69 75 78 81L93 61L92 81L89 79Q84 100 62 103L64 105Q32 103 28 79L25 82Z" />
      <path stroke="#86513b" d="M49 86Q58 83 71 86" />
      <path stroke={silver} d="M39 84L44 91M53 92L56 98M69 92L68 97M82 83L78 91M45 26L62 21" />
    </>,
  },
  borges: {
    wear: '#2f323a', neck: 'v', shirt: '#e6dcc4',
    face: 'high', skin: '#ffbe8d', hair: ivory, tilt: -7,
    behind: 'M29 79L17 73L23 72Q13 63 25 39Q32 12 62 16Q91 12 96 51L103 73L98 71L100 78L86 81Z',
    fringe: 'M28 63Q19 44 31 30Q41 14 58 19L52 15Q77 13 92 33L92 62L86 39Q78 24 67 26L75 30Q55 22 39 36L45 29Q31 35 32 60Z',
    brows: 'M32 51Q42 41 54 51L43 48ZM66 51Q72 42 87 50L76 47L69 53Z',
    browColor: '#885335', eyes: 'side', nose: 'long', lips: 'firm',
    details: <path stroke="#bd704c" d="M38 64Q42 68 49 66M70 65Q78 69 83 62M48 73L42 84M72 74L78 84M43 39L69 38M50 92L63 93" />,
  },
  kawabata: {
    wear: '#343b3d', neck: 'high',
    face: 'lean', skin: '#ee995f', hair: ivory, tilt: 4,
    fringe: 'M31 63Q18 45 26 31L30 35Q30 21 51 18L49 14L66 17Q83 8 95 32L99 29L95 55L90 63L82 39L73 31Q59 28 47 36L51 32Q34 37 32 64Z',
    brows: 'M33 54Q38 46 53 49L55 53L44 51ZM66 50Q82 45 87 51L77 50L68 54Z',
    eyes: 'alert', nose: 'hooked', lips: 'frown',
    details: <>
      <path stroke={silver} d="M38 31L47 23M60 28Q68 19 77 19M77 27L89 39" />
      <path stroke="#a55631" d="M38 65L49 70M69 68L81 65M47 74L42 82M71 74L79 84" />
    </>,
  },
  camus: {
    wear: '#323840', neck: 'v', shirt: '#e9e0cb',
    face: 'square', skin: '#f4935c', hair: ink, tilt: 5,
    fringe: 'M28 63Q22 36 30 25Q39 13 54 17Q82 10 90 30L94 50L90 61L86 44Q84 33 74 32Q62 37 47 32Q35 30 32 51L31 64Z',
    brows: 'M32 51Q41 46 55 52L54 56L43 52ZM66 53L79 47L88 50L76 52L68 56Z',
    eyes: 'tired', nose: 'straight', lips: 'wry',
    details: <>
      <path stroke="#795345" d="M42 28L37 25M54 29Q54 23 46 22M64 29Q65 22 58 19M74 27L71 20" />
      <path stroke="#b34f30" d="M45 74L40 83M73 73L79 80M57 45L58 51" />
    </>,
    tip: { x: 93, y: 91 },
  },
  austen: {
    wear: '#3e3540', neck: 'round', shirt: '#f0e3ce',
    face: 'oval', skin: '#ffbe92', hair: chestnut, tilt: -6,
    behind: 'M32 70Q11 60 19 43Q26 13 58 19Q103 21 97 64L86 74Z',
    fringe: 'M26 49Q25 18 61 20Q101 21 92 55L87 61Q89 47 78 43Q67 40 72 33Q57 38 59 28Q58 42 45 40Q29 39 39 51L30 57Z',
    brows: 'M34 52Q43 44 53 52L43 49ZM67 52Q79 42 85 51L78 48Z',
    eyes: 'curious', nose: 'short', lips: 'bow',
    details: <>
      <path fill={ivory} d="M21 46Q12 42 20 33Q15 23 29 24Q29 14 41 17Q45 8 55 14Q62 5 71 14Q84 9 87 20Q99 17 97 31Q110 35 98 45Q83 36 74 31L66 32L56 28L49 32L42 31Z" />
      <path fill="#46697a" d="M23 38Q52 2 96 34L95 39Q58 11 23 44Z" />
      <path stroke={chestnut} strokeWidth="3" d="M35 43Q42 37 43 44Q43 48 39 46M84 39Q78 43 81 46L84 45" />
    </>,
  },
  poe: {
    wear: '#24242b', neck: 'v', shirt: '#e6dbc3',
    face: 'heart', skin: '#ffba9d', hair: '#352529', tilt: -5,
    behind: 'M35 78Q21 79 24 71Q11 68 20 56Q12 42 24 35Q23 21 43 19Q88 8 93 34Q106 39 99 52Q106 61 98 65Q101 77 84 76Z',
    fringe: 'M29 63Q17 40 36 24Q41 18 56 18L52 13Q81 12 92 33L89 64Q82 55 83 37Q84 27 66 29L50 25Q34 29 35 43Z',
    brows: 'M31 54Q41 50 49 46L55 49L50 51ZM65 49L71 46L89 54L72 51Z',
    eyes: 'soft', nose: 'straight', lips: 'small',
    details: <>
      <path fill={ink} d="M44 83Q49 77 58 77L61 79L65 77L77 83L62 81L60 84L57 81Z" />
      <path stroke="#b95d43" d="M38 64Q44 69 51 65M68 65Q75 69 82 64" />
    </>,
  },
  tolstoy: {
    wear: '#37312a', neck: 'v', shirt: '#e9e0ca',
    face: 'high', skin: '#eda06e', hair: ivory, tilt: -3, lift: 5,
    behind: 'M30 85L16 79L19 74L13 75L22 50Q20 15 57 20Q93 13 97 49L105 77L98 73L100 86Z',
    fringe: 'M29 59Q18 39 33 28Q49 16 63 20Q38 23 35 42ZM68 21Q95 20 95 58L87 67Q88 29 68 21',
    brows: 'M29 50L34 45L46 46L44 43L56 51L54 56L41 50L43 53ZM65 51L76 44L76 47L88 44L92 50L78 50L79 52L66 56Z',
    browColor: '#78604d', eyes: 'heavy', nose: 'wide',
    details: <>
      <path fill={ivory} d="M26 57L41 79Q52 74 59 78Q69 74 79 78L94 56Q100 74 92 94L89 89L82 105L80 101L67 114L65 110L55 116L42 106L41 110L30 95L29 98Q20 86 26 57" />
      <path stroke={silver} d="M34 77L40 90M52 82L41 86M68 81L80 86M82 93L76 101M46 93L54 106M64 93L62 109M89 73L87 85" />
      <path stroke="#79513e" d="M52 87L67 86" />
    </>,
  },
  wilde: {
    wear: '#34423c', neck: 'v', shirt: '#ecdfc4',
    face: 'square', skin: '#ffa57a', hair: '#58322c', tilt: 7,
    behind: 'M38 86Q8 89 13 64Q26 54 23 41Q28 15 60 17Q92 15 98 50Q115 75 98 85L102 88L84 91Z',
    fringe: 'M27 64Q16 42 34 26Q42 16 56 17Q79 10 91 33L92 59L84 48Q72 46 67 30L69 43Q60 36 59 26L50 38Q36 42 27 64',
    brows: 'M33 51Q37 44 54 49L53 52L42 48ZM67 52Q75 45 86 51L76 49L69 54Z',
    eyes: 'side', nose: 'long', lips: 'bow',
    details: <path stroke="#a36648" d="M51 23Q47 30 39 32M72 22Q78 33 85 36M93 64Q100 69 93 78M20 70L27 62" />,
  },
  zhangailing: {
    wear: '#3b2f33', neck: 'round', shirt: '#efe0c9', lip: '#af3325',
    face: 'heart', skin: '#ffa78d', hair: '#231e25', tilt: -8,
    behind: 'M30 79Q11 71 21 55Q13 29 44 21Q81 3 94 37Q102 43 98 58Q108 75 86 82L78 71Z',
    fringe: 'M30 60Q26 46 20 41Q14 29 40 23Q66 5 82 24Q98 32 91 62Q79 54 77 30Q62 43 38 40L30 47Z',
    brows: 'M33 52Q40 43 54 52L42 49ZM67 52Q80 40 86 51L79 47Z',
    eyes: 'glance', nose: 'short', lips: 'red',
    details: <>
      <path stroke="#795247" d="M31 32Q42 32 62 22M81 25L90 39M88 48L94 53" />
      <g fill="#ffd05a"><circle cx="28" cy="73" r="4" /><circle cx="93" cy="72" r="4" /></g>
    </>,
    tip: { x: 95, y: 90 },
  },
  calvino: {
    wear: '#343b34', neck: 'v', shirt: '#e7dcc3',
    face: 'lean', skin: '#f6a16c', hair: '#3a2926', tilt: 6,
    fringe: 'M29 65Q16 41 32 28Q43 15 57 19L54 16Q88 14 94 37L90 66L82 51L78 34Q73 31 65 34L48 29Q33 30 33 52Z',
    brows: 'M32 53L40 47Q48 46 56 52L54 56L43 51ZM65 52Q80 43 87 52L78 50L68 55Z',
    eyes: 'soft', nose: 'hooked', lips: 'wry',
    details: <>
      <path stroke={silver} d="M26 42L29 52M89 39L89 49M49 23L61 24" />
      <path stroke="#ad573a" d="M41 66L49 68M71 68L80 65M47 74L41 83M72 75L77 79" />
    </>,
  },
  mishima: {
    wear: '#2b2e33', neck: 'high',
    face: 'square', skin: '#ed9059', hair: ink, tilt: -2,
    fringe: 'M28 62Q21 39 31 29Q39 17 60 18Q95 16 94 50L90 62L85 43L78 36L64 38L60 40L42 37L34 44L31 62Z',
    brows: 'M31 48L42 47L56 52L55 57L44 52ZM65 52L80 46L89 48L78 52L66 57Z',
    eyes: 'heavy', nose: 'straight', lips: 'firm',
    details: <path stroke="#a34a2b" d="M57 46L58 51M63 45L62 50M40 65L49 67M71 67L80 64M53 91L66 91" />,
  },
  marquez: {
    wear: '#4a5a3d', neck: 'v', shirt: '#f2e6c8',
    face: 'broad', skin: '#e88d52', hair: '#776557', tilt: 6,
    fringe: 'M27 67Q17 59 21 48Q14 38 24 34Q23 20 36 22Q39 12 51 17Q57 7 69 16Q82 11 86 22Q99 21 97 35Q106 45 96 51Q98 63 91 67L85 43L79 34Q73 39 64 33Q55 40 46 33L36 38L31 60Z',
    brows: 'M30 52Q38 42 55 50L53 55L42 50ZM66 51Q81 40 90 51L77 49L68 55Z',
    browColor: umber, eyes: 'smile', nose: 'wide',
    details: <>
      <path fill="#983827" d="M41 80Q60 86 80 79Q61 104 41 80" />
      <path fill={ivory} d="M45 82L76 81Q61 96 45 82" />
      <path fill="#57453b" d="M36 85Q42 74 57 77L60 79Q73 72 85 84L72 81L61 84L49 81Z" />
      <path stroke={silver} d="M28 37Q27 28 36 30M43 24Q51 18 54 25M68 22L73 27M84 30Q92 30 91 37" />
    </>,
  },
};

const BG: Record<string, string> = {
  kant: '#cfd8c6', hegel: '#e8cdb0', schopenhauer: '#d4c3b4', nietzsche: '#e6b9a8', husserl: '#c7d3d6',
  benjamin: '#d8cfb2', sartre: '#c8d1e0', beauvoir: '#e8c9c2', arendt: '#d6cdbb', foucault: '#d0c3d6',
  sontag: '#e0c9a1', dostoevsky: '#cdb8a2', camus: '#f0d5a8', kafka: '#c3ccd1', hemingway: '#bfd1c8',
  borges: '#cfd6e6', kawabata: '#d6dccb', woolf: '#d3d9ee', luxun: '#d1c6bb', tolstoy: '#c9c2a8',
  poe: '#bcbac9', marquez: '#f1d98f', mishima: '#e1b2a6', wilde: '#d4cde2', austen: '#efd6d6',
  calvino: '#cfe0cf', zhangailing: '#d4b7bd',
};

// `active` plays the portrait's moment once — a pen draws, an ember catches.
// `idle` leaves the same things running quietly, at the pace of something you
// are looking at rather than something you just poked.
// The plate colour behind each head. Rooms borrow it so a portrait can be lit
// by its own ground rather than by a generic glow.
export function portraitGround(id: string) {
  return BG[id] ?? '#d8cfb2';
}

export function Avatar({ id, size = 112, active = false, idle = false }: { id: string; size?: number; active?: boolean; idle?: boolean }) {
  // A portrait is the same person wherever it stands: on a page (idle), on the
  // wall under the hand (active), or as a small face beside a line of talk —
  // there the same stage is held still rather than dropped.
  const cheek = useId().replace(/:/g, '');
  const fx = active ? 'portrait-fx' : idle ? 'portrait-fx portrait-idle' : 'portrait-rest';
  const person = Object.hasOwn(portraits, id) ? portraits[id] : undefined;
  const { face, hair, skin, eyes: gaze, nose, lips: mouth, glasses, ears = 6, lift = 0, tilt,
    behind, fringe, brows, browColor, details, tip, wear, neck = 'v', shirt, lip } = person ?? portraits.kant;
  // The nose and the mouth belong to the skin they sit on; only a face that is
  // drawn with lipstick keeps the carmine.
  const noseInk = mix(skin, '#5b2a17', 0.5);
  const lipInk = lip ?? (mouth === 'red' ? '#af3325' : mix(skin, '#5c1d14', 0.55));
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 120 120" aria-hidden="true"
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="60" cy="60" r="60" fill={BG[id] ?? '#d8cfb2'} />
      {backdrops[id] && <g className={fx}>{backdrops[id]}</g>}
      <g transform={`rotate(${tilt} 60 60) translate(0 ${-lift})`}>
        {/* A bust under the head: two shoulders, one neckline. Without it every
            face floated in its disc like a mask; with it the disc holds a
            person, and the cloth colour tells two people apart at 28px. */}
        <path fill={wear} d="M11 128C13 114 25 105 43 102L77 102C95 105 107 114 109 128Z" />
        {neck === 'high'
          ? <>
            <path fill={mix(skin, '#3a1a10', 0.14)} d="M50 82H70V104H50Z" />
            <path fill={mix(wear, '#ffffff', 0.12)} d="M46 93H74V104Q60 113 46 104Z" />
          </>
          : <>
            <path fill={mix(skin, '#3a1a10', 0.14)} d="M49 82H71V103Q71 111 60 115Q49 111 49 103Z" />
            {neck === 'round'
              ? <path fill={shirt ?? '#ece2cd'} d="M44 101Q60 120 76 101L80 103Q60 127 40 103Z" />
              : <>
                <path fill={shirt ?? '#ece2cd'} d="M44 101L60 118L76 101L71 99L60 110L49 99Z" />
                <path fill={mix(wear, '#ffffff', 0.06)} d="M43 102L60 118L54 118L39 104ZM77 102L60 118L66 118L81 104Z" />
              </>}
          </>}
        {behind && <path fill={hair} d={behind} />}
        <g fill={skin}>
          <ellipse cx="30" cy="62" rx={ears} ry={ears + 2} />
          <ellipse cx="90" cy="61" rx={ears} ry={ears + 2} />
          <path d={faces[face]} />
        </g>
        {/* One band of shade down the far cheek and under the jaw. Flat fills
            alone left every face a disc of one colour; the band is the same
            face shifted, clipped to the face, so it follows each outline. */}
        <defs><clipPath id={cheek}><path d={faces[face]} /></clipPath></defs>
        <g clipPath={`url(#${cheek})`}>
          <path fill="#3a1a10" opacity=".09" d={faces[face]} transform="translate(-7 -6)" />
        </g>
        {fringe && <path fill={hair} d={fringe} />}
        <path fill={browColor ?? (hair === ivory ? '#86614a' : hair)} d={brows} />
        <path fill={ink} stroke={ink} strokeWidth="1.1" d={eyes[gaze]} />
        <path fill="none" stroke={noseInk} strokeWidth="2.7" d={noses[nose]} />
        {mouth && <path fill={lipInk} stroke={lipInk} strokeWidth="1" d={lips[mouth]} />}
        {glasses && (
          <path fill="none" stroke={ink} strokeWidth={glasses === 'sartre' ? 4 : 2.5} d={spectacles[glasses]} />
        )}
        <g fill="none" strokeWidth="1.65">{details}</g>
        {tip && <Tobacco {...tip} lit={active ? true : idle ? 'idle' : 'rest'} />}
        {reflections[id] && <g className={fx}>{reflections[id]}</g>}
      </g>
      {foregrounds[id] && <g className={fx}>{foregrounds[id]}</g>}
    </svg>
  );
}

type PortraitProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  personId: string;
  size?: number;
  preview?: boolean;
};

// Leave navigation and seating to the parent. A repeated tap restarts only
// the illustration, keeping the button focused throughout.
export function PortraitButton({ personId, size, preview, onClick, children, ...props }: PortraitProps) {
  const [play, setPlay] = useState(0);
  const start = () => setPlay(n => n + 1);
  useEffect(() => {
    if (!play) return;
    const timer = window.setTimeout(() => setPlay(0), 2600);
    return () => window.clearTimeout(timer);
  }, [play]);

  return (
    <button type="button" {...props}
      onPointerEnter={e => { if (preview && e.pointerType === 'mouse') start(); }}
      onFocus={e => { if (preview && e.currentTarget.matches(':focus-visible')) start(); }}
      onClick={e => { start(); onClick?.(e); }}>
      <Avatar key={play} id={personId} size={size} active={play > 0} />
      {children}
    </button>
  );
}
