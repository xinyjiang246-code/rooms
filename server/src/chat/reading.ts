import { allPassages } from '../books.ts';

// Small, local corpus. Match rare Chinese character pairs and whole words
// across the stored text, without paying for embeddings or sending the novel.
function terms(text: string) {
  const result = new Set<string>();
  for (const word of text.toLowerCase().match(/\p{Script=Han}+|[a-zÀ-ž0-9]+/gu) ?? []) {
    if (/\p{Script=Han}/u.test(word)) {
      for (let i = 1; i < word.length; i++) result.add(word.slice(i - 1, i + 1));
      if (word.length === 1) result.add(word);
    } else if (word.length > 2) result.add(word);
  }
  return [...result].slice(0, 48);
}

export function selectText(text: string[], from: number, question: string) {
  const total = text.length;
  const anchor = from >= 0 && from < total ? from : 0;
  const chosen = new Set<number>();
  let budget = 6000;
  function add(i: number) {
    if (!text[i] || chosen.has(i) || chosen.size >= 10 || budget < text[i].length) return;
    chosen.add(i);
    budget -= text[i].length;
  }
  add(anchor);
  for (const m of question.matchAll(/第\s*(\d+)\s*段|(?:¶|paragraph\s+)(\d+)/gi)) add(Number(m[1] ?? m[2]) - 1);
  if (/结尾|结局|最后|末尾|尾声|ending|last paragraph/i.test(question)) add(total - 1);
  if (/开篇|开头|起初|第一段|beginning|opening/i.test(question)) add(0);
  if (/中段|中间|middle/i.test(question)) add(Math.floor(total / 2));
  const scores = text.map(() => 0);
  const lower = text.map(p => p.toLowerCase());
  for (const term of terms(question)) {
    const hits: number[] = [];
    lower.forEach((p, i) => { if (p.includes(term)) hits.push(i); });
    const weight = Math.log(1 + total / (1 + hits.length));
    for (const i of hits) scores[i] += weight;
  }
  const ranked = scores.map((score, i) => ({ score: score / (1 + text[i].length / 1600), i }))
    .filter(x => x.score > 0).sort((a, b) => b.score - a.score);
  for (const { i } of ranked.slice(0, 4)) add(i);
  if (/全书|整本|全文|贯穿|整体|whole book|throughout/i.test(question) || !ranked.length) {
    for (const f of [0, .5, 1, .25, .75]) add(Math.round((total - 1) * f));
  }
  for (const i of [...chosen]) { add(i + 1); add(i - 1); }
  const refs = [...chosen];
  return { refs, passages: refs.map(i => text[i]), from: anchor, total };
}

export function readForTurn(id: string, from: number, messages: { role: string; content: string }[]) {
  const questions = messages.filter(m => m.role === 'user');
  const last = questions.at(-1)?.content ?? '';
  const query = last.length < 10 ? last + ' ' + (questions.at(-2)?.content.slice(-100) ?? '') : last;
  return selectText(allPassages(id), from, query);
}
