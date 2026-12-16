import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, type SearchResults } from '../lib/api';
import { useLang } from '../lib/i18n';
import { play } from '../lib/audio';
import './search.css';

// One box for the whole site. A line somebody said, a person, a book, a city —
// the four things a room is made of — found by typing, not by walking back
// through pages. It is a paper card, not a chat window: no icons, no badges.

const WORDS = {
  zh: {
    open: '搜索',
    placeholder: '找人、找书、找一个地名，或者一句话',
    hint: '回车打开，Esc 合上',
    empty: '什么都没有。',
    lines: '说过的话',
    people: '人',
    works: '书',
    cities: '地点',
    you: '你',
    inRoom: '第一间',
    inTable: '一桌客',
    inCity: '城中',
  },
  en: {
    open: 'Search',
    placeholder: 'A person, a book, a place, or a line somebody said',
    hint: 'Enter opens it, Esc closes',
    empty: 'Nothing here.',
    lines: 'Said',
    people: 'People',
    works: 'Books',
    cities: 'Places',
    you: 'You',
    inRoom: 'One to one',
    inTable: 'A table',
    inCity: 'In a city',
  },
};

type Route = { to: string; kind: 'line' | 'person' | 'work' | 'city'; key: string };

const shortDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : `${d.getMonth() + 1}.${d.getDate()}`;
};

function Highlight({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const at = text.toLowerCase().indexOf(q.toLowerCase());
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + q.length)}</mark>
      {text.slice(at + q.length)}
    </>
  );
}

// A long reply is cut around the word that was searched, not at its head: the
// match is the reason the line is being shown at all.
function around(text: string, q: string, width = 78) {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= width) return flat;
  const at = Math.max(0, flat.toLowerCase().indexOf(q.toLowerCase()));
  const start = Math.max(0, at - Math.floor(width / 3));
  return (start > 0 ? '…' : '') + flat.slice(start, start + width) + (start + width < flat.length ? '…' : '');
}

export function Search() {
  const { lang } = useLang();
  const words = WORDS[lang];
  const zh = lang === 'zh';
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [found, setFound] = useState<SearchResults | null>(null);
  const [cursor, setCursor] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // ⌘K on a Mac, Ctrl+K elsewhere; the same key closes it.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => input.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Typing asks the server after a beat; the database is local, so this is not
  // a network round trip worth protecting against.
  useEffect(() => {
    if (!open) return;
    const text = q.trim();
    if (!text) { setFound(null); return; }
    let live = true;
    const timer = window.setTimeout(() => {
      api.search(text).then(
        (r) => { if (live) { setFound(r); setCursor(0); } },
        () => { if (live) setFound(null); },
      );
    }, 130);
    return () => { live = false; window.clearTimeout(timer); };
  }, [q, open]);

  const routes = useMemo<Route[]>(() => {
    if (!found) return [];
    return [
      ...found.lines.map((l) => ({ to: `/said/${l.sessionId}?at=${l.idx}`, kind: 'line' as const, key: 'l' + l.sessionId + l.idx })),
      ...found.people.map((p) => ({ to: `/people/${p.id}`, kind: 'person' as const, key: 'p' + p.id })),
      ...found.works.map((w) => ({ to: `/one?book=${encodeURIComponent(w.id)}`, kind: 'work' as const, key: 'w' + w.id })),
      ...found.cities.map((c) => ({ to: `/cities/${c.id}`, kind: 'city' as const, key: 'c' + c.id })),
    ];
  }, [found]);

  const go = (route: Route | undefined) => {
    if (!route) return;
    play('paper');
    setOpen(false);
    setQ('');
    navigate(route.to);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setCursor((i) => Math.min(routes.length - 1, i + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setCursor((i) => Math.max(0, i - 1)); }
    if (e.key === 'Enter') { e.preventDefault(); go(routes[cursor]); }
  };

  // Keep the highlighted row inside the card while walking with the arrows.
  useEffect(() => {
    panel.current?.querySelector<HTMLElement>('[data-on="1"]')?.scrollIntoView({ block: 'nearest' });
  }, [cursor]);

  const roomName = (hit: { kind: string; personIds: string[] }) => {
    if (hit.kind === 'city') return words.inCity;
    if (hit.kind === 'table') return words.inTable;
    return words.inRoom;
  };

  return (
    <>
      <button type="button" className="bar-find" onClick={() => setOpen(true)}
        aria-keyshortcuts="Meta+K" title={lang === 'zh' ? '搜索 · ⌘K' : 'Search · ⌘K'}>
        <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"
          strokeLinecap="round" aria-hidden="true"><circle cx="8.6" cy="8.6" r="5.1"/><path d="m12.6 12.6 4 4"/></svg>
        {words.open}
      </button>

      {open && (
        <div className="find-veil" role="dialog" aria-modal="true" aria-label={words.open}
          onPointerDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="find-card" ref={panel}>
            <input
              ref={input}
              className="find-input"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onKey}
              placeholder={words.placeholder}
              aria-label={words.placeholder}
            />

            <div className="find-body">
              {!q.trim() && <p className="find-hint">{words.hint}</p>}
              {q.trim() && found && routes.length === 0 && <p className="find-hint">{words.empty}</p>}

              {found && found.lines.length > 0 && (
                <section>
                  <h3>{words.lines}</h3>
                  {found.lines.map((l, i) => (
                    <button key={l.sessionId + l.idx} type="button" data-on={cursor === i ? '1' : '0'}
                      className={'find-row' + (cursor === i ? ' on' : '')}
                      onPointerEnter={() => setCursor(i)} onClick={() => go(routes[i])}>
                      <span className="find-who">
                        {l.role === 'user' ? words.you : (zh ? l.speakerZh : l.speakerEn)}
                      </span>
                      <span className="find-text"><Highlight text={around(l.text, q.trim())} q={q.trim()} /></span>
                      <span className="find-where">{roomName(l)} · {shortDate(l.createdAt)}</span>
                    </button>
                  ))}
                </section>
              )}

              {found && found.people.length > 0 && (
                <section>
                  <h3>{words.people}</h3>
                  {found.people.map((p, i) => {
                    const at = found.lines.length + i;
                    return (
                      <button key={p.id} type="button" data-on={cursor === at ? '1' : '0'}
                        className={'find-row' + (cursor === at ? ' on' : '')}
                        onPointerEnter={() => setCursor(at)} onClick={() => go(routes[at])}>
                        <span className="find-who" />
                        <span className="find-text"><Highlight text={zh ? p.nameZh : p.nameEn} q={q.trim()} /></span>
                        <span className="find-where">{p.born}–{p.died ?? ''}</span>
                      </button>
                    );
                  })}
                </section>
              )}

              {found && found.works.length > 0 && (
                <section>
                  <h3>{words.works}</h3>
                  {found.works.map((w, i) => {
                    const at = found.lines.length + found.people.length + i;
                    const name = zh ? w.titleZh : w.titleEn;
                    const author = w.personId ? '' : (zh ? w.authorZh : w.authorEn);
                    return (
                      <button key={w.id} type="button" data-on={cursor === at ? '1' : '0'}
                        className={'find-row' + (cursor === at ? ' on' : '')}
                        onPointerEnter={() => setCursor(at)} onClick={() => go(routes[at])}>
                        <span className="find-who" />
                        <span className="find-text"><Highlight text={name} q={q.trim()} /></span>
                        <span className="find-where">{[author, w.year].filter(Boolean).join(' · ')}</span>
                      </button>
                    );
                  })}
                </section>
              )}

              {found && found.cities.length > 0 && (
                <section>
                  <h3>{words.cities}</h3>
                  {found.cities.map((c, i) => {
                    const at = found.lines.length + found.people.length + found.works.length + i;
                    return (
                      <button key={c.id} type="button" data-on={cursor === at ? '1' : '0'}
                        className={'find-row' + (cursor === at ? ' on' : '')}
                        onPointerEnter={() => setCursor(at)} onClick={() => go(routes[at])}>
                        <span className="find-who" />
                        <span className="find-text"><Highlight text={zh ? c.nameZh : c.nameEn} q={q.trim()} /></span>
                        <span className="find-where">{words.inCity}</span>
                      </button>
                    );
                  })}
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}