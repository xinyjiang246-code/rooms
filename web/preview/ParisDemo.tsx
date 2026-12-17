import { Link } from 'react-router-dom';
import { CityArt } from '../src/components/CityArt';
import { useLang, type Lang } from '../src/lib/i18n';
import { editionHref, type Edition } from '../src/lib/lines';
import { PARIS_WALK_HREF } from '../src/lib/paris-time-walk';
import '../src/pages/paris-demo.css';

export const PARIS_DEMO_HREF = '/cities/paris/demo?skip=1';

const LINES = {
  zh: {
    title: '巴黎，打烊以后',
    label: '示例对谈 · 巴黎',
    note: '这是一段预写的模拟对谈，不是实时回复，也不是历史人物的原话。不计入会话记录。',
    place: '街角咖啡馆的灯已经熄了。靠窗那张桌子还在。',
    names: ['来客', '加缪', '萨特'],
    lines: [
      '如果街角的咖啡馆关了，我想念的是那个地方，还是当时的自己？',
      '先别急着怀念自己。想一想：下午的阳光原来落在哪一张桌子上？',
      '就算那张桌子还在，你也未必会回来。那时你觉得自己可以做什么，是现在不敢做的？',
    ],
    paper: '把这段做成书页',
    live: '去巴黎，聊自己的事',
    hall: '回到门厅',
  },
  en: {
    title: 'Paris, after closing',
    label: 'Sample conversation · Paris',
    note: 'This scripted exchange is neither a live reply nor a historical quotation. It isn’t saved to your conversation history.',
    place: 'The lights are out at the corner café. The table by the window is still there.',
    names: ['Visitor', 'Camus', 'Sartre'],
    lines: [
      'When the corner café closes, do I miss the place or who I was there?',
      'Don’t be so quick to miss yourself. Which table did the afternoon sun fall on?',
      'Even if the table were still there, you might not go back. What did you think you could do then that you don’t dare do now?',
    ],
    paper: 'Make a page from this exchange',
    live: 'Go to Paris and start a conversation',
    hall: 'Back to the hall',
  },
};

export function parisEdition(lang: Lang): Edition {
  const words = LINES[lang];
  return {
    id: 'camus', style: 0, sample: true,
    pages: [{
      kind: 'talk', title: words.label,
      rows: words.lines.map((text, i) => ({
        speaker: ['me', 'camus', 'sartre'][i],
        ...(i === 0 ? { label: words.names[i] } : {}),
        text,
      })),
    }],
  };
}

export function ParisDemo({ live, timeWalk = false, paperPath, hallHref = '/' }: {
  live: boolean; timeWalk?: boolean; paperPath?: (href: string) => string; hallHref?: string;
}) {
  const { lang } = useLang();
  const words = LINES[lang];
  const paper = editionHref(parisEdition(lang));

  return (
    <main className="page paris-demo">
      <Link to={hallHref}>{words.hall}</Link>
      <header>
        <p className="paris-demo-label">{words.label}</p>
        <h1>{words.title}</h1>
        <p className="paris-demo-note">{words.note}</p>
      </header>
      <div className="paris-demo-picture"><CityArt id="paris" /></div>
      <p className="paris-demo-place">{words.place}</p>
      <ol className="paris-demo-lines">
        {words.lines.map((line, i) => (
          <li key={words.names[i]}><strong>{words.names[i]}</strong><p>{line}</p></li>
        ))}
      </ol>
      <nav className="paris-demo-actions" aria-label={lang === 'zh' ? '示例后的去处' : 'After the sample'}>
        {paper && <Link to={paperPath ? paperPath(paper) : paper}>{words.paper} →</Link>}
        {timeWalk && <Link to={PARIS_WALK_HREF}>{lang === 'zh' ? '从巴黎走到另一个年代' : 'Walk from Paris into another time'} →</Link>}
        {live && <Link to="/cities/paris/stage">{words.live} →</Link>}
      </nav>
    </main>
  );
}
