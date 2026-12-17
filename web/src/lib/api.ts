import type { Lang } from './i18n';

export type CardKind = 'said' | 'wrote';

export type PersonCard = {
  lang: string;
  native: string | null;
  zh: string;
  en: string;
  sourceZh: string;
  sourceEn: string;
  kind: CardKind;
};

export type Person = {
  id: string;
  nameZh: string;
  nameEn: string;
  born: number;
  died: number | null;
  country: string;
  kind: 'philosopher' | 'writer';
  batch: number;
  card: PersonCard | null;
};

export type Work = {
  id: string;
  // A book the reader brought has no author and no year: it belongs to nobody
  // at the table, so nobody there has read it.
  personId: string | null;
  titleZh: string;
  titleEn: string;
  year: number | null;
  source?: 'seed' | 'upload';
  // Printed on the cover when the author is not one of the guests.
  authorZh?: string;
  authorEn?: string;
  // Whether any of the book's text has been uploaded: a cover with no passages
  // can still be put on the table, but the table is only guessing at it.
  isExcerpt?: boolean; hasText?: boolean;
};

export type City = {
  id: string;
  nameZh: string;
  nameEn: string;
  country: string;
  personId: string;
};

// Where a generated line came from (section 6): the window of the book the
// table was actually reading, and who around the table could read it.
export type Basis = {
  workId: string;
  titleZh: string;
  titleEn: string;
  authorZh: string;
  authorEn: string;
  authorId?: string | null;
  year: number | null;
  from: number;
  total: number;
  refs?: number[];
  visibleFor: string[];
};

export type CheckStatus = 'kept' | 'dropped' | 'not_run';

export type PersonProfile = Person & {
  cutoff: number | null;
  unknown: string;
  never: string;
  voice: string;
  works: { isExcerpt?: boolean; hasText?: boolean; id: string; titleZh: string; titleEn: string; year: number }[];
};

export type MemoryEntry = {
  id: string; content: string; version: number; status: string; reason: string | null; createdAt: string;
};
export type NamedEntry = { id: string; content: string; at: string; who: string | null; whoId: string | null };
export type MemoryView = {
  entries: MemoryEntry[]; dropped: MemoryEntry[]; versions: number; latest: number;
  heard: NamedEntry[]; views: NamedEntry[]; seenBy: NamedEntry[];
};

// The layer that failed, so the room can say which one (section 5.4) instead of
// one generic "something went wrong".
export type Layer = 'text' | 'generate' | 'request' | 'check';
export class ApiError extends Error {
  layer: Layer;
  constructor(layer: Layer, message: string) {
    super(message);
    this.layer = layer;
  }
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new ApiError('request', `${path} -> ${res.status}`);
  return res.json() as Promise<T>;
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null) as (T & { layer?: Layer; error?: string }) | null;
  if (!res.ok || !data) throw new ApiError(data?.layer ?? 'request', data?.error ?? `${path} -> ${res.status}`);
  return data;
}

async function remove<T>(path: string): Promise<T> {
  const res = await fetch(path, { method: 'DELETE' });
  const data = await res.json().catch(() => null) as (T & { layer?: Layer; error?: string }) | null;
  if (!res.ok || !data) throw new ApiError(data?.layer ?? 'request', data?.error ?? `${path} -> ${res.status}`);
  return data;
}

export type ChatMessage = { role: 'user' | 'assistant'; content: string };
export type CityReply = { personId: string; replyTo?: string | null; text: string };
export type CityMessage = { role: 'user'; content: string } | ({ role: 'assistant'; content: string } & Omit<CityReply, 'text'>);
export type TurnKind = 'extension' | 'placeholder';
export type CityMode = 'speak' | 'listen';

export type TurnResult = {
  kind: TurnKind;
  text: string;
  basis: Basis | null;
  check: CheckStatus;
  reason: string;
};

export type CityRound = {
  guestIds: string[]; purpose: string; scenePrompt: string; lang: Lang;
  mode?: CityMode; workId?: string | null; bookFrom?: number; sessionId?: string; addressedTo?: string;
};
export type CityRoundReply = {
  kind: TurnKind | 'placeholder';
  replies: CityReply[];
  basis?: Basis | null;
  check?: { status: CheckStatus; reason: string } | null;
};

// Someone outside the table has just come in. One voice, and it answers what
// the table was saying before the door opened.
export type DoorRound = {
  guestIds: string[]; personId: string; purpose: string; scenePrompt: string; lang: Lang;
  workId: string | null; bookFrom?: number; sessionId?: string;
};
export type DoorReply = {
  kind: TurnKind | 'placeholder';
  reply: CityReply | null;
  check?: { status: CheckStatus; reason: string } | null;
};

// Match the turn route's history and request-size limits, keeping the latest message.
function turnBody(history: ChatMessage[], context: object): string {
  const messages = history.slice(-40);
  const encoder = new TextEncoder();
  let body = JSON.stringify({ messages, ...context });
  while (messages.length > 1 && encoder.encode(body).byteLength > 64 * 1024) {
    messages.shift();
    body = JSON.stringify({ messages, ...context });
  }
  return body;
}

type TurnContext = { workId: string | null; bookFrom?: number; lang: Lang; sessionId?: string };

// Room One streams. The text appears while the person is still writing; the
// verdict of the checking call arrives after the last line, as its own event.
async function sendTurn(
  personId: string, history: ChatMessage[], ctx: TurnContext, signal: AbortSignal,
  onDelta?: (text: string) => void,
): Promise<TurnResult> {
  const response = await fetch(`/api/people/${encodeURIComponent(personId)}/turns`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: turnBody(history, ctx),
    signal,
  });
  if (!response.ok) {
    const data = await response.json().catch(() => null) as { layer?: Layer; error?: string } | null;
    throw new ApiError(data?.layer ?? 'generate', data?.error ?? 'Unable to start the turn.');
  }
  if (!response.body) throw new ApiError('generate', 'The turn has no body.');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let pending = '';
  let kind: TurnKind = 'extension';
  let text = '';
  let basis: Basis | null = null;
  let check: CheckStatus = 'not_run';
  let reason = '';
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) throw new ApiError('generate', 'The response ended before the turn completed.');
      pending += decoder.decode(chunk.value, { stream: true });
      let boundary: RegExpExecArray | null;
      while ((boundary = /\r?\n\r?\n/.exec(pending))) {
        const frame = pending.slice(0, boundary.index);
        pending = pending.slice(boundary.index + boundary[0].length);
        const lines = frame.split(/\r?\n/);
        const event = lines.find((line) => line.startsWith('event: '))?.slice(7);
        const data = lines.find((line) => line.startsWith('data: '))?.slice(6);
        if (event === 'error') {
          const err = data ? JSON.parse(data) as { layer?: Layer } : null;
          throw new ApiError(err?.layer ?? 'generate', 'Unable to complete the turn.');
        }
        if (event === 'done') return { kind, text, basis, check, reason };
        if (event === 'meta' && data) {
          const meta = JSON.parse(data) as { kind: TurnKind; basis: Basis | null };
          kind = meta.kind;
          basis = meta.basis ?? null;
        }
        if (event === 'check' && data) {
          const verdict = JSON.parse(data) as { status: CheckStatus; reason: string };
          check = verdict.status;
          reason = verdict.reason;
        }
        if (event === 'delta' && data) {
          const piece = (JSON.parse(data) as { text: string }).text;
          text += piece;
          onDelta?.(text);
        }
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}

async function sendCityRound(cityId: string, history: CityMessage[], round: CityRound, signal: AbortSignal): Promise<CityRoundReply> {
  const response = await fetch(`/api/cities/${encodeURIComponent(cityId)}/turns`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: turnBody(history, round),
    signal,
  });
  const data = await response.json().catch(() => null) as (CityRoundReply & { layer?: Layer; error?: string }) | null;
  if (!response.ok || !data) throw new ApiError(data?.layer ?? 'generate', data?.error ?? 'Unable to complete the city round.');
  return data;
}

async function knockDoor(history: CityMessage[], round: DoorRound, signal: AbortSignal): Promise<DoorReply> {
  const response = await fetch('/api/table/door', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: turnBody(history, round),
    signal,
  });
  const data = await response.json().catch(() => null) as (DoorReply & { layer?: Layer; error?: string }) | null;
  if (!response.ok || !data) throw new ApiError(data?.layer ?? 'generate', data?.error ?? 'The door did not open.');
  return data;
}

// Three sketches read off a transcript: what he was like, what you were like,
// and how the others at the table saw him.
export type Impression = {
  kind: 'ok' | 'placeholder' | 'none';
  himTitle?: string; him?: string;
  youTitle?: string; you?: string;
  othersTitle?: string; others?: string;
  // The two quoted lines, rendered in the edition's language.
  quotes?: string[];
};

// What was said. Sessions are written down as they happen; until now nothing in
// the interface read them back.
export type SessionSummary = {
  id: string; kind: string; cityId: string | null; personIds: string[];
  createdAt: string; turns: number; opening: string;
};

export type SessionTurn = {
  id: string; idx: number; role: 'user' | 'assistant' | string;
  personId: string | null; text: string; kind: string | null;
  workId: string | null; createdAt: string;
};

export type SessionRecord = Omit<SessionSummary, 'turns' | 'opening'> & { turns: SessionTurn[] };

export type SearchHit = {
  sessionId: string; idx: number; role: string; personId: string | null;
  speakerZh: string; speakerEn: string;
  text: string; createdAt: string; kind: string; personIds: string[];
};

export type SearchResults = {
  q: string;
  people: Pick<Person, 'id' | 'nameZh' | 'nameEn' | 'born' | 'died' | 'country'>[];
  works: Pick<Work, 'id' | 'titleZh' | 'titleEn' | 'personId' | 'year' | 'source' | 'authorZh' | 'authorEn'>[];
  cities: City[];
  lines: SearchHit[];
};

export const api = {
  health: () => get<{ publicDemo: boolean; localChatConfigured?: boolean }>('/api/health'),
  people: (maxBatch = 2) => get<Person[]>(`/api/people?maxBatch=${maxBatch}`),
  works: (personId: string) => get<Work[]>(`/api/people/${encodeURIComponent(personId)}/works`),
  allWorks: () => get<Work[]>('/api/works'),
  work: (workId: string) => get<Work>(`/api/works/${encodeURIComponent(workId)}`),
  // A book the reader puts on the table. No author, no year — on purpose.
  uploadWork: (input: { title: string; text: string }) => post<{ id: string; title: string; passages: number }>('/api/uploads', input),
  // Taking your own book back off the shelf. Seeded titles refuse this: they are
  // facts about a person, not things the reader owns.
  removeUpload: (workId: string) => remove<{ ok: true; id: string }>(`/api/uploads/${encodeURIComponent(workId)}`),
  profile: (personId: string) => get<PersonProfile>(`/api/people/${encodeURIComponent(personId)}/profile`),
  memory: (personId: string) => get<MemoryView>(`/api/people/${encodeURIComponent(personId)}/memory`),
  rollback: (personId: string, version: number) =>
    post<{ ok: true } & MemoryView>(`/api/people/${encodeURIComponent(personId)}/memory/rollback`, { version }),
  bookText: (id: string) => get<{ id: string; isExcerpt: boolean; passages: string[] }>(`/api/works/${encodeURIComponent(id)}/text`),
  excerpts: (workId: string, from = 0) =>
    get<{ workId: string; passages: string[]; from?: number; total?: number; truncated: boolean }>(
      `/api/works/${encodeURIComponent(workId)}/excerpts?from=${Math.max(0, Math.floor(from))}`),
  impression: (input: { lang: string; speaker: string; turns: { speaker: string; text: string }[]; quotes?: string[] }) =>
    post<Impression>('/api/impression', input),
  sessions: (personId = '') =>
    get<SessionSummary[]>(`/api/sessions?limit=100${personId ? `&personId=${encodeURIComponent(personId)}` : ''}`),
  session: (id: string) => get<SessionRecord>(`/api/sessions/${encodeURIComponent(id)}`),
  search: (q: string) => get<SearchResults>(`/api/search?q=${encodeURIComponent(q)}`),
  cities: () => get<City[]>('/api/cities'),
  sendTurn,
  sendCityRound,
  knockDoor,
};
