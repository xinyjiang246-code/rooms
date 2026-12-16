import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '../components/Avatar';
import { ShareConversation } from './line';
import { Conversation } from '../components/Thread';
import { TableShelf } from '../components/TableShelf';
import { Reading } from '../components/Reading';
import { usePeople, useWork } from '../lib/hooks';
import { useLang } from '../lib/i18n';
import { useSession, type Turn } from '../lib/session';
import { NATIVE } from '../lib/native';
import { Jacket, jacketStyle } from './Jacket';
import type { Person } from '../lib/api';
import { notes } from '../lib/marginalia';
import '@fontsource/caveat/cyrillic-400.css';
import '@fontsource/caveat/latin-ext-400.css';
import './letter-room.css';

const sample = {
  zh: [
    '为什么我一闲下来，就觉得自己在浪费时间？',
    '你说“浪费”的时候，心里好像有一本账。\n假如今天下午的两个钟头，你只拿来散步，你觉得该向谁交代？',
    '好像也没有谁。可我总要绕去买点东西，这样就有理由出门了。',
    '那我们就从这条路说起吧。去买东西的时候，有没有哪一段路，你总愿意走得慢一点？',
  ],
  en: [
    'Why do I feel like I’m wasting time whenever I have a moment to myself?',
    'When you say “wasting,” I get the sense you’re keeping accounts.\nIf you spent two hours this afternoon just walking, to whom would you owe an explanation?',
    'No one, I suppose. But I always stop to buy something so I have a reason to go out.',
    'Let’s start with that walk, then. On your way to the shops, is there a stretch of road where you always slow down?',
  ],
};

function specimen(lang: 'zh' | 'en'): Turn[] {
  return sample[lang].map((content, i) => i % 2
    ? { role: 'assistant', content, kind: 'extension', personId: 'beauvoir' }
    : { role: 'user', content });
}

// Only the opt-in room mounts this page, inside its own non-persistent session.
export function BeauvoirPreview({ blank }: { blank: boolean }) {
  const { lang } = useLang();
  const { data, error } = usePeople();
  const { patch } = useSession();
  const [showSample, setShowSample] = useState(!blank);
  const person = data?.find(p => p.id === 'beauvoir');

  useEffect(() => {
    if (showSample) patch({ guestIds: ['beauvoir'], turns: specimen(lang) });
    else patch({ guestIds: ['beauvoir'] });
  }, [lang, showSample]);

  if (!person || !data) return <main className="page"><p className="stub">{error || '…'}</p></main>;
  return <LetterRoom person={person} people={data} preview={{ showSample, setShowSample }} />;
}

type LetterProps = {
  person: Person;
  people: Person[];
  initialDraft?: string;
  onPick?: () => void;
  preview?: { showSample: boolean; setShowSample: (show: boolean) => void };
};

export function LetterRoom({ person, people, initialDraft, onPick, preview }: LetterProps) {
  const { lang, t } = useLang();
  const zh = lang === 'zh';
  const { session, patch, reset, sending } = useSession();
  const { data: work } = useWork(session.workId ?? '');
  const [compact, setCompact] = useState(false);
  const [reading, setReading] = useState(false);
  const [panel, setPanel] = useState<'shelf' | 'note' | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchY = useRef(0);
  const native = NATIVE[person.id];
  const note = notes[person.id];
  const [today] = useState(() => new Date());

  useEffect(() => { setCompact(false); setReading(false); setPanel(null); }, [person.id]);

  useEffect(() => {
    if (panel) dialog.current?.showModal();
    else dialog.current?.close();
  }, [panel]);

  const selected = work?.id === session.workId ? work : null;
  const title = selected && (zh ? selected.titleZh : selected.titleEn);
  const author = people.find(p => p.id === selected?.personId);
  const close = () => setPanel(null);
  const openShelf = () => setPanel('shelf');
  const toggle = () => setCompact(c => !c);
  const started = session.turns.length > 0;
  const locale = zh ? 'zh-CN' : 'en-GB';
  const date = today.toLocaleDateString(locale, { month: 'long', day: 'numeric' })
    + '　·　' + today.toLocaleDateString(locale, { weekday: 'long' });

  const noteTitle = zh ? '这几个字的来历' : 'About this inscription';
  const original = native?.lang === 'zh' ? person.nameEn : native?.name ?? person.nameEn;
  const originalLang = native?.lang === 'zh' ? 'en' : native?.lang ?? 'en';
  return <main className="letter-room" data-writer={person.id} data-compact={compact} style={jacketStyle(person.id)}>
    <nav className="letter-nav">
      <Link to="/">{zh ? t.backHall : '← Hall'}</Link>
      {onPick ? <button onClick={onPick}>{zh ? t.changePerson : 'Switch guest'}</button>
        : <Link to="/one/pick">{zh ? t.changePerson : 'Switch guest'}</Link>}
      <Link to="/table">{zh ? t.upToTable : 'Invite others →'}</Link>
    </nav>
    <aside className="letter-guest">
      <div className="letter-identity">
        <div className="letter-portrait">
          <Avatar id={person.id} size={118} idle />
          {note && <button type="button" className="letter-mark" data-long={note.text.length >= 10} onClick={() => setPanel('note')}
            aria-haspopup="dialog" title={noteTitle} aria-label={noteTitle + ' · ' + note.text}>
            <i lang={note.lang} data-hand={note.hand}>{note.text}</i>
          </button>}
        </div>
        <div className="letter-name" data-long={person.nameZh.length > 5}>
          <h1 lang={lang}>{zh ? person.nameZh : person.nameEn}</h1>
          <p lang={zh ? originalLang : 'zh'}>{zh ? original : person.nameZh}</p>
          <small>{person.born}  —  {person.died}</small>
        </div>
        <button type="button" className="letter-toggle" onClick={toggle} aria-expanded={!compact}
          aria-label={zh ? '人物介绍' : 'About the writer'}><span className="chev" aria-hidden="true" /></button>
      </div>
      <Link to={`/writers/${person.id}`} className="letter-study">{t.study}</Link>
      <Link className="letter-volume" to={`/people/${person.id}`}>
        <div className="letter-plate" aria-hidden="true"><Jacket person={person}/></div>
        <span>{t.hisPage}</span>
      </Link>
    </aside>
    <div className="letter-talk"
      onScrollCapture={e => {
        const el = e.target as HTMLElement;
        if (!el.classList.contains('thread') || el.scrollHeight <= el.clientHeight) return;
        if (el.scrollTop > 40) setCompact(true);
        else if (el.scrollTop <= 1) setCompact(false);
      }}
      onWheel={e => {
        // A short exchange can fit the entire sheet after the portrait shrinks.
        const thread = (e.target as Element).closest('.thread');
        if (thread && thread.scrollTop <= 1 && e.deltaY < 0) setCompact(false);
      }}
      onTouchStart={e => { touchY.current = e.touches[0].clientY; }}
      onTouchEnd={e => {
        const thread = (e.target as Element).closest('.thread');
        if (thread && thread.scrollTop <= 1 && e.changedTouches[0].clientY - touchY.current > 42) setCompact(false);
      }}>
      <div className="letter-day"><time>{date}</time></div>
      <Conversation mode="one" people={people} empty={t.oneStart} initialDraft={initialDraft}
        onSpoken={() => { preview?.setShowSample(false); setCompact(true); }}
        composerStart={<button type="button" className="letter-add" onClick={openShelf}
          title={selected ? t.bookSwap : t.bookPut} aria-label={selected ? t.bookSwap : t.bookPut}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M12 3v18M3 12h18" strokeWidth="1.5"/>
          </svg>
        </button>} />
      <footer className="letter-foot">
        {selected && <button className="letter-work" onClick={() => setReading(true)}>{zh ? '《'+title+'》' : title}</button>}
        <div className="letter-foot-right">
          <ShareConversation id={person.id} people={people}/>
          {preview && !started && <button type="button" onClick={() => preview.setShowSample(true)}>{zh ? '看示例' : 'Show sample'}</button>}
          {preview && <Link to="/one/beauvoir">{zh ? '退出预览' : 'Exit preview'} →</Link>}
          {started && (
            <button type="button" className="letter-reset" disabled={sending}
              onClick={() => { reset(); preview?.setShowSample(false); setCompact(false); }}>
              {t.resetThread}
            </button>
          )}
        </div>
      </footer>
    </div>

    <dialog ref={dialog} className="letter-panel" data-panel={panel} onCancel={close}
      onClick={e => { if (e.target === dialog.current) close(); }}
      aria-label={panel === 'note' ? noteTitle : t.bookPut}>
      <div>
        <button className="letter-close" aria-label={t.close} onClick={close}>×</button>
        {panel === 'shelf' && <TableShelf variant="swap" onDone={close}
          onClear={() => { patch({ workId: null, bookAt: 0, bookTotal: 0 }); close(); }} />}
        {panel === 'note' && note && <article className="letter-origin">
          <i lang={note.lang} data-hand={note.hand}>{note.text}</i>
          <p>{note[lang]}</p>
          {person.id === 'austen' && <figure>
            <img src="/austen-frontispiece.jpg" alt="J. Austen" />
            <figcaption><a href="https://www.gutenberg.org/files/42078/42078-h/42078-h.htm" target="_blank" rel="noreferrer">
              {zh ? '《简·奥斯丁书信集》卷首签名字样' : 'Signature from Letters of Jane Austen'} ↗
            </a></figcaption>
          </figure>}
          <div>
            <a href={note.source} target="_blank" rel="noreferrer">{zh ? '读出处' : 'Source'} ↗</a>
            {note.archive && <a href={note.archive} target="_blank" rel="noreferrer">
              {zh ? '查看手迹资料' : 'Handwriting archive'} ↗
            </a>}
          </div>
        </article>}
      </div>
    </dialog>
    {selected && reading && <Reading id={selected.id} title={title || ''}
      author={author ? (zh ? author.nameZh : author.nameEn) : ''} from={session.bookAt}
      onClose={() => setReading(false)} onDiscuss={at => { patch({ bookAt: at }); setReading(false); document.querySelector<HTMLTextAreaElement>('.letter-talk textarea')?.focus(); }} />}
  </main>;
}
