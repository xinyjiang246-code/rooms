import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { CITIES, PEOPLE, WORKS } from './seed.ts';
import { CARDS } from './cards.ts';

// Local-only for now. The tables follow section 8 of 对话间-方案.md so the
// move to Postgres later is a driver swap, not a redesign.
const dir = join(import.meta.dirname, '..', 'data');
// Production is always a curated preview until there are per-reader accounts.
// It must never open an existing owner's SQLite database.
export const publicDemo = process.env.NODE_ENV === 'production' || process.env.ROOMS_PUBLIC_DEMO === '1';
if (!publicDemo) mkdirSync(dir, { recursive: true });

export const db = new DatabaseSync(publicDemo ? ':memory:' : join(dir, 'rooms.db'));
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS person (
    id TEXT PRIMARY KEY,
    name_zh TEXT NOT NULL,
    name_en TEXT NOT NULL,
    born INTEGER NOT NULL,
    died INTEGER,
    country TEXT NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('philosopher', 'writer')),
    batch INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS city (
    id TEXT PRIMARY KEY,
    name_zh TEXT NOT NULL,
    name_en TEXT NOT NULL,
    country TEXT NOT NULL,
    person_id TEXT NOT NULL REFERENCES person(id)
  );
  CREATE TABLE IF NOT EXISTS person_card (
    person_id TEXT PRIMARY KEY REFERENCES person(id),
    lang TEXT NOT NULL,
    native TEXT,
    zh TEXT NOT NULL,
    en TEXT NOT NULL,
    source_zh TEXT NOT NULL,
    source_en TEXT NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('said', 'wrote'))
  );
`);

// A work is either one of the seeded books or a book the reader brought. An
// uploaded book has no person and no year on purpose: it is not anyone's, and
// nobody at the table could have read it — see mayRead in chat/prompt.ts.
//
// The seed only owns the rows it wrote, so uploaded books survive a restart and
// a failed deploy; before that every boot wiped the table and with it whatever
// the reader had put on it.
type WorkColumn = { name: string };
const workColumns = () => (db.prepare('PRAGMA table_info(work)').all() as WorkColumn[]).map((c) => c.name);
const worksReady = () => {
  const cols = workColumns();
  return cols.includes('source') && cols.includes('created_at');
};
if (workColumns().length && !worksReady()) db.exec('DROP TABLE IF EXISTS work');
db.exec(`
  CREATE TABLE IF NOT EXISTS work (
    id TEXT PRIMARY KEY,
    person_id TEXT REFERENCES person(id),
    title_zh TEXT NOT NULL,
    title_en TEXT NOT NULL,
    year INTEGER,
    source TEXT NOT NULL DEFAULT 'seed' CHECK (source IN ('seed', 'upload')),
    created_at TEXT NOT NULL DEFAULT '',
    author_zh TEXT,
    author_en TEXT
  );
`);

// A book on the shelf can name its author even when that author never sits
// here: the reader may bring 略萨 to a table where 略萨 is not. The name is
// printed on the cover, and the guests are told it — it is not a person row.
for (const col of ['author_zh', 'author_en']) {
  if (!workColumns().includes(col)) db.exec(`ALTER TABLE work ADD COLUMN ${col} TEXT`);
}

// Section 8 of 对话间-方案.md. A session is what the client says it is; turns
// are kept so a memory item can point at the line that produced it. The living
// layer is shared: memory_item and memory_version belong to a person, not to a
// reader, and a version is written every time the layer is touched.
db.exec(`
  CREATE TABLE IF NOT EXISTS session (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    city_id TEXT,
    person_ids TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS turn (
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL REFERENCES session(id),
    idx INTEGER NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    person_id TEXT,
    content TEXT NOT NULL,
    kind TEXT,
    work_id TEXT,
    basis_from INTEGER,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS turn_by_session ON turn(session_id, idx);
  CREATE TABLE IF NOT EXISTS memory_item (
    id TEXT PRIMARY KEY,
    person_id TEXT NOT NULL REFERENCES person(id),
    content TEXT NOT NULL,
    source_turn_id TEXT,
    source_session_id TEXT,
    version INTEGER NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('kept', 'dropped', 'rolled_back')),
    reason TEXT,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS memory_by_person ON memory_item(person_id, version);
  CREATE TABLE IF NOT EXISTS memory_version (
    id TEXT PRIMARY KEY,
    person_id TEXT NOT NULL REFERENCES person(id),
    version INTEGER NOT NULL,
    session_id TEXT,
    note TEXT,
    created_at TEXT NOT NULL
  );
`);

// What kind of memory a row is. `own` is a line the person said and had judged
// into the archive; `heard` is something another guest said in a shared room —
// it belongs to the listener, not the speaker, and is never a belief; `view` is
// one person's opinion of another, one line per pair, superseded not deleted.
type Column = { name: string };
const memoryColumns = () => (db.prepare('PRAGMA table_info(memory_item)').all() as Column[]).map((c) => c.name);
for (const [col, ddl] of [
  ['kind', "TEXT NOT NULL DEFAULT 'own'"],
  ['subject_id', 'TEXT'],
] as const) {
  if (!memoryColumns().includes(col)) db.exec(`ALTER TABLE memory_item ADD COLUMN ${col} ${ddl}`);
}
db.exec('CREATE INDEX IF NOT EXISTS memory_by_kind ON memory_item(person_id, kind, created_at)');

// The seed file is the source of truth for these two tables, so rewrite on every start.
db.exec('BEGIN');
db.exec("DELETE FROM work WHERE source = 'seed'");
db.exec('DELETE FROM person_card');
db.exec('DELETE FROM city'); // the seed owns these tables, so drop rows that were removed
const putPerson = db.prepare(
  'INSERT OR REPLACE INTO person (id, name_zh, name_en, born, died, country, kind, batch) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
);
for (const x of PEOPLE) {
  putPerson.run(x.id, x.nameZh, x.nameEn, x.born, x.died, x.country, x.kind, x.batch);
}
const putCard = db.prepare(
  'INSERT INTO person_card (person_id, lang, native, zh, en, source_zh, source_en, kind) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
);
for (const [personId, card] of Object.entries(CARDS)) {
  putCard.run(personId, card.lang, card.native, card.zh, card.en, card.sourceZh, card.sourceEn, card.kind);
}
const putCity = db.prepare(
  'INSERT OR REPLACE INTO city (id, name_zh, name_en, country, person_id) VALUES (?, ?, ?, ?, ?)',
);
for (const c of CITIES) {
  putCity.run(c.id, c.nameZh, c.nameEn, c.country, c.personId);
}
const putWork = db.prepare(
  "INSERT INTO work (id, person_id, title_zh, title_en, year, source, created_at) VALUES (?, ?, ?, ?, ?, 'seed', ?)",
);
const booted = new Date().toISOString();
for (const x of WORKS) {
  putWork.run(x.id, x.personId, x.titleZh, x.titleEn, x.year, booted);
}
db.exec('COMMIT');
