import type { Turn } from './session';

// A round is one question and the replies it elicited, or a shared-room
// exchange the reader listened to. Never save retrieval/checking metadata.
export function roundOf(question: Turn | undefined, replies: Turn[]): Turn[] {
  const lines = question?.role === 'user' ? [question, ...replies] : replies;
  return lines.map(({ role, content, personId, at, where }) => ({ role, content, personId, at, where }));
}

// Older installations only have the live thread. Adjacent solo replies
// belong to different exchanges even when both are in the same room.
export function legacyRounds(turns: Turn[]) {
  const rounds: Turn[][] = [];
  let question: Turn | undefined;
  for (const turn of turns) {
    if (turn.role === 'user') {
      question = turn;
      continue;
    }
    if (turn.kind === 'placeholder') {
      question = undefined;
      continue;
    }
    const previous = rounds.at(-1);
    const last = previous?.at(-1);
    if (!question && previous && last && turn.where && turn.where !== 'one'
        && turn.where === last.where && Math.abs((turn.at ?? 0) - (last.at ?? 0)) < 2000) {
      previous.push(...roundOf(undefined, [turn]));
    } else {
      const paired = question?.where === turn.where || !question?.where || !turn.where;
      rounds.push(roundOf(paired ? question : undefined, [turn]));
    }
    question = undefined;
  }
  return rounds;
}

export function roundsFor(rounds: Turn[][], personId: string) {
  return rounds.filter(round => round.some(line => line.role === 'assistant' && line.personId === personId));
}

export type Leaf = { day: string; lines: Turn[] };

// Set a conservative measure in full-width characters. Split even a single
// long reply across leaves, preserving every character and every speaker.
export function journalPages(rounds: Turn[][], lang: string) {
  const date = new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-GB', { dateStyle: 'long' });
  const days = new Map<string, Turn[]>();
  for (const round of rounds) {
    const fallback = round.find(t => t.at)?.at;
    for (const line of round) {
      const at = line.at ?? fallback;
      const day = at ? date.format(at) : lang === 'zh' ? '日期未记' : 'Undated';
      if (!days.has(day)) days.set(day, []);
      days.get(day)!.push(line);
    }
  }

  const spreads: [Leaf, Leaf][] = [];
  for (const [day, lines] of days) {
    const leaves: Turn[][] = [[]];
    let used = 0;
    for (const line of lines) {
      let part = '';
      for (const char of line.content) {
        const width = char === '\n' ? 18 : char.charCodeAt(0) < 128 ? 0.55 : 1;
        if (used + width + (part ? 0 : 46) > 230) {
          if (part) leaves.at(-1)!.push({ ...line, content: part });
          leaves.push([]);
          used = 0;
          part = '';
        }
        if (!part) used += 46;
        part += char;
        used += width;
      }
      if (part) leaves.at(-1)!.push({ ...line, content: part });
    }
    // Short visits still get two facing pages, with the last answer opposite.
    const last = leaves.at(-1)!;
    if (leaves.length % 2 && last.length > 1) leaves.push([last.pop()!]);
    for (let i = 0; i < leaves.length; i += 2) {
      spreads.push([{ day, lines: leaves[i] }, { day, lines: leaves[i + 1] ?? [] }]);
    }
  }
  return spreads;
}

// Only extend a trimmed live window when it matches the current journal's tail.
// An older thread, even with the same guests, must never travel with this one.
export function fullConversation(turns: Turn[], journal: Turn[][], start: number) {
  const recorded = journal.slice(start).flat();
  const latest = turns.at(-1);
  const pending = latest?.role === 'user' ? [latest] : [];
  const completed = turns.slice(0, turns.length - pending.length);
  if (!completed.length || recorded.length <= completed.length) return turns;
  const offset = recorded.length - completed.length;
  const matched = completed.every((t,i)=>{
    const r = recorded[offset+i];
    return t.at !== undefined && t.at === r.at && t.role === r.role
      && t.personId === r.personId && t.content === r.content && t.where === r.where;
  });
  return matched ? [...recorded, ...pending] : turns;
}
