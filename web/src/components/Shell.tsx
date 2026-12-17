import { findWalk } from '../lib/city-walks';
import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { useCities, usePeople } from '../lib/hooks';
import { useSession } from '../lib/session';
import { SoundToggle } from './SoundToggle';
import { Search } from './Search';

export function Shell() {
  const { lang, setLang, t } = useLang();
  // The register is one line in the bar on every page but the two where the
  // page itself is the register: its own page, and the hall, where the four
  // pinned faces already say "人物册 →" in the middle of the screen. Two doors
  // into the same room on one screen read as a mistake, not as redundancy that
  // helps.
  const here = useLocation().pathname;
  return (
    <div className="shell" data-room={here.split('/')[1] || 'hall'}>
      <header className="bar">
        <Link to="/" className="brand">{t.brand}</Link>
        <PlaceLine />
        <div className="bar-side">
          {here !== '/people' && here !== '/' && (
            <Link to="/people" className="bar-cast">{t.castBook}</Link>
          )}
          <Search />
          <div className="lang" role="group" aria-label="Language">
            <button aria-pressed={lang === 'zh'} onClick={() => setLang('zh')}>中文</button>
            /
            <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
          </div>
          <SoundToggle />
        </div>
      </header>
      <Outlet />
    </div>
  );
}

// The place line stands in for a sidebar: one muted row, always in the same
// spot, that says which level you are on and who is in the room. It is not a
// menu — the ways out live inside each room — so nothing here is clickable.
function PlaceLine() {
  const { pathname } = useLocation();
  const { lang, t } = useLang();
  const { session } = useSession();
  const { data: people } = usePeople();
  const { data: cities } = useCities();

  const personName = (id?: string | null) => {
    const p = people?.find((x) => x.id === id);
    return p ? (lang === 'zh' ? p.nameZh : p.nameEn) : '';
  };
  const cityName = (id: string) => {
    const c = cities?.find((x) => x.id === id);
    return c ? (lang === 'zh' ? c.nameZh : c.nameEn) : '';
  };

  const segs = pathname.split('/').filter(Boolean);
  let parts = [t.placeHall];

  if (segs[0] === 'one') {
    parts = [t.room1.num, t.room1.title];
    // The wall is not the first room: it stands before it, so the bar says so.
    // The person's name is already the room's title, set large; repeating it
    // up here made the bar say the same thing twice.
    if (segs[1] === 'pick') parts = [t.pickOne];
  } else if (segs[0] === 'table') {
    // No roll-call in the bar: the people at the table are shown as faces in
    // the room itself, so naming them again up here would only repeat it.
    parts = [t.room2.num, t.room2.title];
    if (segs[1] === 'draw') parts.push(t.drawTable);
    if (segs[1] === 'reading-demo') parts.push(lang === 'zh' ? '同读短场' : 'Reading table');
    if (segs[1] === 'pick') parts.push(t.pickSeats);
  } else if (segs[0] === 'writers') {
    parts = [t.study];
    if (segs[1]) { const n = personName(segs[1]); if (n) parts.push(n); }
  } else if (segs[0] === 'people') {
    parts = [t.personPage];
    if (segs[1]) { const n = personName(segs[1]); if (n) parts.push(n); }
  } else if (segs[0] === 'cities') {
    parts = [t.room3.num, t.room3.title];
    if (segs[2] === 'demo') parts.push(lang === 'zh' ? '示例对谈 · 巴黎' : 'Sample conversation · Paris');
    else if (segs[1] === 'time-walks') parts.push(lang === 'zh' ? '时空散步' : 'City time walks');
    else if (segs[2] === 'time-walk') {
      const walk = findWalk(segs[1]);
      if (walk) parts.push(walk.name[lang]);
      parts.push(lang === 'zh' ? '时空散步' : 'Time walk');
    }
    else if (segs[1] === 'draw') parts.push(t.drawCity);
    else if (segs[1]) { const n = cityName(segs[1]); if (n) parts.push(n); }
  } else if (segs[0] === 'line') {
    parts = [t.linePlace];
  } else if (segs[0] === 'said') {
    parts = [t.said];
  }

  const line = parts.join(' · ');
  // The tab and the history say the same thing the bar says, so two open tabs
  // are told apart by where they are instead of both reading "Rooms".
  useEffect(() => { document.title = `${line} · ${t.brand}`; }, [line, t.brand]);
  return <span className="place">{line}</span>;
}
