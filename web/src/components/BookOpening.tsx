import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import type { Lang } from '../lib/i18n';

// The book lies open on the table: one passage, then where it comes from.
// It is a fixed line, not a generated one, so it reads differently from the
// replies underneath: no bubble, no speaker, just the page.
//
// A long passage is folded to a few lines so it does not push the talk off the
// screen — but the fold is a fold, not a cut: pressing the page opens the whole
// paragraph where it lies, and one more press puts it away. Whether a passage
// was folded at all is measured, so a short line is never offered a toggle it
// does not need.
export function BookOpening({ text, source, meta, lang }: { text: string; source: string; meta?: string; lang: Lang }) {
  const zh = lang === 'zh';
  const [open, setOpen] = useState(false);
  const [cut, setCut] = useState(false);
  const line = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    const el = line.current;
    if (!el) return;
    const measure = () => setCut(el.scrollHeight > el.clientHeight + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text, open]);
  const folded = cut || open;
  const toggle = () => { if (folded) setOpen(v => !v); };
  const unfolded: CSSProperties | undefined = open
    ? { display: 'block', WebkitLineClamp: 'unset', overflow: 'visible' } as CSSProperties
    : undefined;
  return (
    <article className={'opening-card book-opening' + (open ? ' is-open' : '')}>
      <p ref={line} className={'opening-line original' + (folded ? ' foldable' : '')}
        lang={zh ? 'zh' : 'en'} style={unfolded}
        {...(folded ? {
          role: 'button', tabIndex: 0, 'aria-expanded': open,
          'aria-label': zh ? (open ? '收起这段' : '展开整段') : (open ? 'Fold the passage' : 'Show the whole passage'),
          onClick: toggle,
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
          },
        } : {})}>
        {text}
      </p>
      {source && <p className="opening-source">{source}</p>}
      {meta && <p className="opening-meta">{meta}</p>}
    </article>
  );
}

// Once the talk has started the opening card must not vanish: the line the
// conversation was anchored to stays reachable. This is the same passage in
// the shape of a book's edge — one line, folded away, opened again on demand.
export function BookStrip({
  text, source, meta, lang, label,
}: { text: string; source: string; meta?: string; lang: Lang; label: string }) {
  return (
    <details className="book-strip">
      <summary>{label}</summary>
      <p className="opening-line original" lang={lang === 'zh' ? 'zh' : 'en'}>{text}</p>
      {source && <p className="opening-source">{source}</p>}
      {meta && <p className="opening-meta">{meta}</p>}
    </details>
  );
}
