import './take-book.css';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { setLanding } from '../lib/handoff';

// The whole take-off, in the air: the book is pulled out of the row, turned so
// its front faces you, the cover swings open on the hinge — the inside of the
// cover falls to the left, the first page stands to the right — and only then
// does it settle away. The room changes underneath while it lands.
//
// The pages carry lines of type rather than words: it is a book at arm's
// length, not a document.

export type TakeFlight = {
  id: string;
  title: string;
  author: string;
  cloth: string;
  ink: string;
  left: number;
  top: number;
  width: number;
  height: number;
  depth: number;
};

type Phase = 'out' | 'turn' | 'open' | 'drop';

const STEPS: [Phase, number][] = [
  ['out', 0],     // pulled forward, spine still facing you
  ['turn', 360],  // turned so the front of the book is toward you
  ['open', 700],  // cover swings open; the spread appears
  ['drop', 1200], // settles down toward the table
];

// Handed over while the book is still fully on screen and still moving: the
// book that takes it from here starts at this exact rectangle, so there is no
// moment where the table is empty.
const LAND_AT = 1560;

const LINES = [92, 84, 96, 72, 88, 80, 62];

export function TakeBook({ flight, onDone }: { flight: TakeFlight; onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('out');
  const landed = useRef(onDone);
  landed.current = onDone;
  const self = useRef<HTMLDivElement>(null);

  // The flight runs once; landing is whatever the shelf handed over, so it
  // does not restart when the parent re-renders.
  useEffect(() => {
    const timers = STEPS.map(([name, at]) => window.setTimeout(() => setPhase(name), at));
    // Where the book is when the flight ends is what the table book has to
    // start from: measure it in the same frame the hand-over happens.
    timers.push(window.setTimeout(() => {
      setLanding(self.current);
      landed.current();
    }, LAND_AT));
    return () => timers.forEach(clearTimeout);
  }, []);

  // Where the open spread should sit: the hinge goes to the middle of the
  // window, and the book rides up to where the eye already is. Without this the
  // book grows from a shelf slot near the edge and half of it leaves the screen.
  const tx = Math.round(window.innerWidth / 2 - (flight.left + flight.width));
  const ty = Math.round(window.innerHeight * 0.44 - (flight.top + flight.height / 2));

  const style = {
    left: `${flight.left}px`,
    top: `${flight.top}px`,
    width: `${flight.width}px`,
    height: `${flight.height}px`,
    '--d': `${flight.depth}px`,
    '--w': `${flight.width}px`,
    '--c': flight.cloth,
    '--ink': flight.ink,
    '--tx': `${tx}px`,
    '--ty': `${ty}px`,
  } as CSSProperties;

  return (
    <div className={`take ${phase}`} style={style} ref={self} aria-hidden="true">
      <span className="tb-spine">
        <span className="tb-spine-title">{flight.title}</span>
      </span>

      <span className="tb-page">
        {LINES.map((w, i) => <span key={i} className="tb-line" style={{ width: `${w}%` }} />)}
      </span>

      <span className="tb-cover">
        <span className="tb-cover-rule" />
        <span className="tb-cover-title">{flight.title}</span>
        <span className="tb-cover-author">{flight.author}</span>
        <span className="tb-cover-inside">
          <span className="tb-title-page">
            <span className="tb-title-page-title">{flight.title}</span>
            <span className="tb-title-page-author">{flight.author}</span>
          </span>
        </span>
      </span>
    </div>
  );
}
