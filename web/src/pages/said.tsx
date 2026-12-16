import { useEffect, useMemo, useRef } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { usePeople, useSessionRecord, useSessions } from '../lib/hooks';
import type { Person } from '../lib/api';
import { ShareButton } from './line';
import { PARIS_DEMO_HREF } from './ParisDemo';
import { READING_DEMO_HREF } from './ReadingDemo';
import './said.css';

// What has been said, kept. A room is a conversation and then it is nothing;
// these two pages are the nothing made readable again — the list of every
// sitting, and one sitting in full, exactly as it happened.

const WORDS = {
  zh: {
    title: '说过的话',
    back: '← 回到门厅',
    all: '全部',
    count: (n: number, t: number) => `${n} 场，${t} 段。`,
    note: '每间房说过的话都在这里，按时间从近到远。',
    with: '与',
    alone: '一个人',
    turns: (n: number) => `${n} 段`,
    empty: '还没有说过什么。',
    // one sitting
    open: '← 说过的话',
    you: '你',
    guests: (names: string) => `同席：${names}`,
    notFound: '这一场找不到了。',
  },
  en: {
    title: 'What was said',
    back: '← Back to the hall',
    all: 'Everyone',
    count: (n: number, t: number) => `${n} sittings, ${t} lines.`,
    note: 'Every room keeps what was said in it, newest first.',
    with: 'with',
    alone: 'alone',
    turns: (n: number) => `${n} lines`,
    empty: 'Nothing has been said yet.',
    open: '← What was said',
    you: 'you',
    guests: (names: string) => `At the table: ${names}`,
    notFound: 'That sitting is gone.',
  },
};

const day = (iso: string, lang: string) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const p = (n: number) => String(n).padStart(2, '0');
  return lang === 'zh'
    ? `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`
    : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

const clock = (iso: string) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

function names(ids: string[], people: Person[] | null, lang: string) {
  return ids
    .map((id) => people?.find((p) => p.id === id))
    .filter(Boolean)
    .map((p) => (lang === 'zh' ? p!.nameZh : p!.nameEn));
}

export function SaidIndex({ publicDemo = false }: { publicDemo?: boolean }) {
  const { lang } = useLang();
  if (!publicDemo) return <LocalSaidIndex />;
  const zh = lang === 'zh';
  return (
    <main className="said">
      <header className="said-head">
        <Link to="/" className="said-back">{WORDS[lang].back}</Link>
        <h1>{WORDS[lang].title}</h1>
        <p className="said-note">{zh ? '公开试玩只展示预写示例，不读写个人聊天记录。' : 'The public preview shows scripted samples and never reads or saves private chats.'}</p>
      </header>
      <ol className="said-list">
        <li><Link to={PARIS_DEMO_HREF} className="said-row">
          <span className="said-day">{zh ? '示例' : 'Sample'}</span>
          <span className="said-line">{zh ? '巴黎，打烊以后' : 'Paris, after closing'}</span>
          <span className="said-who">{zh ? '加缪、萨特' : 'Camus, Sartre'}</span>
        </Link></li>
        <li><Link to={READING_DEMO_HREF} className="said-row">
          <span className="said-day">{zh ? '同读' : 'Reading'}</span>
          <span className="said-line">{zh ? '最后，写下「行动」' : 'And finally, the deed'}</span>
          <span className="said-who">{zh ? '萨特、加缪' : 'Sartre, Camus'}</span>
        </Link></li>
      </ol>
    </main>
  );
}

function LocalSaidIndex() {
  const { lang } = useLang();
  const words = WORDS[lang];
  const zh = lang === 'zh';
  const [params] = useSearchParams();
  const personId = params.get('person') ?? '';
  const { data, error } = useSessions(personId);
  const { data: people } = usePeople();

  const person = personId ? people?.find((p) => p.id === personId) : undefined;
  const lines = (data ?? []).reduce((n, s) => n + s.turns, 0);
  const heading = person ? `${zh ? person.nameZh : person.nameEn}${zh ? '说过的' : ' — what was said'}` : words.title;

  return (
    <main className="said">
      <header className="said-head">
        <Link to="/" className="said-back">{words.back}</Link>
        <h1>{heading}</h1>
        <p className="said-note">
          {data ? words.count(data.length, lines) : ''} {!person && words.note}
        </p>
        {person && <Link className="said-all" to="/said">{words.all} →</Link>}
      </header>

      {error && <p className="stub">{error}</p>}

      <ol className="said-list">
        {(data ?? []).map((s) => {
          const who = names(s.personIds, people, lang).join(zh ? '、' : ', ');
          return (
            <li key={s.id}>
              <Link to={`/said/${s.id}`} className="said-row">
                <span className="said-day">{day(s.createdAt, lang)}<i>{clock(s.createdAt)}</i></span>
                <span className="said-line">{s.opening || '（没有留下文字）'}</span>
                <span className="said-who">
                  {who || words.alone}
                  <i>{words.turns(s.turns)}</i>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {data && data.length === 0 && <p className="stub">{words.empty}</p>}
    </main>
  );
}

export function SaidSession() {
  const { sessionId = '' } = useParams();
  const { lang } = useLang();
  const words = WORDS[lang];
  const zh = lang === 'zh';
  const [params] = useSearchParams();
  const at = Number(params.get('at') ?? '-1');
  const { data, error, loading } = useSessionRecord(sessionId);
  const { data: people } = usePeople();
  const marked = useRef<HTMLLIElement>(null);

  const nameOf = useMemo(() => (id: string | null) => {
    const p = people?.find((x) => x.id === id);
    return p ? (zh ? p.nameZh : p.nameEn) : '';
  }, [people, zh]);

  useEffect(() => {
    if (!data) return;
    const target = marked.current ?? document.querySelector('.said-turn');
    target?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [data, at]);

  if (error) return <main className="said"><p className="stub">{error}</p></main>;
  if (loading) return <main className="said"><p className="stub">…</p></main>;
  if (!data || !data.turns.length) return (
    <main className="said">
      <header className="said-head">
        <Link to="/said" className="said-back">{words.open}</Link>
        <h1>{words.notFound}</h1>
      </header>
    </main>
  );

  const author = data.turns.find(t=>t.personId)?.personId ?? data.personIds[0];
  const transcript = data.turns.map(t=>({speaker:t.role==='user'?'me':t.personId??undefined,text:t.text}));
  const seated = names(data.personIds, people, lang).join(zh ? '、' : ', ');

  return (
    <main className="said said-one">
      <header className="said-head">
        <Link to="/said" className="said-back">{words.open}</Link>
        <div className="said-all"><ShareButton id={author} people={people} label={zh?'选择分享':'Share selections'}
          sheets={()=>[{kind:'talk',title:day(data.createdAt,lang),rows:transcript}]}/></div>
        <h1>{day(data.createdAt, lang)} <i>{clock(data.createdAt)}</i></h1>
        <p className="said-note">
          {data.turns.length ? words.turns(data.turns.length) : ''}
          {seated ? ` · ${words.guests(seated)}` : ''}
        </p>
      </header>

      <ol className="said-turns">
        {data.turns.map((t,index) => {
          const who = t.role === 'user' ? words.you : (nameOf(t.personId) || '—');
          const hit = t.idx === at;
          return (
            <li key={t.id} ref={hit ? marked : null} className={'said-turn' + (t.role === 'user' ? ' mine' : '') + (hit ? ' hit' : '')}>
              <span className="said-speaker">{who}
                <ShareButton id={t.personId??author} people={people} label={zh?'摘选':'Excerpt'}
                  sheets={()=>[{kind:'talk',title:day(data.createdAt,lang),rows:[transcript[index]],current:true}]}/>
              </span>
              <p>{t.text}</p>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
