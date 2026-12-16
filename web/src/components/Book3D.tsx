import './book3d.css';
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { play } from '../lib/audio';
import { useLang } from '../lib/i18n';

// A book you actually open. The object on the table is closed — cloth board,
// the page block showing at the fore-edge — and opening it turns the board all
// the way over on its hinge, past the endpaper, onto the first spread. From
// there every page turns from the right edge and falls to the left, with the
// next page already waiting underneath.
//
// The pages are real paper: real passages, set as a book sets them. Nothing is
// invented to fill a page.

export type BookPages = {
  title: string;
  author: string;
  cloth: string;
  ink: string;
  passages: string[];
  from: number;
  total: number;
};

type Props = {
  book: BookPages;
  /** Open at once, without the cover animation (the reader view does this). */
  startOpen?: boolean;
  className?: string;
  /** Called when the closed board is tapped; the reader view opens a layer. */
  onOpen?: () => void;
  onClose?: () => void;
  /** Arrow keys turn, Escape closes — only while the layer is up. */
  enableKeys?: boolean;
  /** Where the reader has got to, for the layer's own footer. */
  onSpread?: (spread: number, last: number) => void;
  /** No page count under the book: the layer keeps its own. */
  bare?: boolean;
  /** Called when the reader comes within a spread of the end of the text it
   *  holds — the caller fetches the next stretch of the book. */
  onNeedMore?: () => void;
};

// A page holds about this much type before it is full. Chinese sets denser
// than Latin, so the budget is by character count, not by words.
const PAGE_CHARS = 76;

export function paginate(passages: string[]): string[] {
  const pages: string[] = [];
  let current = '';
  const flush = () => { if (current) { pages.push(current); current = ''; } };
  for (const p of passages) {
    const t = p.replace(/\s+/g, ' ').trim();
    if (!t) continue;
    if (current && current.length + t.length + 1 > PAGE_CHARS) flush();
    current = current ? `${current} ${t}` : t;
    // One very long paragraph still has to break somewhere.
    while (current.length > PAGE_CHARS * 1.15) {
      pages.push(current.slice(0, PAGE_CHARS));
      current = current.slice(PAGE_CHARS);
    }
  }
  flush();
  return pages;
}

const TURN_MS = 620;

export function Book3D({ book, startOpen = false, className = '', onOpen, onClose, enableKeys = false, onSpread, bare = false, onNeedMore }: Props) {
  const { t } = useLang();
  const [open, setOpen] = useState(startOpen);
  const [spread, setSpread] = useState(0);
  const [dir, setDir] = useState<0 | 1 | -1>(0);
  const timer = useRef<number | null>(null);
  // Called from an effect, so it is held in a ref: a fresh arrow function on
  // every render would re-fire the effect and spin.
  const tell = useRef(onSpread);
  tell.current = onSpread;
  const want = useRef(onNeedMore);
  want.current = onNeedMore;

  const content = useMemo(() => paginate(book.passages), [book.passages]);
  // Spreads are pairs: the title page stands alone on the right, then content
  // runs left/right left/right from there.
  const last = content.length === 0 ? 0 : 1 + Math.floor((content.length - 1) / 2);
  const clamp = (n: number) => Math.max(0, Math.min(last, n));

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  useEffect(() => {
    if (!enableKeys) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose?.(); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enableKeys, spread, dir]);
  useEffect(() => { setSpread(0); setDir(0); setOpen(startOpen); }, [book.title, startOpen]);
  useEffect(() => { tell.current?.(spread, last); }, [spread, last]);
  // Running out of book is not a dead end: ask for the next window of paragraphs
  // before the reader reaches the last page held here.
  useEffect(() => {
    if (!open || last === 0) return;
    if (spread >= last - 1) want.current?.();
  }, [open, spread, last]);

  const leftOf = (n: number) => (n <= 0 ? null : content[2 * n - 2] ?? null);
  const rightOf = (n: number) => (n === 0 ? null : content[2 * n - 1] ?? null);

  function go(d: 1 | -1) {
    if (dir) return;
    const next = clamp(spread + d);
    if (next === spread) return;
    setDir(d);
    timer.current = window.setTimeout(() => {
      setSpread(next);
      setDir(0);
    }, TURN_MS);
  }

  // Underneath the leaf: a forward turn reveals the next page already; a
  // backward turn has already given the left page away. Standing still, both
  // pages are simply the spread.
  const stillLeft = leftOf(dir === -1 ? clamp(spread - 1) : spread);
  const stillRight = rightOf(dir === 1 ? clamp(spread + 1) : spread);
  const leafFront = dir === 1 ? rightOf(spread) : rightOf(clamp(spread - 1));
  const leafBack = dir === 1 ? leftOf(clamp(spread + 1)) : leftOf(spread);

  const style = {
    '--c': book.cloth,
    '--ink': book.ink,
  } as CSSProperties;

  return (
    <div className={`b3${open ? ' open' : ''}${dir ? ' turning' : ''} ${className}`} style={style}>
      <div className="b3-stage">
        <div className="b3-shadow" aria-hidden="true" />
        <div className="b3-book">
          {/* the page block: the thickness of the book, seen at the fore-edge */}
          <span className="b3-block" aria-hidden="true" />

          <div className="b3-half left" aria-hidden="true">
            {/* the endpaper is only ever seen before the first page of text */}
            {!stillLeft && <span className="b3-endpaper" />}
            <span className="b3-page">{stillLeft}</span>
          </div>

          <div className="b3-half right">
            <span className="b3-page">
              {spread === 0 && !dir ? (
                <span className="b3-title-page">
                  <span className="b3-title">{book.title}</span>
                  <span className="b3-rule" />
                  <span className="b3-author">{book.author}</span>
                </span>
              ) : stillRight}
            </span>
          </div>

          {dir !== 0 && (
            <div className={`b3-leaf ${dir === 1 ? 'fwd' : 'back'}`} aria-hidden="true">
              <span className="b3-face front"><span className="b3-page">{leafFront}</span></span>
              <span className="b3-face back"><span className="b3-page">{leafBack}</span></span>
            </div>
          )}

          {/* A div, not a button: Chrome does not cull the back face of a 3D
              child inside a form control, and the endpaper painted over the
              board. Role and keys are restored by hand. */}
          <div
            className="b3-cover"
            role="button"
            tabIndex={0}
            aria-expanded={open}
            aria-label={open ? t.bookClose : t.bookOpen}
            onClick={() => {
              play('paper');
              if (!open && onOpen) { onOpen(); return; }
              setOpen((v) => !v);
            }}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              play('paper');
              if (!open && onOpen) { onOpen(); return; }
              setOpen((v) => !v);
            }}
          >
            <span className="b3-cover-face out">
              <span className="b3-blind" />
              <span className="b3-cover-title">{book.title}</span>
              <span className="b3-cover-author">{book.author}</span>
            </span>
            <span className="b3-cover-face in"><span className="b3-endpaper" /></span>
          </div>
        </div>
      </div>

      {open && (
        <>
          <button type="button" className="b3-turn left" onClick={() => go(-1)} aria-label={t.bookBack} disabled={spread === 0 || dir !== 0} />
          <button type="button" className="b3-turn right" onClick={() => go(1)} aria-label={t.bookFwd} disabled={spread >= last || dir !== 0} />
          {!bare && (
            <p className="b3-count">
              <span>{spread} / {last}</span>
              {book.total ? <span className="b3-note">第 {book.from + 1}–{book.from + book.passages.length} 段 · 共 {book.total} 段</span> : null}
            </p>
          )}
        </>
      )}
    </div>
  );
}