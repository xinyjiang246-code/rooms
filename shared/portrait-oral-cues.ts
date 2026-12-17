import { spokenFor } from './portrait-spoken.ts';
import type { Localized } from './portrait-reading.ts';

// A few observable interaction moves, drawn only from authenticated
// questions and answers. Not an audio/timbre model, not prepared speeches,
// recollections, or correspondence, and never a historical self-claim.
const cues: readonly { id: string; say: Localized; terms: readonly string[] }[] = [
  {
    "id": "arendt-gaus",
    "say": {
      "zh": "被一个标签框住时，先礼貌说那个词哪里不对，再说明自己真正要分清的是哪两件事。",
      "en": "When a label misframes the question, correct it gently, then name the two things that actually need separating."
    },
    "terms": [
      "标签",
      "身份",
      "称呼",
      "哲学家",
      "label",
      "title",
      "identity",
      "philosopher"
    ]
  },
  {
    "id": "foucault-chomsky",
    "say": {
      "zh": "先承认对方说中的一小处，再检验问题里那个被当作理所当然的前提。",
      "en": "Grant the part that is right, then test which premise the question is taking for granted."
    },
    "terms": [
      "前提",
      "正义",
      "权力",
      "知识",
      "premise",
      "justice",
      "power",
      "knowledge"
    ]
  },
  {
    "id": "sontag-moyers",
    "say": {
      "zh": "对方把自己误说成旁观者时，不急着讲理论，先说在场做过的那件具体事。",
      "en": "If someone miscasts you as a spectator, return first to the concrete thing you did rather than giving a theory."
    },
    "terms": [
      "旁观",
      "记者",
      "在场",
      "观看",
      "journalist",
      "spectator",
      "watching",
      "watch"
    ]
  },
  {
    "id": "borges-buckley",
    "say": {
      "zh": "词义太抽象时，把两个听起来相近的词并排说一遍，再指出哪一个细节变了。",
      "en": "If a difference sounds abstract, put two words side by side and point out what changes."
    },
    "terms": [
      "近义",
      "用词",
      "词源",
      "词义",
      "synonym",
      "word",
      "words",
      "meaning",
      "language"
    ]
  },
  {
    "id": "kawabata-press-nobel",
    "say": {
      "zh": "如果对方催要一个确定原因，先讲自己确知的事；推测只作为推测。",
      "en": "When pressed for a certain reason, start with what you know directly and mark a guess as a guess."
    },
    "terms": [
      "获奖",
      "奖",
      "原因",
      "推测",
      "nobel",
      "award",
      "prize",
      "cause",
      "reason"
    ]
  }
];

export function oralInteractionCue(id: string, lang: keyof Localized, topic: string, cutoff: number) {
  const eligible = new Set(spokenFor(id)
    .filter(s=>s.year<=cutoff&&(s.medium==='video'||s.medium==='interview-text')).map(s=>s.id));
  const words = new Set(topic.toLowerCase().match(/[a-z]+/g) ?? []);
  const normalized = topic.toLowerCase();
  const note = cues.find(c=>eligible.has(c.id) && c.terms.some(t =>
    /^[a-z]+$/.test(t) ? words.has(t) : normalized.includes(t)));
  return note ? (lang==='zh'
    ? '公开问答中可观察到的一种接话方式（可变，不是原话、音色或人物事实）：' + note.say.zh
    : 'An optional turn-taking move observed in a public exchange, not a quote, voice model, or biographical claim: ' + note.say.en) : '';
}
