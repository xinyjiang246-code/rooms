import { Hono } from 'hono';
import { streamSSE } from 'hono/streaming';
import { bodyLimit } from 'hono/body-limit';
import { db } from '../db.ts';
import { getProvider, ProviderError, type ChatMessage, type ModelProvider } from './model.ts';
import { loadPersona, PersonaError, type Persona } from './persona.ts';
import {
  buildSystem, buildTableSystem, mayRead, type BookRef, type Lang, type PersonRow, type TableMode, type WorkRow,
} from './prompt.ts';
import { hasExcerpts } from '../books.ts';
import { readForTurn } from './reading.ts';
import { oralInteractionCue } from '../../../shared/portrait-oral-cues.ts';
import { directedTableSeat, keepTableHandoff, openTableOrder, tableExchangeGuidance, tableTranscript } from './table-exchange.ts';
import { isPassageQuestion, portraitTableExcerpt, portraitTableBoundary, portraitSourceLens, portraitTurnDirection, takePortraitTurns } from './portrait-turn.ts';
import {
  appendUserOnce, appendTurn, ensureSession, judge, judgeRound, noteHeard, promptMemory, type CheckResult,
} from './living.ts';

// Where the table is in the book. The client sends the page it has reached;
// a long book is read through, not sampled.
const pageFrom = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);

// POST /api/people/:id/turns
//
// Room One, streamed. The client sends the whole thread each time; the server
// keeps only what the living layer needs — the session row, the turns that
// produced a candidate, and the judge's verdict. A reply that fails the check
// stays in the thread but is marked 未保留 (section 7.2).
//
// Failures say which layer failed (section 5.4): "text" = loading the person,
// "generate" = the model, "request" = the request itself. "check" is reserved
// for the separate checking call, which reports its verdict on the stream.

const MAX_MESSAGES = 40;
const MAX_CHARS = 4000;
const MAX_BODY = 64 * 1024;

type Body = { messages?: unknown; workId?: unknown; lang?: unknown; bookFrom?: unknown; sessionId?: unknown };
type CityBody = Body & { guestIds?: unknown; purpose?: unknown; scenePrompt?: unknown; mode?: unknown; addressedTo?: unknown };
type RoundMessage = ChatMessage & { personId?: string };
type CityReply = { personId: string; replyTo?: string | null; text: string };

// Where a reply came from, so the reader can open it (section 6: every generated
// line shows its basis, and the basis is the passage it was reading, not a claim).
type Basis = {
  workId: string; titleZh: string; titleEn: string; authorZh: string; authorEn: string;
  // A book the reader brought has no author and no year; the panel says so
  // instead of printing a date nobody supplied.
  authorId: string | null;
  year: number | null; from: number; total: number;
  // Who around this book actually knew it. A name missing here never had the
  // text: the passages were read aloud by the others.
  refs?: number[];
  visibleFor: string[];
};

function parseMessages(raw: unknown, group = false, passive = false): RoundMessage[] | string {
  if (!Array.isArray(raw) || (!passive && raw.length === 0)) return 'messages must be an array with a user message';
  if (raw.length > MAX_MESSAGES) return `at most ${MAX_MESSAGES} messages`;
  const out: RoundMessage[] = [];
  for (const m of raw) {
    if (typeof m !== 'object' || m === null) return 'each message must be an object';
    const { role, content, personId } = m as Record<string, unknown>;
    if (role !== 'user' && role !== 'assistant') return 'role must be "user" or "assistant"';
    if (typeof content !== 'string' || !content.trim()) return 'content must be a non-empty string';
    if (content.length > MAX_CHARS) return `content is over ${MAX_CHARS} characters`;
    if (group && role === 'assistant') {
      if (typeof personId !== 'string') return 'each guest message must identify its speaker';
      out.push({ role, content, personId });
    } else {
      out.push({ role, content });
    }
  }
  if (!passive && out.at(-1)?.role !== 'user') return 'the last message must be from the user';
  return out;
}

function decodeSceneReplies(output: string, guests: PersonRow[], mode: TableMode): CityReply[] {
  const source = output.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i, '$1');
  const raw: unknown = JSON.parse(source);
  if (!Array.isArray(raw) || raw.length < 1 || raw.length > 2) throw new Error('Invalid number of scene replies.');
  const seated = new Set(guests.map((p) => p.id));
  const used = new Set<string>();
  return raw.map((entry: unknown) => {
    if (!entry || typeof entry !== 'object') throw new Error('Invalid scene reply.');
    const { who, to, text } = entry as Record<string, unknown>;
    if (typeof who !== 'string' || !seated.has(who) || used.has(who) || typeof to !== 'string' || to === who ||
        (to !== 'table' && (to === 'reader' ? mode === 'listen' : !seated.has(to))) ||
        typeof text !== 'string' || !text.trim() || text.length > MAX_CHARS) {
      throw new Error('Scene reply has an invalid speaker, recipient or message.');
    }
    used.add(who);
    return { personId: who, ...(to !== 'table' ? { replyTo: to === 'reader' ? null : to } : {}), text: text.trim() };
  });
}

const cutoffOf = (p: PersonRow, persona: Persona) => persona.cutoff ?? p.died ?? 0;
const readableBy = (w: { year: number | null; authorId: string | null }, p: PersonRow, persona: Persona) =>
  mayRead(w, { id: p.id, cutoff: cutoffOf(p, persona) });

// Only infer a book from an unambiguous title in the current question.
// Private uploads always require an explicit selection.
function mentionedTitle(messages: RoundMessage[]) {
  const question = messages.at(-1);
  if (question?.role !== 'user') return;
  const q = question.content.toLowerCase();
  const rows = db.prepare("SELECT * FROM work WHERE source = 'seed'").all() as WorkRow[];
  const matches = rows.filter(w => (q.includes(w.title_zh) || q.includes(w.title_en.toLowerCase())) && hasExcerpts(w.id));
  if (matches.length === 1) return matches[0].id;
}

// The reader can read a passage aloud even to guests born before the book.
// visibleFor records who could have known it independently.
function loadBook(work: WorkRow, author: PersonRow | undefined, visible: boolean, from: number, messages: RoundMessage[]) {
  return {
    titleZh: work.title_zh, titleEn: work.title_en,
    // A guest who wrote the book names it; a book by someone not at the table
    // carries the name printed on its cover.
    authorZh: author?.name_zh ?? work.author_zh ?? '',
    authorEn: author?.name_en ?? work.author_en ?? '', authorId: work.person_id,
    year: work.year, visible, allVisible: visible,
    ...readForTurn(work.id, from, messages),
  };
}

function basisOf(
  book: BookRef, work: WorkRow, author: PersonRow | undefined, from: number, total: number, visibleFor: string[],
): Basis {
  return {
    workId: work.id, titleZh: work.title_zh, titleEn: work.title_en,
    authorZh: author?.name_zh ?? book.authorZh, authorEn: author?.name_en ?? book.authorEn,
    authorId: work.person_id, year: work.year, from, total, visibleFor, refs: book.refs,
  };
}

export const chat = new Hono();
const limit = bodyLimit({
  maxSize: MAX_BODY,
  onError: (c) => c.json({ layer: 'request', error: 'body too large' }, 413),
});

chat.post(
  '/people/:id/turns',
  limit,
  async (c) => {
    let body: Body;
    try {
      body = (await c.req.json()) as Body;
    } catch {
      return c.json({ layer: 'request', error: 'body must be JSON' }, 400);
    }
    if (typeof body !== 'object' || body === null) return c.json({ layer: 'request', error: 'body must be an object' }, 400);

    const messages = parseMessages(body.messages);
    if (typeof messages === 'string') return c.json({ layer: 'request', error: messages }, 400);
    const lang: Lang = body.lang === 'en' ? 'en' : 'zh';
    const sessionId = typeof body.sessionId === 'string' && body.sessionId.length <= 64 ? body.sessionId : null;

    const person = db.prepare('SELECT * FROM person WHERE id = ?').get(c.req.param('id')) as PersonRow | undefined;
    if (!person) return c.json({ layer: 'request', error: 'no such person' }, 404);

    let persona: Persona;
    try {
      persona = loadPersona(person.name_zh, person.id, lang);
    } catch (e) {
      if (e instanceof PersonaError) return c.json({ layer: 'text', error: e.message }, 500);
      throw e;
    }

    let work: WorkRow | undefined;
    let author: PersonRow | undefined;
    let book: BookRef | undefined;
    let from = 0;
    let total = 0;
    let visible = true;
    const workId = body.workId ?? mentionedTitle(messages);
    if (workId != null) {
      if (typeof workId !== 'string') return c.json({ layer: 'request', error: 'workId must be a string' }, 400);
      // Room One reads one book together, and the book need not be the person's
      // own: the table can hold someone else's book, and the prompt says so.
      work = db.prepare('SELECT * FROM work WHERE id = ?').get(workId) as WorkRow | undefined;
      if (!work) return c.json({ layer: 'request', error: 'no such work' }, 400);
      author = db.prepare('SELECT * FROM person WHERE id = ?').get(work.person_id) as PersonRow | undefined;
      from = pageFrom(body.bookFrom);
      visible = readableBy({ year: work.year, authorId: work.person_id }, person, persona);
      book = loadBook(work, author, visible, from, messages);
      from = book.from;
      total = book.total;
    }

    let system: string;
    try {
      system = buildSystem(person, persona, work, lang, undefined, book, promptMemory(person.id, []));
    } catch (e) {
      if (e instanceof PersonaError) return c.json({ layer: 'text', error: e.message }, 500);
      throw e;
    }

    let provider;
    try {
      provider = getProvider();
    } catch (e) {
      if (e instanceof ProviderError) return c.json({ layer: 'generate', error: e.message }, 503);
      throw e;
    }

    return streamSSE(c, async (stream) => {
      const ctl = new AbortController();
      stream.onAbort(() => ctl.abort());

      // A real model reply is always "引申" (section 6). The placeholder is neither
      // that nor 原文, so it carries its own kind and the client must not style it as speech.
      await stream.writeSSE({
        event: 'meta',
        data: JSON.stringify({
          provider: provider.name,
          kind: provider.placeholder ? 'placeholder' : 'extension',
          basis: work && book ? basisOf(book, work, author, from, total, visible ? [person.id] : []) : null,
        }),
      });

      let text = '';
      try {
        for await (const chunk of provider.stream({ system, messages, lang, signal: ctl.signal })) {
          if (ctl.signal.aborted) return;
          text += chunk;
          await stream.writeSSE({ event: 'delta', data: JSON.stringify({ text: chunk }) });
        }
      } catch (e) {
        if (ctl.signal.aborted) return;
        console.error('generation failed:', e);
        await stream.writeSSE({ event: 'error', data: JSON.stringify({ layer: 'generate', error: 'generation failed' }) });
        return;
      }

      // The judge is a second, separate call. The reply does not wait on it to
      // appear — it has already streamed — but the round is not finished until
      // the verdict is known, so nothing is silently filed.
      let check: CheckResult = { status: 'not_run', reason: '' };
      let turnId: string | null = null;
      if (!provider.placeholder && text.trim() && sessionId) {
        try {
          ensureSession(sessionId, 'one', null, [person.id]);
          const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.content ?? '';
          appendUserOnce(sessionId, lastUser);
          turnId = appendTurn(sessionId, 'assistant', text.trim(), {
            personId: person.id, kind: 'extension', workId: work?.id, basisFrom: work ? from : undefined,
          });
          check = await judge({
            personId: person.id,
            personName: person.name_zh,
            cutoff: cutoffOf(person, persona),
            unknown: persona.unknown,
            never: persona.never,
            lang,
            readerSaid: lastUser,
            reply: text.trim(),
            sessionId,
            turnId,
          });
        } catch (e) {
          console.error('living layer failed:', e);
        }
      }

      if (ctl.signal.aborted) return;
      await stream.writeSSE({ event: 'check', data: JSON.stringify(check) });
      await stream.writeSSE({ event: 'done', data: JSON.stringify({ check: check.status, turnId }) });
    });
  },
);

chat.post('/cities/:id/turns', limit, async (c) => {
  const body = await c.req.json<CityBody>().catch(() => null);
  if (!body || typeof body !== 'object') return c.json({ layer: 'request', error: 'body must be a JSON object' }, 400);

  const { guestIds, purpose = '', scenePrompt = '', mode, addressedTo: requestedTo } = body;
  if (mode !== undefined && mode !== 'speak' && mode !== 'listen') {
    return c.json({ layer: 'request', error: 'unknown scene interaction' }, 400);
  }
  if (!Array.isArray(guestIds) || guestIds.length < 1 || guestIds.length > 6 ||
      !guestIds.every((id) => typeof id === 'string') || new Set(guestIds).size !== guestIds.length) {
    return c.json({ layer: 'request', error: 'select one to six distinct guests' }, 400);
  }
  const tableRound = c.req.param('id') === 'table' && mode === undefined;
  if (requestedTo !== undefined && ((!tableRound && mode !== 'speak') || typeof requestedTo !== 'string' || !guestIds.includes(requestedTo))) {
    return c.json({ layer: 'request', error: 'addressedTo must identify a seated guest in speak mode' }, 400);
  }
  if (typeof purpose !== 'string' || purpose.length > 500 || typeof scenePrompt !== 'string' || scenePrompt.length > 500) {
    return c.json({ layer: 'request', error: 'purpose and scene prompt must be at most 500 characters each' }, 400);
  }
  if (mode === 'listen' && guestIds.length < 2) {
    return c.json({ layer: 'request', error: 'listening requires at least two guests' }, 400);
  }
  const messages = parseMessages(body.messages, true, mode === 'listen');
  if (typeof messages === 'string') return c.json({ layer: 'request', error: messages }, 400);

  const lang: Lang = body.lang === 'en' ? 'en' : 'zh';
  const sessionId = typeof body.sessionId === 'string' && body.sessionId.length <= 64 ? body.sessionId : null;
  // Room Two sends 'table': there is no city row, but the round still needs a place name.
  let place: string;
  if (c.req.param('id') === 'table') {
    place = lang === 'zh' ? '一张桌子' : 'a table';
  } else {
    const city = db.prepare('SELECT name_zh, name_en FROM city WHERE id = ?').get(c.req.param('id')) as
      { name_zh: string; name_en: string } | undefined;
    if (!city) return c.json({ layer: 'request', error: 'no such city' }, 404);
    place = lang === 'zh' ? city.name_zh : city.name_en;
  }
  const people = new Map((db.prepare('SELECT * FROM person').all() as PersonRow[]).map((p) => [p.id, p]));
  const guests = guestIds.map((id) => people.get(id));
  if (guests.some((p) => !p) || messages.some((m) => m.personId !== undefined && !people.has(m.personId))) {
    return c.json({ layer: 'request', error: 'no such guest' }, 400);
  }

  const cast = guests.filter((p): p is PersonRow => p !== undefined);
  let profiles: { person: PersonRow; persona: Persona }[];
  try {
    profiles = cast.map((person) => ({ person, persona: loadPersona(person.name_zh, person.id, lang) }));
  } catch (e) {
    if (e instanceof PersonaError) return c.json({ layer: 'text', error: e.message }, 500);
    throw e;
  }

  // Room Two puts a book on the table. It can be anyone's book, not only a
  // guest's: the table reads what the reader brought.
  let book: BookRef | undefined;
  let work: WorkRow | undefined;
  let from = 0;
  let total = 0;
  const workId = body.workId ?? (c.req.param('id') === 'table' ? mentionedTitle(messages) : undefined);
  if (workId != null) {
    if (typeof workId !== 'string') return c.json({ layer: 'request', error: 'workId must be a string' }, 400);
    work = db.prepare('SELECT * FROM work WHERE id = ?').get(workId) as WorkRow | undefined;
    if (!work) return c.json({ layer: 'request', error: 'no such work' }, 400);
    from = pageFrom(body.bookFrom);
    const selected = work;
    const visible = profiles.every(p => readableBy({ year: selected.year, authorId: selected.person_id }, p.person, p.persona));
    book = loadBook(work, people.get(work.person_id ?? ''), visible, from, messages);
    from = book.from;
    total = book.total;
  }

  let provider: ModelProvider;
  try {
    provider = getProvider();
  } catch (e) {
    if (e instanceof ProviderError) return c.json({ layer: 'generate', error: e.message }, 503);
    throw e;
  }
  if (provider.placeholder) return c.json({ kind: 'placeholder', replies: [] });

  const question = messages.at(-1)?.content ?? '';
  const tableSeats = profiles.map(({ person, persona }) => ({
    id: person.id, nameZh: person.name_zh, nameEn: person.name_en, cutoff: cutoffOf(person, persona),
  }));
  const addressedTo = tableRound
    ? directedTableSeat(tableSeats, question, typeof requestedTo === 'string' ? requestedTo : undefined)
    : (typeof requestedTo === 'string' ? requestedTo : undefined);
  const visibleMessages = tableRound ? tableTranscript(messages, tableSeats) : messages;
  const excerpt = portraitTableExcerpt(tableRound && isPassageQuestion(question), book);
  const readingAttention = excerpt ? excerpt.text + ' ' + question : undefined;
  const tableAttention = tableRound ? (readingAttention ?? question) : undefined;
  if (excerpt && book) book = { ...book, refs: [excerpt.ref], passages: [excerpt.text] };
  const name = (p: PersonRow) => lang === 'zh' ? p.name_zh : p.name_en;
  const reader = lang === 'zh' ? '读者' : 'the reader';
  const transcript = visibleMessages.map((m) => ({
    speaker: m.personId === undefined ? reader : name(people.get(m.personId)!),
    text: m.content,
  }));
  const replies: CityReply[] = [];
  try {
    // A table round and a street exchange are the same shape: one call, a short
    // list of who actually answers. Making every guest reply in turn turned the
    // table into a panel and landed all of them at once; a table mostly hears
    // one voice, and a second only when someone has something real to add.
    // When the reader picked one person to speak to at the table, that one
    // answers alone: no JSON to decode, nobody else cutting in.
    const sceneMode: TableMode | undefined = tableRound && addressedTo ? undefined : mode ?? (tableRound ? 'speak' : undefined);
    if (tableRound && cast.length === 2 && !addressedTo) {
      // Compose separately: both can read the same excerpt and hear the actual
      // lead, but neither is given the other person's source notes.
      const seats = openTableOrder(tableSeats, visibleMessages).map(p => ({ id: p.id, name: lang === 'zh' ? p.nameZh : p.nameEn }));
      const signal = c.req.raw.signal;
      replies.push(...await takePortraitTurns([seats[0], seats[1]], async (guest, follow) => {
        const profile = profiles.find(p => p.person.id === guest.id)!;
        const context = follow ? [...transcript, follow] : transcript;
        const system = buildSystem(profile.person, { ...profile.persona, details: [] }, undefined, lang, {
          place, guests: cast.map(name), replyTo: follow?.speaker ?? reader,
        }, book) + '\n\n' + tableExchangeGuidance(tableSeats, lang, guest.id) + '\n\n' +
          portraitTurnDirection(guest, lang, (tableAttention ?? '') + ' ' + (follow?.text ?? ''), follow, cutoffOf(profile.person, profile.persona));
        let text = '';
        try {
          for await (const chunk of provider.stream({
            system, lang, signal,
            messages: [{ role: 'user', content: JSON.stringify({ purpose, scenePrompt, transcript: context, respondingTo: follow ?? null }) }],
          })) {
            text += chunk;
            if (text.length > MAX_CHARS) throw new Error('Reading reply exceeded the message limit.');
          }
        } catch (e) {
          signal.throwIfAborted();
          if (follow) return ''; // An unavailable follow-up should not erase the lead.
          throw e;
        }
        signal.throwIfAborted();
        return text;
      }));
    } else if (sceneMode) {
      const seatedIds = cast.map((p) => p.id);
      const memoryByGuest = tableRound ? undefined : Object.fromEntries(seatedIds.map((id) => [id, promptMemory(id, seatedIds)]));
      const tableContext = tableRound ? [
        tableExchangeGuidance(tableSeats, lang),
        lang === 'zh' ? '若出现第二条发言，to 必须是第一位发言的人，内容必须接到第一条实际说法；没有具体要接的地方就只写一条。'
          : 'An optional second reply must address the first speaker (to is the first speaker ID) and pick up a specific part of what they actually said. A single reply is enough.',
      ].join('\n') : '';
      const system = buildTableSystem(profiles, place, lang, sceneMode, book, addressedTo, memoryByGuest, tableAttention) +
        (tableContext ? '\n\n' + tableContext : '');
      const signal = c.req.raw.signal;
      const recent = transcript.map((m, i) => ({ ...m, who: visibleMessages[i].personId ?? 'reader' }));
      let output = '';
      for await (const text of provider.stream({
        system, lang, signal,
        messages: [{ role: 'user', content: JSON.stringify({ purpose, scenePrompt, transcript: recent }) }],
      })) {
        output += text;
        if (output.length > MAX_BODY) throw new Error('Scene reply exceeded the response limit.');
      }
      signal.throwIfAborted();
      const sceneReplies = decodeSceneReplies(output, cast, sceneMode);
      if (addressedTo && (sceneReplies[0].personId !== addressedTo || sceneReplies[0].replyTo !== null)) {
        throw new Error('The addressed guest did not reply to the reader first.');
      }
      replies.push(...(tableRound ? keepTableHandoff(sceneReplies) : sceneReplies));
    } else {
      const roster = cast.map(name);
      for (const [i, guest] of cast.entries()) {
        // A question can be directed to one guest while the others still hear it.
        if (addressedTo && guest.id !== addressedTo) continue;
        const previous = addressedTo ? undefined : cast[i - 1];
        const persona = profiles[i].persona;
        const note = tableRound ? [
          tableExchangeGuidance(tableSeats, lang, guest.id),
          portraitTableBoundary(lang),
          portraitSourceLens(guest.id, lang, tableAttention ?? '', cutoffOf(guest, persona)),
          oralInteractionCue(guest.id, lang, tableAttention ?? '', cutoffOf(guest, persona)),
        ].filter(Boolean).join('\n') : '';
        const system = buildSystem(guest, tableRound ? { ...persona, details: [] } : persona, undefined, lang, {
          place, guests: roster, replyTo: previous ? name(previous) : reader,
          table: tableRound, directed: Boolean(addressedTo),
        }, book, tableRound ? undefined : promptMemory(guest.id, cast.map((p) => p.id))) + (note ? '\n\n' + note : '');
        let text = '';
        const signal = c.req.raw.signal;
        for await (const chunk of provider.stream({
          system, lang, signal,
          messages: [{ role: 'user', content: JSON.stringify({ purpose, scenePrompt, transcript }) }],
        })) {
          text += chunk;
          if (text.length > MAX_CHARS) throw new Error('City reply exceeded the message limit.');
        }
        signal.throwIfAborted();
        text = text.trim();
        if (!text) throw new Error('City reply was empty.');
        replies.push({ personId: guest.id, replyTo: previous?.id ?? null, text });
        transcript.push({ speaker: name(guest), text });
      }
    }
  } catch (e) {
    if (e instanceof PersonaError) return c.json({ layer: 'text', error: e.message }, 500);
    if (!c.req.raw.signal.aborted) console.error('city round failed:', e);
    return c.json({ layer: 'generate', error: 'generation failed' }, 502);
  }

  // The whole table is judged in one call: every speaker gets his own verdict,
  // his own archive line and his own opinions, so the cross-views are spread
  // evenly instead of landing on whoever happened to talk longest. The reply the
  // reader sees reported at the top is still the longest one.
  let check: CheckResult | null = null;
  const written: { personId: string; text: string; turnId: string }[] = [];
  if (replies.length) {
    const longest = replies.reduce((a, b) => (b.text.length > a.text.length ? b : a));
    const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.content ?? '';
    if (sessionId) {
      try {
        ensureSession(
          sessionId, mode ? 'place' : 'table',
          c.req.param('id') === 'table' ? null : c.req.param('id'), cast.map((p) => p.id),
        );
        appendUserOnce(sessionId, lastUser);
        for (const r of replies) {
          const id = appendTurn(sessionId, 'assistant', r.text, {
            personId: r.personId, kind: 'extension', workId: work?.id, basisFrom: work ? from : undefined,
          });
          written.push({ personId: r.personId, text: r.text, turnId: id });
        }
        // A second-room sitting has a local replay, not a new entry in anyone's
        // biographical memory. Its stances are carried only by its transcript.
        if (!tableRound) {
          try {
            noteHeard(sessionId, written, cast.map((p) => p.id));
          } catch (e) {
            console.error('heard write failed:', e);
          }
        }
      } catch (e) {
        console.error('turn write failed:', e);
      }
      if (written.length && !tableRound) {
        try {
          const verdicts = await judgeRound({
            sessionId,
            lang,
            readerSaid: lastUser,
            people: written.map((w) => {
              const profile = profiles.find((p) => p.person.id === w.personId)!;
              return {
                personId: w.personId,
                personName: profile.person.name_zh,
                cutoff: cutoffOf(profile.person, profile.persona),
                unknown: profile.persona.unknown,
                never: profile.persona.never,
              };
            }),
            round: written.map((w) => ({
              personId: w.personId, name: name(people.get(w.personId)!), text: w.text,
            })),
            seated: cast.map((p) => ({ id: p.id, name: name(p) })),
            turnIds: written.map((w) => ({ personId: w.personId, turnId: w.turnId })),
          });
          check = verdicts.get(longest.personId) ?? [...verdicts.values()][0] ?? null;
        } catch (e) {
          console.error('round check failed:', e);
        }
      }
    }
  }

  const visibleFor = work ? cast.filter((p) => readableBy(
    { year: work.year, authorId: work.person_id }, p, profiles.find((x) => x.person.id === p.id)!.persona,
  )).map((p) => p.id) : [];

  return c.json({
    kind: 'extension',
    replies,
    check,
    basis: work && book
      ? basisOf(book, work, work.person_id ? people.get(work.person_id) : undefined, from, total, visibleFor)
      : null,
  });
});
