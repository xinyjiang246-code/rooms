import { WorkTitle } from '../components/WorkTitle';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { usePeople, useWorks } from '../lib/hooks';
import { GUIDES } from '../lib/guides';
import { NATIVE } from '../lib/native';
import { Avatar } from '../components/Avatar';
import { OpeningCard } from '../components/OpeningCard';

// The writer's own room: a study, not a profile page and not a second chat.
// It holds the person's own words, and one threshold — a line you can write
// here and carry into Room One, where the conversation actually happens.
export function WriterRoom() {
  const { personId = '' } = useParams();
  const { t, lang } = useLang();
  const { data: people } = usePeople();
  const { data: works } = useWorks(personId);
  const [draft, setDraft] = useState('');
  const navigate = useNavigate();
  const person = people?.find((p) => p.id === personId);

  if (!person) {
    return (
      <main className="page writer-page">
        <div className="room-nav">
          <Link to="/">{t.backHall}</Link>
        </div>
        <p className="stub">{people ? t.notFound : ''}</p>
      </main>
    );
  }

  const zh = lang === 'zh';
  const name = zh ? person.nameZh : person.nameEn;
  const native = NATIVE[person.id];
  const guide = GUIDES[person.id];

  const carry = () => {
    const text = draft.trim();
    if (!text) return;
    navigate(`/one/${person.id}?say=${encodeURIComponent(text)}`);
  };

  return (
    <main className="page writer-page">
      <div className="room-nav">
        <Link to="/">{t.backHall}</Link>
        <Link to={`/one/${person.id}`}>{t.room1.title} →</Link>
      </div>

      <header className="person-head writer-head">
        <Avatar id={person.id} size={128} idle />
        <div>
          <div className="writer-label">{t.study}</div>
          <h1>{name}</h1>
          <div className="pyears">{person.born}–{person.died ?? ''}</div>
          {native && (
            <div className="native" lang={native.lang}>
              {/* On the English page a name like "Edmund Husserl" is already the
                  heading; printing it twice under itself reads like a mistake. */}
              {native.name !== name && `${native.name} · `}
              <em>{native.hello}</em>
            </div>
          )}
        </div>
      </header>

      {person.card && (
        <section className="writer-quote">
          <div className="writer-label">{t.writerQuote}</div>
          <OpeningCard card={person.card} lang={lang} />
        </section>
      )}

      {guide && (
        <section className="writer-words">
          <div className="writer-label">{t.writerIntro}</div>
          <p>{zh ? guide.whoZh : guide.whoEn}</p>
          {/* Some of them say one thing and stop. The empty line is left out
              rather than rendered as a gap the reader has to walk through. */}
          {(zh ? guide.startZh : guide.startEn) && <p>{zh ? guide.startZh : guide.startEn}</p>}
        </section>
      )}

      {!!works?.length && (
        <section className="writer-shelf">
          <div className="writer-label">{t.writerWorks}</div>
          <ul>
            {works.map((w) => <li key={w.id}>
              <WorkTitle work={w} person={person}/><time>{w.year}</time>
            </li>)}
          </ul>
        </section>
      )}

      <section className="writer-talk">
        <div className="writer-label">{t.writerTalk}</div>
        <p className="writer-threshold">{t.writerThreshold}</p>
        <form
          className="composer writer-composer"
          onSubmit={(e) => { e.preventDefault(); carry(); }}
        >
          <textarea
            value={draft}
            rows={3}
            maxLength={4000}
            placeholder={t.writerPlaceholder}
            aria-label={t.writerPlaceholder}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              const composing = e.nativeEvent.isComposing || e.keyCode === 229;
              if (e.key === 'Enter' && !e.shiftKey && !composing) {
                e.preventDefault();
                carry();
              }
            }}
          />
          <button type="submit" disabled={!draft.trim()}>{t.writerGo}</button>
        </form>
        <Link className="writer-enter" to={`/one/${person.id}`}>{t.writerEnter}</Link>
      </section>
    </main>
  );
}
