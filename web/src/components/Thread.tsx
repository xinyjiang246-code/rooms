import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLang } from '../lib/i18n';
import type { Person } from '../lib/api';
import { useExcerpts, usePeople, useShelf } from '../lib/hooks';
import { useSession } from '../lib/session';
import { SCENES } from '../scenes';
import { OpeningCard } from './OpeningCard';
import { BookOpening, BookStrip } from './BookOpening';
import { TurnView } from './TurnView';
import { Door } from './Door';
import { play } from '../lib/audio';
import { setQuote, useQuote } from '../lib/quote';
import { lineHref } from '../lib/lines';

// The thread and composer shared by the first two rooms. The city room keeps its
// own seating and purpose controls, but reads and writes the same session.

type ThreadProps = {
  empty?: string; purpose?: string; initialDraft?: string; mode?: 'one' | 'table';
  recipient?: string; onAddress?: (id?: string) => void;
  composerStart?: ReactNode; onSpoken?: () => void;
};

export function Thread(props: ThreadProps) {
  const { data: people } = usePeople();
  return <Conversation {...props} people={people} />;
}

export function Conversation({
  empty, purpose = '', initialDraft = '', mode = 'table', recipient, onAddress, composerStart, onSpoken, people,
}: ThreadProps & { people: Person[] | null }) {
  const { t, lang } = useLang();
  const { session, send, retry, sending, notice, live, patch } = useSession();
  // The book is looked up on the whole shelf, not the first guest's works:
  // the table may be reading someone else's book.
  const { data: works } = useShelf(session.guestIds);
  const { data: excerpts } = useExcerpts(session.workId ?? '', session.bookAt);
  const [draft, setDraft] = useState(initialDraft);
  // A line lifted out of the book waits here, above the field, until it is sent
  // or waved away.
  const quote = useQuote();
  const end = useRef<HTMLDivElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);

  // Walking into a room must not scroll the room: the table is what you came
  // to see, and the thread may still be loading from the last visit. The thread
  // only follows itself once something has been said here.
  const spoken = useRef(false);
  // The talk has its own box now, so following the newest line no longer drags
  // the table off the screen — but it must still not yank a reader who has
  // walked back through yesterday. Follow only when they are already at the end.
  const box = useRef<HTMLElement>(null);
  const stuck = useRef(true);
  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);
  useEffect(() => {
    const el = box.current;
    if (!el || !stuck.current) return;
    el.scrollTop = el.scrollHeight;
  }, [session.turns.length, sending, notice]);

  // A line landing in the thread is the page turning: the one sound the third
  // room already had, now in every room, and only when something new arrived.
  const landed = useRef(session.turns.length);
  useEffect(() => {
    if (session.turns.length > landed.current) play('paper');
    landed.current = session.turns.length;
  }, [session.turns.length]);

  // The book's length is only known once its text is fetched; keep it so the
  // session can tell when the table has read to the end.
  useEffect(() => {
    if (excerpts?.total && excerpts.total !== session.bookTotal) patch({ bookTotal: excerpts.total });
  }, [excerpts?.total, session.bookTotal, patch]);

  const speaker = (id?: string) => {
    const person = people?.find((p) => p.id === id);
    if (person) return lang === 'zh' ? person.nameZh : person.nameEn;
    return id ?? '';
  };
  const work = works?.find((w) => w.id === session.workId);
  const title = (w: { titleZh: string; titleEn: string }) => lang === 'zh' ? w.titleZh : w.titleEn;
  const scene = session.cityId ? SCENES[session.cityId] : undefined;
  const spot = scene?.hotspots.find((h) => h.id === session.hotspotId);
  const scenePrompt = spot ? spot[lang].prompt : '';
  // The book on the table is not repeated here. It already travels as a work id,
  // and the server hands the model the actual paragraphs; adding "围绕《X》" to
  // the purpose gave the model a second, vaguer thing to answer instead of them.
  const context = { purpose: [purpose].filter(Boolean).join(lang === 'zh' ? '。' : '. '), scenePrompt };

  const submit = () => {
    const text = draft.trim();
    if (!text || sending) return;
    // The borrowed line rides in front of the reader's own words, in quotation
    // marks, so the guests are answering the sentence that was actually lifted.
    const body = quote ? `“${quote.text}”\n\n${text}` : text;
    setDraft('');
    setQuote(null);
    spoken.current = true;
    onSpoken?.();
    void send(body, lang, { ...context, room: mode, addressedTo: recipient });
  };

  const opening = people?.find((p) => p.id === session.guestIds[0])?.card;
  // What is on the table comes first. If a book has text, the first passage is
  // what the room opens with, and the person's own card waits behind it.
  const author = work ? people?.find((p) => p.id === work.personId) : undefined;
  const openingPassage = excerpts?.passages[0];
  const passageSource = work && author
    ? lang === 'zh' ? `《${title(work)}》 · ${author.nameZh}` : `“${title(work)}” · ${author.nameEn}`
    : '';
  const passage = session.turns.length === 0 ? excerpts?.passages[0] : undefined;
  // How much of the book the table has read so far, so the opening page is a
  // page in a book rather than a lone quotation.
  const pageNote = excerpts?.total && excerpts.total > 0
    ? lang === 'zh'
      ? `第 ${(excerpts.from ?? 0) + 1} 段 · 共 ${excerpts.total} 段`
      : `paragraph ${(excerpts.from ?? 0) + 1} of ${excerpts.total}`
    : '';

  const writingName = speaker(mode === 'one' ? session.guestIds[0] : session.turns.at(-1)?.addressedTo);
  const zh = lang === 'zh';
  const placeholder = mode !== 'table' ? t.inputPh : recipient
    ? (zh ? '想问些什么？' : 'Your question…')
    : (zh ? '问大家，或点头像提问…' : 'Ask everyone, or pick a portrait…');

  const noticeText = notice === 'offline' ? t.modelOffline
    : notice === 'text' ? t.noticeText
      : notice === 'generate' ? t.noticeGenerate
        : notice === 'request' ? t.noticeRequest
          : '';

  // A reply can be carried out of the room on its own. The question that
  // produced it cannot: that half belongs to whoever asked.
  const keepHref = (m: { role: string; personId?: string; content: string }) =>
    m.role === 'assistant' && m.personId && m.content
      ? lineHref({
        personId: m.personId,
        text: m.content,
        room: mode,
        workId: session.workId,
        cityId: session.cityId,
        hotspotId: session.hotspotId,
      })
      : undefined;

  const passLine = (m: { role: string; content: string; personId?: string; kind?: string }) => {
    if (mode !== 'table' || !onAddress || !m.personId || m.role !== 'assistant' || m.kind === 'placeholder' ||
        !m.content.trim() || draft.trim() || quote || sending || !session.guestIds.includes(m.personId)) return;
    const others = session.guestIds.filter(id => id !== m.personId);
    if (!others.length) return;
    return () => {
      const clipped = Array.from(m.content.trim().replace(/\s+/g, ' '));
      const line = clipped.slice(0, 160).join('') + (clipped.length > 160 ? '…' : '');
      const who = speaker(m.personId);
      onAddress(others.length === 1 ? others[0] : undefined);
      setDraft(zh ? '请另一位接' + who + '刚才这句：「' + line + '」' :
        'Could another guest respond to ' + who + '’s line: “' + line + '”');
      composer.current?.focus();
    };
  };

  return (
    <>
      <section className="thread" aria-live="polite" ref={box}
        onScroll={(e) => {
          const el = e.currentTarget;
          stuck.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}>
        {session.turns.length >= 40 && <p className="thread-trim">{t.trimNote}</p>}
        {passage && <BookOpening text={passage} source={passageSource} meta={pageNote} lang={lang} />}
        {!passage && session.turns.length > 0 && openingPassage && work && (
          <BookStrip
            text={openingPassage}
            source={passageSource}
            meta={pageNote}
            lang={lang}
            label={t.bookStrip.replace('{work}', title(work))}
          />
        )}
        {!session.turns.length && !session.workId && !passage && opening && <OpeningCard card={opening} lang={lang} />}
        {!session.turns.length && !passage && empty && <p className="topic-line">{empty}</p>}
        {session.turns.map((m, i) => (
          <TurnView key={String(m.at) + m.personId + i} turn={m} showAvatar={mode === 'table'} name={speaker(m.personId)} nameOf={speaker} keepHref={keepHref(m)} passLine={passLine(m)}/>
        ))}
        {sending && live !== null && live !== '' && (
          <TurnView
            turn={{ role: 'assistant', content: live, personId: session.guestIds[0], kind: 'extension' }}
            name={writingName}
          />
        )}
        {sending && (live === null || live === '') && (
          <div className="turn writing">{writingName ? t.writingWho.replace('{name}', writingName) : (zh ? '大家在想…' : 'Thinking it over…')}</div>
        )}
        {noticeText && <div className={`turn writing ${notice ?? ''}`}>{noticeText}</div>}
        <div ref={end} />
      </section>
      {mode === 'table' && <Door topic={context.purpose} />}
      {(notice === 'generate' || notice === 'text' || notice === 'request') && (
        <button type="button" className="topic-clear" onClick={() => void retry(lang, { ...context, room: mode })}>
          {t.retryRound}
        </button>
      )}
      {quote && (
        <div className="composer-quote">
          <span>“{quote.text}”</span>
          <button type="button" onClick={() => setQuote(null)}
            aria-label={lang === 'zh' ? '不放这句了' : 'Drop this line'}>×</button>
        </div>
      )}
      <form className="composer" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        {composerStart}
        {recipient && <button type="button" className="address-chip" onClick={() => onAddress?.()}
          aria-label={zh ? '取消点名，问大家' : 'Ask everyone'}>{speaker(recipient)} ×</button>}
        <textarea
          ref={composer}
          value={draft}
          rows={mode === 'table' ? 1 : 2}
          maxLength={4000}
          placeholder={placeholder}
          aria-label={t.inputPh}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            const composing = e.nativeEvent.isComposing || e.keyCode === 229;
            if (e.key === 'Enter' && !e.shiftKey && !composing) {
              e.preventDefault();
              submit();
            }
          }}
        />
        <button type="submit" aria-label={t.send} disabled={!draft.trim() || sending}>
          {mode === 'table' ? <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20V4M5 11l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
          </svg> : t.send}
        </button>
      </form>
    </>
  );
}
