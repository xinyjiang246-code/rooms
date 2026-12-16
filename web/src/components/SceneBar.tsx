import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCities, usePeople } from '../lib/hooks';
import { useLang } from '../lib/i18n';
import { useSession } from '../lib/session';
import { ShareConversation } from '../pages/line';
import { Avatar } from './Avatar';

// The bar under the name: who is here, where we are sitting. The book is not a
// chip here — it is the object on the table, in TableBook. Each chip opens its
// own list in place, so nothing sends you back to a selection page first.

const MAX_GUESTS = 6;
type Panel = 'people' | 'place' | null;

export function SceneBar({ mode, showPeople = true }: { mode: 'one' | 'table'; showPeople?: boolean }) {
  const { t, lang } = useLang();
  const { session, patch, reset } = useSession();
  const { data: people } = usePeople();
  const { data: cities } = useCities();
  const [panel, setPanel] = useState<Panel>(null);
  const navigate = useNavigate();

  const name = (p: { nameZh: string; nameEn: string }) => lang === 'zh' ? p.nameZh : p.nameEn;
  const guests = session.guestIds
    .map((id) => people?.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const guestNames = guests.map(name);
  const first = guests[0];
  const city = cities?.find((c) => c.id === session.cityId);

  function pick(id: string) {
    if (mode === 'one') {
      setPanel(null);
      patch({ guestIds: [id], workId: null });
      return;
    }
    if (session.guestIds.includes(id)) {
      if (session.guestIds.length === 1) return;
      const next = session.guestIds.filter((g) => g !== id);
      patch({ guestIds: next, workId: next[0] === session.guestIds[0] ? session.workId : null });
      return;
    }
    if (session.guestIds.length >= MAX_GUESTS) return;
    patch({ guestIds: [...session.guestIds, id] });
  }

  const toggle = (next: Panel) => setPanel((p) => p === next ? null : next);

  return (
    // The bar and the list it opens are one block: the list hangs under the bar
    // instead of being pushed into the page, which used to shove everything
    // below it down and back up again by its own height.
    <div className="seat-block">
      <div className="seats">
        {!showPeople ? null : mode === 'table' ? (
          // A table is a row of faces, not one name with a number after it: you
          // see who is here before you read anything. No names — they are
          // already on the chairs.
          <button
            className="seat seat-faces"
            aria-expanded={panel === 'people'}
            aria-label={guestNames.length ? guestNames.join(lang === 'zh' ? '、' : ', ') : t.seatEmpty}
            onClick={() => toggle('people')}
          >
            {guests.length === 0
              // The numbers are the session, the faces are the shelf: while the
              // shelf is still loading, say how many are seated rather than
              // swearing the table is empty next to a panel that says 3/6.
              ? <span className="seat-empty">{
                session.guestIds.length ? t.seatCount.replace('{n}', String(session.guestIds.length)) : t.seatEmpty
              }</span>
              : guests.map((g) => (
                <span className="seat-face" key={g.id}><Avatar id={g.id} size={26} /></span>
              ))}
            <span className="caret" aria-hidden="true" />
          </button>
        ) : (
          <button className="seat" aria-expanded={panel === 'people'} onClick={() => toggle('people')}>
            {first && <Avatar id={first.id} size={22} />}
            <span>{guestNames.length === 0
              ? t.seatEmpty
              : guestNames.length === 1 ? guestNames[0] : `${guestNames[0]} +${guestNames.length - 1}`}</span>
            <span className="caret" aria-hidden="true" />
          </button>
        )}
        <button className="seat" aria-expanded={panel === 'place'} onClick={() => toggle('place')}>
          <span>{city ? name(city) : t.aTable}</span>
          <span className="caret" aria-hidden="true" />
        </button>
        <ShareConversation people={people} id={first?.id}/>
        {session.turns.length > 0 && <button className="seat-reset" onClick={reset}>{t.resetThread}</button>}
      </div>

      {panel && <div className="seat-veil" onClick={() => setPanel(null)} />}

      {panel === 'people' && (
        <div className="seat-panel">
          {people?.map((p) => {
            const on = session.guestIds.includes(p.id);
            return (
              <button key={p.id} className="person-pick" aria-pressed={on} onClick={() => pick(p.id)}>
                <Avatar id={p.id} size={30} />
                <span>{name(p)}</span>
              </button>
            );
          })}
          <p className="note">
            {mode === 'one' ? t.seatOneHint : `${session.guestIds.length}/${MAX_GUESTS} · ${t.pickUpTo}`}
          </p>
        </div>
      )}

      {panel === 'place' && (
        <div className="seat-panel">
          <nav className="city-picker" aria-label={t.room3.title}>
            <button aria-pressed={!session.cityId} onClick={() => {
              setPanel(null);
              patch({ cityId: null, hotspotId: null });
            }}>{t.aTable}</button>
            {cities?.map((c) => (
              <button key={c.id} aria-pressed={session.cityId === c.id} onClick={() => {
                setPanel(null);
                navigate(`/cities/${c.id}`);
              }}>{name(c)}</button>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
