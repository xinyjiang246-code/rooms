import { Link } from 'react-router-dom';
import type { Person } from '../lib/api';
import { useLang } from '../lib/i18n';
import { usePeople } from '../lib/hooks';
import { play } from '../lib/audio';
import { COUNTRY } from '../lib/country';
import { jacketStyle } from './Jacket';
import { coverOf } from '../lib/covers';
import { mix } from './pages';
import './shelf.css';

// The album, open to its shelf: one book per person, standing cover out, nine
// across and three rows deep — the whole cast on one screen, no scrolling.
//
// The plates carry no lettering (the name belongs to the page, not the
// illustration), so every book leans on a slip of paper that says who it is.
// Reading the shelf is therefore the same act as reading a shop display: the
// picture first, the slip a half-second later.

export function PeopleShelf() {
  const { t, lang } = useLang();
  const { data, error } = usePeople();
  const name = (p: Person) => (lang === 'zh' ? p.nameZh : p.nameEn);

  return (
    <main className="album">
      <header className="album-head">
        <Link to="/" className="album-back">{t.backHall}</Link>
        <p className="album-note">{t.albumLede.replace('{n}', String(data?.length ?? ''))}</p>
      </header>

      {error && <p className="stub">{error}</p>}

      <div className="album-books">
        {data && mix(data).map((p) => (
          <Link
            key={p.id}
            to={'/people/' + p.id}
            className="album-book"
            // The cover art carries no readable name in the DOM: the link says
            // whose book it is for anyone reading the page with their ears.
            aria-label={name(p)}
            style={jacketStyle(p.id)}
            onClick={() => play('paper')}
          >
            <span className="album-board">
              <img src={coverOf(p.id) || '/jackets/' + p.id + '.jpg'} alt="" loading="lazy" decoding="async" width={500} height={700} />
            </span>
            {/* A finished cover carries its own name; the slip is only for
                the plates that have none printed on them. */}
            {!coverOf(p.id) && <span className="album-slip">
              <b>{name(p)}</b>
              <i>
                {p.born}–{p.died ?? ''}
                <em> · {COUNTRY[p.country]?.[lang] ?? p.country}</em>
              </i>
            </span>}
          </Link>
        ))}
      </div>
    </main>
  );
}
