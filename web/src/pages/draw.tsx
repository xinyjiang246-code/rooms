import { Link, useNavigate } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { CITY_CARDS, TABLE_CARDS } from '../lib/draw';
import { CityDraw, TableDraw } from '../components/DrawCard';

// The two drawn rooms open on a card, not on a table already set. The card is
// the door: you see the pool, the constraint, and the one change before you
// commit. Manual choice still exists, but it is the second door on this page.
export function DrawRoom({ mode }: { mode: 'table' | 'city' }) {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const table = mode === 'table';
  const pool = table ? TABLE_CARDS.length : CITY_CARDS.length;

  return (
    <main className="page draw-room">
      <div className="room-nav">
        <Link to="/">{t.backHall}</Link>
        <Link to={table ? '/table/pick' : '/cities'}>{table ? t.drawTableAlt : t.drawCityAlt}</Link>
        {table && <>
          <Link to="/table?shelf=1">{lang === 'zh' ? '先选一本书' : 'Browse books'}</Link></>}
      </div>

      <header className="draw-room-head">
        <p className="draw-room-eyebrow">
          {table ? `${t.room2.num} · ${t.room2.title}` : `${t.room3.num} · ${t.room3.title}`}
        </p>
        <h1>{table ? t.drawTablePage : t.drawCityPage}</h1>
      </header>

      <div className="draw-room-body">
        {table
          ? <TableDraw onSit={() => navigate('/table?sat=1')} />
          : <CityDraw />}
        <p className="draw-room-rule">{table ? t.drawTableRule : t.drawCityRule} {t.drawPool.replace('{n}', String(pool))}</p>
      </div>
    </main>
  );
}
