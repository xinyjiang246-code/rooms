import { useEffect, useState } from 'react';

// A notebook, not a rating. What gets kept is the sentence itself, filed under
// the person who said it, and it lives in this browser only: no account, no
// server, nothing to delete later. The album page reads the same file, so a
// line saved in a room is already on that person's page when you open it.

// Who said it is the file it goes in; where it was said is what the note in
// the margin records. A line said at a table belongs to the one who said it,
// not to everyone who happened to be sitting there, so the company is kept as
// context — a list of ids, resolved to names only when the sheet is drawn, so
// the note reads right in either language and still reads right if the cast
// changes.
export type Memo = {
  personId: string;
  text: string;
  room: 'one' | 'table' | 'city';
  at: number;
  /** The other people seated when it was said, speakers aside. */
  with?: string[];
  /** A city room's place, when there was one. */
  cityId?: string;
};

const KEY = 'rooms:memo';
const EVENT = 'rooms:memo-changed';

function read(): Memo[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    if (!Array.isArray(raw)) return [];
    return raw.filter((m): m is Memo =>
      m && typeof m.personId === 'string' && typeof m.text === 'string'
      && (m.room === 'one' || m.room === 'table' || m.room === 'city'))
      .map(m => ({
        ...m,
        with: Array.isArray(m.with) ? m.with.filter((id: unknown) => typeof id === 'string' && id !== m.personId) : undefined,
        cityId: typeof m.cityId === 'string' ? m.cityId : undefined,
      }));
  } catch {
    return [];
  }
}

function write(list: Memo[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch { /* a full browser drops the write; the page still shows the old list */ }
  window.dispatchEvent(new Event(EVENT));
}

function same(a: Memo, b: { personId: string; text: string }) {
  return a.personId === b.personId && a.text === b.text;
}

export function memosFor(personId: string): Memo[] {
  return read().filter(m => m.personId === personId).sort((a, b) => b.at - a.at);
}

export function hasMemo(personId: string, text: string): boolean {
  return read().some(m => same(m, { personId, text }));
}

/** Returns true when the line is now in the notebook. */
export function toggleMemo(m: Memo): boolean {
  const list = read();
  const found = list.findIndex(x => same(x, m));
  if (found >= 0) {
    list.splice(found, 1);
    write(list);
    return false;
  }
  write([m, ...list]);
  return true;
}

export function dropMemo(personId: string, text: string) {
  write(read().filter(m => !same(m, { personId, text })));
}

/** A person's notebook, kept in step with every other tab and page. */
export function useMemos(personId: string): Memo[] {
  const [list, setList] = useState(() => (personId ? memosFor(personId) : []));
  useEffect(() => {
    const refresh = () => setList(personId ? memosFor(personId) : []);
    refresh();
    window.addEventListener(EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [personId]);
  return list;
}

/** Whether this one line is already kept, for the little button under it. */
export function useMemoSaved(personId: string, text: string): boolean {
  const [saved, setSaved] = useState(() => hasMemo(personId, text));
  useEffect(() => {
    const refresh = () => setSaved(hasMemo(personId, text));
    refresh();
    window.addEventListener(EVENT, refresh);
    return () => window.removeEventListener(EVENT, refresh);
  }, [personId, text]);
  return saved;
}