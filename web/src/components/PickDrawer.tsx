import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLang } from '../lib/i18n';
import { usePeople } from '../lib/hooks';
import { Avatar } from './Avatar';
import { play } from '../lib/audio';
import { mix, jitter } from '../pages/pages';
import './pick-drawer.css';

// The wall, as a drawer: the same faces, pulled out of the room instead of
// standing on a page of their own. Choosing someone here changes who is in the
// room behind you — it does not take you anywhere, so the room comes back the
// moment the drawer slides shut.
//
// One to one: a face is the chair. A table: a face is a seat, up to six.

const MAX_SEATS = 6;

type Props = {
  mode: 'one' | 'table';
  open: boolean;
  onClose: () => void;
  /** The people now in the room: one in a one-to-one, up to six at a table. */
  onChosen: (ids: string[]) => void;
};

export function PickDrawer({ mode, open, onClose, onChosen }: Props) {
  const { lang, t } = useLang();
  const { data } = usePeople();
  const [chosen, setChosen] = useState<string[]>([]);
  // Hover wakes a portrait on a desk; on a phone the first tap only wakes it,
  // so a face is not picked by accident while scrolling.
  const [awake, setAwake] = useState<string | null>(null);
  const [armed, setArmed] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setChosen([]); setAwake(null); setArmed(null);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); play('tick'); onClose(); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open, onClose]);

  if (!open) return null;

  const name = (p: { nameZh: string; nameEn: string }) => (lang === 'zh' ? p.nameZh : p.nameEn);

  function tap(id: string, pointer: string) {
    if (pointer === 'touch' && armed !== id) { setArmed(id); setAwake(id); return; }
    setArmed(null);
    if (mode === 'one') { play('tick'); onChosen([id]); return; }
    setChosen((cs) => (cs.includes(id)
      ? cs.filter((x) => x !== id)
      : cs.length >= MAX_SEATS ? cs : [...cs, id]));
  }

  const seats = data ? chosen.map((id) => data.find((p) => p.id === id)).filter(Boolean) : [];

  return createPortal(
    <div className="drawer-layer" role="dialog" aria-modal="true" aria-label={t.changePerson}>
      <button type="button" className="drawer-scrim" onClick={() => { play('tick'); onClose(); }} aria-label={t.changePerson}/>
      <div className="pick-drawer">
        <header className="drawer-bar">
          <b>{t.changePerson}</b>
          <span className="drawer-lede">
            {armed ? t.tapAgain : mode === 'one' ? t.drawerLede : `${chosen.length}/${MAX_SEATS} · ${t.pickUpTo} · ${t.pickTapName}`}
          </span>
          <button type="button" className="drawer-close" onClick={() => { play('tick'); onClose(); }} aria-label={t.close}>
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="pick-wall drawer-wall">
          {data && mix(data).map((p, i) => {
            const at = chosen.indexOf(p.id);
            return (
              <button
                key={p.id}
                className={awake === p.id ? 'face is-awake' : 'face'}
                style={jitter(i, 1.15)}
                aria-pressed={mode === 'table' ? at >= 0 : undefined}
                onClick={(e) => tap(p.id, (e.currentTarget as HTMLElement).dataset.pointer ?? 'mouse')}
                onPointerDown={(e) => { (e.currentTarget as HTMLButtonElement).dataset.pointer = e.pointerType; }}
                onPointerEnter={(e) => e.pointerType !== 'touch' && setAwake(p.id)}
                onPointerLeave={() => { setAwake((a) => (a === p.id ? null : a)); setArmed((a) => (a === p.id ? null : a)); }}
                onFocus={() => setAwake(p.id)}
                onBlur={() => setAwake((a) => (a === p.id ? null : a))}
              >
                <Avatar id={p.id} active={awake === p.id}/>
                <span className="fname">
                  {mode === 'table' && at >= 0 && <b className="seat-mark">{at + 1}</b>}
                  {name(p)}
                  <span className="fyr">{p.born}–{p.died ?? ''}</span>
                </span>
              </button>
            );
          })}
        </div>

        {mode === 'table' && (
          <footer className="pick-foot drawer-foot">
            <span className="pick-chosen">
              {seats.length ? seats.map((p) => name(p!)).join(lang === 'zh' ? '、' : ', ') : t.seatEmpty}
            </span>
            <button type="button" className="pick-sit" disabled={!chosen.length}
              onClick={() => { play('chair'); onChosen(chosen); }}>
              {t.sitDown}
            </button>
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}