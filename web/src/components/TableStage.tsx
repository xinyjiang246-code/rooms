import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { play } from '../lib/audio';
import { useLang } from '../lib/i18n';
import { useSession } from '../lib/session';
import { PortraitButton } from './Avatar';
import { TableBook } from './TableBook';
import { TableTop } from './TableTop';
import { TableRelationships } from './TableRelationships';
import './salon.css';

type Guest = { id: string; nameZh: string; nameEn: string };
type Props = {
  guests: Guest[];
  onSwap: () => void;
  recipient?: string;
  onAddress: (id?: string) => void;
};

// The near side belongs to the reader. Add chairs in pairs down the sides.
const seats: Record<number, number[][]> = {
  1: [[500,65]],
  2: [[81,240],[919,240]],
  3: [[81,240],[500,65],[919,240]],
  4: [[81,240],[435,55],[605,55],[919,240]],
  5: [[67,350],[115,166],[500,65],[885,166],[933,350]],
  6: [[67,350],[115,166],[435,55],[605,55],[885,166],[933,350]],
};

export function TableStage({ guests, onSwap, recipient, onAddress }: Props) {
  const { lang } = useLang();
  const { sending, session } = useSession();
  // The lamp remembers: a room you left dark comes back dark. It is the one
  // thing on this table that is a switch rather than a door.
  const [lit, setLit] = useState(() => {
    try { return localStorage.getItem('rooms:lamp') !== 'off'; } catch { return true; }
  });
  const toggleLamp = () => {
    setLit((on) => {
      const next = !on;
      try { localStorage.setItem('rooms:lamp', next ? 'on' : 'off'); } catch { /* private mode */ }
      play('tick');
      return next;
    });
  };
  // The cup keeps its own count of mouthfuls the way the lamp keeps its
  // switch: one cup, two states, and the second one is remembered.
  const [sip, setSip] = useState(() => {
    try { return localStorage.getItem('rooms:cup') === 'sip'; } catch { return false; }
  });
  const takeSip = () => {
    setSip((done) => {
      const next = !done;
      try { localStorage.setItem('rooms:cup', next ? 'sip' : 'full'); } catch { /* private mode */ }
      play('ceramic');
      return next;
    });
  };
  // The pen writes on the note before the composer takes the words: the number
  // is what makes the stroke replay instead of sitting there already drawn.
  const [writes, setWrites] = useState(0);
  const zh = lang === 'zh';
  const lamp = zh ? '台灯' : 'Desk lamp';
  const cup = zh ? '咖啡' : 'Cup of coffee';
  const shelf = zh ? '打开书架' : 'Browse books';
  const write = zh ? '写下问题' : 'Write a question';
  const focus = () => document.querySelector<HTMLTextAreaElement>('.salon-chat textarea')?.focus();
  const writeSomething = () => { setWrites((n) => n + 1); play('pencil'); focus(); };
  const speaking = sending ? session.turns.at(-1)?.addressedTo : undefined;

  return (
    <section className="salon" aria-label={zh ? '一桌客' : 'At the table'}>
      <div className="salon-scene" data-count={guests.length} data-lit={lit} data-sip={sip}>
        <TableTop writes={writes} />
        <button type="button" className="salon-object lamp-switch" aria-pressed={lit} title={lamp}
          aria-label={`${lamp} · ${lit ? (zh ? '亮着，点一下关掉' : 'on, click to switch off') : (zh ? '关着，点一下打开' : 'off, click to switch on')}`}
          onClick={toggleLamp} />
        <button type="button" className="salon-object cup-switch" aria-pressed={sip} title={cup}
          aria-label={`${cup} · ${sip ? (zh ? '见底了，点一下续上' : 'empty, click to fill the cup') : (zh ? '满的，点一下喝一口' : 'full, click to take a sip')}`}
          onClick={takeSip} />
        <button type="button" className="salon-object desk-stack" title={shelf} aria-label={shelf} onClick={onSwap} />
        <button type="button" className="salon-object desk-note" title={write} aria-label={write} onClick={writeSomething} />
        <TableBook onSwap={onSwap} />
        {guests.map((p, i) => {
          const [x,y] = seats[guests.length][i];
          const name = zh ? p.nameZh : p.nameEn;
          const label = zh || p.id === 'luxun' ? name : name.split(' ').at(-1);
          const selected = p.id === recipient;
          const action = selected ? (zh ? '问大家' : 'Ask everyone') : (zh ? '问' : 'Ask ') + name;
          return <div key={p.id} className={'salon-chair' + (y < 100 ? ' far' : '')}
            style={{ '--x': x, '--y': y } as CSSProperties}>
            <PortraitButton personId={p.id} preview size={96} aria-label={action} title={action}
              aria-pressed={selected} data-speaking={speaking === p.id}
              onClick={() => { onAddress(selected ? undefined : p.id); focus(); }} />
            <Link to={`/people/${p.id}`} aria-label={name} title={name}>{label}</Link>
          </div>;
        })}
      </div>
      <TableRelationships guests={guests}/>
    </section>
  );
}

// The room while it is empty: the table is already laid — same drawing, same
// place — with nobody in the chairs yet. It stands in for whichever fetch is
// still out, so the page has no line of type on it and nothing moves when the
// guests arrive.
export function SalonWaiting() {
  const { lang } = useLang();
  const zh = lang === 'zh';
  const [lit] = useState(() => {
    try { return localStorage.getItem('rooms:lamp') !== 'off'; } catch { return true; }
  });
  const [sip] = useState(() => {
    try { return localStorage.getItem('rooms:cup') === 'sip'; } catch { return false; }
  });
  return (
    <section className="salon salon-waiting" aria-label={zh ? '一桌客' : 'At the table'} aria-busy="true">
      <div className="salon-scene" data-count={0} data-lit={lit} data-sip={sip}>
        <TableTop writes={0} />
      </div>
    </section>
  );
}
