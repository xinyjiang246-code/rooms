import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { db, publicDemo } from './db.ts';
import { chat } from './chat/route.ts';
import { loadPersona, PersonaError } from './chat/persona.ts';
import { getProvider, ProviderError } from './chat/model.ts';
import { readMemory, rollback } from './chat/living.ts';
import type { CardKind } from './cards.ts';
import { allPassages, countPassages, hasExcerpts, isExcerpt, readAt, removeExcerpts, writeExcerpts } from './books.ts';

const app = new Hono();
app.use('/api/*', async (c, next) => {
  c.header('Cache-Control', 'no-store');
  // The demo can read its seeded catalog, but it cannot run a live turn,
  // write memory, or accept uploads, even if a model key is present.
  if (publicDemo && c.req.method !== 'GET' && c.req.method !== 'HEAD') {
    return c.json({ layer: 'request', error: 'Public Rooms preview is read-only.' }, 403);
  }
  await next();
});
app.route('/api', chat);

type PersonRow = {
  id: string; name_zh: string; name_en: string; born: number; died: number | null;
  country: string; kind: string; batch: number;
};
type CityRow = {
  id: string; name_zh: string; name_en: string; country: string; person_id: string;
};
type CardRow = {
  person_id: string; lang: string; native: string | null; zh: string; en: string;
  source_zh: string; source_en: string; kind: CardKind;
};

const person = (r: PersonRow) => ({
  id: r.id, nameZh: r.name_zh, nameEn: r.name_en, born: r.born, died: r.died,
  country: r.country, kind: r.kind, batch: r.batch,
});

const card = (r: CardRow) => ({
  lang: r.lang, native: r.native, zh: r.zh, en: r.en,
  sourceZh: r.source_zh, sourceEn: r.source_en, kind: r.kind,
});

const cardsFor = () => new Map(
  (db.prepare('SELECT * FROM person_card').all() as CardRow[]).map((r) => [r.person_id, r]),
);

app.get('/api/health', (c) => {
  const n = (db.prepare('SELECT COUNT(*) AS n FROM person').get() as { n: number }).n;
  let localChatConfigured = false;
  if (!publicDemo) {
    // A configuration hint, not a connectivity check or credential exposure.
    try { localChatConfigured = !getProvider().placeholder; } catch { /* misconfigured */ }
  }
  return c.json({ ok: true, people: n, publicDemo, localChatConfigured, time: new Date().toISOString() });
});

// ?maxBatch=1 returns philosophers plus the first batch of writers.
app.get('/api/people', (c) => {
  const raw = Number(c.req.query('maxBatch') ?? 2);
  const maxBatch = Number.isInteger(raw) ? raw : 2;
  const rows = db
    .prepare('SELECT * FROM person WHERE batch <= ? ORDER BY batch, born')
    .all(maxBatch) as PersonRow[];
  const cards = cardsFor();
  return c.json(rows.map((r) => {
    const found = cards.get(r.id);
    return { ...person(r), card: found ? card(found) : null };
  }));
});

app.get('/api/people/:id', (c) => {
  const row = db.prepare('SELECT * FROM person WHERE id = ?').get(c.req.param('id')) as
    | PersonRow
    | undefined;
  if (!row) return c.json({ error: 'not found' }, 404);
  const found = cardsFor().get(row.id);
  return c.json({ ...person(row), card: found ? card(found) : null });
});

app.get('/api/people/:id/works', (c) => {
  const id = c.req.param('id');
  if (!db.prepare('SELECT 1 FROM person WHERE id = ?').get(id)) return c.json({ error: 'not found' }, 404);
  const rows = db.prepare('SELECT * FROM work WHERE person_id = ? ORDER BY year, rowid').all(id) as WorkRecord[];
  return c.json(rows.map(work));
});

type WorkRecord = {
  id: string; person_id: string | null; title_zh: string; title_en: string;
  year: number | null; source: 'seed' | 'upload';
  author_zh: string | null; author_en: string | null;
};
const work = (r: WorkRecord) => ({
  id: r.id, personId: r.person_id, titleZh: r.title_zh, titleEn: r.title_en, year: r.year,
  source: r.source, authorZh: r.author_zh ?? '', authorEn: r.author_en ?? '',
  hasText: hasExcerpts(r.id), isExcerpt: isExcerpt(r.id),
});

// Every work on the shelf. A table can read anyone's book, not only a guest's:
// the reader brings the book, the table reads it.
app.get('/api/works', (c) => {
  const rows = db.prepare('SELECT * FROM work ORDER BY rowid').all() as WorkRecord[];
  return c.json(rows.map(work));
});

// One work, for the table: the book on the table must be describable even when
// the shelf list it came from is stale (a book uploaded a moment ago).
app.get('/api/works/:id', (c) => {
  const row = db.prepare('SELECT * FROM work WHERE id = ?').get(c.req.param('id')) as WorkRecord | undefined;
  return row ? c.json(work(row)) : c.json({ error: 'not found' }, 404);
});

// The person page (section 3 of 对话间-方案.md): the frozen layer — what he wrote,
// when he stopped reading, what he does not know and would never say — and the
// living layer, which is public on purpose so drift can be seen.
app.get('/api/people/:id/profile', (c) => {
  const id = c.req.param('id');
  const row = db.prepare('SELECT * FROM person WHERE id = ?').get(id) as PersonRow | undefined;
  if (!row) return c.json({ error: 'not found' }, 404);
  let persona;
  try {
    persona = loadPersona(row.name_zh, row.id, 'zh');
  } catch (e) {
    if (e instanceof PersonaError) return c.json({ layer: 'text', error: e.message }, 500);
    throw e;
  }
  const works = db.prepare('SELECT * FROM work WHERE person_id = ? ORDER BY year').all(id) as {
    id: string; title_zh: string; title_en: string; year: number;
  }[];
  return c.json({
    ...person(row),
    cutoff: persona.cutoff ?? row.died,
    unknown: persona.unknown,
    never: persona.never,
    voice: persona.voice,
    works: works.map((w) => ({ id: w.id, hasText: hasExcerpts(w.id), isExcerpt: isExcerpt(w.id), titleZh: w.title_zh, titleEn: w.title_en, year: w.year })),
  });
});

app.get('/api/people/:id/memory', (c) => {
  const id = c.req.param('id');
  if (!db.prepare('SELECT 1 FROM person WHERE id = ?').get(id)) return c.json({ error: 'not found' }, 404);
  return c.json(readMemory(id));
});

// The person page's record of an evening. Two or three short portraits written
// from the transcript the reader brings with them — nothing is filed: the page
// keeps its own copy, so one reader's evenings never land in another's page.
app.post('/api/impression', async (c) => {
  const body = await c.req.json().catch(() => null) as
    | { lang?: 'zh' | 'en'; speaker?: string; turns?: { speaker: string; text: string }[]; quotes?: unknown }
    | null;
  const turns = body?.turns;
  if (!Array.isArray(turns) || turns.length < 2) return c.json({ kind: 'none' });
  const lang = body?.lang === 'en' ? 'en' : 'zh';
  const speaker = (body?.speaker ?? '').slice(0, 40);
  // The spread quotes two real turns under the sketches. They travel with the
  // request so the English edition can quote them in English instead of dropping
  // a Chinese sentence onto an English page.
  const quotes = Array.isArray(body?.quotes)
    ? body.quotes.filter((q): q is string => typeof q === 'string').slice(0, 2).map(q => q.slice(0, 200))
    : [];

  let provider;
  try {
    provider = getProvider();
  } catch (e) {
    if (e instanceof ProviderError) return c.json({ layer: 'request', error: e.message }, 500);
    throw e;
  }
  if (provider.placeholder) return c.json({ kind: 'placeholder' });

  const transcript = turns
    .slice(-26)
    .map((t) => `${String(t.speaker).slice(0, 24)}：${String(t.text).slice(0, 400)}`)
    .join('\n');

  const system = lang === 'zh'
    ? `你是编辑。读一段真实发生过的对话，只看人怎么说话，不看他们说的对不对。写三段速写：一是“他”（对话里那位${speaker}）是什么样的人；二是读者（一律称“你”）是什么样的人；三是同席的其他人怎么看他，只写一句，不超过四十字，像页边批注。规则：只写能观察到的动作与措辞，不写评价性的形容词，不做心理分析，不给建议，不复述谈话主题；每段 50 到 90 字；每段配一个小标题，10 到 14 字，不用问号。只输出一个 JSON 对象，不要任何多余文字：{"himTitle":"","him":"","youTitle":"","you":"","othersTitle":"","others":""}。如果对话里没有第三方，后两个字段留空字符串。`
    : `OUTPUT LANGUAGE: English. Every field is written in English, even though the conversation is in Chinese; only a line you quote stays in its original language.
You are an editor. Read a real conversation and look only at how people speak, not at whether they are right. Write three short sketches: what this person (${speaker}) is like; what the reader (always “you”) is like; and how the other guests see him — that third one is a single sentence of at most thirty words, like a note in the margin. Rules: only observable actions and turns of phrase, no evaluative adjectives, no psychology, no advice, no summary of the topic; 50 to 90 words each; a 6 to 9 word title for each, in sentence case. Output only one JSON object and nothing else: {"himTitle":"","him":"","youTitle":"","you":"","othersTitle":"","others":""}. If there is no third party, leave the last two fields empty.
Remember: English output. Nothing in Chinese except a quoted line; names of people and places take their English forms (Königsberg, not 柯尼斯堡).`;

  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 45_000);
  // The transcript is Chinese most of the time, and the model will answer in the
  // language it read unless the request says otherwise; the instruction rides
  // along with the transcript so the edition, not the conversation, decides.
  const ask = lang === 'zh'
    ? transcript
    : `${transcript}\n\n— Write the three sketches in English. Quoted lines stay in the original language.`;

  // MiniMax drifts back into Chinese on a Chinese transcript often enough that a
  // one-shot instruction cannot be trusted; read the answer and ask again when
  // the edition was not honoured.
  const cjk = (s: string) => (s.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const mostlyChinese = (seen: { him: string; you: string; others?: string }) => {
    const text = [seen.him, seen.you, seen.others ?? ''].join('');
    return cjk(text) > text.length * 0.15;
  };
  const generate = async (sys: string, user: string) => {
    let text = '';
    for await (const chunk of provider.stream({
      system: sys,
      messages: [{ role: 'user', content: user }],
      lang,
      signal: ctl.signal,
      temperature: 0.3,
    })) text += chunk;
    return text;
  };

  // Translating a line is a copy job, not an editorial one: it runs beside the
  // sketches so the page does not wait twice.
  const quoted = lang === 'en' && quotes.some(Boolean)
    ? generate(
      'Translate each string in this JSON array into English, literally: same meaning, same register, nothing added or removed. Keep it to one sentence even if it runs long. Output only a JSON array of strings, same length and order.',
      JSON.stringify(quotes),
    ).catch(() => '')
    : Promise.resolve('');

  try {
    const [text, quoteText] = await Promise.all([generate(system, ask), quoted]);
    let seen = parseImpression(text, lang);
    const said = parseQuotes(quoteText, quotes.length);
    // Asking for the same answer again only repeats the Chinese; translating a
    // finished answer is the one step the model reliably takes.
    if (lang === 'en' && seen && mostlyChinese(seen)) {
      const translated = await generate(
        'Translate every value of this JSON object into English. Keep the keys unchanged. Translate text inside quotation marks as well — the quoted words the sketches mention are part of the sentence. Leave no Chinese in the values. Output only the JSON object.',
        JSON.stringify(seen),
      );
      seen = parseImpression(translated, lang) ?? seen;
    }
    if (!seen) return c.json({ layer: 'generate', error: 'unreadable' }, 502);
    // The quotes ride outside the sketch object so the retranslation above cannot
    // drop them on the floor.
    return c.json(lang === 'en' && said ? { kind: 'ok', ...seen, quotes: said } : { kind: 'ok', ...seen });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'model failed';
    return c.json({ layer: 'generate', error: message }, 502);
  } finally {
    clearTimeout(timer);
  }
});

function parseQuotes(text: string, want: number) {
  const from = text.indexOf('[');
  const to = text.lastIndexOf(']');
  if (from < 0 || to <= from) return null;
  try {
    const list = JSON.parse(text.slice(from, to + 1)) as unknown;
    if (!Array.isArray(list) || list.length !== want) return null;
    const out = list.map(v => (typeof v === 'string' ? v.trim() : ''));
    return out.every(Boolean) ? out : null;
  } catch {
    return null;
  }
}

function parseImpression(text: string, lang: 'zh' | 'en' = 'zh') {
  const from = text.indexOf('{');
  const to = text.lastIndexOf('}');
  if (from < 0 || to <= from) return null;
  // A Chinese sketch of 90 characters and an English one of 90 words are not the
  // same length, and cutting on a character count broke English mid-word ("that
  // h"), so the cap follows the edition and falls back to a word boundary.
  const cap = lang === 'en' ? 640 : 300;
  const clip = (v: string, limit: number) => {
    if (v.length <= limit) return v;
    const head = v.slice(0, limit);
    const stop = Math.max(head.lastIndexOf('. '), head.lastIndexOf('! '), head.lastIndexOf('? '), head.lastIndexOf('。'), head.lastIndexOf('！'), head.lastIndexOf('？'));
    if (stop > limit * 0.55) return head.slice(0, stop + 1).trim();
    const space = head.lastIndexOf(' ');
    return (space > limit * 0.55 ? head.slice(0, space) : head).trim();
  };
  try {
    const raw = JSON.parse(text.slice(from, to + 1)) as Record<string, unknown>;
    const str = (k: string, limit = cap) => (typeof raw[k] === 'string' ? clip(raw[k].trim(), limit) : '');
    const him = str('him');
    const you = str('you');
    if (!him || !you) return null;
    return {
      himTitle: str('himTitle'), him,
      youTitle: str('youTitle'), you,
      othersTitle: str('othersTitle'), others: str('others', lang === 'en' ? 200 : 110),
    };
  } catch {
    return null;
  }
}

// Global and shared, so this is the owner's action. Locally the reader is the
// owner; with accounts, this needs a role check (section 7.3).
app.post('/api/people/:id/memory/rollback', async (c) => {
  const id = c.req.param('id');
  if (!db.prepare('SELECT 1 FROM person WHERE id = ?').get(id)) return c.json({ error: 'not found' }, 404);
  const body = await c.req.json<{ version?: unknown }>().catch(() => null);
  const version = typeof body?.version === 'number' ? body.version : Number(body?.version);
  const res = rollback(id, version);
  return res.ok ? c.json({ ok: true, ...readMemory(id) }) : c.json({ layer: 'request', error: res.error }, 400);
});

app.get('/api/cities', (c) => {
  const rows = db.prepare('SELECT * FROM city ORDER BY rowid').all() as CityRow[];
  return c.json(
    rows.map((r) => ({
      id: r.id, nameZh: r.name_zh, nameEn: r.name_en, country: r.country, personId: r.person_id,
    })),
  );
});


// ── What was said ────────────────────────────────────────────────────────────
// Conversations are written down as they happen (see chat/living.ts) and were
// only ever read back by the memory judge. Here they are readable: a list of
// sessions, one session in full, and a search across everything the site knows.

const personIdsOf = (raw: string) => raw.split(',').filter(Boolean);

app.get('/api/sessions', (c) => {
  const personId = c.req.query('personId') ?? '';
  const limit = Math.min(200, Math.max(1, Number(c.req.query('limit') ?? 60) || 60));
  const rows = db.prepare(`
    SELECT s.id, s.kind, s.city_id, s.person_ids, s.created_at,
      (SELECT COUNT(*) FROM turn t WHERE t.session_id = s.id) AS turns,
      (SELECT t.content FROM turn t WHERE t.session_id = s.id AND t.role = 'user' ORDER BY t.idx LIMIT 1) AS opening
    FROM session s
    WHERE (SELECT COUNT(*) FROM turn t2 WHERE t2.session_id = s.id) > 0
      AND (? = '' OR ',' || s.person_ids || ',' LIKE '%,' || ? || ',%')
    ORDER BY s.created_at DESC
    LIMIT ?
  `).all(personId, personId, limit) as {
    id: string; kind: string; city_id: string | null; person_ids: string; created_at: string;
    turns: number; opening: string | null;
  }[];
  return c.json(rows.map((r) => ({
    id: r.id, kind: r.kind, cityId: r.city_id, personIds: personIdsOf(r.person_ids),
    createdAt: r.created_at, turns: r.turns, opening: r.opening ?? '',
  })));
});

app.get('/api/sessions/:id', (c) => {
  const row = db.prepare('SELECT * FROM session WHERE id = ?').get(c.req.param('id')) as
    { id: string; kind: string; city_id: string | null; person_ids: string; created_at: string } | undefined;
  if (!row) return c.json({ error: 'not found' }, 404);
  const turns = db.prepare(
    'SELECT id, idx, role, person_id, content, kind, work_id, created_at FROM turn WHERE session_id = ? ORDER BY idx',
  ).all(row.id) as { id: string; idx: number; role: string; person_id: string | null; content: string;
    kind: string | null; work_id: string | null; created_at: string }[];
  return c.json({
    id: row.id, kind: row.kind, cityId: row.city_id, personIds: personIdsOf(row.person_ids),
    createdAt: row.created_at,
    turns: turns.map((t) => ({
      id: t.id, idx: t.idx, role: t.role, personId: t.person_id, text: t.content,
      kind: t.kind, workId: t.work_id, createdAt: t.created_at,
    })),
  });
});

// One box, four kinds of answer: a line somebody said, a person, a book, a city.
// The database is local and small, so this is a LIKE scan, not an index.
app.get('/api/search', (c) => {
  const q = (c.req.query('q') ?? '').trim().slice(0, 60);
  if (q.length === 0) return c.json({ q, people: [], works: [], cities: [], lines: [] });
  const like = `%${q}%`;
  const people = db.prepare(
    'SELECT * FROM person WHERE name_zh LIKE ? OR name_en LIKE ? ORDER BY batch, born LIMIT 6',
  ).all(like, like) as { id: string; name_zh: string; name_en: string; born: number; died: number | null; country: string }[];
  const works = db.prepare(
    'SELECT id, title_zh, title_en, person_id, year, source, author_zh, author_en FROM work WHERE title_zh LIKE ? OR title_en LIKE ? OR author_zh LIKE ? OR author_en LIKE ? LIMIT 8',
  ).all(like, like, like, like) as {
    id: string; title_zh: string; title_en: string; person_id: string | null; year: number | null;
    source: string; author_zh: string | null; author_en: string | null }[];
  const cities = db.prepare(
    'SELECT * FROM city WHERE name_zh LIKE ? OR name_en LIKE ? LIMIT 4',
  ).all(like, like) as { id: string; name_zh: string; name_en: string; country: string; person_id: string }[];
  const lines = db.prepare(`
    SELECT t.id, t.session_id, t.idx, t.role, t.person_id, t.content, t.created_at,
      s.kind, s.person_ids, p.name_zh, p.name_en
    FROM turn t
    JOIN session s ON s.id = t.session_id
    LEFT JOIN person p ON p.id = t.person_id
    WHERE t.content LIKE ?
    ORDER BY t.created_at DESC, t.idx DESC
    LIMIT 10
  `).all(like) as {
    id: string; session_id: string; idx: number; role: string; person_id: string | null;
    content: string; created_at: string; kind: string; person_ids: string;
    name_zh: string | null; name_en: string | null }[];
  return c.json({
    q,
    people: people.map((p) => ({ id: p.id, nameZh: p.name_zh, nameEn: p.name_en, born: p.born, died: p.died, country: p.country })),
    works: works.map((w) => ({
      id: w.id, titleZh: w.title_zh, titleEn: w.title_en, personId: w.person_id, year: w.year,
      source: w.source, authorZh: w.author_zh ?? '', authorEn: w.author_en ?? '',
    })),
    cities: cities.map((x) => ({ id: x.id, nameZh: x.name_zh, nameEn: x.name_en, country: x.country, personId: x.person_id })),
    lines: lines.map((t) => ({
      sessionId: t.session_id, idx: t.idx, role: t.role, personId: t.person_id,
      speakerZh: t.name_zh ?? '', speakerEn: t.name_en ?? '',
      text: t.content, createdAt: t.created_at, kind: t.kind, personIds: personIdsOf(t.person_ids),
    })),
  });
});

// The text of a work, as it sits on the table. GET reads the passages a table
// would see; POST replaces them with an uploaded plain text (paragraphs split by
// a blank line). Same fixed material for every guest, so nobody is inventing the
// book from memory alone.
const workExists = (id: string) => Boolean(db.prepare('SELECT 1 FROM work WHERE id = ?').get(id));

app.get('/api/works/:id/text', (c) => {
  const id = c.req.param('id');
  if (!workExists(id)) return c.json({ error: 'not found' }, 404);
  return c.json({ id, isExcerpt: isExcerpt(id), passages: allPassages(id) });
});

app.get('/api/works/:id/excerpts', (c) => {
  const workId = c.req.param('id');
  if (!workExists(workId)) return c.json({ error: 'not found' }, 404);
  const from = Number(c.req.query('from') ?? '0');
  return c.json({ workId, ...readAt(workId, Number.isFinite(from) && from > 0 ? Math.floor(from) : 0) });
});

// Replacing the text of a book is an owner's action and it is off unless the
// operator turns it on: an open write into the corpus is the one thing that must
// not survive to a deployment (section 11 of the plan).
app.post('/api/works/:id/excerpts', async (c) => {
  if (process.env.ROOMS_ALLOW_EXCERPTS !== '1') {
    return c.json({ layer: 'request', error: 'writing excerpts is disabled' }, 403);
  }
  const workId = c.req.param('id');
  if (!workExists(workId)) return c.json({ error: 'not found' }, 404);
  const body = await c.req.json<{ text?: unknown }>().catch(() => null);
  if (!body || typeof body.text !== 'string' || !body.text.trim()) {
    return c.json({ error: 'text must be a non-empty string' }, 400);
  }
  if (body.text.length > MAX_TEXT) return c.json({ error: "the file is too large" }, 413);
  return c.json({ workId, ...writeExcerpts(workId, body.text) });
});

// A reader can read their unsigned, undated text aloud at the table.
//
// The server listens on 127.0.0.1 only, so "the reader" is whoever is at this
// machine. Behind a proxy this needs a real identity check (owner role, section
// 7.3), and ROOMS_ALLOW_UPLOAD=0 closes it without a code change.
const MAX_TEXT = 3_000_000;
const slug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'book';

app.post('/api/uploads', async (c) => {
  if (process.env.ROOMS_ALLOW_UPLOAD === '0') {
    return c.json({ layer: 'request', error: 'uploads are disabled' }, 403);
  }
  const body = await c.req.json<{ title?: unknown; text?: unknown; lang?: unknown; authorZh?: unknown; authorEn?: unknown }>().catch(() => null);
  if (!body || typeof body !== 'object') return c.json({ layer: 'request', error: 'body must be JSON' }, 400);
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const text = typeof body.text === 'string' ? body.text : '';
  if (!title || title.length > 80) return c.json({ layer: 'request', error: 'title must be 1–80 characters' }, 400);
  if (text.trim().length < 120) return c.json({ layer: 'request', error: 'the text is too short to read' }, 400);
  if (text.length > MAX_TEXT) return c.json({ layer: 'request', error: 'the file is too large' }, 413);

  const id = `up-${slug(title)}-${Date.now().toString(36)}`;
  // A pasted title is one title, not two editions: the shelf asks for one string.
  // The author is optional and may be left blank: a reader can bring a book
  // they cannot name the author of, and the cover then says only "yours".
  const authorZh = typeof body.authorZh === 'string' ? body.authorZh.trim().slice(0, 60) : '';
  const authorEn = typeof body.authorEn === 'string' ? body.authorEn.trim().slice(0, 60) : '';
  db.prepare(
    "INSERT INTO work (id, person_id, title_zh, title_en, year, source, created_at, author_zh, author_en) VALUES (?, NULL, ?, ?, NULL, 'upload', ?, ?, ?)",
  ).run(id, title, title, new Date().toISOString(), authorZh || null, authorEn || null);
  const written = writeExcerpts(id, text);
  return c.json({ id, title, passages: countPassages(id), opening: written.passages.length });
});

// Taking a book back off the shelf. Only books the reader brought can go: a
// seeded title is a fact about a person, not something a reader owns, and a
// table that lost 《变形记》 would be a different product.
app.delete('/api/uploads/:id', (c) => {
  if (process.env.ROOMS_ALLOW_UPLOAD === '0') {
    return c.json({ layer: 'request', error: 'uploads are disabled' }, 403);
  }
  const id = c.req.param('id');
  const row = db.prepare('SELECT id, source FROM work WHERE id = ?').get(id) as
    { id: string; source: string } | undefined;
  if (!row) return c.json({ layer: 'request', error: 'not found' }, 404);
  if (row.source !== 'upload') return c.json({ layer: 'request', error: 'only your own books can be removed' }, 400);
  db.prepare('DELETE FROM work WHERE id = ?').run(id);
  removeExcerpts(id);
  return c.json({ ok: true, id });
});

const port = Number(process.env.PORT ?? 8787);
// One instance, one address. A second server on the same port must fail loudly
// rather than quietly answer on a second stack — that is how a stale placeholder
// instance ended up serving `localhost` while the real one served `127.0.0.1`.
const hostname = '127.0.0.1';
const server = serve({ fetch: app.fetch, port, hostname }, (info) => {
  console.log(`server on http://${hostname}:${info.port}`);
});
server.on('error', (e: NodeJS.ErrnoException) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Stop the other server before starting this one.`);
  } else {
    console.error('server failed to start:', e);
  }
  process.exit(1);
});
