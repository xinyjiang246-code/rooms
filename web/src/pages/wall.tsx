import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { usePeople } from '../lib/hooks';
import { useSession } from '../lib/session';
import { Avatar } from '../components/Avatar';
import { play } from '../lib/audio';
import { mix, jitter } from './pages';

// The wall: every person at once, on a screen of its own. None of the room is
// here — no seats, no thread, no book — so nobody is met in the middle of a
// conversation.
//
// One to one: a face is a way in, not a chair. It opens the person's own page,
// where you read who they are and then decide to sit. A table: a face is a
// chair, up to six, and you sit down when the row is complete.
//
// The wall is sized to the window, so the whole cast fits without scrolling:
// nine across on a desk, four on a phone.
const MAX_SEATS = 6;

export function PickWall({ mode = 'one' }: { mode?: 'one' | 'table' }) {
  const { lang, t } = useLang();
  const { data, error } = usePeople();
  const { session, patch } = useSession();
  const navigate = useNavigate();
  const [chosen, setChosen] = useState<string[]>(mode === 'table' ? session.guestIds : []);
  // Which face is being looked at: the portrait's little action plays once, then
  // fades, so the wall stays quiet until someone is considered.
  const [awake, setAwake] = useState<string | null>(null);
  // On a phone there is no hover to play the portrait's moment, so a first tap
  // only wakes the face; the second one does what the wall says it does.
  const [armed, setArmed] = useState<string | null>(null);
  const pointer = useRef<'mouse' | 'pen' | 'touch'>('mouse');

  const name = (p: { nameZh: string; nameEn: string }) => (lang === 'zh' ? p.nameZh : p.nameEn);
  // The wall is the second floor: one step behind it is the hall, not a room.
  const back = '/';

  function tap(id: string) {
    if (pointer.current === 'touch' && armed !== id) {
      setArmed(id);
      setAwake(id);
      return;
    }
    setArmed(null);
    choose(id);
  }

  function choose(id: string) {
    if (mode === 'one') {
      // Not straight into the room: their page first, then the chair on it.
      play('tick');
      navigate(`/people/${id}`);
      return;
    }
    setChosen((cs) => (cs.includes(id)
      ? cs.filter((x) => x !== id)
      : cs.length >= MAX_SEATS ? cs : [...cs, id]));
  }

  function sit() {
    play('chair');
    patch({ guestIds: chosen, workId: null });
    navigate('/table');
  }

  const chosenNames = data ? chosen.map((id) => data.find((p) => p.id === id)).filter(Boolean).map((p) => name(p!)) : [];

  return (
    <div className="pick">
      <header className="pick-bar">
        <Link to={back} className="back">{t.backHall}</Link>
        <span className="pick-lede">
          {armed ? t.tapAgain : mode === 'one' ? t.pickLede : `${chosen.length}/${MAX_SEATS} · ${t.pickUpTo} · ${t.pickTapName}`}
        </span>
      </header>

      {error && <p className="stub">{error}</p>}

      {data && (
        <div className="pick-wall">
          {mix(data).map((p, i) => {
            const at = chosen.indexOf(p.id);
            return (
              <button
                key={p.id}
                className={awake === p.id ? 'face is-awake' : 'face'}
                style={jitter(i, 1.15)}
                aria-pressed={mode === 'table' ? at >= 0 : undefined}
                onClick={() => tap(p.id)}
                onPointerDown={(e) => { pointer.current = e.pointerType as 'mouse' | 'pen' | 'touch'; }}
                onPointerEnter={(e) => e.pointerType !== 'touch' && setAwake(p.id)}
                onPointerLeave={() => { setAwake((a) => (a === p.id ? null : a)); setArmed((a) => (a === p.id ? null : a)); }}
                onFocus={() => setAwake(p.id)}
                onBlur={() => setAwake((a) => (a === p.id ? null : a))}
              >
                <Avatar id={p.id} active={awake === p.id} />
                <span className="fname">
                  {mode === 'table' && at >= 0 && <b className="seat-mark">{at + 1}</b>}
                  {name(p)}
                  <span className="fyr">{p.born}–{p.died ?? ''}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {mode === 'table' && (
        <footer className="pick-foot">
          <span className="pick-chosen">{chosenNames.length ? chosenNames.join(lang === 'zh' ? '、' : ', ') : t.seatEmpty}</span>
          <button className="pick-sit" disabled={chosen.length === 0} onClick={sit}>{t.sitDown}</button>
        </footer>
      )}
    </div>
  );
}
