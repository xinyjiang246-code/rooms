import { leafForCursor } from '../lib/readingCursor';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { api } from '../lib/api';
import { useLang } from '../lib/i18n';
import { bindingFor } from '../lib/bookLook';
import { play } from '../lib/audio';
import { setQuote } from '../lib/quote';
import './reading.css';

type Props = {
  id: string; title: string; author: string; from?: number;
  onClose: () => void;
  onDiscuss: (at: number) => void;
};

const SIZE_KEY = 'rooms:reader:size';
// Punctuation that must never open a leaf.
const PUNCT = '。，、；：？！）》」』”’…—·';
// Two leaves need about 500px each: the page's own margins plus a line that is
// still a line. Narrower than that — a phone, a browser side panel, a window on
// half the screen — the spread reads like two ribbons and the single leaf wins.
function oneLeaf(width: number) {
  return Math.min(width * 0.94, 64 * 16) / 2 < 500;
}
const THEME_KEY = 'rooms:reader:theme';
const inkKey = (id: string) => 'rooms:inks:' + id;

type Theme = 'paper' | 'night' | 'moss';
// The three faces a Chinese trade edition actually gets set in: 书宋 for novels,
// 楷体 for essays and letters, 仿宋 for anything that should read like a
// manuscript.
type Face = 'song' | 'kai' | 'fang';
const FACES: Face[] = ['song', 'kai', 'fang'];
const FACE_LABEL: Record<Face, [string, string, string]> = {
  song: ['宋', 'Song', '宋体'],
  kai: ['楷', 'Kai', '楷体'],
  fang: ['仿', 'Fang', '仿宋'],
};
const FACE_KEY = 'rooms:reader:face';
// Three pens are enough to sort a book's sentences: what struck you, what you
// disagree with, what you want to ask about. One more and the page starts to
// look like a study guide instead of a novel.
type Pen = 'y' | 'c' | 'r';
const PENS: Pen[] = ['y', 'c', 'r'];
const PANEL: Record<Pen, [string, string]> = {
  y: ['黄笔', 'yellow'], c: ['青笔', 'teal'], r: ['朱笔', 'red'],
};
type Ink = { i: number; s: number; e: number; c: Pen };

function storedSize() {
  try {
    const n = Number(localStorage.getItem(SIZE_KEY));
    return Number.isFinite(n) && n >= 0.85 && n <= 1.55 ? n : 1.07;
  } catch { return 1.07; }
}
function storedFace(): Face {
  try {
    const v = localStorage.getItem(FACE_KEY);
    return v === 'kai' || v === 'fang' ? v : 'song';
  } catch { return 'song'; }
}
function storedTheme(): Theme {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === 'night' || v === 'moss' ? v : 'paper';
  } catch { return 'paper'; }
}
function storedInks(id: string): Ink[] {
  try {
    const raw = JSON.parse(localStorage.getItem(inkKey(id)) || '[]');
    if (!Array.isArray(raw)) return [];
    // Marks saved before the pens existed carry no colour; they are yellow.
    return raw
      .filter((k): k is Ink => !!k && typeof k.i === 'number' && typeof k.s === 'number' && typeof k.e === 'number')
      .map(k => ({ ...k, c: PENS.includes(k.c) ? k.c : 'y' }));
  } catch { return []; }
}

// Everything a pen is about to touch comes out, with the parts that hang past it
// put back as their own narrower marks.
function cut(list: Ink[], i: number, s: number, e: number): Ink[] {
  const out: Ink[] = [];
  list.forEach(k => {
    if (k.i !== i || k.e <= s || k.s >= e) { out.push(k); return; }
    if (k.s < s) out.push({ ...k, e: s });
    if (k.e > e) out.push({ ...k, s: e });
  });
  return out;
}

export function bookmark(id: string) {
  try { return Math.max(0, Number(localStorage.getItem('rooms:mark:' + id)) || 0); }
  catch { return 0; }
}

// A leaf is a run of slices, not a run of paragraphs: a paragraph too long for
// what is left of the page is broken at a line boundary and carried over, the
// way a printed book carries it over. Nothing is ever cut off mid-line.
type Slice = { i: number; s: number; e: number };
type Leaf = Slice[];

// A first guess at where the leaves fall, from character counts. It only has
// to hold up for the frame it takes the real measurement below: an estimate
// that leans long fills the first page, and the measurement then corrects it.
function leaves(text: string[]) {
  const pages: Leaf[] = [];
  let used = 0;
  text.forEach((p, i) => {
    const length = p.replace(/[ -~]{2}/g, 'x').length + 18;
    if (!pages.length || used + length > 380) { pages.push([]); used = 0; }
    pages.at(-1)!.push({ i, s: 0, e: p.length });
    used += length;
  });
  return pages;
}

export function Reading({ id, title, author, from = bookmark(id), onClose, onDiscuss }: Props) {
  const zh = useLang().lang === 'zh';
  const dialog = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState<string[]>([]);
  const [excerpt, setExcerpt] = useState(false);
  const [error, setError] = useState(false);
  // Where the reader is, and the passage they actually put a hand on. The
  // position moves on its own as pages turn; the anchor is only ever set by a
  // deliberate press, so an opened book shows clean type until you choose one.
  const [cursor, setCursor] = useState({ paragraph: from, offset: 0 });
  const at = cursor.paragraph;
  function setAt(paragraph: number, offset = 0) {
    setCursor({ paragraph, offset });
  }
  const [anchor, setAnchor] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  // One page unless two columns can each still hold a readable line: a phone, a
  // browser side panel and a half-screen window all get the single leaf.
  const [single, setSingle] = useState(() => oneLeaf(innerWidth));
  const [size, setSize] = useState(storedSize);
  const [theme, setTheme] = useState<Theme>(storedTheme);
  const [face, setFace] = useState<Face>(storedFace);
  const [inks, setInks] = useState<Ink[]>(() => storedInks(id));
  const [chip, setChip] = useState<{ x: number; y: number; i: number; s: number; e: number; has: Pen | null; text: string } | null>(null);
  const [copied, setCopied] = useState<'idle' | 'done' | 'denied'>('idle');
  const [margin, setMargin] = useState(false);
  const chipBox = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Leaf[]>([]);
  const pagesRef = useRef<Leaf[]>([]);
  const spread = useRef<HTMLDivElement>(null);
  const guess = useMemo(() => leaves(text), [text]);
  const nav = pages.length && (pages.at(-1)?.at(-1)?.i ?? 0) < text.length ? pages : guess;
  const page = leafForCursor(nav, cursor);
  const start = single ? page : page - page % 2;
  const stride = single ? 1 : 2;
  const needle = query.trim().toLowerCase();
  const matches = useMemo(() => needle ? text.flatMap((p, i) => p.toLowerCase().includes(needle) ? [i] : []) : [], [needle, text]);

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    // A modal focuses its first button, which would leave that button ringed as
    // though the reader had just pressed it. The sheet itself takes the focus.
    el.querySelector<HTMLElement>('.reader-wrap')?.focus();
    const resize = () => setSingle(oneLeaf(innerWidth));
    window.addEventListener('resize', resize);
    window.visualViewport?.addEventListener('resize', resize);
    // The window can change width without a resize event in this page's life —
    // zoom, a side panel opening, a phone keyboard. The root element's own box
    // is the honest signal, so the leaves follow it.
    const root = new ResizeObserver(resize);
    root.observe(document.documentElement);
    // Locking the page must not change its width: taking the scrollbar away
    // widens the viewport by its width, and the room underneath reflows and
    // snaps back when the book closes. The gap the scrollbar leaves is paid for
    // in padding for as long as the lock is on.
    const previous = document.body.style.overflow;
    const previousPad = document.body.style.paddingRight;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    return () => {
      el.close();
      window.removeEventListener('resize', resize);
      window.visualViewport?.removeEventListener('resize', resize);
      root.disconnect();
      document.body.style.overflow = previous;
      document.body.style.paddingRight = previousPad;
    };
  }, []);
  useEffect(() => {
    try { localStorage.setItem(SIZE_KEY, String(size)); } catch { /* private */ }
  }, [size]);
  useEffect(() => {
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* private */ }
  }, [theme]);
  useEffect(() => {
    try { localStorage.setItem(FACE_KEY, face); } catch { /* private */ }
  }, [face]);
  useEffect(() => {
    try { localStorage.setItem(inkKey(id), JSON.stringify(inks)); } catch { /* private */ }
  }, [inks, id]);
  useEffect(() => {
    let live = true;
    api.bookText(id).then(({ passages, isExcerpt }) => {
      if (!live) return;
      setExcerpt(isExcerpt);
      setText(passages);
      setCursor(position => passages[position.paragraph] ? position : { paragraph: 0, offset: 0 });
      setError(!passages.length);
    }).catch(() => { if (live) setError(true); });
    return () => { live = false; };
  }, [id]);
  useEffect(() => {
    if (!text.length) return;
    try { localStorage.setItem('rooms:mark:' + id, String(at)); } catch { /* private browsing */ }
    const target = dialog.current?.querySelector<HTMLElement>('[aria-current="true"]');
    (target?.querySelector('mark') ?? target)?.scrollIntoView({ block: 'nearest' });
  }, [at, id, text, single, needle]);

  // Pagination is measured, not counted. A leaf that stops at a character
  // quota leaves half the page blank, which reads as a printout rather than a
  // book, so the paragraphs are laid out once off-screen at the leaf's exact
  // width and the page breaks fall where the paper actually ends.
  useLayoutEffect(() => {
    if (!text.length) { setPages([]); return; }
    const host = spread.current?.querySelector<HTMLElement>('.reader-text');
    if (!host) return;
    // The measuring leaf is a bare copy of the real one, dropped beside it out
    // of sight. A copy of the element carries its own inherited type and its own
    // width, which a detached box with a hand-copied class does not.
    const shell = host.cloneNode(false) as HTMLElement;
    const style = shell.style;
    style.position = 'absolute';
    style.left = '-9999px';
    style.top = '0';
    style.visibility = 'hidden';
    style.pointerEvents = 'none';
    host.parentElement?.appendChild(shell);
    const measure = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (width < 40 || height < 40) return;
      shell.style.width = width + 'px';
      shell.style.height = height + 'px';
      shell.textContent = '';
      const line = parseFloat(getComputedStyle(host).lineHeight) || 30;
      const next: Leaf[] = [];
      let cur: Leaf = [];
      const clear = () => { shell.textContent = ''; };
      const close = () => { if (cur.length) next.push(cur); cur = []; clear(); };
      const para = (body: string, from: number, to: number) => {
        const p = document.createElement('p');
        p.className = 'para';
        p.dataset.s = String(from);
        p.textContent = body.slice(from, to);
        shell.appendChild(p);
        return p;
      };
      const over = () => shell.scrollHeight > height + 1;
      // How tall a run of text is on its own; siblings do not change it.
      const tall = (body: string, from: number, to: number) => {
        const p = para(body, from, to);
        // offsetHeight, not the bounding rect: the sheet is still scaling open
        // when the first pass runs, and a rect would report that scale (a page
        // measured at 0.2 of its height fits one line, and every leaf stops
        // short of the paper).
        const h = p.offsetHeight;
        p.remove();
        return h;
      };
      // Does body[from, to) still end inside the paper, on top of what this leaf
      // already carries?
      const fits = (body: string, from: number, to: number) => {
        const p = para(body, from, to);
        const ok = !over();
        p.remove();
        return ok;
      };
      // The furthest point the paragraph can be broken at, or 0 when breaking it
      // would leave an orphan line at the top of the next leaf.
      const breakAt = (body: string, from: number) => {
        let lo = from + 1;
        let hi = body.length - 1;
        let best = 0;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          if (fits(body, from, mid)) { best = mid; lo = mid + 1; } else { hi = mid - 1; }
        }
        if (!best) return 0;
        // Two lines at least at the head, so a leaf never opens on a scrap. The
        // tail is allowed to be shorter: refusing the cut there would leave the
        // leaf a third empty just to avoid a single line running over, and on a
        // narrow page that happens on almost every paragraph.
        // A cut can leave a full stop alone at the head of the next leaf. Take
        // the punctuation onto this leaf if there is still room for it;
        // otherwise end the leaf one character earlier, so the next one opens
        // on a word instead of on a mark.
        let cut = best;
        if (cut < body.length && PUNCT.includes(body[cut])) {
          let up = cut;
          while (up < body.length && PUNCT.includes(body[up])) up++;
          if (fits(body, from, up)) cut = up;
          else while (cut > from + 1 && PUNCT.includes(body[cut])) cut--;
        }
        return tall(body, from, cut) >= line * 1.2 ? cut : 0;
      };
      text.forEach((body, i) => {
        let from = 0;
        while (from < body.length) {
          // Keep the accepted text in the measuring leaf: what fits is cumulative.
          const p = para(body, from, body.length);
          if (!over()) { cur.push({ i, s: from, e: body.length }); return; }
          p.remove();
          const cut = breakAt(body, from);
          if (cut > from) {
            para(body, from, cut);
            cur.push({ i, s: from, e: cut });
            close();
            from = cut;
          } else if (cur.length) {
            close();          // try the paragraph again at the top of a fresh leaf
          } else {
            // Nothing of it fits: it fills this leaf and runs on, rather than
            // being cut off at the margin.
            para(body, from, body.length);
            cur.push({ i, s: from, e: body.length });
            from = body.length;
          }
        }
      });
      close();
      const prev = pagesRef.current;
      const same = prev.length === next.length
        && prev.every((p, k) => p.length === next[k]?.length
          && p.every((x, n) => x.i === next[k][n]?.i && x.s === next[k][n]?.s));
      if (!same) { pagesRef.current = next; setPages(next); }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    // Web fonts land after the first pass and change every line's height; the
    // leaves have to be measured again once they are actually in place.
    let live = true;
    // The first pass runs while the leaf is still settling: the dialog is being
    // sized, the stored type size is being applied, the faces may not be in yet.
    // Measuring there yields leaves that stop a hand's width short of the paper,
    // so measure again once the box has actually stopped moving.
    let tick = 0;
    const again = (ms: number) => {
      window.clearTimeout(tick);
      tick = window.setTimeout(() => { if (live) measure(); }, ms);
    };
    requestAnimationFrame(() => requestAnimationFrame(() => { if (live) measure(); }));
    again(220);
    document.fonts?.ready.then(() => { if (live) { measure(); again(60); } }).catch(() => { /* no fonts api */ });
    return () => { live = false; window.clearTimeout(tick); ro.disconnect(); shell.remove(); };
  }, [text, size, single, face]);
  function turn(direction: number) {
    const next = nav[start + stride * direction];
    if (next) { setAt(next[0].i, next[0].s); setAnchor(null); play('paper'); }
  }
  function find() {
    if (!matches.length) return;
    const i = matches.find(i => i > at) ?? matches[0];
    setAt(i);
    setAnchor(i);
  }

  // A leaf of text, with whatever the reader has underlined in it and whatever
  // the search caught. Both are ranges, so both are drawn the same way. A slice
  // starts partway into its paragraph, so both the text and the marks are taken
  // from that offset.
  function paragraph({ i, s, e }: Slice): ReactNode {
    const source = text[i] ?? '';
    const from = s;
    const to = Math.min(e, source.length);
    const hit = needle ? source.toLowerCase().indexOf(needle) : -1;
    const ranges: { s: number; e: number; ink: Pen | null }[] = inks
      .filter(k => k.i === i && k.e > from && k.s < to)
      .map(k => ({ s: Math.max(k.s, from), e: Math.min(k.e, to), ink: k.c }));
    if (hit >= 0 && hit < to && hit + needle.length > from) {
      ranges.push({ s: Math.max(hit, from), e: Math.min(hit + needle.length, to), ink: null });
    }
    ranges.sort((a, b) => a.s - b.s);
    const out: ReactNode[] = [];
    let cursor = from;
    ranges.forEach((r, n) => {
      if (r.s < cursor) return;
      if (r.s > cursor) out.push(source.slice(cursor, r.s));
      out.push(<mark key={n} className={r.ink ? 'ink ink-' + r.ink : 'hit'}>{source.slice(r.s, r.e)}</mark>);
      cursor = r.e;
    });
    if (cursor < to) out.push(source.slice(cursor, to));
    return out;
  }

  // The band is laid out at the left edge first so it can take its natural
  // width — measuring it at the selection would shrink it to the space left on
  // that side, and its buttons would wrap on a narrow page.
  useLayoutEffect(() => {
    const el = chipBox.current;
    if (!el || !chip) return;
    // Pin it to the left edge and read the width there: React leaves the inline
    // style alone when the value it wants is the one it already had, and a width
    // measured from the previous selection would wrap the buttons.
    // Read the band at its widest: laid out where the selection is, it would be
    // squeezed into the space to the right and drop a button onto another line.
    el.style.left = '0px';
    el.style.maxWidth = 'none';
    el.style.width = 'max-content';
    // A pixel or two of slack: at exactly its content width the last button can
    // round onto a second line.
    const width = Math.min(Math.ceil(el.offsetWidth) + 2, window.innerWidth - 20);
    el.style.maxWidth = '';
    el.style.width = width + 'px';
    const half = width / 2;
    el.style.left = Math.min(Math.max(chip.x, half + 10), window.innerWidth - half - 10) + 'px';
  }, [chip]);

  // Selecting a line raises one small band above it: underline, or take the
  // line back out. Nothing is written into the text until the reader says so.
  function selected() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) { setChip(null); return; }
    const range = sel.getRangeAt(0);
    const node = range.commonAncestorContainer;
    const host = (node instanceof Element ? node : node.parentElement)?.closest<HTMLElement>('.para');
    if (!host || !dialog.current?.contains(host)) { setChip(null); return; }
    const i = Number(host.dataset.i);
    const lead = document.createRange();
    lead.selectNodeContents(host);
    lead.setEnd(range.startContainer, range.startOffset);
    const s = Number(host.dataset.s || 0) + lead.toString().length;
    const e = s + range.toString().length;
    if (e <= s) { setChip(null); return; }
    const box = range.getBoundingClientRect();
    setChip({
      x: box.left + box.width / 2, y: box.top, i, s, e,
      has: inks.find(k => k.i === i && k.s < e && k.e > s)?.c ?? null,
      text: range.toString(),
    });
  }

  // Two ways to carry a line out: onto the machine's clipboard, or straight into
  // the conversation, where the guests will see exactly what was lifted.
  async function copy() {
    if (!chip) return;
    try {
      await navigator.clipboard.writeText(chip.text);
      setCopied('done');
      window.setTimeout(() => { setCopied('idle'); setChip(null); }, 900);
    } catch {
      // No clipboard permission: the text is still selected under the band, so
      // say which key finishes the job instead of failing silently.
      setCopied('denied');
      window.setTimeout(() => setCopied('idle'), 1600);
    }
  }

  function carry() {
    if (!chip) return;
    const body = chip.text.trim();
    window.getSelection()?.removeAllRanges();
    setChip(null);
    setQuote({ text: body, workId: id, at: chip.i });
    onDiscuss(chip.i);
  }

  // A pen takes over whatever part of the line was already marked, so putting a
  // second colour on a sentence replaces the first instead of stacking two
  // washes on top of each other.
  function paint(c: Pen) {
    if (!chip) return;
    const { i, s, e } = chip;
    setInks(prev => [...cut(prev, i, s, e), { i, s, e, c }].sort((a, b) => a.i - b.i || a.s - b.s));
    window.getSelection()?.removeAllRanges();
    setChip(null);
    play('pencil');
  }

  function unmark() {
    if (!chip) return;
    const { i, s, e } = chip;
    setInks(prev => cut(prev, i, s, e));
    window.getSelection()?.removeAllRanges();
    setChip(null);
  }
  return createPortal(<dialog className="reader" ref={dialog} aria-label={title}
    data-theme={theme}
    data-face={face}
    data-single={single ? 'true' : undefined}
    style={{ '--cloth': bindingFor(id)[0], '--reader-size': size + 'rem' } as CSSProperties}
    onCancel={onClose} onClick={e => { if (e.target === dialog.current) onClose(); }}
    onKeyDown={e => {
      e.stopPropagation();
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowRight') turn(1);
      if (e.key === 'ArrowLeft') turn(-1);
    }}>
    <div className="reader-wrap" tabIndex={-1} data-loading={text.length || error ? undefined : 'true'}>
      <header>
        <strong>{title}{excerpt && (zh ? '（节选）' : ' (excerpt)')}</strong>
        {text.length ? (
          <form onSubmit={e => { e.preventDefault(); find(); }}>
            <input aria-label={zh ? '书内搜索' : 'Search book'} type="search" placeholder={zh ? '在书里找一句话' : 'Search this book'}
              value={query} onChange={e => setQuery(e.target.value)} />
            <button disabled={!matches.length} type="submit">{zh ? '下一处' : 'Next'} ↓</button>
          </form>
        ) : null}
        <div className="reader-settings">
          <button onClick={() => setSize(n => Math.max(0.85, +(n - 0.06).toFixed(2)))}
            aria-label={zh ? '字号小一点' : 'Smaller type'} title={zh ? '字号小一点' : 'Smaller type'}>A−</button>
          <button onClick={() => setSize(n => Math.min(1.55, +(n + 0.06).toFixed(2)))}
            aria-label={zh ? '字号大一点' : 'Larger type'} title={zh ? '字号大一点' : 'Larger type'}>A+</button>
          <button className="reader-face" onClick={() => {
            play('tick');
            setFace(f => FACES[(FACES.indexOf(f) + 1) % FACES.length]);
          }} aria-label={zh ? FACE_LABEL[face][2] : 'Typeface'} title={zh ? FACE_LABEL[face][2] : 'Typeface'}>
            <span>{zh ? FACE_LABEL[face][0] : FACE_LABEL[face][1]}</span>
          </button>
          <span className="reader-swatches" role="group" aria-label={zh ? '纸的颜色' : 'Page colour'}>
            {(['paper', 'night', 'moss'] as Theme[]).map(name => (
              <button key={name} type="button" className={'swatch ' + name} aria-pressed={theme === name}
                aria-label={zh ? { paper: '纸白', night: '夜黑', moss: '护眼绿' }[name] : { paper: 'Paper', night: 'Night', moss: 'Moss' }[name]}
                title={zh ? { paper: '纸白', night: '夜黑', moss: '护眼绿' }[name] : { paper: 'Paper', night: 'Night', moss: 'Moss' }[name]}
                onClick={() => { play('tick'); setTheme(name); }} />
            ))}
          </span>
          <button onClick={onClose}>{zh ? '合上' : 'Close'} ×</button>
        </div>
      </header>
      {text.length ? <>
        <div className="reader-spread" key={start} ref={spread}>
          {nav.slice(start, start + stride).map((leaf, n) =>
            <article key={leaf[0].i + ':' + leaf[0].s}>
              <header>{n === 0 ? author || title : title}<span>{start + n + 1}</span></header>
              <div className="reader-text" onMouseUp={selected} onTouchEnd={selected}>
                {leaf.map(part => (
                  <p key={part.i + ':' + part.s} className="para" data-i={part.i} data-s={part.s}
                    aria-current={anchor === part.i}
                    onClick={() => {
                      if (window.getSelection()?.isCollapsed) { setAt(part.i, part.s); setAnchor(part.i); }
                    }}>
                    {paragraph(part)}
                  </p>
                ))}
              </div>
            </article>)}
        </div>
        <div className="reader-progress">
          <button disabled={!start} onClick={() => turn(-1)} aria-label={zh ? '上一页' : 'Previous page'}>←</button>
          <input type="range" min="1" max={text.length} value={at + 1} aria-label={zh ? '跳转到段落' : 'Go to paragraph'} onChange={e => setAt(+e.target.value - 1)} />
          <button disabled={start + stride >= nav.length} onClick={() => turn(1)} aria-label={zh ? '下一页' : 'Next page'}>→</button>
        </div>
        <footer>
          <span>{anchor === null
            ? `${at + 1} / ${text.length}`
            : (zh ? `从第 ${anchor + 1} 段聊起 · ${at + 1} / ${text.length}` : `From passage ${anchor + 1} · ${at + 1} / ${text.length}`)}</span>
          <div className="reader-foot">
            {inks.length > 0 && (
              <button className="reader-margin" onClick={() => setMargin(true)}>
                {zh ? `划线 ${inks.length}` : `${inks.length} marked`}
              </button>
            )}
            <button onClick={() => onDiscuss(anchor ?? at)}>{zh ? '从这段聊起' : 'Discuss this passage'} →</button>
          </div>
        </footer>

        {margin && (
          <div className="margin" role="dialog" aria-label={zh ? '这本书的划线' : 'Marks in this book'}>
            <header>
              <span>{zh ? '这本书的划线' : 'Marked in this book'}</span>
              <button onClick={() => setMargin(false)} aria-label={zh ? '合上' : 'Close'}>×</button>
            </header>
            {inks.length === 0
              ? <p className="margin-empty">{zh ? '还没划过。选中一句，挑一支笔。' : 'Nothing yet. Select a line, pick a pen.'}</p>
              : <ol>{inks.map(k => (
                <li key={`${k.i}:${k.s}:${k.c}`}>
                  <button className="margin-row" onClick={() => {
                    setAt(k.i, k.s); setAnchor(k.i); setMargin(false);
                  }}>
                    <i className={'pen pen-' + k.c} />
                    <span>{text[k.i]?.slice(k.s, k.e)}</span>
                    <em>¶ {k.i + 1}</em>
                  </button>
                  <button className="margin-drop" onClick={() => setInks(prev => prev.filter(x => !(x.i === k.i && x.s === k.s && x.e === k.e && x.c === k.c)))}
                    aria-label={zh ? '去掉这条' : 'Remove this mark'}>×</button>
                </li>
              ))}</ol>}
          </div>
        )}
        {chip && <div className="reader-chip" ref={chipBox} style={{ left: 0, top: Math.max(52, chip.y - 10) }}>
          {PENS.map(c => (
            <button key={c} className={'pen pen-' + c + (chip.has === c ? ' on' : '')} onClick={() => paint(c)}
              title={PANEL[c][zh ? 0 : 1]} aria-label={PANEL[c][zh ? 0 : 1]} />
          ))}
          {chip.has && <button onClick={unmark}>{zh ? '取消划线' : 'Remove'}</button>}
          <button onClick={() => void copy()}>{copied === 'done' ? (zh ? '已复制' : 'Copied') : copied === 'denied' ? (zh ? '按 ⌘C' : 'Press ⌘C') : (zh ? '复制' : 'Copy')}</button>
          <button onClick={carry}>{zh ? '摘到对话 →' : 'Take in →'}</button>
        </div>}
      </> : error
        ? <p className="reader-wait">{zh ? '暂时读不到正文，请合上后重试。' : 'Text unavailable. Please reopen.'}</p>
        /* Until the type arrives the book is open on its title page: the one
           page every volume has before the body, and the honest thing to show
           while there is no body yet. No progress, no wording — a page. */
        : <div className="reader-titlepage" role="status" aria-label={zh ? '正在翻开' : 'Opening'}>
            <p className="tp-author">{author || title}</p>
            {author && <h2 className="tp-title">{title}</h2>}
          </div>}
    </div>
  </dialog>, document.body);
}
