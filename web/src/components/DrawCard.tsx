import './draw.css';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { useCities, usePeople } from '../lib/hooks';
import { useSession } from '../lib/session';
import { Avatar } from './Avatar';
import { play } from '../lib/audio';
import {
  CITY_CARDS,
  TABLE_CARDS,
  drawCity,
  drawCityOther,
  drawTable,
  drawTableOther,
  isSwapped,
  markSwapped,
  newDrawSeed,
  newCityDrawSeed,
} from '../lib/draw';

// Copy lives here rather than in the main dictionary because it is the voice of
// one small card, not of the room. The card is an editorial object: it may name
// an object and a first move, but it never gives the table a topic to answer.

const WORDS = {
  zh: {
    tableKicker: '今晚的桌子',
    tableLede: '抽一桌。三个人，桌上一样东西，谁先动。',
    tableDraw: '抽一桌',
    tableAgain: '换一桌',
    tableOnce: '这一次只换一次。',
    tableSit: '坐下',
    tableWhy: '为什么是他们',
    tableObject: '桌上',
    tableFirst: '第一个动作',
    tableBefore: '换过来之前：',
    cityKicker: '今晚的城市',
    cityLede: '抽一座城。一条街，三站，一个人先走。',
    cityDraw: '抽一座城',
    cityAgain: '换一座城',
    cityOnce: '这一次只换一次。',
    cityEnter: '走进去',
    cityWeather: '天气',
    cityStops: '三站',
    cityNote: '谁在这里',
    cityBefore: '换过来之前：',
  },
  en: {
    tableKicker: 'Tonight’s table',
    tableLede: 'Draw a table. Three people, one object, one first move.',
    tableDraw: 'Draw a table',
    tableAgain: 'Another table',
    tableOnce: 'One change this visit.',
    tableSit: 'Sit down',
    tableWhy: 'Why these three',
    tableObject: 'On the table',
    tableFirst: 'The first move',
    tableBefore: 'Before this one: ',
    cityKicker: 'Tonight’s city',
    cityLede: 'Draw a city. One street, three stops, one person to go first.',
    cityDraw: 'Draw a city',
    cityAgain: 'Another city',
    cityOnce: 'One change this visit.',
    cityEnter: 'Walk in',
    cityWeather: 'Weather',
    cityStops: 'Three stops',
    cityNote: 'Who belongs here',
    cityBefore: 'Before this one: ',
  },
};

// A draw is carried in the address bar (`?d=seed`), not in component state, so a
// table can be sent to someone and opened exactly as it was. `from` remembers the
// card this one replaced: a card has a before, and two people holding the same
// link can end up on neighbouring tables without either of them losing the one
// the other is sitting at.
function useDrawSeed() {
  const [params, setParams] = useSearchParams();
  const seed = params.get('d') ?? '';
  const from = params.get('from') ?? '';

  function write(nextSeed: string, nextFrom?: string) {
    const p = new URLSearchParams(params);
    if (nextSeed) p.set('d', nextSeed);
    else p.delete('d');
    if (nextFrom) p.set('from', nextFrom);
    else p.delete('from');
    setParams(p, { replace: true });
  }

  return { seed, from, write };
}

export function TableDraw({ onSit }: { onSit: () => void }) {
  const { lang } = useLang();
  const { data: people } = usePeople();
  const { patch } = useSession();
  const { seed, from, write } = useDrawSeed();
  const words = WORDS[lang];

  const card = seed ? drawTable(seed) : null;
  const rerolled = Boolean(seed) && isSwapped('table', seed);

  // Only the object of the card before this one is kept. It is enough to tell
  // the two versions apart, and it keeps the footnote about the table rather
  // than about the act of changing it.
  const before = card && from && from !== card.id
    ? TABLE_CARDS.find((c) => c.id === from)?.object[lang]
    : '';

  const name = (id: string) => {
    const p = people?.find((x) => x.id === id);
    return p ? (lang === 'zh' ? p.nameZh : p.nameEn) : id;
  };

  function draw() {
    play('paper');
    write(newDrawSeed());
  }

  function again() {
    if (!card || rerolled) return;
    play('paper');
    const next = drawTableOther(card.id);
    markSwapped('table', next.seed);
    write(next.seed, from || card.id);
  }

  function sit() {
    if (!card) return;
    play('chair');
    patch({
      guestIds: card.authors,
      workId: null,
      turns: [],
      bookAt: 0,
      bookTotal: 0,
      cityId: null,
      hotspotId: null,
      openingId: null,
    });
    onSit();
  }

  return (
    <section className="draw draw-table" aria-label={words.tableLede}>
      <div className="draw-head">
        <div>
          <p className="draw-kicker">{words.tableKicker}</p>
          <p className="draw-lede">{words.tableLede}</p>
        </div>
        {!card && <button type="button" className="draw-trigger" onClick={draw}>{words.tableDraw}</button>}
      </div>

      {card && (
        <article className="draw-card" aria-live="polite">
          <div className="draw-authors">
            {card.authors.map((id) => (
              <div className="draw-author" key={id}>
                <Avatar id={id} size={44} />
                <span>{name(id)}</span>
              </div>
            ))}
          </div>

          <dl className="draw-fields">
            <div>
              <dt>{words.tableObject}</dt>
              <dd className="draw-object">{card.object[lang]}</dd>
            </div>
            <div>
              <dt>{words.tableFirst}</dt>
              <dd className="draw-first">{card.firstMove[lang]}</dd>
            </div>
          </dl>

          <p className="draw-note"><span>{words.tableWhy}</span>{card.note[lang]}</p>
          {before && <p className="draw-before">{words.tableBefore}{before}</p>}

          <div className="draw-actions">
            <button type="button" className="draw-sit" onClick={sit}>{words.tableSit}</button>
            <button type="button" className="draw-again" onClick={again} disabled={rerolled}>
              {words.tableAgain}
            </button>
            {rerolled && <span className="draw-once">{words.tableOnce}</span>}
          </div>
        </article>
      )}
    </section>
  );
}

export function CityDraw() {
  const { lang } = useLang();
  const { data: cities } = useCities();
  const navigate = useNavigate();
  const { seed, from, write } = useDrawSeed();
  const words = WORDS[lang];

  const card = seed ? drawCity(seed) : null;
  const rerolled = Boolean(seed) && isSwapped('city', seed);

  const before = card && from && from !== card.id && CITY_CARDS.some((c) => c.id === from)
    ? (cities?.find((c) => c.id === from)?.[lang === 'zh' ? 'nameZh' : 'nameEn'] ?? from)
    : '';

  const cityName = (id: string) => {
    const c = cities?.find((x) => x.id === id);
    return c ? (lang === 'zh' ? c.nameZh : c.nameEn) : id;
  };

  function draw() {
    play('paper');
    write(newCityDrawSeed());
  }

  function again() {
    if (!card || rerolled) return;
    play('paper');
    const next = drawCityOther(card.id);
    markSwapped('city', next.seed);
    write(next.seed, from || card.id);
  }

  function enter() {
    if (!card) return;
    play('chair');
    navigate(`/cities/${card.id}?stop=${encodeURIComponent(card.firstStop)}`);
  }

  return (
    <section className="draw draw-city" aria-label={words.cityLede}>
      <div className="draw-head">
        <div>
          <p className="draw-kicker">{words.cityKicker}</p>
          <p className="draw-lede">{words.cityLede}</p>
        </div>
        {!card && <button type="button" className="draw-trigger" onClick={draw}>{words.cityDraw}</button>}
      </div>

      {card && (
        <article className="draw-card" aria-live="polite">
          <div className="draw-city-title">
            <span className="draw-city-name">{cityName(card.id)}</span>
            <span className="draw-weather">{card.weather[lang]}</span>
          </div>

          <div className="draw-stops">
            <span className="draw-stops-label">{words.cityStops}</span>
            {card.stops.map((stop, i) => (
              <span className="draw-stop" key={stop.id}>
                <b>{i + 1}</b>
                {stop[lang]}
              </span>
            ))}
          </div>

          <p className="draw-note"><span>{words.cityNote}</span>{card.note[lang]}</p>
          {before && <p className="draw-before">{words.cityBefore}{before}</p>}

          <div className="draw-actions">
            <button type="button" className="draw-sit" onClick={enter}>{words.cityEnter}</button>
            <button type="button" className="draw-again" onClick={again} disabled={rerolled}>
              {words.cityAgain}
            </button>
            {rerolled && <span className="draw-once">{words.cityOnce}</span>}
          </div>
        </article>
      )}
    </section>
  );
}
