import './table-shelf.css';
import { CoverFace } from './CoverFace';
import { coverOf } from '../lib/bookCovers';
import { Reading, bookmark } from './Reading';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLang } from '../lib/i18n';
import { api, type Work } from '../lib/api';
import { usePeople, useShelf } from '../lib/hooks';
import { useSession } from '../lib/session';
import { bindingFor, titleInkFor } from '../lib/bookLook';
import { TakeBook, type TakeFlight } from './TakeBook';
import { play } from '../lib/audio';

const WORDS = {
  zh: {
    lede: '选一本，和他们一起读',
    empty: '在座的人还没有可以拿的书。',
    talk: '不拿书，直接坐下',
    swapLede: '桌上放哪一本？',
    clear: '不设书',
    bring: '你带一本',
    bringLede: '带一份自己的文本，桌边的人会听你读，也可以讨论书里的其他段落。',
    title: '书名',
    titleHint: '比如：一本我自己的旧书',
    file: '文本文件',
    filePick: '选一个 .txt 或 .md',
    fileHint: '段落之间空一行',
    upload: '放上桌',
    uploading: '正在放上去……',
    badTitle: '先写一个书名。',
    badText: '这份文本太短，或者没读到内容。',
    byReader: '你带来的',
    drop: '拿掉',
    dropSure: '确定拿掉？',
    dropBad: '没拿掉，再试一次。',
    cancel: '算了',
  },
  en: {
    lede: 'Choose a book to read together',
    empty: 'No book to take from the shelf yet.',
    talk: 'Sit down without a book',
    swapLede: 'Choose a book',
    clear: 'No book',
    bring: 'Bring one',
    bringLede: 'Bring a text to read aloud and discuss together.',
    title: 'Title',
    titleHint: 'e.g. an old book of mine',
    file: 'Text file',
    filePick: 'Choose a .txt or .md',
    fileHint: 'one paragraph per blank line',
    upload: 'Put it on the table',
    uploading: 'Putting it down…',
    badTitle: 'Give it a title first.',
    badText: 'That file is too short, or nothing was read from it.',
    byReader: 'yours',
    drop: 'Take it back',
    dropSure: 'Take it back?',
    dropBad: 'Not removed — try again.',
    cancel: 'Never mind',
  },
};

// Small stable number per title, so a book keeps its thickness and colour
// between visits instead of shuffling every render.
const hash = (s: string) => [...s].reduce((n, c) => (n + c.charCodeAt(0)) % 997, 0);

type Props = {
  onDone: () => void;
  // 'entry' opens the room (take a book, or sit down without one); 'swap'
  // pulls the same shelf out from under a book already on the table.
  variant?: 'entry' | 'swap';
  onClear?: () => void;
};

export function TableShelf({ onDone, variant = 'entry', onClear }: Props) {
  const { lang } = useLang();
  const { session, patch } = useSession();
  const { data: works, error } = useShelf(session.guestIds);
  const { data: people } = usePeople();
  const scroller = useRef<HTMLDivElement>(null);

  // The book that has been taken off the shelf: it leaves the row and flies —
  // out, turned, opened, dropped — and the room changes as it lands.
  const [flight, setFlight] = useState<TakeFlight | null>(null);
  const words = WORDS[lang];
  const title = (w: { titleZh: string; titleEn: string }) => (lang === 'zh' ? w.titleZh : w.titleEn);

  // Removed this visit. The shelf list came from the API and will not change
  // until the next mount, so removal is remembered here.
  const [gone, setGone] = useState<string[]>([]);
  // Removing is a two-step: the word turns into the question, and only the
  // second press takes the book.
  const [dropping, setDropping] = useState('');
  // Guests' own books first (useShelf orders them), but only the ones whose
  // text is on file.
  const all = (works ?? []).filter((w) => w.hasText && !gone.includes(w.id));

  // One strip of books, as long as the library is. This table's own books
  // stand first (useShelf orders them that way); the rest of the shelf runs
  // on to the right, past the edge of the shop window. The arrows below walk
  // along the plank one book at a time, so the shelf is never spread out in
  // full — you meet the next book when you get there.

  const [adding, setAdding] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftText, setDraftText] = useState('');
  const [picked, setPicked] = useState('');
  const [busy, setBusy] = useState(false);
  const [trouble, setTrouble] = useState('');

  const zh = lang === 'zh';
  const key = 'rooms:shelf:order';
  const [order, setOrder] = useState<string[]>(() => {
    try {
      const ids = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(ids) ? ids : [];
    } catch { return []; }
  });
  const positions = new Map(order.map((id, i) => [id, i]));
  const rank = (id: string) => positions.get(id) ?? order.length;
  all.sort((a, b) => rank(a.id) - rank(b.id));
  const shelf = all;
  const [selected, select] = useState(session.workId ?? '');
  const current = shelf.find(w => w.id === selected) ?? shelf[0];
  const index = shelf.indexOf(current);
  // Only a window of the shelf stands on the plank at any time — the book in
  // hand sits mid-row, and the next ones are still to the right, off the end.
  // The arrows walk the window along, one book at a time, so the library is
  // met in order instead of being tipped out in full.
  const VISIBLE = 8;
  const start = Math.max(0, Math.min(index - Math.floor(VISIBLE / 2), shelf.length - VISIBLE));
  const win = shelf.slice(start, start + VISIBLE);
  const solo = session.guestIds.length === 1;
  const heading = variant === 'swap'
    ? (solo ? (zh ? '换一本' : 'Change the book') : words.swapLede)
    : (solo ? (zh ? '选一本，一起读' : 'Read together') : words.lede);
  const [reading, setReading] = useState(false);
  const [drag, setDrag] = useState<{ id: string; dx: number; target: number } | null>(null);
  const press = useRef<{ x: number; left: number; mode: 'wait' | 'move' | 'pan'; timer: number } | null>(null);
  const hover = useRef(0);
  const hoverAfter = useRef(0);
  const suppressed = useRef(false);
  const row = useRef<HTMLDivElement>(null);
  const active = useRef<HTMLButtonElement>(null);

  function move(i: number, to: number) {
    if (i === to || !win[to] || !win[i]) return;
    // Reordering works on the whole shelf, not only what is standing in the
    // window, so a book walked past keeps its place.
    const ids = all.map(w => w.id);
    const from = ids.indexOf(win[i].id);
    const at = ids.indexOf(win[to].id);
    if (from < 0 || at < 0) return;
    ids.splice(at, 0, ...ids.splice(from, 1));
    setOrder(ids);
    try { localStorage.setItem(key, JSON.stringify(ids)); } catch { /* this visit */ }
  }
  // Two ways in: a book is touched in the window (a row index), or the arrows
  // below walk the shelf (a shelf index). Everything funnels through pick().
  function pick(g: number) {
    const w = shelf[g];
    if (!w) return;
    hoverAfter.current = performance.now() + 400;
    select(w.id);
    window.clearTimeout(hover.current);
  }
  function choose(i: number) { if (win[i]) pick(start + i); }

  // The jacket of the book standing first is on screen before anyone has
  // touched the shelf, and an async-decoded photo can still be blank at that
  // first paint. Waking the files up here means every flip has its picture.
  useEffect(() => {
    for (const w of shelf) {
      const src = coverOf(w.id);
      if (src) new Image().src = src;
    }
  }, [shelf.length]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      const before = el.scrollLeft;
      el.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      if (el.scrollLeft !== before) e.preventDefault();
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', wheel);
      window.clearTimeout(hover.current);
      window.clearTimeout(press.current?.timer);
    };
  }, [!!current]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const el = scroller.current;
      const button = active.current;
      if (!el || !button || press.current) return;
      const bounds = el.getBoundingClientRect();
      const box = button.getBoundingClientRect();
      const dx = Math.max(0, box.right - bounds.right + 16) + Math.min(0, box.left - bounds.left - 16);
      if (dx) el.scrollBy({ left: dx, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }, 370);
    return () => clearTimeout(timer);
  }, [current?.id, order]);

  function begin(e: React.PointerEvent<HTMLButtonElement>, w: Work, i: number) {
    if (e.button !== 0 || !e.isPrimary || flight) return;
    window.clearTimeout(hover.current);
    suppressed.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
    const state: NonNullable<typeof press.current> = {
      x: e.clientX, left: scroller.current!.scrollLeft, mode: 'wait', timer: 0,
    };
    press.current = state;
    state.timer = window.setTimeout(() => {
      state.mode = 'move';
      setDrag({ id: w.id, dx: 0, target: i });
    }, 320);
  }
  function slide(e: React.PointerEvent<HTMLButtonElement>, w: Work) {
    const state = press.current;
    if (!state || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const el = scroller.current!;
    const delta = e.clientX - state.x;
    if (state.mode === 'wait') {
      if (Math.abs(delta) < 5) return;
      window.clearTimeout(state.timer);
      state.mode = e.pointerType === 'touch' && el.scrollWidth > el.clientWidth ? 'pan' : 'move';
    }
    suppressed.current = true;
    if (state.mode === 'pan') { el.scrollLeft = state.left - delta; return; }
    const bounds = el.getBoundingClientRect();
    if (e.clientX < bounds.left + 24) el.scrollLeft -= 12;
    if (e.clientX > bounds.right - 24) el.scrollLeft += 12;
    const dx = delta + el.scrollLeft - state.left;
    const buttons = Array.from(row.current!.querySelectorAll('button'));
    const source = e.currentTarget;
    const center = source.offsetLeft + source.offsetWidth / 2 + dx;
    const target = buttons.filter(b => b !== source && b.offsetLeft + b.offsetWidth / 2 < center).length;
    setDrag({ id: w.id, dx, target });
  }
  function finish(i: number, commit: boolean) {
    window.clearTimeout(press.current?.timer);
    press.current = null;
    if (drag) {
      hoverAfter.current = performance.now() + 400;
      suppressed.current = true;
      if (commit) move(i, drag.target);
      setDrag(null);
    }
  }
  const authorOf = (personId: string | null) => {
    const p = personId ? people?.find((x) => x.id === personId) : undefined;
    return p ? (lang === 'zh' ? p.nameZh : p.nameEn) : '';
  };
  // A book by someone who never sat here still has a name on its cover; a book
  // with no name at all is simply the reader's.
  const bylineOf = (w: { personId: string | null; source?: 'seed' | 'upload'; authorZh?: string; authorEn?: string }) =>
    authorOf(w.personId) || (lang === 'zh' ? w.authorZh : w.authorEn) || (w.source === 'upload' ? words.byReader : '');

  // A spine is two fingers wide: it takes the surname only. Two authors become
  // the first of them, and no name is ever set in full down a 40-pixel spine.


  const take = (
    w: { id: string; personId: string | null; source?: 'seed' | 'upload' },
    label: string,
    cloth: string,
    ink: string,
    h: number,
    el: HTMLElement,
  ) => {
    if (flight) return;
    window.clearTimeout(hover.current);
    play('paper');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || w.source === 'upload') {
      patch({ workId: w.id, bookAt: bookmark(w.id), bookTotal: 0 }); onDone(); return;
    }
    const box = el.getBoundingClientRect();
    setFlight({
      id: w.id,
      title: label,
      author: bylineOf(w),
      cloth,
      ink,
      left: box.left,
      top: box.top,
      width: 32,
      height: box.height,
      depth: Math.round(h * .66),
    });
  };

  const drop = async (w: Work) => {
    if (dropping !== w.id) { setDropping(w.id); return; }
    setDropping('');
    try {
      await api.removeUpload(w.id);
      setGone((list) => [...list, w.id]);

      // The book on the table cannot outlive its own text.
      if (session.workId === w.id) patch({ workId: null, bookAt: 0, bookTotal: 0 });
    } catch {
      setTrouble(words.dropBad);
    }
  };

  const upload = async () => {
    if (busy) return;
    if (!draftTitle.trim()) { setTrouble(words.badTitle); return; }
    if (draftText.trim().length < 120) { setTrouble(words.badText); return; }
    setBusy(true);
    setTrouble('');
    try {
      const made = await api.uploadWork({ title: draftTitle.trim(), text: draftText });
      patch({ workId: made.id, bookAt: 0, bookTotal: made.passages });
      onDone();
    } catch (e) {
      setTrouble(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section inert={!!flight} className="table-shelf" aria-label={heading}>
      <header className="shelf-heading">
        <h2>{heading}</h2>
        <button onClick={() => { setAdding(!adding); setTrouble(''); }} aria-expanded={adding}>{words.bring}</button>
      </header>
      {adding && (
        <form className="shelf-bring" onSubmit={(e) => { e.preventDefault(); void upload(); }}>
          <p className="bring-lede">{words.bringLede}</p>
          <label className="bring-row">
            <span>{words.title}</span>
            <input
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder={words.titleHint}
              maxLength={80}
              autoFocus
            />
          </label>
          <label className="bring-row">
            <span>{words.file}</span>
            <span className="bring-pick">
              <input
                type="file"
                accept=".txt,.md,text/plain,text/markdown"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setDraftText(await file.text());
                  setPicked(file.name);
                  if (!draftTitle.trim()) setDraftTitle(file.name.replace(/\.[^.]+$/, ''));
                  setTrouble('');
                }}
              />
              <b>{picked || words.filePick}</b>
              <small>{words.fileHint}</small>
            </span>
          </label>
          {trouble && <p className="bring-bad">{trouble}</p>}
          <div className="bring-actions">
            <button type="submit" className="bring-go" disabled={busy}>
              {busy ? words.uploading : words.upload}
            </button>
            <button type="button" className="bring-stop" onClick={() => { setAdding(false); setTrouble(''); }}>
              {words.cancel}
            </button>
          </div>
        </form>
      )}

      {current ? <>
        <div className="shelf-scroll" ref={scroller}>
          <div className="shelf-unit">
            <div className={'shelf-stage' + (flight ? ' lifting' : '')} ref={row}
              onPointerLeave={() => window.clearTimeout(hover.current)}>
              {win.map((w, i) => {
                const [cloth, ink] = bindingFor(w.id);
                const titleInk = titleInkFor(w.id);
                const label = title(w);
                // Few sizes, chosen from a short list: a shelf is stocked from
                // a handful of formats, not from a continuum, and four heights
                // beside four thicknesses read as stock rather than as a chart.
                const h = [218, 230, 242, 254][hash(w.id) % 4];
                const t = [31, 36, 42, 48][(hash(w.id) >> 2) % 4];
                const wide = current === w;
                const grabbed = drag?.id === w.id;
                const source = drag ? win.findIndex(b => b.id === drag.id) : -1;
                const shift = !drag || grabbed ? 0 : i > source && i <= drag.target ? -1 : i < source && i >= drag.target ? 1 : 0;
                const style = {
                  '--t': t + 'px', '--hb': h + 'px',
                  '--c': cloth, '--ink': ink, '--title-ink': titleInk,
                  // One size of lettering across the whole row. A shelf is
                  // stock, not a chart: type that swells with the book makes
                  // the thick volumes shout and the thin ones whisper, and the
                  // biggest spines stopped reading as spines at all. 13px is
                  // the foil size a hand-set spine would use; a title too long
                  // for its own height steps down instead of breaking into a
                  // second column (1.08 = glyph plus the track between).
                  '--fs': Math.min(13, (h - 46) / (Math.max(3, label.length) * 1.08)).toFixed(2) + 'px',
                  transform: grabbed ? `translateX(${drag.dx}px)` : shift ? `translateX(${shift * ((row.current?.children[source] as HTMLElement)?.offsetWidth + 2)}px)` : undefined,
                } as CSSProperties;
                return <button key={w.id} ref={wide ? active : null}
                  className={'book' + (grabbed ? ' held' : '') + (flight?.id === w.id ? ' taken' : '')}
                  aria-label={label + ' · ' + bylineOf(w)} aria-pressed={wide}
                  style={style} data-pattern={hash(w.id) % 4}
                  onPointerEnter={e => {
                    window.clearTimeout(hover.current);
                    if (e.pointerType === 'mouse' && performance.now() > hoverAfter.current && !press.current && !wide && !flight && !reading)
                      hover.current = window.setTimeout(() => choose(i), 180);
                  }}
                  onPointerLeave={() => window.clearTimeout(hover.current)}
                  onPointerDown={e => begin(e, w, i)} onPointerMove={e => slide(e, w)}
                  onPointerUp={() => finish(i, true)} onPointerCancel={() => finish(i, false)}
                  onContextMenu={e => e.preventDefault()}
                  onKeyDown={e => {
                    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
                    e.preventDefault();
                    const step = e.key === 'ArrowLeft' ? -1 : 1;
                    if (e.altKey) move(i, i + step);
                    else pick(Math.max(0, Math.min(index + step, shelf.length - 1)));
                  }}
                  onClick={e => {
                    if (suppressed.current && e.detail) return;
                    choose(i);
                    if (wide || !e.detail) setReading(true);
                  }}>
                  <span className="book-spine">
                    <span className="spine-head" aria-hidden="true" />
                    <span className="spine-title">{label}</span>
                    <span className="spine-foot" aria-hidden="true" />
                  </span>
                  <span className="book-cover">
                    <CoverFace book={{ id: w.id, title: label, byline: bylineOf(w), year: w.year, zh, photo: coverOf(w.id) }}/>
                  </span>
                </button>;
              })}
            </div>
            <div className="shelf-plank" aria-hidden="true"/>
          </div>
        </div>
        <div className="shelf-details">
          <button disabled={!index} aria-label={zh ? '上一本' : 'Previous book'} onClick={() => pick(index-1)}>←</button>
          <div aria-live="polite">
            <strong>{title(current)}{current.isExcerpt && (zh ? '（节选）' : ' (excerpt)')}</strong>
            <p>{bylineOf(current)}{current.year && ' · ' + current.year}</p>
          </div>
          <button disabled={index === shelf.length-1} aria-label={zh ? '下一本' : 'Next book'} onClick={() => pick(index+1)}>→</button>
        </div>
        <div className="shelf-actions">
          <button onClick={() => setReading(true)}>{zh ? '翻开读' : 'Read'}</button>
          <button className="shelf-take" onClick={() => {
            if (active.current) take(current, title(current), ...bindingFor(current.id), active.current.offsetHeight, active.current);
          }}>{solo ? (variant === 'swap' ? (zh ? '换成这本' : 'Swap to this one') : (zh ? '带进这一间' : 'Bring it in')) : (zh ? '带到桌上' : 'Bring to the table')} →</button>
          {current.source === 'upload' && <button onClick={() => void drop(current)} onBlur={() => setDropping('')}>
            {dropping === current.id ? words.dropSure : words.drop}
          </button>}
        </div>
        <p className="shelf-note">{zh ? '滑动浏览 · 按住书脊拖动换位' : 'Slide to browse · Hold and drag to rearrange'}</p>
        {reading && <Reading key={current.id} id={current.id} title={title(current)} author={authorOf(current.personId)}
          onClose={() => setReading(false)} onDiscuss={bookAt => {
            patch({ workId: current.id, bookAt, bookTotal: 0 }); onDone();
          }}/>}
      </> : <p className="shelf-note">{error || (works ? words.empty : '…')}</p>}
      {!adding && trouble && <p role="alert">{trouble}</p>}
      <div className="shelf-foot">
      {variant === 'swap' && <button className="shelf-talk" onClick={onDone}>{zh ? '返回' : 'Back'}</button>}
      {variant === 'entry' ? (
        <button className="shelf-talk" onClick={onDone}>
          {solo ? (zh ? '不拿书，直接开口' : 'Just talk, no book') : words.talk}
        </button>
      ) : onClear ? (
        <button className="shelf-talk" onClick={() => { onClear(); onDone(); }}>{words.clear}</button>
      ) : null}
      </div>
      {flight && (
        <TakeBook
          flight={flight}
          onDone={() => { patch({ workId: flight.id, bookAt: bookmark(flight.id), bookTotal: 0 }); onDone(); }}
        />
      )}
    </section>
  );
}