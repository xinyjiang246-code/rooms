import type { CSSProperties } from 'react';
import { Avatar } from './Avatar';
import './seats.css';

// A guest in the third room is not a chip in a list: it is a small portrait
// sitting where their chair, sill or stretch of lane happens to be. No name is
// printed on the street — the portrait is the person. One sentence hangs above
// it — the last thing they said, not the whole conversation. The rest is
// behind it, in the record.

export type SeatCardProps = {
  id: string;
  name: string;
  years: string;
  x: number;
  y: number;
  scale: number;
  tilt: number;
  /** The guest's latest line, if they have spoken. */
  note?: string;
  /** True while this guest is answering. */
  waiting?: boolean;
  /** True when the reader is addressing this guest. */
  on: boolean;
  /** True when this guest spoke last — the phone shows only that line. */
  latest?: boolean;
  onCard: () => void;
  onNote: () => void;
};

export function SeatCard({ id, name, years, x, y, scale, tilt, note, waiting, on, latest, onCard, onNote }: SeatCardProps) {
  // A slip wider than the space left of its chair would run off the drawing.
  // Near an edge the note hangs from the side that has room, so the picture
  // never clips a sentence in half.
  const hang = x < 34 ? ' hang-right' : x > 66 ? ' hang-left' : '';
  const style = {
    left: `${x}%`,
    top: `${y}%`,
    zIndex: Math.max(1, Math.round(y / 15)),
    '--s': scale,
    '--tilt': `${tilt}deg`,
  } as CSSProperties;

  return (
    <div className={`at-seat${latest ? ' latest' : ''}${hang}`} style={style}>
      {waiting ? (
        <div className="at-note waiting" aria-label={name}>
          <span className="at-dots"><i /><i /><i /></span>
        </div>
      ) : note ? (
        <button type="button" className="at-note" onClick={onNote} title={name}>
          {note}
        </button>
      ) : null}
      <button
        type="button"
        className={`at-card${on ? ' on' : ''}`}
        onClick={onCard}
        aria-pressed={on}
        aria-label={`${name} ${years}`}
      >
        <Avatar id={id} size={44} />
      </button>
    </div>
  );
}
