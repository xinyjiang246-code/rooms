import { closeSync, openSync, readSync, statSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The text on the table.
//
// A book is not only a title in a prompt: the passages a table is actually
// reading live here, one plain-text file per work, paragraphs separated by a
// blank line. They are the fixed half of the conversation — the same lines
// appear to every guest — while what each person makes of them stays with the
// model. Drop a file in, or POST to the excerpts route, and the table reads it.
//
// A whole book can be dropped in: the file keeps everything, the opening page
// shows the first paragraphs, and the reader can open or search all
// passages.

const DIR = join(import.meta.dirname, '..', 'data', 'books');
const MAX_OPENING = 6; // paragraphs shown as the opening page
const MAX_TABLE = 6; // passages handed to the table in one turn
const MAX_CHARS = 2000; // long enough for a page, short enough for a prompt
const MAX_FILE = 3_000_000; // a whole novel is fine; a scraped dump is not

export type Excerpts = { passages: string[]; truncated: boolean };

function path(workId: string): string {
  // Work ids come from the seed ('kant-cpr'); keep the file name to that alphabet.
  return join(DIR, `${workId.replace(/[^a-zA-Z0-9_-]/g, '')}.txt`);
}

// Project Gutenberg files carry a licence header and footer; a downloaded book
// should read as a book, not as a licence.
function cleanText(raw: string): string {
  let text = raw.replace(/\r\n/g, '\n');
  const start = text.match(/\*\*\*\s*START OF (THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\n/i);
  if (start) text = text.slice(start.index! + start[0].length);
  const end = text.match(/\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG EBOOK/i);
  if (end) text = text.slice(0, end.index);
  return text
    .split('\n')
    .filter((line) => !/^\s*(Produced by|Transcribed from|E-?text prepared by)/i.test(line))
    .join('\n');
}

// Paragraphs are separated by a blank line. Books that put every paragraph on
// its own line without a blank line in between would otherwise arrive as one
// enormous paragraph, so a block that is too long to be one paragraph is split
// on its single line breaks instead.
function paragraphs(text: string): string[] {
  const blocks = text.split(/\n\s*\n/);
  const out: string[] = [];
  for (const block of blocks) {
    const one = block.replace(/[ \t]+/g, ' ').replace(/\n/g, ' ').trim();
    if (!one) continue;
    if (one.length <= MAX_CHARS) {
      out.push(one);
      continue;
    }
    const lines = block
      .split('\n')
      .map((l) => l.replace(/[ \t]+/g, ' ').trim())
      .filter(Boolean);
    // A paragraph too long to put on a table is still one paragraph: cut it at
    // sentence ends rather than in the middle of a word.
    for (const line of lines) if (line.length) out.push(...chunk(line));
  }
  return out;
}

// No suffix may disappear, even in a book with no line or sentence breaks.
function chunk(one: string): string[] {
  const parts = [];
  let start = 0;
  while (one.length - start > MAX_CHARS) {
    const block = one.slice(start, start + MAX_CHARS);
    const end = Math.max(...['。', '！', '？', '. ', ' '].map(mark => block.lastIndexOf(mark)));
    const size = end > MAX_CHARS / 2 ? end + 1 : /[\uD800-\uDBFF]$/.test(block) ? MAX_CHARS - 1 : MAX_CHARS;
    parts.push(block.slice(0, size));
    start += size;
  }
  parts.push(one.slice(start));
  return parts;
}

// A replacement from the import tool becomes visible without restarting.
const cache = new Map<string, { stamp: string; text: string[] }>();
export function allPassages(workId: string): string[] {
  const file = path(workId);
  const stat = statSync(file, { throwIfNoEntry: false });
  if (!stat) return [];
  const stamp = stat.mtimeMs + ':' + stat.size;
  const hit = cache.get(file);
  if (hit?.stamp === stamp) return hit.text;
  const text = paragraphs(cleanText(readFileSync(file, 'utf8')));
  if (cache.size >= 16) cache.delete(cache.keys().next().value!);
  cache.set(file, { stamp, text });
  return text;
}

// The shelf asks this about every book on it, so it must not open a whole
// novel: a few kilobytes of the file are enough to know whether it has words.
const heads = new Map<string, { stamp: string; has: boolean }>();
export function hasExcerpts(workId: string): boolean {
  const file = path(workId);
  const stat = statSync(file, { throwIfNoEntry: false });
  if (!stat) return false;
  const stamp = stat.mtimeMs + ':' + stat.size;
  const hit = heads.get(file);
  if (hit?.stamp === stamp) return hit.has;
  const buffer = Buffer.alloc(Math.min(4096, stat.size));
  const fd = openSync(file, 'r');
  let read = 0;
  try {
    read = readSync(fd, buffer, 0, buffer.length, 0);
  } finally {
    closeSync(fd);
  }
  const has = buffer.subarray(0, read).toString('utf8').trim().length > 0;
  if (heads.size >= 64) heads.delete(heads.keys().next().value!);
  heads.set(file, { stamp, has });
  return has;
}

// The short sample shipped with the local shelf can be replaced in place.
export function isExcerpt(workId: string): boolean {
  return workId === 'luxun-madman' && allPassages(workId).join('').length <= 253;
}

export function countPassages(workId: string): number {
  return allPassages(workId).length;
}

// The opening page: the first paragraphs, in order.
export function readExcerpts(workId: string): Excerpts {
  const all = allPassages(workId);
  return { passages: all.slice(0, MAX_OPENING), truncated: all.length > MAX_OPENING };
}

export function readAt(workId: string, from = 0, count = MAX_TABLE): Excerpts & { from: number; total: number } {
  const all = allPassages(workId);
  if (all.length === 0) return { passages: [], from: 0, total: 0, truncated: false };
  const start = from >= all.length ? 0 : Math.max(0, from);
  const slice = all.slice(start, start + count).map((p) => (p.length > MAX_CHARS ? `${p.slice(0, MAX_CHARS)}…` : p));
  return { passages: slice, from: start, total: all.length, truncated: start + count < all.length };
}

// A book the reader brought can be taken back off the shelf. The record and the
// text go together: a row without its file is a title nobody can read.
export function removeExcerpts(workId: string): boolean {
  const file = path(workId);
  if (!statSync(file, { throwIfNoEntry: false })) return false;
  cache.delete(file);
  unlinkSync(file);
  return true;
}

export function writeExcerpts(workId: string, text: string): Excerpts {
  mkdirSync(DIR, { recursive: true });
  writeFileSync(path(workId), `${text.trim().slice(0, MAX_FILE)}\n`, 'utf8');
  cache.delete(path(workId));
  return readExcerpts(workId);
}
