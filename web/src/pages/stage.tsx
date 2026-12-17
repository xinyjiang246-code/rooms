import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { useCities, usePeople, useWorks } from '../lib/hooks';
import type { Person } from '../lib/api';
import { useSession } from '../lib/session';
import { SceneView } from '../components/SceneView';
import { Avatar } from '../components/Avatar';
import { SeatCard } from '../components/SeatCard';
import { ShareConversation } from './line';
import { lineHref } from '../lib/lines';
import { TurnView } from '../components/TurnView';
import { SCENES } from '../scenes';
import type { Seat } from '../scenes/types';
import { findWalk, walkHref } from '../lib/city-walks';
import { clearWalkStageDraft, readWalkStageDraft } from '../lib/walk-stage-draft';

// The third room as a stage: the drawing is the room, guests stand in it as
// name cards, and the table keeps the last few things said. The conversation
// itself folds away into a narrow column on the left — closed, it is just the
// row of faces; opened, it is the whole evening.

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


export function StageRoom({ chatConfigured }: { chatConfigured: boolean }) {
  const { cityId = '' } = useParams();
  const { state } = useLocation();
  const ticket = findWalk(cityId) && typeof state?.walkTicket === 'string' ? state.walkTicket : null;
  return <Stage key={ticket ?? cityId} cityId={cityId} walkTicket={ticket} chatConfigured={chatConfigured} />;
}

function seatFor(guests: Person[], seats: Seat[] = [], prefer: Record<string, number> = {}) {
  const taken = new Set<number>();
  const map = new Map<string, Seat>();
  for (const g of guests) {
    const p = prefer[g.id];
    if (p !== undefined && seats[p] && !taken.has(p)) {
      taken.add(p);
      map.set(g.id, seats[p]);
    }
  }
  let next = 0;
  for (const g of guests) {
    if (map.has(g.id)) continue;
    while (next < seats.length && taken.has(next)) next += 1;
    if (next >= seats.length) break;
    taken.add(next);
    map.set(g.id, seats[next]);
    next += 1;
  }
  return map;
}

function Stage({ cityId, walkTicket, chatConfigured }: { cityId: string; walkTicket: string | null; chatConfigured: boolean }) {
  const { t, lang } = useLang();
  const { data: cities, error } = useCities();
  const { data: people } = usePeople();
  const { session, patch, reset, send, listen, retry, begin, close, sending, listening, notice } = useSession();
  const { data: works } = useWorks(session.guestIds[0] ?? '');
  const scene = Object.hasOwn(SCENES, cityId) ? SCENES[cityId] : undefined;

  const walk=findWalk(cityId);
  const [walkDraft, setWalkDraft] = useState(() => {
    const offered=readWalkStageDraft(walkTicket,cityId);
    return walk?.guides.some(g=>g.id===offered?.guide) ? offered : null;
  });
  const walkGuide=walk?.guides.find(g=>g.id===walkDraft?.guide);
  const lastGuidedSend=useRef<{guide:string; text:string}|null>(null);
  const [to, setTo] = useState<string | null>(null);
  // React can read the initializer twice; consume only after this city mounts.
  useEffect(() => { clearWalkStageDraft(walkTicket,cityId); }, [walkTicket,cityId]);
  const [stop, setStop] = useState<string | undefined>(undefined);
  const [glow, setGlow] = useState<string | null>(null);
  const [rail, setRail] = useState(false);
  const [settings, setSettings] = useState(false);
  const invited = useRef(false);
  const draftKey = `rooms:stage:${cityId}:draft`;
  const [draft, setDraft] = useState(() => {
    try { return sessionStorage.getItem(draftKey) ?? ''; } catch { return ''; }
  });
  const threadEnd = useRef<HTMLDivElement>(null);
  const [wholeEvening, setWholeEvening] = useState(false);
  const [ended, setEnded] = useState(false);
  const [stillTonight, setStillTonight] = useState(false);
  // A city street is its own evening. Whatever was said in a person's room or
  // over a table stays there — its rounds go to the journal, not to this
  // window — so nobody arrives mid-conversation on a street they just entered.
  useEffect(() => { begin(`city:${cityId}`, true); }, [begin, cityId]);

  useEffect(() => {
    const el = threadEnd.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [session.turns, sending, rail]);

  // A city does not seat anybody for you. The person a city is known for is a
  // suggestion on the door, not a host: you arrive, the table is empty, and
  // the seating note opens so the first chair is your choice.
  useEffect(() => {
    if (!scene) return;
    patch((s) => (s.cityId !== cityId ? { cityId, hotspotId: null } : {}));
  }, [cityId, scene]);

  // An evening left open overnight is not still tonight. Coming back to the same
  // street twelve hours later, the record says so and asks; nothing is thrown
  // away until you choose, and the old rounds are in the journal either way.
  const STALE = 12 * 60 * 60 * 1000;
  const stale = !stillTonight && session.turns.length > 0 && session.touchedAt > 0
    && Date.now() - session.touchedAt > STALE;
  const hoursAgo = Math.round((Date.now() - session.touchedAt) / 3600000);
  useEffect(() => { if (stale) setRail(true); }, [stale]);

  useEffect(() => {
    if (invited.current || !walkDraft || session.place !== `city:${cityId}` || !people?.some(person => person.id === walkDraft.guide)) return;
    invited.current = true;
    const id = walkDraft.guide;
    if (!session.guestIds.includes(id) && session.guestIds.length < MAX_GUESTS) {
      patch(s => s.guestIds.includes(id) || s.guestIds.length >= MAX_GUESTS ? {} : {guestIds: [...s.guestIds,id]});
    }
    // If the table is full, the draft can wait while the owner adjusts seats.
  }, [people, session.place, session.guestIds, walkDraft, patch, cityId]);

  const asked = useRef(false);
  useEffect(() => {
    if (walkDraft || asked.current || !people?.length || session.guestIds.length) return;
    asked.current = true;
    setSettings(true);
  }, [people, session.guestIds.length, walkDraft]);

  const name = (p: Person) => (lang === 'zh' ? p.nameZh : p.nameEn);
  // A reply can be carried out of the street on its own; the question cannot.
  const keepLine = (m: (typeof session.turns)[number]) =>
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
  const speaker = (id?: string) => {
    const p = people?.find((x) => x.id === id);
    return p ? name(p) : (id ?? '');
  };

  const guests = session.guestIds
    .map((id) => people?.find((p) => p.id === id))
    .filter((p): p is Person => Boolean(p));
  const seats = seatFor(guests, scene?.seats, scene?.prefer);
  const spot = scene?.hotspots.find((h) => h.id === session.hotspotId);
  const picked = spot?.[lang];
  const postcard = cityId === 'paris' && session.openingId === 'postcard' ? POSTCARD[lang] : null;
  const opening = session.turns.length === 0;
  const canSpeak = guests.length > 0;
  const work = works?.find((x) => x.id === session.workId);
  const workTitle = work ? (lang === 'zh' ? work.titleZh : work.titleEn) : '';

  const lastBy = (id: string) => {
    for (let i = session.turns.length - 1; i >= 0; i -= 1) {
      const m = session.turns[i];
      if (m.role === 'assistant' && m.personId === id) return m;
    }
    return undefined;
  };
  // One voice on the drawing, and only while it is the newest thing said. An
  // evening's worth of slips pinned to the picture was a transcript pretending
  // not to be one: the drawing turned into a noticeboard, and three old lines
  // stayed on top of the hutong for good. The record holds the evening; the
  // picture holds the sentence you are in the middle of.
  // The slip on the picture is the exchange you are in: the last thing somebody
  // said out loud, and your own line under it. Their line stays while you are
  // answering — otherwise the sentence you are answering would vanish the moment
  // you started typing — and is replaced by the next one said.
  const spokenBy = [...session.turns].reverse().find((m) => m.role === 'assistant')?.personId;
  const lastUser = [...session.turns].reverse().find((m) => m.role === 'user');
  const lastTurn = session.turns[session.turns.length - 1];
  const addressedTo = lastTurn?.role === 'user' ? lastTurn.addressedTo : undefined;
  const waitingFor = sending && !listening ? addressedTo : undefined;
  const canRetry = lastTurn?.role === 'user' && (!addressedTo || session.guestIds.includes(addressedTo));
  const latestId = lastTurn?.role === 'assistant' ? lastTurn.personId : undefined;
  // On a phone the picture is too small to carry slips, so the last voice is
  // set underneath the plate instead, like a line of caption.
  const latestGuest = latestId ? guests.find((g) => g.id === latestId) : undefined;
  const latestLine = lastTurn?.role === 'assistant' && latestGuest ? lastTurn.content : null;
  const toPerson = to ? guests.find((g) => g.id === to) : undefined;
  const you = scene?.you;
  const nextMessage = (walkDraft?.question ?? draft).trim();
  const guidedGuestSeated = !walkDraft || session.guestIds.includes(walkDraft.guide);
  const stops = scene?.stops ?? [];
  const here = stop ?? stops[1]?.id ?? stops[0]?.id;

  // A thing the speaker has at hand lights up when they speak: the street answers
  // through an object, so a voice and a place are one event, not a popup.
  useEffect(() => {
    if (!latestId || !scene) return;
    const seat = seats.get(latestId);
    if (!seat) return;
    let near = '';
    let dist = Infinity;
    for (const h of scene.hotspots) {
      const d = Math.hypot(h.x - seat.x, (h.y - seat.y) * 0.55);
      if (d < dist) { dist = d; near = h.id; }
    }
    if (!near) return;
    setGlow(near);
    const timer = setTimeout(() => setGlow(null), 2800);
    return () => clearTimeout(timer);
  }, [latestId, session.turns.length, seats.size]);

  // A thing the speaker has at hand lights up when they speak: the street
  // answers through an object, so a voice and a place are one event.
  useEffect(() => {
    if (!latestId || !scene) return;
    const seat = seats.get(latestId);
    if (!seat) return;
    let near = '';
    let dist = Infinity;
    for (const h of scene.hotspots) {
      const d = Math.hypot(h.x - seat.x, (h.y - seat.y) * 0.55);
      if (d < dist) { dist = d; near = h.id; }
    }
    if (!near) return;
    setGlow(near);
    const timer = setTimeout(() => setGlow(null), 2800);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [latestId, session.turns.length, seats.size]);

  /* The street is a window, and a window is sized by the room it stands in.
     Measure what the page needs besides the picture — the heading, the line
     being said, the composer — and hand whatever is left to the scene, so the
     input never drops below the fold and a resize lands on the right size at
     once. Below 981px the layout stacks and the page simply scrolls. */
  const stageRef = useRef<HTMLDivElement>(null);

  function fitStage() {
    const box = stageRef.current;
    const col = box?.querySelector<HTMLElement>('.stage-col');
    const scene = box?.querySelector<HTMLElement>('.scene');
    if (!box || !col || !scene) return;
    if (window.innerWidth < 981) {
      box.style.removeProperty('--stage-room');
      box.style.removeProperty('--stage-h');
      return;
    }
    // Everything the page carries besides the picture: the bar above it, the
    // heading and composer under it, the margin at the foot of the page. Read
    // from the boxes themselves — the document height never goes below the
    // window, so measuring it would only tell us what we just did. Both reads
    // are in page coordinates, so scrolling never changes the answer.
    const top = scene.getBoundingClientRect().top + window.scrollY;
    const under = col.getBoundingClientRect().height - scene.getBoundingClientRect().height;
    const page = box.closest('.city-stage') as HTMLElement | null;
    const pad = page ? (parseFloat(getComputedStyle(page).paddingBottom) || 0) : 0;
    const room = Math.round(window.innerHeight - top - under - pad);
    box.style.setProperty('--stage-room', `${Math.max(240, room)}px`);
    // The conversation panel sits beside the picture, so it takes the picture's
    // own height — whatever the picture ended up being after the width cap —
    // and scrolls inside it instead of running down past the scene. Read the
    // height straight after writing the budget: the read forces the layout, so
    // this never waits on a frame the browser may decide not to paint.
    const h = Math.round(scene.getBoundingClientRect().height);
    if (h > 0) box.style.setProperty('--stage-h', `${h}px`);
  }

  useLayoutEffect(() => {
    fitStage();
    const raf = requestAnimationFrame(fitStage);
    const later = setTimeout(fitStage, 280);
    window.addEventListener('resize', fitStage);
    // Anything the page says under or beside the picture can appear, wrap to a
    // second row, or go away — a new line, a guest, the rail opening. Watch the
    // column that holds them all instead of a fixed list of children.
    const ro = new ResizeObserver(() => fitStage());
    const col = stageRef.current?.querySelector('.stage-col');
    if (col) ro.observe(col);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(later);
      window.removeEventListener('resize', fitStage);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rail, lang, session.turns.length, session.guestIds.length, session.hotspotId]);

  function updateDraft(text: string) {
    setDraft(text);
    try {
      if (text) sessionStorage.setItem(draftKey, text);
      else sessionStorage.removeItem(draftKey);
    } catch { /* the draft stays in memory when storage is closed */ }
  }

  function opts(guideId?:string) {
    return {
      cityId,
      purpose: workTitle ? t.aroundWork.replace('{work}', workTitle) : '',
      scenePrompt: [walk?.guides.find(g=>g.id===guideId)?.stageContext[lang], scene?.title[lang], postcard?.scene, picked?.prompt].filter(Boolean).join(' '),
    };
  }

  function say(text: string) {
    const line = text.trim();
    if (!line || (sending && !listening)) return;
    lastGuidedSend.current=null;
    updateDraft('');
    void send(line, lang, { ...opts(), addressedTo: toPerson?.id });
  }

  function submit(retryRound = false) {
    if (retryRound) {
      const last=session.turns.at(-1);
      const previous=lastGuidedSend.current;
      const guided=previous && last?.role==='user' && last.content===previous.text && last.addressedTo===previous.guide;
      void retry(lang, opts(guided ? previous.guide : undefined));
      return;
    }
    if (walkDraft) {
      const question=walkDraft.question.trim();
      if (!chatConfigured || !guidedGuestSeated || !question || sending) return;
      lastGuidedSend.current={guide:walkDraft.guide,text:question};
      setWalkDraft(null);
      void send(question, lang, { ...opts(walkDraft.guide), addressedTo: walkDraft.guide });
      return;
    }
    say(draft);
  }

  function toggleSeat(p: Person) {
    if (session.guestIds.includes(p.id)) {
      if (session.guestIds.length === 1) return;
      const next = session.guestIds.filter((id) => id !== p.id);
      patch({ guestIds: next, workId: next[0] === session.guestIds[0] ? session.workId : null });
      if (to === p.id) setTo(null);
      return;
    }
    if (session.guestIds.length < MAX_GUESTS) patch({ guestIds: [...session.guestIds, p.id] });
  }

  return (
    <main className="page city-room city-stage">
      <div className="city-top">
        <Link to="/cities" className="back">← {t.room3.title}</Link>
        <nav className="city-picker" aria-label={t.room3.title}>
          {cities?.filter((c) => SCENES[c.id]).map((c) => (
            <Link key={c.id} to={`/cities/${c.id}/stage`} aria-current={c.id === cityId ? 'page' : undefined}>
              {lang === 'zh' ? c.nameZh : c.nameEn}
            </Link>
          ))}
        </nav>
        <div className="city-time-walk-links">
          {walk && <Link to={walkHref(cityId)} className="time-walk-entry">{lang === 'zh' ? '时空散步' : 'Time walk'}</Link>}
          <Link to={`/cities/${cityId}`} className="stage-switch">{t.stageSeated}</Link>
        </div>
      </div>
      {error && <p role="alert">{t.cityError}</p>}

      {scene ? (
        <div
          className={`street-stage${rail ? ' rail-open' : ''}`}
          ref={stageRef}
          style={{ '--scene-aspect': String(scene.aspect) } as React.CSSProperties}
        >
          <aside className={`rail${rail ? ' open' : ''}`} aria-label={t.stageRail}>
            <button
              type="button"
              className="rail-fold"
              onClick={() => {
                // The settings sheet lives inside the open rail; folding the
                // rail away must not leave it floating over the picture alone.
                if (rail) setSettings(false);
                setRail((v) => !v);
              }}
              aria-expanded={rail}
            >
              {rail ? (
                <>
                  <span className="rail-title">{t.stageRail}</span>
                  <span className="rail-chev">‹</span>
                </>
              ) : (
                <>
                  <span className="rail-faces">
                    {/* Nobody seated yet: a strip of empty paper is not a door.
                        The tab says its own name until there are heads to show. */}
                    {guests.length === 0
                      ? <span className="rail-label">{t.stageRail}</span>
                      : guests.slice(0, 6).map((g) => <Avatar key={g.id} id={g.id} size={30} />)}
                    {guests.length > 6 && <span className="rail-more">+{guests.length - 6}</span>}
                  </span>
                  <span className="rail-chev">›</span>
                </>
              )}
            </button>

            {rail && (
              <div className="rail-body">
                <div className="rail-people">
                  {guests.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      className={`rail-person${to === g.id ? ' on' : ''}`}
                      onClick={() => setTo(to === g.id ? null : g.id)}
                    >
                      <Avatar id={g.id} size={26} />
                      {name(g)}
                    </button>
                  ))}
                </div>

                {stale && (
                  <div className="rail-stale">
                    <p>
                      {lang === 'zh'
                        ? `上一次说话是 ${hoursAgo} 小时前。`
                        : `The last line was ${hoursAgo} hours ago.`}
                    </p>
                    <div>
                      <button type="button" onClick={() => setStillTonight(true)}>
                        {lang === 'zh' ? '接着这一晚' : 'Carry on'}
                      </button>
                      <button type="button" onClick={() => { close(); setEnded(true); setStillTonight(true); }}>
                        {lang === 'zh' ? '重新开一晚' : 'Start again'}
                      </button>
                    </div>
                  </div>
                )}
                {session.turns.length > 8 && !wholeEvening && (
                  <button type="button" className="rail-earlier" onClick={() => setWholeEvening(true)}>
                    {lang === 'zh'
                      ? `更早的 ${session.turns.length - 8} 句`
                      : `${session.turns.length - 8} earlier lines`}
                  </button>
                )}
                <div className="rail-thread" ref={threadEnd}>
                  {!session.turns.length && !ended && <p className="rail-empty">{t.stageEmpty}</p>}
                  {!session.turns.length && ended && (
                    <p className="rail-empty">
                      {lang === 'zh' ? '这一晚收进了 ' : 'This evening is in '}
                      <Link to="/said">{lang === 'zh' ? '说过的话' : 'what was said'}</Link>
                      {lang === 'zh' ? '。桌子空着，可以再坐一次。' : '. The table is clear — sit down again.'}
                    </p>
                  )}
                  {(wholeEvening ? session.turns : session.turns.slice(-8)).map((m, i) => (
                    <TurnView key={i} turn={m} name={speaker(m.personId)} nameOf={speaker} showAvatar avatarSize={22} keepHref={keepLine(m)} />
                  ))}
                  {sending && <p className="rail-empty">{listening ? t.cityListening : waitingFor
                    ? t.writingWho.replace('{name}', speaker(waitingFor)) : t.writing}</p>}
                  {notice && (
                    <p className={`rail-empty ${notice}`}>
                      {notice === 'offline' ? t.modelOffline
                        : notice === 'text' ? t.noticeText
                          : notice === 'generate' ? t.noticeGenerate
                            : t.noticeRequest}
                    </p>
                  )}
                </div>

                <div className="rail-foot">
                  <button type="button" aria-expanded={settings} onClick={() => setSettings((v) => !v)}>
                    {t.citySettings} · {session.guestIds.length}/{MAX_GUESTS}
                  </button>
                  {(notice === 'generate' || notice === 'text' || notice === 'request') && canRetry && (
                    <button type="button" onClick={() => submit(true)}>{t.retryRound}</button>
                  )}
                </div>

              </div>
            )}
          </aside>
          {settings && (
            <div className="rail-settings" role="dialog" aria-label={t.citySettings}>
              <div className="rs-head">
                <span>{t.citySettings}</span>
                <span className="rs-count">{session.guestIds.length}/{MAX_GUESTS}</span>
                <button
                  type="button"
                  className="rs-random"
                  disabled={session.guestIds.length >= MAX_GUESTS}
                  onClick={() => {
                    const pool = (people ?? []).filter((x) => !session.guestIds.includes(x.id));
                    if (!pool.length) return;
                    const one = pool[Math.floor(Math.random() * pool.length)];
                    patch({ guestIds: [...session.guestIds, one.id] });
                  }}
                >
                  {t.pickRandom}
                </button>
                <button type="button" onClick={() => setSettings(false)} aria-label={t.close}>×</button>
              </div>
                    <div className="at-roster" role="group" aria-label={t.inviteGuests}>
                      {people?.map((p) => {
                        const seated = session.guestIds.includes(p.id);
                        return (
                          <label key={p.id} className="at-person">
                            <input
                              type="checkbox"
                              checked={seated}
                              disabled={sending || (seated ? session.guestIds.length === 1 : session.guestIds.length >= MAX_GUESTS)}
                              onChange={() => toggleSeat(p)}
                            />
                            <Avatar id={p.id} size={24} />
                            <span>{name(p)}<small>{p.born}–{p.died ?? ''}</small></span>
                          </label>
                        );
                      })}
                    </div>
                    {!!works?.length && (
                      <label className="rail-field">
                        <span>{t.pickWork}</span>
                        <select value={session.workId ?? ''} onChange={(e) => patch({ workId: e.target.value || null })}>
                          <option value="">{t.noWork}</option>
                          {works.map((x) => <option key={x.id} value={x.id}>{lang === 'zh' ? x.titleZh : x.titleEn}</option>)}
                        </select>
                      </label>
                    )}
            </div>
          )}

          <div className="stage-col">
            <div className="stage">
              <SceneView
                scene={scene}
                selected={session.hotspotId ?? undefined}
                stop={here}
                onStop={(id) => {
                  setStop(id);
                  if (session.hotspotId) patch({ hotspotId: null });
                }}
                glow={glow ?? undefined}
                onPick={(h) => patch({ hotspotId: session.hotspotId === h.id ? null : h.id })}
              >
                <div className="at-layer">
                  {picked && spot && (
                    <div className="at-topic" data-flip={spot.y < 45 || undefined}
                      style={{ left: `clamp(8.5rem, ${spot.x}%, calc(100% - 8.5rem))`, top: `${spot.y}%` }} aria-live="polite">
                      <span className="at-topic-label">{picked.label}</span>
                      <p>{picked.prompt}</p>
                      <button type="button" className="at-topic-ask" onClick={() => say(picked.prompt)} disabled={sending && !listening}>{t.stageAsk}</button>
                      <button type="button" onClick={() => patch({ hotspotId: null })} aria-label={t.clearTopic}>×</button>
                    </div>
                  )}

                  {guests.map((g) => {
                    const seat = seats.get(g.id);
                    if (!seat) return null;
                    const line = lastBy(g.id);
                    return (
                      <SeatCard
                        key={g.id}
                        id={g.id}
                        name={name(g)}
                        years={`${g.born}–${g.died ?? ''}`}
                        x={seat.x}
                        y={seat.y}
                        scale={seat.scale ?? 1}
                        tilt={seat.tilt ?? 0}
                        note={g.id === spokenBy ? line?.content : undefined}
                        latest={latestId === g.id}
                        waiting={waitingFor === g.id}
                        on={to === g.id}
                        onCard={() => setTo(to === g.id ? null : g.id)}
                        onNote={() => setRail(true)}
                      />
                    );
                  })}

                  {lastUser && you && (
                    <div
                      className={`at-you${session.turns[session.turns.length - 1] === lastUser ? ' latest' : ''}${you.x < 34 ? ' hang-right' : you.x > 66 ? ' hang-left' : ''}`}
                      style={{ left: `${you.x}%`, top: `${you.y}%` }}
                    >
                      <div className="at-note">{lastUser.content}</div>
                      <span className="at-who">{t.you}</span>
                    </div>
                  )}
                </div>
              </SceneView>
            </div>

            <div className="at-caption">
              <h1>{scene.title[lang]}</h1>
              <p>{t.stageHint}</p>
            </div>
            {!guests.length && <p className="at-nobody">{t.cityNobody}</p>}
            {spot && picked && (
              <p className="at-topic-text"><span>{picked.label}</span>{picked.prompt}</p>
            )}
            {(postcard || workTitle) && (
              <p className="at-scene-line">
                {[postcard?.scene, workTitle ? t.topicSet.replace('{work}', workTitle) : ''].filter(Boolean).join('　')}
              </p>
            )}
            {latestLine && (
              <p className="at-now">
                <span>{name(latestGuest!)}</span>
                {latestLine}
              </p>
            )}

            <div className="at-write">
              {walkDraft && <div className="tw-stage-note">
                <strong>{walk?.place[lang]} · {walk?.past.era[lang]} · {lang === 'zh' ? '未发送的散步草稿' : 'Unsent walk draft'}</strong>
                <p>{!chatConfigured
                  ? (lang === 'zh' ? '本机未配置对话模型。问题可以先改，不会自动发送。' : 'This local build has no chat model configured. Edit the question if you like. Nothing is sent automatically.')
                  : !guidedGuestSeated
                    ? (lang === 'zh' ? '先给同行者留个座。已有的同席者不会被替换。' : 'Make room for your companion first. Nobody already at the table will be replaced.')
                    : (lang === 'zh' ? '确认发送才把这句话交给同行者。' : 'Your companion receives this only if you choose to send it.')}</p>
                {!guidedGuestSeated && <button className="tw-text-button" type="button" onClick={() => {setRail(true);setSettings(true);}}>{lang === 'zh' ? '调整座位' : 'Adjust seats'}</button>}
                <button className="tw-text-button" type="button" onClick={() => {setWalkDraft(null);}}>{lang === 'zh' ? '放下这张纸条' : 'Set this note aside'}</button>
              </div>}
              <form className="at-composer" onSubmit={(e) => { e.preventDefault(); submit(); }}>
                <span className="at-to">{walkGuide ? t.stageTo.replace('{name}', walkGuide.name[lang]) : toPerson ? t.stageTo.replace('{name}', name(toPerson)) : t.stageToTable}</span>
                <textarea
                  rows={1}
                  maxLength={4000}
                  value={walkDraft?.question ?? draft}
                  aria-label={t.cityInput}
                  placeholder={t.stageInput}
                  onChange={(e) => {
                    if (walkDraft) setWalkDraft({...walkDraft,question:e.target.value});
                    else updateDraft(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                      e.preventDefault();
                      submit();
                    }
                  }}
                />
                <button type="submit" disabled={!canSpeak || !nextMessage || (!!walkDraft && (!chatConfigured || !guidedGuestSeated || sending))}>{listening ? t.cityInterrupt : t.citySpeak}</button>
              </form>
  
              <div className="at-tools">
                {guests.length >= 2 && (
                  <button type="button" disabled={sending} onClick={() => void listen(lang, opts())}>
                    {opening ? t.cityHearOpening : t.cityListen}
                  </button>
                )}
                <ShareConversation people={people} id={guests[0]?.id}/>
                {!!session.turns.length && <button type="button" onClick={() => reset()}>{t.resetThread}</button>}
                {!!session.turns.length && (
                  <button type="button" onClick={() => { close(); setEnded(true); }}>
                    {lang === 'zh' ? '散场' : 'End the evening'}
                  </button>
                )}
                {!rail && <button type="button" aria-expanded={false} onClick={() => setRail(true)}>{t.stageOpen}</button>}
            </div>
            </div>
          </div>
        </div>
      ) : <p>{t.cityError}</p>}
    </main>
  );
}
