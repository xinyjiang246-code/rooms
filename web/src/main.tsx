import { StrictMode, useCallback, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';

import '@fontsource/eb-garamond/400.css';
import '@fontsource/eb-garamond/400-italic.css';
import '@fontsource/libre-caslon-text/400.css';
import '@fontsource/pinyon-script/400.css';
import '@fontsource/great-vibes/400.css';
import '@fontsource-variable/instrument-sans/index.css';
import '@fontsource/noto-serif-sc/400.css';
import '@fontsource/noto-serif-sc/600.css';
import '@fontsource/noto-sans-sc/400.css';
import './styles.css';

import { LangProvider, useLang } from './lib/i18n';
import { SessionProvider } from './lib/session';
import { Loader } from './components/Loader';
import { arm } from './lib/audio';
import { Shell } from './components/Shell';
import { Home } from './pages/pages';
import { PickWall } from './pages/wall';
import { CityList, CityRoom } from './pages/cities';
import { StageRoom } from './pages/stage';
import { OneRoom, PersonRoom, TableRoom } from './pages/one';
import { DrawRoom } from './pages/draw';
import { LinePage } from './pages/line';
import { WriterRoom } from './pages/writers';
import { PersonPage } from './pages/people';
import { PortraitPerspectives } from './pages/PortraitPerspectives';
import { PeopleShelf } from './pages/shelf';
import { SaidIndex, SaidSession } from './pages/said';
import { PARIS_DEMO_HREF, ParisDemo } from './pages/ParisDemo';
import { ReadingDemo } from './pages/ReadingDemo';
import { CityTimeWalk, CityWalkIndex } from './pages/CityTimeWalk';
import { WALK_ROUTE } from './lib/city-walks';
import { useHealth } from './lib/hooks';
import type { ReactElement } from 'react';

// Every load comes in through the door, a reload too: the face and the line are
// the first thing the site says, and three seconds of them is the price of
// arriving again. `?skip` is the one way past it — for comparing pages, not for
// using the site.
const SKIP = 'skip';

function App() {
  const [ready, setReady] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.has(SKIP);
  });
  const done = useCallback(() => setReady(true), []);
  const { data: health, loading } = useHealth();
  // Until the server confirms local mode, do not mount a live room or load
  // the previous conversation from browser storage.
  const local = health?.publicDemo === false;
  const liveRoom = (room: ReactElement, redirect = PARIS_DEMO_HREF) => loading
    ? null : local ? room : <Navigate to={redirect} replace />;
  // The hall's doors come in one after another once the entrance is over; the
  // flag lives on the body so the rooms can read it without a prop.
  useEffect(() => {
    if (ready) document.body.classList.add('entered');
  }, [ready]);
  return (
    <LangProvider>
      <SessionProvider key={local ? 'local' : 'preview'} persistent={local}>
        {!ready && <Loader onDone={done} />}
        <BrowserRouter>
          <Routes>
            <Route element={<Shell />}>
              <Route index element={<Home publicDemo={!local && !loading} />} />
              <Route path="one" element={liveRoom(<OneRoom />)} />
              <Route path="one/pick" element={liveRoom(<PickWall />)} />
              <Route path="one/:personId" element={liveRoom(<PersonRoom />)} />
              <Route path="writers/:personId" element={<WriterRoom />} />
              <Route path="people" element={<PeopleShelf />} />
              <Route path="people/:personId" element={<PersonPage />} />
              <Route path="people/:personId/perspectives" element={<PortraitPerspectives />} />
              <Route path="cast" element={<Navigate to="/one/pick" replace />} />
              <Route path="table" element={liveRoom(<TableRoom />)} />
              <Route path="table/reading-demo" element={<ReadingDemo />} />
              <Route path="table/draw" element={liveRoom(<DrawRoom mode="table" />)} />
              <Route path="table/pick" element={liveRoom(<PickWall mode="table" />)} />
              <Route path="cities" element={liveRoom(<CityList />)} />
              <Route path="cities/draw" element={liveRoom(<DrawRoom mode="city" />)} />
              <Route path="cities/paris/demo" element={<ParisDemo live={local} timeWalk />} />
              <Route path="cities/time-walks" element={<CityWalkIndex live={local} />} />
              <Route path={WALK_ROUTE} element={<CityTimeWalk live={local} chatConfigured={health?.localChatConfigured === true} />} />
              <Route path="cities/:cityId" element={liveRoom(<CityRoom />)} />
              <Route path="cities/:cityId/stage" element={liveRoom(<StageRoom chatConfigured={health?.localChatConfigured === true} />)} />
              <Route path="line" element={<LinePage />} />
              <Route path="said" element={loading ? null : <SaidIndex publicDemo={!local} />} />
              <Route path="said/:sessionId" element={liveRoom(<SaidSession />, '/said')} />
              <Route path="*" element={<NoSuchRoom />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </SessionProvider>
    </LangProvider>
  );
}

// A wrong link used to land on a blank sheet. One line and a way back is all
// this needs; it borrows the same page as the broken share link, so the two
// dead ends look like each other.
function NoSuchRoom() {
  const { lang } = useLang();
  const zh = lang === 'zh';
  return (
    <main className="page line-page">
      <p>{zh ? '门牌上没有这一间。' : 'No room at this address.'}</p>
      <Link to="/">{zh ? '回到门厅' : 'Back to the hall'}</Link>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
