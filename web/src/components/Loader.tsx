import { useEffect, useState } from 'react';
import { useLang } from '../lib/i18n';
import { LOADER_SEATS } from '../lib/loading';
import { Avatar } from './Avatar';
import { SoundToggle } from './SoundToggle';

// Opening is people arriving, not a progress bar: a hairline that races to the
// edge says "installing", while somebody sitting down and saying what they are
// in the middle of says "come in". One portrait and one line at a time; the
// name and the language are already where the header will be, so the screen
// resolves into the hall without anything jumping.

export function Loader({ onDone }: { onDone: () => void }) {
  const { lang, setLang, t } = useLang();
  const seats = LOADER_SEATS[lang];
  const [done, setDone] = useState(false);
  // Where the entrance starts is drawn fresh on every open, then each next
  // sitter is drawn from whoever has not appeared yet — so two people never
  // repeat inside one opening, and the cast you meet is never the same cast.
  const [seen, setSeen] = useState<number[]>(() => [
    Math.floor(Math.random() * seats.length),
  ]);
  const at = seen[seen.length - 1];

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dur = reduce ? 300 : 2800;
    const fade = window.setTimeout(() => setDone(true), dur + 250);
    const hand = window.setTimeout(onDone, dur + 950);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(hand);
    };
  }, [onDone]);

  // A new sitter every 950ms: two or three in a full open, and the longer hold
  // keeps a quotation from flashing past unread.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setSeen((prev) => {
        const pool = seats
          .map((_, i) => i)
          .filter((i) => i !== prev[prev.length - 1] && !prev.includes(i));
        if (!pool.length) return prev;
        return [...prev, pool[Math.floor(Math.random() * pool.length)]];
      });
    }, 950);
    return () => window.clearInterval(id);
  }, [seats]);

  const seat = seats[at % seats.length];

  return (
    <div className={`loader${done ? ' done' : ''}`} role="status" aria-live="polite">
      {/* Name and language sit where the header will land, so the room opens
          under the same two marks it closed on. */}
      <span className="loader-brand">{t.brand}</span>
      <div className="loader-set">
        <div className="lang" role="group" aria-label="Language">
          <button aria-pressed={lang === 'zh'} onClick={() => setLang('zh')}>中文</button>
          /
          <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
        </div>
        <SoundToggle />
      </div>
      {/* The sitter holds still and stays at full colour; the name in the
          corner is what sharpens across the entrance, 0 to 100. */}
      <div className="loader-stage">
        <div className="loader-seat" key={seat.id + at}>
          <Avatar id={seat.id} size={104} />
          <p>{seat.line}</p>
        </div>
      </div>
      <span className="sr">{t.brand} — {t.loading}</span>
    </div>
  );
}
