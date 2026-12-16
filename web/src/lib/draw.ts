// The draw is a programme, not a slot machine.
//
// A card is a small editorial unit: three people, one object on the table, and
// one first move. It deliberately has no topic and no question. The talk starts
// from the object and the people; it is not handed a prompt to answer.
//
// The draw itself is deterministic for a given seed, so a shared card can be
// opened again, and a bad card cannot be explained away as "the model chose it".

export type DrawText = { zh: string; en: string };

export type TableCard = {
  id: string;
  authors: [string, string, string];
  object: DrawText;
  firstMove: DrawText;
  // Why these three are in the same room. An editorial note, not a topic.
  note: DrawText;
};

export type CityStop = { id: string; zh: string; en: string };

export type CityCard = {
  id: string;
  weather: DrawText;
  stops: [CityStop, CityStop, CityStop];
  firstStop: string;
  note: DrawText;
};

export const TABLE_CARDS: TableCard[] = [
  {
    id: 'letter-no-signature',
    authors: ['kant', 'nietzsche', 'camus'],
    object: { zh: '一封没有署名的信', en: 'A letter with no signature' },
    firstMove: {
      zh: '康德把信纸翻到背面，确认上面没有日期。',
      en: 'Kant turns the letter over and checks that it has no date.',
    },
    note: {
      zh: '三个人都不肯把“自由”交给别人解释。',
      en: 'None of them will let anyone else explain freedom for them.',
    },
  },
  {
    id: 'key-no-door',
    authors: ['woolf', 'luxun', 'zhangailing'],
    object: { zh: '一把没有门牌的钥匙', en: 'A key with no room number' },
    firstMove: {
      zh: '伍尔夫把钥匙放在桌子中央，没有说是哪扇门的。',
      en: 'Woolf puts the key in the middle of the table and does not say which door.',
    },
    note: {
      zh: '她们都写过一个人怎样被房间、亲族和时代安排。',
      en: 'All three wrote about a person being arranged by rooms, families, and the times.',
    },
  },
  {
    id: 'book-no-last-page',
    authors: ['borges', 'calvino', 'kafka'],
    object: { zh: '一本没有最后一页的书', en: 'A book with no final page' },
    firstMove: {
      zh: '博尔赫斯先翻开最后一页，发现页码还在往后数。',
      en: 'Borges opens the last page first and finds the numbers still going on.',
    },
    note: {
      zh: '三个人都把世界写成一部读不完的档案。',
      en: 'All three wrote the world as an archive that cannot be finished.',
    },
  },
  {
    id: 'unstamped-ticket',
    authors: ['sartre', 'beauvoir', 'camus'],
    object: { zh: '一张没检过的车票', en: 'An unstamped train ticket' },
    firstMove: {
      zh: '萨特把车票推给加缪，说：你还没决定要不要走。',
      en: 'Sartre pushes the ticket to Camus and says: You still haven’t decided whether to go.',
    },
    note: {
      zh: '自由、责任和离开，在他们那里从来不是同一件事。',
      en: 'Freedom, responsibility, and leaving were never the same thing to them.',
    },
  },
  {
    id: 'stopped-watch',
    authors: ['hegel', 'schopenhauer', 'nietzsche'],
    object: { zh: '一只停了的怀表', en: 'A stopped pocket watch' },
    firstMove: {
      zh: '叔本华把表按停，黑格尔没有抬头。',
      en: 'Schopenhauer stops the watch. Hegel does not look up.',
    },
    note: {
      zh: '三个人都相信历史有个方向，但都不肯说方向属于谁。',
      en: 'All three believed history had a direction; none would say whose it was.',
    },
  },
  {
    id: 'unlit-candle',
    authors: ['dostoevsky', 'tolstoy', 'camus'],
    object: { zh: '一根没点燃的蜡烛', en: 'An unlit candle' },
    firstMove: {
      zh: '陀思妥耶夫斯基划了火柴，又吹灭。',
      en: 'Dostoevsky strikes a match, then blows it out.',
    },
    note: {
      zh: '他们都在写人怎样在极端的夜里活下去。',
      en: 'All three wrote about how a person goes on living through an extreme night.',
    },
  },
  {
    id: 'unsigned-files',
    authors: ['arendt', 'foucault', 'benjamin'],
    object: { zh: '一叠没有签字的文件', en: 'A stack of unsigned files' },
    firstMove: {
      zh: '阿伦特抽出最上面一页，念了一个没有名字的职务。',
      en: 'Arendt pulls out the top page and reads a job title with no name.',
    },
    note: {
      zh: '三个人都追问过：制度怎样让人不必负责。',
      en: 'All three asked how a system lets people stop being responsible.',
    },
  },
  {
    id: 'lipstick-glass',
    authors: ['hemingway', 'poe', 'wilde'],
    object: { zh: '一只留着口红印的杯子', en: 'A glass with a lipstick mark' },
    firstMove: {
      zh: '海明威把杯子转了一圈，让那道印子朝向王尔德。',
      en: 'Hemingway turns the glass so the mark faces Wilde.',
    },
    note: {
      zh: '三个人都写过一个人怎样被自己的表演毁掉。',
      en: 'All three wrote about a person being ruined by their own performance.',
    },
  },
  {
    id: 'priced-invitation',
    authors: ['austen', 'woolf', 'zhangailing'],
    object: { zh: '一张写着价钱的请柬', en: 'An invitation with a price written on it' },
    firstMove: {
      zh: '奥斯丁把请柬翻过来，看背面有没有写价钱。',
      en: 'Austen turns the invitation over to see if the price is on the back.',
    },
    note: {
      zh: '婚姻、房间和钱，在她们笔下都是同一件事。',
      en: 'Marriage, rooms, and money are the same thing in their writing.',
    },
  },
  {
    id: 'folded-map',
    authors: ['kawabata', 'mishima', 'borges'],
    object: { zh: '一张折得很小的地图', en: 'A map folded very small' },
    firstMove: {
      zh: '川端把地图折得更小，直到看不见东京。',
      en: 'Kawabata folds the map smaller until Tokyo disappears.',
    },
    note: {
      zh: '三个人都把美写成一个回不去的地方。',
      en: 'All three wrote beauty as a place you cannot return to.',
    },
  },
  {
    id: 'taken-off-spectacles',
    authors: ['husserl', 'kant', 'hegel'],
    object: { zh: '一副摘下来的眼镜', en: 'A pair of spectacles, taken off' },
    firstMove: {
      zh: '胡塞尔把眼镜摘下，问：刚才看见的，还在吗？',
      en: 'Husserl takes off his spectacles and asks: Is what we just saw still there?',
    },
    note: {
      zh: '三个人都在追问，我们看见的世界是谁搭起来的。',
      en: 'All three asked who built the world we are looking at.',
    },
  },
  {
    id: 'camera-no-film',
    authors: ['sontag', 'benjamin', 'woolf'],
    object: { zh: '一台没有胶卷的相机', en: 'A camera with no film' },
    firstMove: {
      zh: '桑塔格按下快门，里面没有胶卷。',
      en: 'Sontag presses the shutter. There is no film.',
    },
    note: {
      zh: '三个人都怀疑：把一刻留下来，是不是也在改写它。',
      en: 'All three suspected that keeping a moment is also rewriting it.',
    },
  },
];

export const CITY_CARDS: CityCard[] = [
  {
    id: 'paris',
    weather: { zh: '雨刚停，桌沿还是湿的。', en: 'The rain has just stopped; the table edge is still wet.' },
    stops: [
      { id: 'coffee', zh: '咖啡杯', en: 'Coffee cup' },
      { id: 'book', zh: '翻开的书', en: 'Open book' },
      { id: 'street', zh: '街牌', en: 'Street sign' },
    ],
    firstStop: 'coffee',
    note: {
      zh: '有人在这里工作，有人在这里流亡，有人没走完那条拱廊。',
      en: 'Someone worked here, someone was exiled here, someone never finished that arcade.',
    },
  },
  {
    id: 'beijing',
    weather: { zh: '风从胡同口进来，带着土。', en: 'The wind comes in from the hutong mouth, carrying dust.' },
    stops: [
      { id: 'window', zh: '老花窗', en: 'Lattice window' },
      { id: 'mug', zh: '搪瓷缸', en: 'Enamel mug' },
      { id: 'shadow', zh: '红墙上的树影', en: 'Tree shadow on a red wall' },
    ],
    firstStop: 'window',
    note: {
      zh: '有人在这里骂看客，有人从这里去了上海，有人始终没到。',
      en: 'Someone cursed the onlookers here, someone left for Shanghai, someone never arrived.',
    },
  },
  {
    id: 'tokyo',
    weather: { zh: '雨停了，路面还亮着。', en: 'The rain has stopped; the road is still bright.' },
    stops: [
      { id: 'drinks', zh: '自动贩卖机', en: 'Vending machine' },
      { id: 'train', zh: '路过的电车', en: 'Passing train' },
      { id: 'umbrella', zh: '透明伞', en: 'Clear umbrella' },
    ],
    firstStop: 'drinks',
    note: {
      zh: '这座城市对谁都不太温柔。',
      en: 'This city is not especially gentle to anyone.',
    },
  },
  {
    id: 'shanghai',
    weather: { zh: "太阳往弄堂里斜了一截，湿衣服还在滴水。", en: "The sun cuts across the lane; the washing is still dripping." },
    stops: [
      { id: 'laundry', zh: "晾衣杆", en: "Laundry pole" },
      { id: 'gate', zh: "石库门", en: "Shikumen gateway" },
      { id: 'basin', zh: "搪瓷盆", en: "Enamel basin" },
    ],
    firstStop: 'laundry',
    note: {
      zh: '有人在这里写乱世里的月亮，有人在这里骂了半生看客，有人来了又走，只带走一条弄堂。',
      en: 'Someone wrote of the moon in troubled years here, someone spent half a life scolding the onlookers, someone left with nothing but a lane.',
    },
  },
  {
    id: 'buenos-aires',
    weather: { zh: "太阳已经拐过街角，石板还留着热气。", en: "The sun has gone round the corner; the stones are still warm." },
    stops: [
      { id: 'mate', zh: "马黛茶杯", en: "Mate gourd" },
      { id: 'book', zh: "翻开的书", en: "Open book" },
      { id: 'street-plate', zh: "蓝搪瓷街牌", en: "Blue street plaque" },
    ],
    firstStop: 'mate',
    note: {
      zh: '有人在这里写迷宫，有人把一场雨下了很多年，有人一生都在怀念一个街角。',
      en: 'Someone wrote labyrinths here, someone made a rain last for years, someone spent a lifetime missing one street corner.',
    },
  },
  {
    id: 'new-york',
    weather: { zh: "散场了，门口的灯还亮着。", en: "The show is over, but the lights outside are still on." },
    stops: [
      { id: 'marquee', zh: "电影灯牌", en: "Cinema marquee" },
      { id: 'newspaper', zh: "一叠晚报", en: "Stack of evening papers" },
      { id: 'cab', zh: "黄色出租车", en: "Yellow cab" },
    ],
    firstStop: 'marquee',
    note: {
      zh: '有人在这里按下快门，有人写下普通人的日子，有人来了，就再没离开。',
      en: 'Someone clicked a shutter here, someone wrote down ordinary lives here, someone came and never left.',
    },
  },
  {
    id: 'prague',
    weather: { zh: "还没看到车，弯道上已经亮了。", en: "The tram isn’t in sight yet, but the bend has lit up." },
    stops: [
      { id: 'lamp', zh: "站灯", en: "Tram stop lamp" },
      { id: 'timetable', zh: "时刻表", en: "Timetable" },
      { id: 'tram', zh: "红白电车", en: "Red-and-cream tram" },
    ],
    firstStop: 'lamp',
    note: {
      zh: '有人在这里等一封回信，有人把这座城写成了梦，有人只转了一班车，就记了一辈子。',
      en: 'Someone waited here for a reply, someone turned this city into a dream, someone changed trams once and remembered it for life.',
    },
  },
];

export function newDrawSeed(): string {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

// Preserve the door named in city-draw links shared before the city list grew.
export function newCityDrawSeed(): string {
  return `city-v2:${newDrawSeed()}`;
}

const CITY_V1 = new Set(['paris', 'beijing', 'tokyo']);
function cityCardsFor(seed: string): CityCard[] {
  return CITY_CARDS.filter((c) => (seed.startsWith('city-v2:') || CITY_V1.has(c.id)) &&
    c.stops.length === 3 && c.stops.some((s) => s.id === c.firstStop));
}

function seedNumber(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function firstRandom(seed: string): number {
  let a = seedNumber(seed);
  a |= 0;
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function pick<T>(list: T[], seed: string): T {
  return list[Math.floor(firstRandom(seed) * list.length)] as T;
}

export function drawTable(seed = newDrawSeed()): TableCard {
  const valid = TABLE_CARDS.filter((c) => c.authors.length === 3 && new Set(c.authors).size === 3);
  return pick(valid, seed);
}

export function drawCity(seed = newCityDrawSeed()): CityCard {
  return pick(cityCardsFor(seed), seed);
}

// A swap is settled when the seed is made, not when the card is read: we keep
// drawing until the result differs, so the address bar only ever has to carry
// one seed and one seed always gives back one card. That is what lets a card be
// shared as a link without also shipping the story of how it was replaced.
export function drawTableOther(currentId: string): { seed: string; card: TableCard } {
  const valid = TABLE_CARDS.filter((c) => c.authors.length === 3 && new Set(c.authors).size === 3);
  for (let i = 0; i < 24; i += 1) {
    const seed = newDrawSeed();
    const card = pick(valid, seed);
    if (card.id !== currentId) return { seed, card };
  }
  const seed = newDrawSeed();
  return { seed, card: pick(valid, seed) };
}

export function drawCityOther(currentId: string): { seed: string; card: CityCard } {
  for (let i = 0; i < 24; i += 1) {
    const seed = newCityDrawSeed();
    const card = drawCity(seed);
    if (card.id !== currentId) return { seed, card };
  }
  const seed = newCityDrawSeed();
  return { seed, card: drawCity(seed) };
}

// The one change belongs to this visit, not to the card and not to the link.
// It is written down in the tab so a reload cannot buy a second one, and it is
// forgotten when the tab closes: a link someone receives arrives as a card to
// look at, with its one change still unspent — not a used-up voucher, and not a
// card that has been spent for good.
const swappedKey = (mode: 'table' | 'city') => `rooms:draw:swapped:${mode}`;

export function isSwapped(mode: 'table' | 'city', seed: string): boolean {
  try {
    return globalThis.sessionStorage?.getItem(swappedKey(mode)) === seed;
  } catch {
    return false;
  }
}

export function markSwapped(mode: 'table' | 'city', seed: string): void {
  try {
    globalThis.sessionStorage?.setItem(swappedKey(mode), seed);
  } catch {
    // A card with no memory is still a card; nothing here is worth breaking on.
  }
}
