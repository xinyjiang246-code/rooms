// Only the selected text and its printed attribution travel. New links use
// fragments so the conversation is not sent in an HTTP request or referrer.
export type LineRoom = 'one' | 'table' | 'city';
export type LineShare = {
  personId: string;
  text: string;
  room: LineRoom;
  workId?: string | null;
  cityId?: string | null;
  hotspotId?: string | null;
};

export type Passage = { text: string; speaker?: string; label?: string };
export type Sheet = {
  kind: 'cover' | 'back' | 'bio' | 'index' | 'entry' | 'talk';
  title: string;
  rows: Passage[];
};
export type Edition = { id: string; style: number; pages: Sheet[]; sample?: true };

export function printableSheets(pages:readonly Sheet[]):Sheet[] {
  return pages.flatMap(page=>{
    if(page.kind==='cover'||page.kind==='back') return [{...page,rows:[]}];
    const rows=page.rows.filter(row=>row.text.trim());
    return rows.length?[{...page,rows}]:[];
  });
}

const isId = (id: unknown): id is string => typeof id === 'string' && /^[a-z][a-z0-9-]{0,49}$/.test(id);
const maxFragment = 32000;

export function editionHref(edition: Edition): string | null {
  const bytes = new TextEncoder().encode(JSON.stringify(edition));
  if (bytes.length > maxFragment * .75) return null;
  return '/line?skip=1#v1.' + btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_');
}

export function lineHref({ personId, text }: LineShare): string {
  const edition: Edition = { id: personId, style: 0, pages: [
    { kind: 'talk', title: '', rows: [{ speaker: personId, text }] },
  ] };
  return editionHref(edition) ?? '/line?skip=1#reply=' + new URLSearchParams({ p: personId, t: text });
}

export function parseEdition(search: string, hash: string): Edition | null {
  if (hash.startsWith('#v1.')) {
    if (hash.length > maxFragment + 4) return null;
    try {
      const binary = atob(hash.slice(4).replaceAll('-', '+').replaceAll('_', '/'));
      const data: Edition = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(
        Uint8Array.from(binary, c => c.charCodeAt(0))));
      if (!isId(data.id) || ![0,1,2].includes(data.style) || !Array.isArray(data.pages) || !data.pages.length) return null;
      if (data.sample !== undefined && data.sample !== true) return null;
      for (const p of data.pages) {
        if (!['talk','entry','cover','back','index','bio'].includes(p.kind) || typeof p.title !== 'string'
            || !Array.isArray(p.rows) || (!p.rows.length && p.kind !== 'cover' && p.kind !== 'back')) return null;
        for (const row of p.rows) {
          if (typeof row.text !== 'string' || (row.label !== undefined && typeof row.label !== 'string')
              || (row.speaker !== undefined && !isId(row.speaker))) return null;
        }
      }
      return data;
    } catch { return null; }
  }
  // Existing ?p=…&room=…&t=… cards remain readable.
  const reply = hash.startsWith('#reply=');
  const p = new URLSearchParams(reply ? hash.slice(7) : search);
  const id = p.get('p'), text = p.get('t');
  if (!isId(id) || !text || (!reply && !['one','table','city'].includes(p.get('room') ?? ''))) return null;
  return { id, style: 0, pages: [{ kind: 'talk', title: '', rows: [{ speaker: id, text }] }] };
}
