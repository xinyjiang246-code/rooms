import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import './home-faces.css';
import { useLang } from '../lib/i18n';
import { usePeople, useCities } from '../lib/hooks';
import { useSession } from '../lib/session';
import { Avatar } from '../components/Avatar';
import { CityArt } from '../components/CityArt';
import { play } from '../lib/audio';
import type { Person } from '../lib/api';
import { PARIS_DEMO_HREF } from './ParisDemo';
import { READING_DEMO_HREF } from './ReadingDemo';
import { WALKS_HREF } from '../lib/city-walks';

// Who is waiting behind each door, if nobody has changed it yet.
const DEFAULT_TABLE = ['camus', 'sartre', 'beauvoir'];
const DEFAULT_CITY = 'paris';

// The hall: one line of what this is, then three doors. The cast is a floor
// below, not a strip across this page: each of the first two doors opens on the
// wall where you choose who you sit with, and only then on the room itself.
export function Home({ publicDemo = false }: { publicDemo?: boolean }) {
  const { t, lang } = useLang();
  const { session } = useSession();
  const { data: people } = usePeople();
  const { data: cities } = useCities();

  // The heads on the doors are the people you would actually sit with: your
  // last company, or the room's own default when the session has not chosen.
  const cast = (ids: string[]) => ids
    .map((id) => people?.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const name = (p: Person) => (lang === 'zh' ? p.nameZh : p.nameEn);
  const one = cast([session.guestIds[0] ?? 'camus']).slice(0, 1);
  // The table fills empty chairs when you walk in, so the card shows the same
  // three you would actually meet — not a default that ignores the person you
  // were just talking to.
  const tableIds = session.guestIds.length >= 3
    ? session.guestIds
    : [...session.guestIds, ...DEFAULT_TABLE.filter((id) => !session.guestIds.includes(id))].slice(0, 3);
  const table = cast(tableIds).slice(0, 6);
  // The third door opens on the street you were last on, with its own writer,
  // so the head on the card, the picture and the door always agree.
  const city = session.cityId ?? DEFAULT_CITY;
  const street = cast([cities?.find((c) => c.id === city)?.personId ?? 'camus']);
  // Four of everyone, drawn fresh every time the hall is opened: a torn-off
  // corner of the album, pinned up beside its name — never the album itself.
  const pins = useMemo(() => (people ? sample(mix(people), 4) : []), [people]);

  const faces = (list: Person[]) => list.length > 0 && (
    <div className="room-faces" role="group" aria-label={list.map(name).join(lang === 'zh' ? '、' : ', ')}>
      {list.map((p) => (
        <span className="face-chip" key={p.id}>
          <Avatar id={p.id} size={30} />
          <span className="face-tag">{name(p)}</span>
        </span>
      ))}
    </div>
  );

  return (
    <main className="home">
      <section className="hall">
        <p className="hall-line">{t.tagline}</p>
        <p className="hall-note">{t.homeLede.replace('{n}', String(people?.length ?? 27))}</p>
        {/* The cast has its own door, and it stands in the hall before the three
            rooms do: a handful of faces pinned up, the rest a step behind them.
            It is the one way to see everybody without going through a room. */}
        <Link to="/people" className="hall-wall" onClick={() => play('paper')}>
          <span className="pins" aria-hidden="true">
            {pins.map((p, i) => (
              <span className="pin" key={p.id} style={{ '--tilt': `${[-7, 5, -3, 8][i] ?? 0}deg`, '--stack': String(i) } as CSSProperties}>
                <Avatar id={p.id} size={46} />
              </span>
            ))}
          </span>
          <span className="hall-wall-go">{t.castBook} <span aria-hidden="true">→</span></span>
        </Link>
        {/* The other way back into the past: what was said, rather than who
            said it. It sits under the album, not beside the three doors. */}
        <Link to={PARIS_DEMO_HREF} className="hall-said" onClick={() => play('paper')}>
          {lang === 'zh' ? '先看示例对谈 · 巴黎' : 'Start with a sample · Paris'} <span aria-hidden="true">→</span>
        </Link>
        <Link to={READING_DEMO_HREF} className="hall-said" onClick={() => play('paper')}>
          {lang === 'zh' ? '同读短场 · 《浮士德》' : 'Reading table · Faust'} <span aria-hidden="true">→</span>
        </Link>
        <Link to={WALKS_HREF} className="hall-said" onClick={() => play('paper')}>
          {lang === 'zh' ? '城市时空散步 · 七座城' : 'City time walks · Seven cities'} <span aria-hidden="true">→</span>
        </Link>
        <Link to="/said" className="hall-said" onClick={() => play('paper')}>{t.said} <span aria-hidden="true">→</span></Link>
      </section>

      {publicDemo ? (
        <p className="hall-note">{lang === 'zh' ? '公开试玩只展示预写示例，不开启或保存实时聊天。' : 'This public preview shows scripted scenes and does not run or save live chats.'}</p>
      ) : <section className="rooms">
        <Link to="/one" className="room" onClick={() => play('chair')}>
          <div className="room-head">
            <div className="room-num">{t.room1.num}</div>
            <div className="room-title">{t.room1.title}</div>
            <p className="room-what">{t.room1.what}</p>
            <p className="room-how">{t.room1.how}</p>
            {faces(one)}
            <div className="room-go">{t.go} <span aria-hidden="true">→</span></div>
          </div>
          <div className="room-art bleed"><img className="city-art" src="/rooms/one-books.jpg" width="1672" height="941" style={{ height: 'auto' }} alt="" /></div>
        </Link>
        <Link to="/table?sat=1" className="room" onClick={() => play('chair')}>
          <div className="room-head">
            <div className="room-num">{t.room2.num}</div>
            <div className="room-title">{t.room2.title}</div>
            <p className="room-what">{t.room2.what}</p>
            <p className="room-how">{t.room2.how}</p>
            {faces(table)}
            <div className="room-go">{t.go} <span aria-hidden="true">→</span></div>
          </div>
          <div className="room-art bleed"><img className="city-art" src="/rooms/table-cast.jpg" width="1672" height="941" style={{ height: 'auto' }} alt="" /></div>
        </Link>
        <Link to={`/cities/${city}/stage`} className="room" onClick={() => play('chair')}>
          <div className="room-head">
            <div className="room-num">{t.room3.num}</div>
            <div className="room-title">{t.room3.title}</div>
            <p className="room-what">{t.room3.what}</p>
            <p className="room-how">{t.room3.how}</p>
            {faces(street)}
            <div className="room-go">{t.go} <span aria-hidden="true">→</span></div>
          </div>
          <div className="room-art bleed"><CityArt id={city} /></div>
        </Link>
      </section>}
    </main>
  );
}

// Philosophers and writers mixed into one cast: the page is a room, not a
// catalogue, so there is no heading and no dividing line. The order is an even
// interleave of the two groups — fixed, so it does not jump between reloads.
export function mix(people: Person[]): Person[] {
  const a = people.filter((p) => p.kind === 'philosopher');
  const b = people.filter((p) => p.kind === 'writer');
  const out: Person[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    // Whichever group is further behind its share goes next.
    const nextA = i < a.length ? i / a.length : Infinity;
    const nextB = j < b.length ? j / b.length : Infinity;
    out.push(nextA <= nextB ? a[i++] : b[j++]);
  }
  return out;
}

// Five, drawn without repeats: the hall shows a different handful each visit.
function sample<T>(list: T[], n: number): T[] {
  const pool = [...list];
  const out: T[] = [];
  while (pool.length > 0 && out.length < n) {
    out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0] as T);
  }
  return out;
}

// How far each card sits off the grid line, which way it leans, and how far it
// drifts sideways: two sine waves at different rates for the height, a third for
// the drift, all indexed by position. Irregular to the eye, but the same on
// every load, and it keeps a row of faces from stepping in lockstep.
// `k` scales it down where the cards are tighter, as on the picker wall.
export function jitter(i: number, k = 1): CSSProperties {
  return {
    '--dy': `${Math.round((Math.sin(i * 2.1) * 3.2 + Math.sin(i * 5.3) * 2.2) * k)}px`,
    '--dx': `${Math.round(Math.sin(i * 3.3 + 1.1) * 5 * k)}px`,
    '--rx': `${(Math.sin(i * 1.7 + 0.6) * 0.85 * k).toFixed(2)}deg`,
  } as CSSProperties;
}
