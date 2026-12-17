// One thread, three rooms. Who is here, which book we started from and where we
// are sitting are settings on the same conversation, so they live above the
// routes: a room hands the whole thread to the next one instead of starting over.

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { api, ApiError, type Basis, type CheckStatus, type CityMessage, type CityMode } from './api';
import type { Lang } from './i18n';
import { legacyRounds, roundOf } from './record';
import { play } from './audio';
import { roomRequestGate, applyToOriginRoom } from './roomRequest';

export type Turn = {
  role: 'user' | 'assistant';
  content: string;
  /** When it was said, and where — the person page reads both. */
  at?: number;
  where?: string;
  personId?: string;
  replyTo?: string | null;
  addressedTo?: string;
  // Every generated line is an extension (section 6); the placeholder is not
  // speech at all and must not be styled like it.
  kind?: 'extension' | 'placeholder';
  basis?: Basis | null;
  check?: CheckStatus;
  reason?: string;
};

export type RoomSession = {
  sid: string;          // the server-side session this thread belongs to
  /** Which room this evening belongs to: 'one', 'table', 'city:paris' … A
   *  conversation is one sitting in one room, not a thread three rooms share. */
  place: string;
  guestIds: string[];
  workId: string | null;
  cityId: string | null;
  hotspotId: string | null;
  openingId: 'postcard' | null;
  turns: Turn[];
  journal: Turn[][];
  threadStart: number;
  /** When this evening last grew a line — nothing else. Used to decide whether
   *  coming back to the same room means "still tonight" or "that was a while
   *  ago". */
  touchedAt: number;
  bookAt: number;      // which paragraph the table has reached
  bookTotal: number;   // how many paragraphs the book has
  /** Moves forward every time the thread grows. turns.length stops moving once
   *  the thread is trimmed at LIMIT, so anything that must tell "a new line was
   *  said" apart from "the same last line" reads this instead. */
  seq: number;
  /** The stamp at which the door last knocked, or someone last came in through
   *  it. The door stays quiet until the table has moved on a few lines. */
  doorAt: number;
};

export type SendOptions = {
  purpose?: string; scenePrompt?: string; cityId?: string; addressedTo?: string;
  // Room One goes to the streaming route; the other two go to the round route.
  room?: 'one' | 'table';
};
export type Notice = 'offline' | 'text' | 'generate' | 'request' | null;
export type KnockOutcome = 'entered' | 'offline' | 'failed' | 'busy' | 'aborted';

type Ctx = {
  session: RoomSession;
  saveFailed: boolean;
  sending: boolean;
  listening: boolean;
  live: string | null;   // text of the reply still arriving
  notice: Notice;
  patch: (next: Partial<RoomSession> | ((s: RoomSession) => Partial<RoomSession>)) => void;
  reset: () => void;
  /** Enter a room: if the stored evening belongs to another room, it is put
   *  away first, so a new window never opens on the last one's conversation. */
  begin: (place: string, bareSeats?: boolean) => void;
  /** Put this evening away and leave the room empty; you can sit down again. */
  close: () => void;
  send: (text: string, lang: Lang, opts?: SendOptions) => Promise<void>;
  listen: (lang: Lang, opts: SendOptions) => Promise<void>;
  retry: (lang: Lang, opts?: SendOptions) => Promise<void>;
  /** Open the table's door for someone: they come in with a first line that
   *  answers what the table was saying, seated in one move. Not a silent seat. */
  knock: (personId: string, lang: Lang, opts?: SendOptions) => Promise<KnockOutcome>;
};

const KEY = 'rooms:session';
const LIMIT = 40;
const SPEAK_GAP = 1500;
const newSid = () => (globalThis.crypto?.randomUUID?.() ?? `s-${Date.now()}-${Math.random().toString(16).slice(2)}`);
const EMPTY = (): RoomSession => ({
  sid: newSid(), place: 'one', touchedAt: 0, guestIds: [], workId: null, cityId: null, hotspotId: null, openingId: null,
  turns: [], journal: [], threadStart: 0, bookAt: 0, bookTotal: 0, seq: 0, doorAt: 0,
});

function readTurn(raw: unknown): Turn | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const { role, content, personId, replyTo, addressedTo, kind, basis, check, reason, at, where } = raw as Record<string, unknown>;
  if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string' || !content) return null;
  // A guest message without a speaker cannot be replayed to the city route.
  if (role === 'assistant' && typeof personId !== 'string') return null;
  const turn: Turn = { role, content };
  if (typeof at === 'number') turn.at = at;
  if (typeof where === 'string') turn.where = where;
  if (typeof personId === 'string') turn.personId = personId;
  if (typeof replyTo === 'string' || replyTo === null) turn.replyTo = replyTo;
  if (role === 'user' && typeof addressedTo === 'string') turn.addressedTo = addressedTo;
  if (kind === 'extension' || kind === 'placeholder') turn.kind = kind;
  if (basis && typeof basis === 'object') turn.basis = basis as Basis;
  if (check === 'kept' || check === 'dropped' || check === 'not_run') turn.check = check;
  if (typeof reason === 'string') turn.reason = reason;
  return turn;
}

function load(): RoomSession {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY();
    const v = JSON.parse(raw) as Partial<RoomSession>;
    const guestIds = Array.isArray(v.guestIds)
      ? v.guestIds.filter((id): id is string => typeof id === 'string').slice(0, 6)
      : [];
    const turns = Array.isArray(v.turns)
      ? v.turns.map(readTurn).filter((t): t is Turn => t !== null)
      : [];
    const journal = Array.isArray(v.journal)
      ? v.journal.filter(Array.isArray).map(round => round.map(readTurn).filter((t): t is Turn => !!t))
      : legacyRounds(turns);
    return {
      sid: typeof v.sid === 'string' && v.sid ? v.sid : newSid(),
      place: typeof v.place === 'string' && v.place ? v.place : 'one',
      touchedAt: typeof v.touchedAt === 'number' ? v.touchedAt : 0,
      guestIds,
      workId: typeof v.workId === 'string' ? v.workId : null,
      cityId: typeof v.cityId === 'string' ? v.cityId : null,
      hotspotId: typeof v.hotspotId === 'string' ? v.hotspotId : null,
      openingId: v.openingId === 'postcard' ? 'postcard' : null,
      turns: turns.slice(-LIMIT),
      journal,
      threadStart: typeof v.threadStart === 'number' ? Math.min(journal.length, Math.max(0, v.threadStart)) : 0,
      bookAt: typeof v.bookAt === 'number' && v.bookAt >= 0 ? v.bookAt : 0,
      bookTotal: typeof v.bookTotal === 'number' && v.bookTotal >= 0 ? v.bookTotal : 0,
      seq: typeof v.seq === 'number' && v.seq >= 0 ? v.seq : turns.length,
      doorAt: typeof v.doorAt === 'number' && v.doorAt >= 0 ? v.doorAt : 0,
    };
  } catch {
    return EMPTY();
  }
}

const SessionContext = createContext<Ctx | null>(null);

export function SessionProvider({ children, persistent = true }: { children: ReactNode; persistent?: boolean }) {
  const [session, setSession] = useState<RoomSession>(() => persistent ? load() : EMPTY());
  const [saveFailed, setSaveFailed] = useState(false);
  const [pending, setPending] = useState<'one' | CityMode | null>(null);
  const [live, setLive] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [requests] = useState(() => roomRequestGate<'one' | CityMode>(session.place));

  useEffect(() => {
    if (!persistent) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(session));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }, [persistent, session]);
  useEffect(() => () => requests.cancel(), []);

  // "Last touched" only moves when the evening grows a line, so a reload or a
  // look at the page does not make an old conversation look fresh.
  const lastCount = useRef(session.turns.length);
  useEffect(() => {
    if (session.turns.length === lastCount.current) return;
    lastCount.current = session.turns.length;
    setSession((s) => ({ ...s, touchedAt: Date.now() }));
  }, [session.turns.length]);

  function patch(next: Partial<RoomSession> | ((s: RoomSession) => Partial<RoomSession>)) {
    setSession(s => {
      const update = typeof next === 'function' ? next(s) : next;
      // Starting at a new table closes the previous thread without erasing it.
      return { ...s, ...update, threadStart: update.turns?.length === 0 ? s.journal.length : s.threadStart };
    });
  }

  function reset() {
    requests.cancel();
    setPending(null);
    setLive(null);
    // A cleared thread is a new conversation on the server too: the living layer
    // should not be told this session produced the old lines again.
    setSession((s) => ({
      ...s, sid: newSid(), workId: null, hotspotId: null, openingId: null,
      journal: s.journal.slice(0, s.threadStart), turns: [], bookAt: 0, bookTotal: 0,
      doorAt: 0,
    }));
    setNotice(null);
  }

  // One evening belongs to one room. Walking into another room puts the last
  // one away — its rounds are kept in the journal — instead of handing its
  // conversation to a window where it never happened. Coming back to the same
  // room on the same day finds the evening still on the table.
  function putAway(s: RoomSession, place: string, bareSeats = false): RoomSession {
    const seats = bareSeats ? { guestIds: [] } : {};
    if (!s.turns.length) return { ...s, ...seats, place };
    // Completed replies were written into the journal on delivery. Only
    // reconstruct a thread that has no journal entries (e.g. a postcard).
    const kept = s.journal.length === s.threadStart ? legacyRounds(s.turns) : [];
    return {
      ...s,
      ...seats,
      place,
      sid: newSid(),
      turns: [],
      doorAt: 0,
      journal: [...s.journal, ...kept],
      threadStart: s.journal.length + kept.length,
      hotspotId: null,
      openingId: null,
    };
  }

  // A street seats its own evening: walking in from a person's room or from the
  // table does not bring the company along, it asks the street who is here.
  function begin(place: string, bareSeats = false) {
    if (!requests.changeRoom(place)) return;
    setPending(null);
    setLive(null);
    setNotice(null);
    setSession((s) => (s.place === place ? s : putAway(s, place, bareSeats)));
  }

  function close() {
    requests.cancel();
    setPending(null);
    setLive(null);
    setSession((s) => putAway(s, s.place));
  }

  const noticeFor = (e: unknown): Notice => {
    if (e instanceof ApiError) return e.layer === 'request' ? 'request' : e.layer === 'text' ? 'text' : 'generate';
    return 'generate';
  };

  // Room One: one person, streamed. The line appears while it is being written,
  // and the verdict of the check lands on the finished turn.
  async function deliverOne(history: Turn[], lang: Lang, personId: string) {
    const origin = {place: session.place, sid: session.sid};
    const controller = requests.start('one');
    setPending('one');
    setLive(null);
    setNotice(null);
    const messages = history.map((t) => ({ role: t.role, content: t.content }));
    try {
      const reply = await api.sendTurn(
        personId,
        messages,
        // A one-to-one preview must also opt out of the server's journal.
        { workId: session.workId, bookFrom: session.bookAt, lang, sessionId: persistent ? session.sid : undefined },
        controller.signal,
        (text) => { if (requests.owns(controller)) setLive(text); },
      );
      if (!requests.owns(controller)) return;
      if (reply.kind === 'placeholder') {
        setNotice('offline');
        return;
      }
      setSession((s) => applyToOriginRoom(s, origin, (s) => {
        const answer: Turn = {
          role: 'assistant' as const,
          content: reply.text,
          personId,
          kind: reply.kind,
          basis: reply.basis,
          check: reply.check,
          reason: reply.reason,
          at: Date.now(),
          where: 'one',
        };
        return {
          ...s,
          journal: [...s.journal, roundOf(history.at(-1), [answer])],
          turns: [...s.turns, answer].slice(-LIMIT),
          seq: s.seq + 1,
        };
      }));
    } catch (e) {
      if (requests.owns(controller)) setNotice(noticeFor(e));
    } finally {
      if (requests.finish(controller)) {
        setLive(null);
        setPending(null);
      }
    }
  }

  // Both other rooms use the same round: the server knows how to carry a named
  // speaker through a transcript, so a thread can move between people and places intact.
  async function deliver(history: Turn[], lang: Lang, mode: CityMode, opts?: SendOptions) {
    const guests = session.guestIds;
    const messages: CityMessage[] = history.map((t) => t.role === 'user'
      ? { role: 'user', content: t.content }
      : { role: 'assistant', content: t.content, personId: t.personId ?? '', replyTo: t.replyTo });
    const place = opts?.cityId ?? session.cityId ?? 'table';
    const origin = {place: session.place, sid: session.sid};
    const controller = requests.start(mode);
    setPending(mode);
    setNotice(null);
    try {
      const reply = await api.sendCityRound(place, messages, {
        guestIds: guests,
        purpose: opts?.purpose?.slice(0, 500) ?? '',
        scenePrompt: opts?.scenePrompt?.slice(0, 500) ?? '',
        lang,
        sessionId: session.sid,
        ...(place === 'table' ? { workId: session.workId, bookFrom: session.bookAt } : {}),
        ...(opts?.cityId ? { mode } : {}),
        addressedTo: mode === 'speak' ? history.at(-1)?.addressedTo : undefined,
      }, controller.signal);
      if (!requests.owns(controller)) return;
      if (reply.kind === 'placeholder' || reply.replies.length === 0) {
        setNotice('offline');
        return;
      }
      // People at a table do not answer in chorus. The server sends back only
      // whoever actually speaks this round — usually one voice, sometimes two.
      // When there are two, the second one lands a beat later, as if they waited
      // for the first to finish instead of talking over them.
      const longest = Math.max(...reply.replies.map((x) => x.text.length));
      const answers: Turn[] = reply.replies.map((r) => ({
        role: 'assistant' as const,
        content: r.text,
        personId: r.personId,
        replyTo: r.replyTo,
        at: 0,
        where: opts?.cityId ? `city:${opts.cityId}` : 'table',
        kind: reply.kind as 'extension' | 'placeholder',
        basis: reply.basis ?? null,
        // The check judges one candidate a round; it belongs to the longest
        // reply, which is the one the reader sees as the round's centre.
        ...(reply.check && r.text.length === longest
          ? { check: reply.check.status, reason: reply.check.reason }
          : {}),
      }));
      const question = mode === 'speak' ? history.at(-1) : undefined;
      for (const [i, answer] of answers.entries()) {
        if (i > 0) {
          await new Promise((resolve) => setTimeout(resolve, SPEAK_GAP));
          if (!requests.owns(controller)) return;
        }
        const spoken = { ...answer, at: Date.now() };
        setSession((s) => applyToOriginRoom(s, origin, (s) => {
          // One round, filled in line by line, so the notebook and the thread
          // never disagree about who was heard.
          const journal = i === 0
            ? [...s.journal, roundOf(question, [spoken])]
            : [...s.journal.slice(0, -1), [...(s.journal.at(-1) ?? []), spoken]];
          return { ...s, journal, turns: [...s.turns, spoken].slice(-LIMIT), seq: s.seq + 1 };
        }));
      }
    } catch (e) {
      if (requests.owns(controller)) setNotice(noticeFor(e));
    } finally {
      if (requests.finish(controller)) setPending(null);
    }
  }

  async function send(text: string, lang: Lang, opts?: SendOptions) {
    const content = text.trim();
    if (!content || session.guestIds.length === 0) return;
    play('tick');
    if (requests.current) {
      if (requests.current.mode !== 'listen' || !opts?.cityId) return;
      requests.cancel();
    }
    const turn: Turn = {
      role: 'user',
      content,
      at: Date.now(),
      where: opts?.cityId ? `city:${opts.cityId}` : opts?.room === 'one' ? 'one' : 'table',
    };
    if ((opts?.cityId || opts?.room === 'table') && opts.addressedTo) turn.addressedTo = opts.addressedTo;
    const history = [...session.turns, turn].slice(-LIMIT);
    setSession((s) => ({ ...s, turns: history, seq: s.seq + 1 }));
    if (opts?.room === 'one') {
      await deliverOne(history, lang, session.guestIds[0]);
      return;
    }
    await deliver(history, lang, 'speak', opts);
  }

  async function listen(lang: Lang, opts: SendOptions) {
    if (requests.current || session.guestIds.length < 2 || !opts.cityId) return;
    await deliver(session.turns, lang, 'listen', opts);
  }

  // The door: someone outside comes in with an answer, not with a chair. The
  // table's transcript goes to the server exactly as it stands, the newcomer's
  // first line comes back, and both the seat and the line land together.
  async function knock(personId: string, lang: Lang, opts?: SendOptions): Promise<KnockOutcome> {
    if (requests.current) return 'busy';
    if (session.guestIds.includes(personId) || session.guestIds.length >= 6) return 'busy';
    const origin = { place: session.place, sid: session.sid };
    const messages: CityMessage[] = session.turns.map((t) => t.role === 'user'
      ? { role: 'user', content: t.content }
      : { role: 'assistant', content: t.content, personId: t.personId ?? '', replyTo: t.replyTo });
    const controller = requests.start('speak');
    setPending('speak');
    setNotice(null);
    try {
      const reply = await api.knockDoor(messages, {
        guestIds: session.guestIds,
        personId,
        purpose: opts?.purpose?.slice(0, 500) ?? '',
        scenePrompt: opts?.scenePrompt?.slice(0, 500) ?? '',
        lang,
        sessionId: session.sid,
        workId: session.workId,
        bookFrom: session.bookAt,
      }, controller.signal);
      if (!requests.owns(controller)) return 'aborted';
      if (reply.kind === 'placeholder' || !reply.reply) {
        setNotice('offline');
        return 'offline';
      }
      const spoken: Turn = {
        role: 'assistant',
        content: reply.reply.text,
        personId,
        replyTo: reply.reply.replyTo ?? null,
        at: Date.now(),
        where: 'table',
        kind: 'extension',
        ...(reply.check ? { check: reply.check.status, reason: reply.check.reason } : {}),
      };
      setSession((s) => applyToOriginRoom(s, origin, (s) => {
        if (s.guestIds.includes(personId)) return s;
        return {
          ...s,
          guestIds: [...s.guestIds, personId].slice(0, 6),
          journal: [...s.journal, roundOf(undefined, [spoken])],
          turns: [...s.turns, spoken].slice(-LIMIT),
          seq: s.seq + 1,
          doorAt: s.seq + 1,
        };
      }));
      return 'entered';
    } catch (e) {
      if (requests.owns(controller)) setNotice(noticeFor(e));
      return 'failed';
    } finally {
      if (requests.finish(controller)) setPending(null);
    }
  }

  async function retry(lang: Lang, opts?: SendOptions) {
    if (requests.current || session.guestIds.length === 0) return;
    const last = session.turns[session.turns.length - 1];
    if (!last || last.role !== 'user') return;
    if (opts?.room === 'one') {
      await deliverOne(session.turns, lang, session.guestIds[0]);
      return;
    }
    await deliver(session.turns, lang, 'speak', opts);
  }

  return (
    <SessionContext.Provider value={{
      session, saveFailed, sending: pending !== null, listening: pending === 'listen', live, notice,
      patch, reset, begin, close, send, listen, retry, knock,
    }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const v = useContext(SessionContext);
  if (!v) throw new Error('useSession outside SessionProvider');
  return v;
}
