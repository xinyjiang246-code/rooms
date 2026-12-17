import { portraitReading } from '../../../shared/portrait-reading.ts';
import { oralInteractionCue } from '../../../shared/portrait-oral-cues.ts';
import { isCorrespondence } from '../../../shared/portrait-spoken.ts';

type Book = { passages: readonly string[]; refs: readonly number[]; from?: number };
type Guest = { id: string; name: string };
type Heard = Readonly<{ speaker: string; text: string }>;
type Language = 'zh' | 'en';

const SILENCE = 'NO_FOLLOW_UP';

// This is the page in front of the table, not a whole-book or date entitlement.
export function portraitTableExcerpt(tableRound: boolean, book?: Book) {
  if (!tableRound || !book) return;
  const at = book.refs.indexOf(book.from ?? book.refs[0]);
  const ref = book.refs[at];
  const text = book.passages[at]?.trim();
  return typeof ref === 'number' && text ? { ref, text } : undefined;
}

export function isPassageQuestion(question: string) {
  return !/整本|全书|全文|全篇|贯穿|结尾|结局|第\s*[0-9]+\s*段|whole book|throughout|the ending|paragraph\s+[0-9]+/i.test(question);
}

// At most one lens. No match means no biographical detour; the shared page comes first.
export function selectPortraitNote(id: string, attention: string, cutoff = Infinity) {
  const text = attention.toLowerCase();
  const wordSet = new Set(text.match(/[a-z]+/g) ?? []);
  return portraitReading[id]?.self
    .filter(note => {
      const writtenYear = Number(note.date.match(/\d{4}/)?.[0]);
      return Number.isFinite(writtenYear) && writtenYear <= cutoff;
    })
    .map(note => ({
      note,
      score: note.terms.reduce((score, term) =>
        score + Number(/^[a-z]+$/.test(term) ? wordSet.has(term) : text.includes(term)), 0),
    }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.note;
}

export function portraitSourceLens(id: string, lang: Language, attention: string, cutoff?: number) {
  const note = selectPortraitNote(id, attention, cutoff);
  if (!note) return '';
  if (isCorrespondence(note.id)) return lang === 'zh'
    ? `从公开出版书信归纳的阅读角度（${note.date}）：${note.lens.zh}。不复述信件，不从写信习惯推断口语。`
    : `An editorial reading lens from correspondence (${note.date}): ${note.lens.en} Do not retell the letter or use it as a speech sample.`;
  return lang === 'zh'
    ? `此刻可参考你本人留下的这一条材料（${note.date}）。事实摘要：${note.observation.zh} 下面是编辑据此提炼的角度，不是原话：${note.lens.zh} 与眼前文字无关时，不要把谈话拉回这段经历。`
    : `One relevant first-person source (${note.date}). Factual summary: ${note.observation.en} An editorial inference, not a quotation: ${note.lens.en} If it does not help with the current page, leave it aside.`;
}

export function portraitTableBoundary(lang: Language) {
  return lang === 'zh'
    ? '桌上给出的文字是你此刻能读到的字。可以细读、指认或转述它，不假装从前读过，不拿读者提供的后来评价当自己的旧记忆，也不编造生平或引文。不要为了显出人设塞进口头禅。'
    : 'Everyone can read the words on the table now. Read or paraphrase only what is there; do not invent prior knowledge, biography, or quotations. If you hear a later assessment from the reader, it is not your own memory. Do not perform a catchphrase.';
}

export function portraitTurnDirection(guest: Guest, lang: Language, attention: string, follow?: Heard, cutoff?: number) {
  const zh = lang === 'zh';
  return [
    portraitTableBoundary(lang),
    portraitSourceLens(guest.id, lang, attention, cutoff),
    oralInteractionCue(guest.id, lang, attention, cutoff ?? 0),
    follow
      ? zh
        ? `这一轮只接${follow.speaker}刚说的一个词、细节或判断。可以同意一部分、修改自己的说法、补上遗漏或追问；不要重答读者的问题。如果没有真正想接的地方，只写 ${SILENCE}。`
        : `Respond to one specific word, detail or judgment ${follow.speaker} has just voiced. You can partly agree, revise, add something missing, or ask a question. Do not answer the reader afresh. If you have nothing to add, write only ${SILENCE}.`
      : zh ? '直接回应读者。抓住眼前原文或上一句话里的一个具体词或细节；没放书时，不要假装有书。只写你自己的发言。'
        : 'Answer the reader from a particular word or detail in the passage or the latest line. If there is no book in front of you, don’t assume one. Write only your own spoken reply.',
  ].filter(Boolean).join('\n');
}

export async function takePortraitTurns(
  [first, second]: readonly [Guest, Guest],
  speak: (guest: Guest, follow?: Heard) => Promise<string>,
) {
  const text = (await speak(first)).trim();
  if (!text || text === SILENCE) throw new Error('The first reading reply was empty.');
  const follow = (await speak(second, { speaker: first.name, text })).trim();
  return [
    { personId: first.id, replyTo: null, text },
    ...(follow && follow !== SILENCE ? [{ personId: second.id, replyTo: first.id, text: follow }] : []),
  ];
}
