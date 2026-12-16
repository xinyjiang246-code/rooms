import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { useExcerpts, usePeople, useWork } from '../lib/hooks';
import { useSession } from '../lib/session';
import { bindingFor } from '../lib/bookLook';
import { takeLanding } from '../lib/handoff';
import { Reading } from './Reading';

// Draw the spread in the plane of the desk. Both paper blocks rise from
// the binding, while the rigid boards underneath rest flat on the wood.
function Spread() {
  return <svg className="leaf-art" viewBox="0 0 310 176" aria-hidden="true">
    <defs>
      <linearGradient id="leaf-paper">
        <stop stopColor="#e7d3ae"/><stop offset=".12" stopColor="#fbf0d6"/>
        <stop offset=".62" stopColor="#fffdf2"/><stop offset=".82" stopColor="#fcf5e1"/>
        <stop offset=".96" stopColor="#e4d3b4"/><stop offset="1" stopColor="#b9a180"/>
      </linearGradient>
      <linearGradient id="leaf-edge" x2="0" y2="1">
        <stop stopColor="#fdf0cb"/><stop offset="1" stopColor="#b69668"/>
      </linearGradient>
    </defs>
    <path d="M26 26H284L308 157Q308 161 304 161H165Q155 166 145 161H6Q2 161 2 157Z"
      fill="var(--c)" stroke="#392619" strokeOpacity=".65" strokeWidth="2"/>
    <path d="M3 155H145Q155 161 165 155H307V160H165Q155 165 145 160H3Z" opacity=".32"/>
    {[false,true].map(right => <g key={String(right)} transform={right ? 'translate(310) scale(-1 1)' : ''}>
      <path d="M10 137Q117 115 155 141V157Q124 148 10 154Z" fill="url(#leaf-edge)"/>
      {[0,1,2,3].map(i => <path key={i} d={`M10 ${141+i*3.7} Q117 ${120+i*8} 155 ${145+i*3}`}
        fill="none" stroke="#896241" strokeWidth=".85" opacity=".55"/>)}
      <path d="M10 138L30 23 32 12 16 134 10 154Z" fill="#dbc59e"/>
      <path d="M32 12C79 9 118 -4 155 19V143C116 118 60 133 10 138Z"
        fill="url(#leaf-paper)" stroke="#a7895d" strokeWidth=".85"/>
      <path d="M32 13C79 10 118 -3 154 20" stroke="#fffdf0" strokeWidth="1.7" fill="none"/>
      <path d="M14 136C64 131 116 117 153 143" stroke="#fffbed" strokeWidth="1.5" fill="none"/>
    </g>)}
    <path d="M154 20V144" stroke="#a0845c" strokeWidth="1.3"/>
    <path d="M153 140Q154 157 141 174L147 172 150 176Q161 156 159 143Z" fill="#a33421"/>
    <path d="M154 142Q155 157 144 172" stroke="#df6444" strokeWidth="2" fill="none"/>
  </svg>;
}

export function TableBook({ onSwap }: { onSwap: () => void }) {
  const { t, lang } = useLang();
  const { session, patch } = useSession();
  const { data: people } = usePeople();
  // The book on the table is asked for by id, not looked up in the shelf: a book
  // put there a moment ago is not in any shelf list yet.
  const { data: work } = useWork(session.workId ?? '');
  const { data, error } = useExcerpts(session.workId ?? '', session.bookAt);
  const passages = data?.passages ?? [];
  const [reading, setReading] = useState(false);
  const shell = useRef<HTMLElement>(null);

  // A book that has just been taken off the shelf arrives from the air: the
  // flight hands over the rectangle the book had when it let go, and the book
  // starts there and settles onto the table. Without this the flight ends and a
  // smaller book simply blinks into place somewhere else. Timers, not frames:
  // they still fire in a throttled tab, a frozen frame loop would strand it.
  useEffect(() => {
    const from = takeLanding();
    const el = shell.current;
    if (!from || !el || !from.w) return;
    const to = el.getBoundingClientRect();
    if (!to.width) return;
    el.style.transformOrigin = 'left top';
    el.style.transform =
      `translate3d(${from.x - to.x}px, ${from.y - to.y}px, 0) scale(${Math.min(2.4, Math.max(0.5, from.w / to.width))})`;
    // both timers run to the end even if React tears the effect down and sets it
    // up again (it does, in development): the node is the same one either way
    window.setTimeout(() => {
      if (!el.isConnected) return;
      el.style.transition = 'transform 460ms cubic-bezier(.2, .8, .25, 1)';
      el.style.transform = '';
    }, 60);
    window.setTimeout(() => {
      if (!el.isConnected) return;
      el.style.transition = '';
      el.style.transformOrigin = '';
    }, 620);
  }, []);

  const book = work?.id === session.workId ? work : undefined;
  const author = book?.personId ? people?.find((p) => p.id === book.personId) : undefined;
  const look = book ? bindingFor(book.id) : null;
  const title = (w: { titleZh: string; titleEn: string }) => (lang === 'zh' ? w.titleZh : w.titleEn);
  const name = (p: { nameZh: string; nameEn: string }) => (lang === 'zh' ? p.nameZh : p.nameEn);

  const clear = () => patch({ workId: null, bookAt: 0, bookTotal: 0 });

  // A book with nothing chosen in it is not a book to read yet: pressing it goes
  // to the shelf, the way you would leaf through a stack to find something worth
  // putting on the table. Once a passage is in it, the same press opens the book.
  const hasText = passages.length > 0 || book?.hasText;

  const take = () => { if (book && hasText) setReading(true); else onSwap(); };
  const byline = author ? name(author) : (lang === 'zh' ? book?.authorZh : book?.authorEn)
    || (book?.source === 'upload' ? t.bookByReader : '');

  return (
    <section className="salon-volume" aria-label={t.room2.title} ref={shell}>
      {book && look ? (
        <>
          <div className="openbook" style={{ '--c': look[0] } as CSSProperties}>
            <button type="button" className="openbook-hit" onClick={take}
              aria-label={t.bookOpen + ' · ' + title(book)}>
              {/* The table shows the book, not a page of it: the title page is what
                  a book looks like when it is lying open and waiting for you. The
                  words are one press away in the reader, where they can actually
                  be read, so nothing here has to pretend to be a passage. */}
              <span className="leaf-title"><b>{title(book)}</b><i>{byline}</i></span>
            </button>
            <Spread />
            {/* The red ribbon in the gutter is a bookmark, and now it is one you
                can pull: it opens what was said at these tables. A book that has
                a record in it should have the record's place marked, not a button
                bolted to the cover. */}
            <Link to="/said" className="openbook-mark" title={lang === 'zh' ? '说过的话' : 'What was said'}>
              <span className="visually-hidden">{lang === 'zh' ? '说过的话' : 'What was said'}</span>
            </Link>
          </div>
          {/* Under the book: read it, swap it for another, or put it back on the
              shelf and leave the table empty. Three doors out of one object, and
              the book itself is the fourth — pressing it reads, or, with nothing
              chosen in it, opens the shelf. */}
          <p className="salon-actions">
            {hasText
              ? <button onClick={() => setReading(true)}>{lang === 'zh' ? '读原文' : 'Read'}</button>
              : <button onClick={onSwap}>{lang === 'zh' ? '选内容' : 'Choose a passage'}</button>}
            <button type="button" className="book-swap" onClick={onSwap}>{t.bookSwap}</button>
            <button type="button" className="book-back" onClick={clear}>{lang === 'zh' ? '放回去' : 'Put it back'}</button>
          </p>
          {reading && <Reading id={book.id} title={title(book)} author={byline}
            from={session.bookAt} onClose={() => setReading(false)}
            onDiscuss={at => { patch({ bookAt: at }); setReading(false); document.querySelector<HTMLTextAreaElement>('.composer textarea')?.focus(); }} />}
        </>
      ) : (
        /* No book chosen, so none is laid out: the wood simply shows through
           where a book would lie. A ghost spread holding the spot open would
           be an open book that is not one. The empty space is still a press
           area — and so is the stack at the right — so picking a book is one
           touch from here. */
        <button className="salon-blank" aria-label={t.bookPut} onClick={take} />
      )}
    </section>
  );
}
