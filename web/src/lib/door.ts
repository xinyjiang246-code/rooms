import type { Person } from './api';
import type { Turn } from './session';

// The door is not a market. It has a small, fixed pool of people an editor
// would actually let into this room, and it reads the last few turns to decide
// who is standing outside. Themes first, old arguments second, a fixed fallback
// last. Nothing here pulls at random from all twenty-seven.

type Theme = {
  keys: string[];
  // Weight is how strongly this person belongs to the theme. A first-name
  // recommendation is 3; a useful counter-voice is 1.
  people: { id: string; weight: number }[];
};

const THEMES: Theme[] = [
  {
    keys: ['自由', '选择', '责任', '束缚', '决定', '自主', 'freedom', 'choice', 'responsibility', 'obligation', 'free will'],
    people: [
      { id: 'sartre', weight: 3 },
      { id: 'beauvoir', weight: 2 },
      { id: 'camus', weight: 2 },
      { id: 'kant', weight: 1 },
    ],
  },
  {
    keys: ['权力', '规训', '控制', '压迫', '制度', '监狱', '惩罚', '抵抗', 'power', 'discipline', 'control', 'prison', 'punishment', 'resist', 'institution'],
    people: [
      { id: 'foucault', weight: 3 },
      { id: 'arendt', weight: 2 },
      { id: 'nietzsche', weight: 2 },
      { id: 'benjamin', weight: 1 },
    ],
  },
  {
    keys: ['死', '死亡', '夜', '葬礼', '失去', '悲伤', '绝望', '自杀', 'death', 'die', 'grief', 'mourning', 'night', 'despair', 'loss'],
    people: [
      { id: 'dostoevsky', weight: 3 },
      { id: 'tolstoy', weight: 2 },
      { id: 'poe', weight: 2 },
      { id: 'camus', weight: 1 },
    ],
  },
  {
    keys: ['爱', '爱情', '婚姻', '恋爱', '分手', '亲密', '女人', '性别', '家庭', 'love', 'marriage', 'romance', 'woman', 'gender', 'family', 'intimacy'],
    people: [
      { id: 'beauvoir', weight: 3 },
      { id: 'woolf', weight: 2 },
      { id: 'austen', weight: 2 },
      { id: 'zhangailing', weight: 1 },
    ],
  },
  {
    keys: ['城市', '街', '地铁', '咖啡', '现代', '都市', '建筑', 'city', 'street', 'metro', 'cafe', 'urban', 'modern', 'building'],
    people: [
      { id: 'benjamin', weight: 3 },
      { id: 'calvino', weight: 2 },
      { id: 'kawabata', weight: 1 },
      { id: 'luxun', weight: 1 },
    ],
  },
  {
    keys: ['历史', '记忆', '时间', '过去', '传统', '革命', '进步', 'history', 'memory', 'time', 'past', 'tradition', 'revolution', 'progress'],
    people: [
      { id: 'hegel', weight: 3 },
      { id: 'benjamin', weight: 2 },
      { id: 'borges', weight: 2 },
      { id: 'arendt', weight: 1 },
    ],
  },
  {
    keys: ['神', '上帝', '信仰', '宗教', '灵魂', '救赎', '罪恶', 'god', 'faith', 'religion', 'soul', 'redemption', 'sin'],
    people: [
      { id: 'dostoevsky', weight: 3 },
      { id: 'kant', weight: 2 },
      { id: 'nietzsche', weight: 2 },
      { id: 'tolstoy', weight: 1 },
    ],
  },
  {
    keys: ['艺术', '美', '照片', '摄影', '图像', '电影', '诗', '写作', '语言', '书', 'art', 'beauty', 'photo', 'image', 'film', 'poem', 'writing', 'language', 'book'],
    people: [
      { id: 'sontag', weight: 3 },
      { id: 'wilde', weight: 2 },
      { id: 'kawabata', weight: 2 },
      { id: 'borges', weight: 1 },
      { id: 'woolf', weight: 1 },
    ],
  },
  {
    keys: ['身体', '疾病', '疯狂', '欲望', '性', '痛', 'body', 'illness', 'madness', 'desire', 'sex', 'pain'],
    people: [
      { id: 'foucault', weight: 2 },
      { id: 'sontag', weight: 2 },
      { id: 'mishima', weight: 2 },
      { id: 'dostoevsky', weight: 1 },
    ],
  },
  {
    keys: ['工作', '劳动', '钱', '阶级', '贫穷', '资本', 'work', 'labor', 'money', 'class', 'poverty', 'capital'],
    people: [
      { id: 'austen', weight: 2 },
      { id: 'beauvoir', weight: 2 },
      { id: 'arendt', weight: 1 },
      { id: 'foucault', weight: 1 },
    ],
  },
  {
    keys: ['战争', '暴力', '恶', '流亡', '难民', 'war', 'violence', 'evil', 'exile', 'refugee'],
    people: [
      { id: 'arendt', weight: 3 },
      { id: 'tolstoy', weight: 2 },
      { id: 'hemingway', weight: 2 },
      { id: 'sontag', weight: 1 },
    ],
  },
  {
    keys: ['自我', '孤独', '身份', '伪装', '表演', '焦虑', 'self', 'loneliness', 'identity', 'performance', 'anxiety'],
    people: [
      { id: 'kafka', weight: 3 },
      { id: 'wilde', weight: 2 },
      { id: 'mishima', weight: 2 },
      { id: 'woolf', weight: 1 },
    ],
  },
];

// Old arguments, not a social graph. Each direction is authored: the person on
// the left would plausibly have something to say to the one on the right.
const RELATIONS: Record<string, string[]> = {
  kant: ['hegel', 'nietzsche', 'schopenhauer'],
  hegel: ['kant', 'nietzsche', 'schopenhauer'],
  schopenhauer: ['hegel', 'nietzsche', 'kant'],
  nietzsche: ['schopenhauer', 'kant', 'hegel'],
  husserl: ['sartre', 'benjamin', 'sontag'],
  benjamin: ['arendt', 'sontag', 'borges'],
  sartre: ['beauvoir', 'camus', 'foucault'],
  beauvoir: ['sartre', 'woolf', 'zhangailing'],
  arendt: ['benjamin', 'sontag', 'foucault'],
  foucault: ['sartre', 'arendt', 'benjamin'],
  sontag: ['benjamin', 'woolf', 'arendt'],
  dostoevsky: ['tolstoy', 'camus', 'kafka'],
  camus: ['sartre', 'dostoevsky', 'kafka'],
  kafka: ['dostoevsky', 'camus', 'woolf'],
  hemingway: ['woolf', 'poe', 'wilde'],
  borges: ['calvino', 'benjamin', 'kawabata'],
  kawabata: ['mishima', 'borges', 'calvino'],
  woolf: ['sontag', 'beauvoir', 'zhangailing'],
  luxun: ['zhangailing', 'kafka', 'tolstoy'],
  tolstoy: ['dostoevsky', 'camus', 'kafka'],
  poe: ['dostoevsky', 'wilde', 'hemingway'],
  marquez: ['borges', 'calvino', 'kawabata'],
  mishima: ['kawabata', 'wilde', 'sontag'],
  wilde: ['poe', 'hemingway', 'sontag'],
  austen: ['woolf', 'zhangailing', 'beauvoir'],
  calvino: ['borges', 'kawabata', 'benjamin'],
  zhangailing: ['woolf', 'luxun', 'beauvoir'],
};

// A last fixed pool, used only when neither the topic nor the table yields
// anyone. These are the people the room keeps just outside its door.
const FALLBACK = ['benjamin', 'arendt', 'calvino', 'woolf', 'sontag'];

export type DoorNomination = {
  personId: string;
  // 3 means the topic is theirs; 1 means they are a useful counter-voice.
  // The first name is always let in; later low-weight names may decline.
  strength: number;
};

export function nominateDoor({
  turns,
  guestIds,
  topic = '',
}: {
  turns: Turn[];
  guestIds: string[];
  topic?: string;
}): DoorNomination[] {
  const heard = [topic, ...turns.slice(-4).map((t) => t.content)]
    .join(' ')
    .toLowerCase();
  const guests = new Set(guestIds);
  const scores = new Map<string, number>();
  const order = new Map<string, number>();

  const add = (id: string, weight: number) => {
    if (guests.has(id)) return;
    if (!scores.has(id)) order.set(id, order.size);
    scores.set(id, (scores.get(id) ?? 0) + weight);
  };

  for (const theme of THEMES) {
    if (!theme.keys.some((key) => heard.includes(key))) continue;
    for (const person of theme.people) add(person.id, person.weight);
  }

  // Two is the minimum a door should have: one name is a coincidence, two is
  // an editorial choice. If the topic gave us fewer, use old arguments.
  if (scores.size < 2) {
    for (const guestId of guestIds) {
      for (const id of RELATIONS[guestId] ?? []) add(id, 0.8);
    }
  }
  if (scores.size < 2) {
    for (const id of FALLBACK) add(id, 0.5);
  }

  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1] || (order.get(a[0]) ?? 0) - (order.get(b[0]) ?? 0))
    .slice(0, 3)
    .map(([personId, weight]) => ({ personId, strength: weight }));
}

// Refusals live in their own file: each person has a small pool of lines, in
// their own voice, so the door never reads like a system message.
export { refusalLine } from './door-voices';
