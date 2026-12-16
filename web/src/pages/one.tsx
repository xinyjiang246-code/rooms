import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { usePeople } from '../lib/hooks';
import { SessionProvider, useSession } from '../lib/session';
import { BeauvoirPreview, LetterRoom } from './LetterRoom';
import { SceneBar } from '../components/SceneBar';
import { SalonWaiting, TableStage } from '../components/TableStage';
import { TableShelf } from '../components/TableShelf';
import { PickDrawer } from '../components/PickDrawer';
import { Thread } from '../components/Thread';
import { play } from '../lib/audio';

// The first two rooms are the same thread with a different number of chairs.
// Both open seated: /one with one person, /table with a table already around it.
// The person, the book and the place are changed from the bar, never before entry.

const FIRST = 'camus';
const TABLE = ['camus', 'sartre', 'beauvoir'];

export function OneRoom() {
  return <Room mode="one" />;
}

export function PersonRoom() {
  const { personId = '' } = useParams();
  const [params] = useSearchParams();
  if (personId === 'beauvoir' && params.get('preview') === 'letter') {
    return <SessionProvider persistent={false}><BeauvoirPreview blank={params.has('blank')} /></SessionProvider>;
  }
  return <Room mode="one" personId={personId} />;
}

export function TableRoom() {
  return <Room mode="table" />;
}

function Room({ mode, personId }: { mode: 'one' | 'table'; personId?: string }) {
  const { t } = useLang();
  const navigate = useNavigate();
  const { session, patch, begin } = useSession();
  // A room owns its evening: entering it puts away whatever was said elsewhere.
  useEffect(() => { begin(mode === 'one' ? 'one' : 'table'); }, [begin, mode]);
  const { data: people, error } = usePeople();
  const [params] = useSearchParams();
  const say = mode === 'one' ? params.get('say') ?? '' : '';
  const fresh = mode === 'one' && Boolean(say);
  // Room two opens on the shelf; the transcript only exists once a book is on
  // the table or something has been said there. A drawn table comes in already
  // seated (`?sat=1`), so the card is the only thing you had to decide.
  // Both rooms now open on the shelf: take a book, or sit down without one.
  // A room that already has a book or a conversation is past that step.
  const [sat, setSat] = useState(() =>
    params.get('sat') === '1' || Boolean(session.workId) || session.turns.length > 0);
  // Changing the book opens the same shelf the room opens with, in the same
  // place: the table steps aside, you take a book, the table comes back.
  const [swap, setSwap] = useState(() => params.has('shelf') && Boolean(session.workId || session.turns.length));
  // Changing who is in the room is a drawer over it, not a page you leave to:
  // the room you come back to is the one you were in.
  const [address, setAddress] = useState<string>();
  const [picking, setPicking] = useState(false);

  useEffect(() => {
    if (mode === 'one') {
      if (personId && fresh) {
        // A line carried from the study starts a clean one-to-one, not a
        // continuation of whatever table happened to be open before.
        patch({ guestIds: [personId], workId: null, turns: [], bookAt: 0, bookTotal: 0, cityId: null, hotspotId: null, openingId: null });
        return;
      }
      if (personId) {
        if (session.guestIds.length === 1 && session.guestIds[0] === personId) return;
        patch({ guestIds: [personId], workId: null });
      } else if (session.guestIds.length === 0) {
        patch({ guestIds: [FIRST] });
      } else if (session.guestIds.length > 1) {
        // One to one means one chair. The rest of the thread stays readable.
        patch({ guestIds: session.guestIds.slice(0, 1), workId: null });
      }
      return;
    }
    // A table is a table: walking in from a one-to-one keeps the person you were
    // talking to, and fills the empty chairs so the room looks like its name.
    patch((s) => {
      const ids = s.guestIds.length === 0
        ? [...TABLE]
        : s.guestIds.length < 3
          ? [...s.guestIds, ...TABLE.filter((id) => !s.guestIds.includes(id))].slice(0, 3)
          : [...s.guestIds];
      const next: Partial<typeof s> = {};
      if (ids.join() !== s.guestIds.join()) next.guestIds = ids;
      if (s.cityId) { next.cityId = null; next.hotspotId = null; }
      return next;
    });
  }, [mode, personId, say]);

  // A book found in the find box comes in as ?book=<id>: it lands on the table
  // the way a book taken off the shelf does, without a second trip to the shelf.
  const found = params.get('book');
  useEffect(() => {
    if (!found) return;
    if (session.workId === found) return;
    patch({ workId: found, bookAt: 0, bookTotal: 0 });
  }, [found]);

  // The room opens at its top: the table first, the talk below it. Without
  // this the thread's own scrolling leaves the room half-way down on arrival.
  useEffect(() => {
    const main = document.querySelector('main');
    if (main) main.scrollTop = 0;
    window.scrollTo(0, 0);
  }, [mode]);

  const guests = session.guestIds
    .map((id) => people?.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const head = guests[0];
  const headId = head?.id;

  // 加缪 lights a cigarette the moment he takes the chair, once per arrival.
  useEffect(() => {
    if (headId === 'camus') play('match');
  }, [headId]);

  const onPick = () => { play('tick'); setPicking(true); };
  const drawer = <PickDrawer mode={mode} open={picking} onClose={() => setPicking(false)}
    onChosen={(ids) => {
      patch(mode === 'one' ? { guestIds: ids, workId: null } : { guestIds: ids });
      if (mode === 'one' && personId) navigate('/one/' + ids[0], { replace: true });
      setAddress(undefined);
      setPicking(false);
    }} />;

  // Nothing has loaded yet: no line of type stands in for the room. A table is
  // already drawn — it needs nobody to exist — so the room opens as an empty
  // table and the chairs fill in place. A one-to-one opens as bare paper,
  // which is what that room is made of anyway.
  if (!head || !people) {
    const missing = error || (people && session.guestIds.length ? t.notFound : '');
    return <main className={'page person-room' + (mode === 'table' ? ' salon-room' : '')}>
      <div className="salon-nav">
        <RoomNav mode={mode} onPick={onPick} />
        {/* The same bar the seated room carries: without it the table sits a
            few pixels higher and jumps down the moment the guests arrive. */}
        {mode === 'table' && <SceneBar mode={mode} showPeople={false} />}
      </div>
      {missing
        ? <p className="stub">{missing}</p>
        : mode === 'table' ? <SalonWaiting /> : null}
      {drawer}
    </main>;
  }

  if (mode === 'one') {
    return <>
      <LetterRoom person={head} people={people} initialDraft={say} onPick={onPick} />
      {drawer}
    </>;
  }

  const recipient = guests.find(g => g.id === address)?.id;
  const showShelf = !sat && !session.workId && !session.turns.length;
  const atDesk = !swap && !showShelf;
  return (
    <main className={'page person-room' + (atDesk ? ' salon-room' : '')}>
      <div className="salon-nav">
        <RoomNav mode={mode} onPick={onPick} />
        {atDesk ? <SceneBar mode={mode} showPeople={false} /> : null}
      </div>
      {showShelf ? (
        <>
          <SceneBar mode={mode} />
          <TableShelf onDone={() => setSat(true)} />
        </>
      ) : (
        <>
          {swap ? (
            <TableShelf
              variant="swap"
              onDone={() => setSwap(false)}
              onClear={() => { patch({ workId: null, bookAt: 0, bookTotal: 0 }); setSwap(false); }}
            />
          ) : (
            <TableStage guests={guests} onSwap={() => setSwap(true)} recipient={recipient} onAddress={setAddress} />
          )}
          <div className="salon-chat" hidden={swap}>
            <Thread mode={mode} recipient={recipient} onAddress={setAddress} />
          </div>
        </>
      )}
      {drawer}
    </main>
  );
}

// The one navigable row inside a room: out to the hall, then the two ways to
// change what is in front of you. Same order, same wording in every room.
function RoomNav({ mode, onPick }: { mode: 'one' | 'table'; onPick: () => void }) {
  const { t } = useLang();
  return (
    <div className="room-nav">
      <Link to="/">{t.backHall}</Link>
      <button type="button" className="nav-pick" onClick={onPick}>{t.changePerson}</button>
      {mode === 'one'
        ? <Link to="/table">{t.upToTable}</Link>
        : <Link to="/cities">{t.changeStreet}</Link>}
    </div>
  );
}
