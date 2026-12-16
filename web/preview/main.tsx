import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, useLocation } from 'react-router-dom';
import { LangProvider, useLang } from '../src/lib/i18n';
import type { Person } from '../src/lib/api';
import { parseEdition } from '../src/lib/lines';
import { ParisDemo, parisEdition } from '../src/pages/ParisDemo';
import { ReadingDemo } from '../src/pages/ReadingDemo';
import { Reader, ShareButton } from '../src/pages/line';
import { jacketStyle } from '../src/pages/Jacket';

import '@fontsource/eb-garamond/400.css';
import '@fontsource/eb-garamond/400-italic.css';
import '@fontsource/great-vibes/400.css';
import '@fontsource-variable/instrument-sans/index.css';
import '@fontsource/noto-serif-sc/400.css';
import '@fontsource/noto-sans-sc/400.css';
import '../src/styles.css';

const people: Person[] = [
  { id: 'camus', nameZh: '加缪', nameEn: 'Albert Camus', born: 1913, died: 1960, country: 'france', kind: 'philosopher', batch: 0, card: null },
  { id: 'sartre', nameZh: '萨特', nameEn: 'Jean-Paul Sartre', born: 1905, died: 1980, country: 'france', kind: 'philosopher', batch: 0, card: null },
];

function PublicPreview() {
  const { lang, setLang } = useLang();
  const zh = lang === 'zh';
  const { search, hash } = useLocation();
  const view = new URLSearchParams(search).get('view');
  const current = view === 'paper' ? parseEdition(search, hash) : null;
  // Only the two authored Paris scripts are public here. A fragment is not an
  // upload, and pasted content cannot masquerade as a Rooms-authored sample.
  const edition = current && ['zh', 'en'].some((code) =>
    JSON.stringify(current) === JSON.stringify(parisEdition(code as 'zh' | 'en'))) ? current : null;
  const words = zh ? {
    name: 'Rooms · 对话间', preview: '公开试玩', said: '说过的话', demo: '先看示例对谈 · 巴黎',
    lead: '和历史里的人坐一桌，一人一句地聊下去。',
    note: '这是一个只读预览。你可以读一小段对谈，再把喜欢的句子做成书页。',
    reading: '同读短场 · 《浮士德》', back: '回到巴黎示例', pick: '从中摘选', wrong: '这张书页找不到了。',
  } : {
    name: 'Rooms', preview: 'Public preview', said: 'What was said', demo: 'Start with a sample · Paris',
    lead: 'Sit at a table with people from history, one line at a time.',
    note: 'This is a read-only preview. Read a short exchange, then turn a line you like into a printed page.',
    reading: 'Reading table · Faust', back: 'Back to the Paris sample', pick: 'Select passages', wrong: 'This page could not be found.',
  };
  return <div className="shell">
    <header className="bar">
      <Link to="/" className="brand">{words.name}</Link>
      <span className="place">{words.preview}</span>
      <div className="bar-side lang" role="group" aria-label={zh ? '语言' : 'Language'}>
        <button aria-pressed={zh} onClick={() => setLang('zh')}>中文</button>
        <button aria-pressed={!zh} onClick={() => setLang('en')}>EN</button>
      </div>
    </header>
    {view === 'paris' ? (
      <ParisDemo live={false} paperPath={(href) => '/?view=paper' + new URL(href, 'https://rooms.example').hash} />
    ) : view === 'reading' ? (
      <ReadingDemo />
    ) : view === 'paper' ? (
      edition ? <main className="line-page" style={jacketStyle('camus')}>
        <Reader key={hash} data={edition} person={people[0]} people={people} downloadsOnly />
        <nav className="print-exits">
          <ShareButton id="camus" sheets={() => edition.pages} people={people} label={words.pick} sample downloadsOnly />
          <Link to="/?view=paris">{words.back} →</Link>
        </nav>
      </main> : <main className="page paris-demo"><p>{words.wrong}</p><Link to="/?view=paris">{words.back}</Link></main>
    ) : (
      <main className="page paris-demo">
        <header><p className="paris-demo-label">{words.preview}</p><h1>{view === 'said' ? words.said : words.name}</h1>
          <p className="paris-demo-note">{view === 'said' ? words.note : words.lead}</p></header>
        <nav className="paris-demo-actions">
          <Link to="/?view=paris">{words.demo} →</Link>
          <Link to="/?view=reading">{words.reading} →</Link>
          {view !== 'said' && <Link to="/?view=said">{words.said}</Link>}
        </nav>
      </main>
    )}
  </div>;
}

createRoot(document.getElementById('root')!).render(
  <LangProvider><BrowserRouter basename={import.meta.env.BASE_URL}><PublicPreview /></BrowserRouter></LangProvider>,
);
