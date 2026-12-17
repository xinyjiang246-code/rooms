import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { useCities, usePeople, useWorks } from '../lib/hooks';
import type { Person } from '../lib/api';
import { SessionProvider, useSession, type Turn } from '../lib/session';
import { SceneView } from '../components/SceneView';
import { CityArt } from '../components/CityArt';
import { Avatar } from '../components/Avatar';
import { OpeningCard } from '../components/OpeningCard';
import { TurnView } from '../components/TurnView';
import { Door } from '../components/Door';
import { SCENES } from '../scenes';
import { play } from '../lib/audio';
import { ShareConversation } from './line';
import { lineHref } from '../lib/lines';
import { WALKS_HREF, findWalk, walkHref } from '../lib/city-walks';

export function CityList() {
  const { t, lang } = useLang();
  const { data: cities, error } = useCities();
  const { session } = useSession();
  // A change of street is a drawer pulled out of the room you are in, not a
  // level of its own: leaving it puts you back on the same street you came from.
  return (
    <main className="page city-list">
      <Link to="/" className="back">{t.backHall}</Link>
      <h1>{t.room3.title}</h1>
      <p className="lede">{t.r3Lede}</p>
      <div className="city-time-walk-links">
        <Link to="/cities/draw" className="draw-entry-link">{t.drawCity} <span aria-hidden="true">→</span></Link>
        <Link to={WALKS_HREF} className="time-walk-entry">{lang==='zh' ? '去时空散步' : 'Browse city time walks'}</Link>
      </div>
      {error && <p role="alert">{t.cityError}</p>}
      <div className="cities">
        {cities?.filter(c => SCENES[c.id]).map(c => (
          <Link className="city" key={c.id} to={`/cities/${c.id}/stage`}>
            <CityArt id={c.id} />
            <div className="cmeta">
              <div className="cname">{lang === 'zh' ? c.nameZh : c.nameEn}</div>
              <div className="cwho">{SCENES[c.id].title[lang]}</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

const MAX_GUESTS = 6;
const POSTCARD = {
  zh: {
    scene: '桌上有张没寄出的明信片。',
    camus: '这上面只写了一句，我在这里过得很好。收件人的名字也写好了。倒是进门的时候，我看见她把邮票撕了下来。',
    luxun: '写过得好，家里就放心了。写过得不好，兴许第二天就有人来接。她要是两样都不想呢？',
  },
  en: {
    scene: 'An unsent postcard lies on the table.',
    camus: 'There’s one line on this card. I’m doing well here. She’d even written the address. When I came in, I saw her peel off the stamp.',
    luxun: 'If she says she’s doing well, her family will stop worrying. If she says she isn’t, someone might come to fetch her tomorrow. What if she wants neither?',
  },
};

export function CityRoom() {
  const { cityId = '' } = useParams();
  const [params] = useSearchParams();
  const preview = params.get('opening') === 'postcard';
  const stop = params.get('stop');
  const street = <Street key={`${cityId}:${stop ?? ''}`} cityId={cityId} preview={preview} stop={stop} />;
  return preview ? <SessionProvider persistent={false}>{street}</SessionProvider> : street;
}

// A fresh Paris table has an authored opening. Existing groups and conversations
// can move between cities without losing their place in the discussion.
function Street({ cityId, preview, stop }: { cityId: string; preview: boolean; stop: string | null }) {
  const { t, lang } = useLang();
  const { data: cities, error } = useCities();
  const { data: people, error: peopleError } = usePeople();
  const { session, patch, send, listen, retry, sending, listening, notice } = useSession();
  const { data: works } = useWorks(session.guestIds[0] ?? '');
  const scene = Object.hasOwn(SCENES, cityId) ? SCENES[cityId] : undefined;
  const picked = scene?.hotspots.find(h => h.id === session.hotspotId)?.[lang];
  const draftKey = `rooms:${preview ? 'postcard' : 'city'}:${cityId}:conversation-draft`;
  const [draft, setDraft] = useState(() => {
    try { return sessionStorage.getItem(draftKey) ?? ''; } catch { return ''; }
  });
  const thread = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = thread.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [session.turns, sending, notice]);

  useEffect(() => {
    if (!scene) return;
    const stopSpot = stop && scene.hotspots.some(h => h.id === stop) ? stop : null;
    patch(s => {
      const sceneChange = s.cityId !== cityId ? { cityId, hotspotId: null } : {};
      const stopChange = stopSpot ? { hotspotId: stopSpot } : {};
      if (s.guestIds.length || s.turns.length) return { ...sceneChange, ...stopChange };
      // The postcard table is an authored preview you can choose to walk into,
      // not something the city does to you on arrival: `?opening=postcard`.
      if (preview && cityId === 'paris') {
        const lines = POSTCARD[lang];
        const turns: Turn[] = [
          { role: 'assistant', personId: 'camus', content: lines.camus },
          { role: 'assistant', personId: 'luxun', replyTo: 'camus', content: lines.luxun },
        ];
        return { ...sceneChange, ...stopChange, guestIds: ['camus', 'luxun'], openingId: 'postcard', turns };
      }
      return { ...sceneChange, ...stopChange };
    });
  }, [cityId, scene, lang, preview, stop]);

  const name = (person: Person) => lang === 'zh' ? person.nameZh : person.nameEn;
  const speaker = (id?: string) => {
    const person = people?.find(p => p.id === id);
    return person ? name(person) : (id ?? '');
  };
  const guests = session.guestIds
    .map(id => people?.find(p => p.id === id))
    .filter((p): p is Person => Boolean(p));
  const opening = session.turns.length === 0;
  const nextMessage = draft.trim();
  const postcard = cityId === 'paris' && session.openingId === 'postcard' ? POSTCARD[lang] : null;
  const openingCard = !postcard && !session.turns.length ? guests[0]?.card : null;
  const canSpeak = guests.length > 0 && (!sending || listening);
  const title = (w: { titleZh: string; titleEn: string }) => lang === 'zh' ? w.titleZh : w.titleEn;

  function options() {
    return {
      cityId,
      // A city is anchored on the place and the question that comes with it.
      // A book title carried over from the table would only be a second, emptier
      // subject: the street has no passages to read from it.
      scenePrompt: [scene?.title[lang], postcard?.scene, picked?.prompt].filter(Boolean).join(' '),
    };
  }

  function updateDraft(text: string) {
    setDraft(text);
    try {
      if (text) sessionStorage.setItem(draftKey, text);
      else sessionStorage.removeItem(draftKey);
    } catch { /* The draft remains in memory when storage is unavailable. */ }
  }

  function pickTopic(id: string) {
    const next = session.hotspotId === id ? null : id;
    play('tick');
    patch({ hotspotId: next });
    if (!next || draft || preview) return;
    try {
      const previousKey = `rooms:city:${cityId}:${id}`;
      const previous = sessionStorage.getItem(previousKey);
      if (previous) {
        sessionStorage.setItem(draftKey, previous);
        setDraft(previous);
        sessionStorage.removeItem(previousKey);
      }
    } catch { /* Older drafts remain available in session storage. */ }
  }

  function toggleSeat(person: Person) {
    if (session.guestIds.includes(person.id)) {
      if (session.guestIds.length === 1) return;
      const next = session.guestIds.filter(id => id !== person.id);
      patch({ guestIds: next, workId: next[0] === session.guestIds[0] ? session.workId : null });
      return;
    }
    if (session.guestIds.length < MAX_GUESTS) {
      patch({ guestIds: [...session.guestIds, person.id] });
    }
  }

  function submit(retryRound = false) {
    if (!canSpeak) return;
    if (retryRound) {
      void retry(lang, options());
      return;
    }
    if (!nextMessage) return;
    updateDraft('');
    void send(nextMessage, lang, options());
  }

  // A reply can be carried out of the street on its own; the question cannot.
  const keepLine = (m: Turn) =>
    m.role === 'assistant' && m.personId && m.content
      ? lineHref({
        personId: m.personId,
        text: m.content,
        room: 'city',
        workId: session.workId,
        cityId,
        hotspotId: session.hotspotId,
      })
      : undefined;

  return (
    <main className="page city-room">
      <div className="city-top">
        <Link to="/" className="back">{t.backHall}</Link>
        <nav className="city-picker" aria-label={t.room3.title}>
          {cities?.filter(c => SCENES[c.id]).map(c => (
            <Link key={c.id} to={`/cities/${c.id}${preview ? '?opening=postcard' : ''}`} aria-current={c.id === cityId ? 'page' : undefined}>
              {lang === 'zh' ? c.nameZh : c.nameEn}
            </Link>
          ))}
        </nav>
        <div className="city-time-walk-links">
          {findWalk(cityId) && <Link to={walkHref(cityId)} className="time-walk-entry">{lang === 'zh' ? '时空散步' : 'Time walk'}</Link>}
          {!preview && <Link to={`/cities/${cityId}/stage`} className="stage-switch">{t.stageEnter}</Link>}
        </div>
      </div>
      {/* Only say the city is missing when there is no scene to stand in: a
          failed roster fetch must not print an error over a working street. */}
      {error && !scene && <p role="alert">{t.cityError}</p>}
      {scene ? (
        <div className="street">
          <div className="street-scene">
            <SceneView scene={scene} selected={session.hotspotId ?? undefined} onPick={h => pickTopic(h.id)} />
            <div className="street-prompt" aria-live="polite">
              {picked ? (
                <>
                  <span className="topic-label">{picked.label}</span>
                  <p>{picked.prompt}</p>
                  <button type="button" className="topic-clear" onClick={() => patch({ hotspotId: null })}>{t.clearTopic}</button>
                </>
              ) : <p>{t.sceneHint}</p>}
            </div>
          </div>
          <section className="talk city-talk">
            <h1>{scene.title[lang]}</h1>
            {cityId === 'paris' && !postcard && !preview && (
              <Link className="city-retry" to="/cities/paris?opening=postcard">{t.cityPostcard}</Link>
            )}
            <p className="seats-label">{t.cityTable} <ShareConversation people={people} id={guests[0]?.id}/></p>
            <ul className="city-seats" aria-label={t.cityTable}>
              <li><span className="you-seat" aria-hidden="true">✦</span>{t.you}</li>
              {guests.map(p => (
                <li key={p.id}>
                  <Link className="seat-link" to={`/writers/${p.id}`} title={t.study} aria-label={`${name(p)} · ${t.study}`}>
                    <Avatar id={p.id} size={32} />
                    {name(p)}
                  </Link>
                </li>
              ))}
            </ul>
            {postcard && <p className="city-opening">{postcard.scene}</p>}
            {openingCard && <OpeningCard card={openingCard} lang={lang} />}
            <section className="thread city-thread" ref={thread} aria-live="polite">
              {session.turns.map((m, i) => (
                <TurnView key={i} turn={m} name={speaker(m.personId)} nameOf={speaker} showAvatar keepHref={keepLine(m)} />
              ))}
              {sending && (
                <div className="turn writing">{listening ? t.cityListening : t.writingWho.replace('{name}', speaker(guests[guests.length - 1]?.id))}</div>
              )}
              {notice && (
                <div className={`turn writing ${notice}`}>
                  {notice === 'offline' ? t.modelOffline
                    : notice === 'text' ? t.noticeText
                      : notice === 'generate' ? t.noticeGenerate
                        : t.noticeRequest}
                </div>
              )}
            </section>
            <Door mode="city" topic={[scene.title[lang], picked?.prompt].filter(Boolean).join(' ')} />
            {(notice === 'generate' || notice === 'text' || notice === 'request') && session.turns[session.turns.length - 1]?.role === 'user' && (
              <button type="button" className="city-retry" disabled={!guests.length} onClick={() => submit(true)}>{t.retryRound}</button>
            )}
            <form className="composer city-composer" onSubmit={e => { e.preventDefault(); submit(); }}>
              <textarea rows={2} maxLength={4000} aria-label={t.cityInput} placeholder={t.cityInput} value={draft}
                onChange={e => updateDraft(e.target.value)} onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                    e.preventDefault();
                    submit();
                  }
                }} />
              <button type="submit" disabled={!canSpeak || !nextMessage}>{listening ? t.cityInterrupt : t.citySpeak}</button>
            </form>
            {guests.length >= 2 && (
              <button type="button" className="city-listen" disabled={sending} onClick={() => void listen(lang, options())}>
                {opening ? t.cityHearOpening : t.cityListen}
              </button>
            )}
            <details className="city-invites">
              <summary>{t.citySettings}<span>{session.guestIds.length}/{MAX_GUESTS}</span></summary>
              {peopleError && <p role="alert">{t.cityError}</p>}
              <fieldset className="city-roster">
                <legend>{t.inviteGuests}</legend>
                <div className="guest-list">
                  {people?.map(p => {
                    const seated = session.guestIds.includes(p.id);
                    return <label key={p.id}>
                      <input type="checkbox" checked={seated}
                        disabled={sending || (seated ? session.guestIds.length === 1 : session.guestIds.length >= MAX_GUESTS)}
                        onChange={() => toggleSeat(p)} />
                      <Avatar id={p.id} size={28} />
                      <span>{name(p)}<small>{p.born}–{p.died}</small></span>
                    </label>;
                  })}
                </div>
              </fieldset>
              {!!works?.length && (
                <label className="city-book">
                  {t.pickWork}
                  <select value={session.workId ?? ''} onChange={e => patch({ workId: e.target.value || null })}>
                    <option value="">{t.noWork}</option>
                    {works.map(w => <option key={w.id} value={w.id}>{title(w)}</option>)}
                  </select>
                </label>
              )}
            </details>
          </section>
        </div>
      ) : <p>{t.cityError}</p>}
    </main>
  );
}
