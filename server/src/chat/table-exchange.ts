import { linksAtTable } from '../../../shared/table-connections.ts';

type Lang = 'zh' | 'en';
export type TableGuest = { id: string; nameZh: string; nameEn: string; cutoff: number };
type TableLine = { role: 'user' | 'assistant'; personId?: string; content: string };
type Reply = { personId: string; replyTo?: string | null; text: string };

const norm = (name: string) => name.normalize('NFKC').trim().toLowerCase();
const nameOf = (g: TableGuest, lang: Lang) => lang === 'zh' ? g.nameZh : g.nameEn;

// No pair context is fetched from global memory. A departing guest is not
// still in a chair, and a new sitting supplies a new transcript.
export function tableTranscript<T extends TableLine>(lines: readonly T[], seats: readonly TableGuest[]): T[] {
  const here = new Set(seats.map(p => p.id));
  return lines.filter(l => l.role === 'user' || (l.personId !== undefined && here.has(l.personId))).slice(-14);
}

export function directedTableSeat(people: readonly TableGuest[], question: string, selected?: string) {
  if (selected && people.some(g => g.id === selected)) return selected;
  const heading = question.trim().match(/^(?:@|问\s*|ask\s+|to\s+)?([^,，:：\n]{2,65})[,，:：]\s*\S/i)?.[1];
  if (!heading) return undefined;
  const label = norm(heading);
  const matching = people.filter(p => [p.nameZh, p.nameEn, p.nameEn.split(' ').at(-1) ?? ''].some(x => norm(x) === label));
  return matching.length === 1 ? matching[0].id : undefined;
}

// Alternate when there is no named addressee or requested speaker. Identify
// the previous round's LEAD, not the last person who followed up.
export function openTableOrder<T extends TableGuest>(seats: readonly T[], lines: readonly TableLine[]): T[] {
  if (!seats.length) return [];
  const prior = lines.slice(0, -1);
  const userAt = prior.findLastIndex(l => l.role === 'user');
  const lastLead = prior.slice(userAt + 1).find(l => l.role === 'assistant')?.personId;
  return lastLead === seats[0]?.id ? [...seats.slice(1), seats[0]] : [...seats];
}

export function sharedTableFacts(seats: readonly TableGuest[]) {
  const byId = new Map(seats.map(s => [s.id, s]));
  return linksAtTable([...byId.keys()]).filter(link => {
    const year = Number(link.date.match(/^\d{4}/)?.[0]);
    return link.kind === 'exchange' && Number.isFinite(year) &&
      year <= (byId.get(link.from)?.cutoff ?? 0) && year <= (byId.get(link.to)?.cutoff ?? 0);
  });
}

export function tableExchangeGuidance(seats: readonly TableGuest[], lang: Lang, speakerId?: string) {
  const zh = lang === 'zh';
  const byId = new Map(seats.map(s => [s.id, s]));
  const facts = sharedTableFacts(seats)
    .filter(f => !speakerId || f.from === speakerId || f.to === speakerId).slice(0, 4);
  return [
    zh ? '这是虚构的这一桌。不要把之前别桌的印象当记忆，不因名声、时代或私交假设彼此是朋友或对头；不知曾否相识时，从眼下的原文和这一桌真的说过的话开始。'
      : 'This is a fictional sitting. Do not import impressions from other sittings or assume friendship or rivalry. Where an acquaintance is not established, begin from the passage and what was actually said here.',
    zh ? '这桌的态度随对话变。接一处实际用词、判断或遗漏；可以承认一半、修正刚才的说法、追问、反驳，也可以不接。不要替对方编造立场，不复述整段，不轮流发表感想。'
      : 'Let the stance change with this exchange. Address a particular word, claim or omission; partly agree, correct yourself, ask, disagree, or decline. Do not invent a position for someone else or give a parallel monologue.',
    ...(facts.length ? [
      zh ? '有文献可证、且当事人当时可知的往来。只在与眼前的话题相关时用，不能从中推断私人动机或这场谈话一定会争吵：'
        : 'Documented encounters that the people involved could know. Use only when relevant; they do not establish hidden motives or require a quarrel:',
      ...facts.map(f => `${f.date} · ${nameOf(byId.get(f.from)!, lang)} → ${nameOf(byId.get(f.to)!, lang)}: ${f.summary[lang]}`),
    ] : []),
  ].join('\n');
}

// A generated aside isn't a handoff. Keep the useful lead rather than showing
// a reply incorrectly attributed to another guest or the whole table.
export function keepTableHandoff(replies: readonly Reply[]) {
  const [lead, response] = replies;
  if (!lead) return [];
  return response && response.personId !== lead.personId && response.replyTo === lead.personId
    ? [{ ...lead, replyTo: null }, response]
    : [{ ...lead, replyTo: null }];
}
