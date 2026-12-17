import './door.css';
import { useEffect, useMemo, useState } from 'react';
import { useLang } from '../lib/i18n';
import { usePeople } from '../lib/hooks';
import { useSession } from '../lib/session';
import { Avatar } from './Avatar';
import { play } from '../lib/audio';
import { nominateDoor, refusalLine, type DoorNomination } from '../lib/door';

const MAX_GUESTS = 6;
// After a knock (or a newcomer coming in), the door stays quiet for this many
// lines of the thread. It is a table, not a rotating door: a guest comes in
// because the talk has reached him, not because a reply just landed.
const DOOR_GAP = 4;
// The stamp of the first exchange after which a first knock is allowed.
const FIRST_KNOCK = 2;
// A name is "his own topic" at weight 2 or more. Counter-voices (1), old
// arguments (0.8) and the fallback pool (0.5) do not make the door knock on
// their own: nobody should walk in just because the conversation was alive.
const OWN_TOPIC = 2;

type OpenResult = {
  kind: 'entered' | 'refused';
  personId: string;
  line?: string;
};

// The door appears when the table has really wandered into someone's ground,
// and only now and then. It names two or three people the room can justify,
// lets you open the door for one, and lets that person decline. In Room Two,
// opening the door brings the person in *with their answer*: their first line
// replies to what the table was just saying, then they are seated.
export function Door({ topic = '', mode = 'table' }: { topic?: string; mode?: 'table' | 'city' }) {
  const { t, lang } = useLang();
  const { session, patch, sending, knock } = useSession();
  const { data: people } = usePeople();
  const [hiddenAt, setHiddenAt] = useState<number | null>(null);
  const [result, setResult] = useState<OpenResult | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [stuck, setStuck] = useState(false);
  const [knockStamp, setKnockStamp] = useState<number | null>(null);

  // seq moves whenever the thread grows, even after it is trimmed at LIMIT;
  // turns.length alone would freeze at 40 and stop the door from ever returning.
  const stamp = session.seq;

  // A new turn is a new thing heard at the door. Clear the old answer and let
  // the door decide again from the new transcript.
  useEffect(() => {
    setResult(null);
    setHiddenAt(null);
    setStuck(false);
    setOpeningId(null);
  }, [stamp]);

  const nominations = useMemo(
    () => nominateDoor({ turns: session.turns, guestIds: session.guestIds, topic }),
    [session.turns, session.guestIds, topic],
  );

  const candidates = nominations
    .map((n) => ({ ...n, person: people?.find((p) => p.id === n.personId) }))
    .filter((n): n is DoorNomination & { person: NonNullable<typeof n.person> } => Boolean(n.person));

  const name = (id: string) => {
    const p = people?.find((x) => x.id === id);
    return p ? (lang === 'zh' ? p.nameZh : p.nameEn) : id;
  };
  const card = (id: string) => {
    const p = people?.find((x) => x.id === id);
    return p?.card ? (lang === 'zh' ? p.card.zh : p.card.en) : '';
  };

  const last = session.turns[session.turns.length - 1];
  const hasUser = session.turns.some((turn) => turn.role === 'user');
  const full = session.guestIds.length >= MAX_GUESTS;
  const heard = hasUser && last?.role === 'assistant' && !sending;
  const dismissed = hiddenAt === stamp;
  // How far down the list a name still counts as the room's own choice. The
  // first name always comes in; the ones close behind it come in; the marginal
  // ones are allowed to say no, which is the point of having a door.
  const top = Math.max(0, ...candidates.map((c) => c.strength));
  const threshold = Math.max(2, top * 0.6);
  const strong = top >= OWN_TOPIC;

  // The door knocked at this stamp already (it is standing open right now), or
  // enough lines have passed since the last knock to knock again.
  const knockedNow = knockStamp === stamp;
  const due = mode === 'city'
    ? true
    : knockedNow || stamp - session.doorAt >= DOOR_GAP || (session.doorAt === 0 && stamp >= FIRST_KNOCK);
  const show = heard && !full && !dismissed && candidates.length > 0 && due && (mode === 'city' || strong);

  // Record the knock so an ignored door does not come back on the next turn:
  // it waits for the table to move on. (City pages keep their old rhythm.)
  useEffect(() => {
    if (mode !== 'table' || !show || knockedNow) return;
    setKnockStamp(stamp);
    if (session.doorAt !== stamp) patch({ doorAt: stamp });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, show, knockedNow, stamp, session.doorAt]);

  function close() {
    play('tick');
    setHiddenAt(stamp);
    setResult(null);
    setStuck(false);
  }

  async function open(id: string, index: number, strength: number) {
    if (full || session.guestIds.includes(id) || openingId) return;
    const person = people?.find((p) => p.id === id);
    if (!person) return;

    // The first name is the room's own recommendation and always comes in.
    // A later, weaker name is allowed to decline: the door is not a command.
    const enters = index === 0 || strength >= threshold;

    if (enters && mode === 'table') {
      // Not a silent seat: the server writes the newcomer's first line against
      // the table's transcript, and the seat + line land together.
      play('tick');
      setStuck(false);
      setOpeningId(id);
      const outcome = await knock(id, lang, { purpose: topic });
      setOpeningId(null);
      if (outcome === 'entered') {
        play('chair');
        return;
      }
      if (outcome === 'offline' || outcome === 'failed') setStuck(true);
      return;
    }

    setHiddenAt(stamp);

    if (enters) {
      play('chair');
      patch((s) => ({ guestIds: [...s.guestIds, id] }));
      setResult({ kind: 'entered', personId: id });
      return;
    }

    play('tick');
    // Each refusal moves down the person's own pool, so saying no twice in a
    // night does not replay the same sentence.
    setResult({ kind: 'refused', personId: id, line: refusalLine(person, lang, stamp) });
  }

  if (result) {
    const person = people?.find((p) => p.id === result.personId);
    return (
      <section className="door door-answer" aria-live="polite">
        <div className="door-head">
          <span className="door-kicker">{t.doorKicker}</span>
          <button type="button" className="door-close" onClick={close} aria-label={t.close}>×</button>
        </div>
        <div className="door-answer-body">
          <Avatar id={result.personId} size={34} />
          <div>
            <p className="door-answer-line">
              {(result.kind === 'entered' ? t.doorEntered : t.doorRefused)
                .replace('{name}', person ? (lang === 'zh' ? person.nameZh : person.nameEn) : name(result.personId))}
            </p>
            {result.kind === 'refused' && result.line && (
              <p className="door-refusal">“{result.line}”</p>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (!show) return null;

  return (
    <section className="door" aria-live="polite">
      <div className="door-head">
        <span className="door-kicker">{t.doorKicker}</span>
        <button type="button" className="door-close" onClick={close}>{t.doorClose}</button>
      </div>
      <p className="door-lede">{t.doorLede}</p>
      <p className="door-hint">{stuck ? t.doorFailed : t.doorHint}</p>

      <div className="door-people">
        {candidates.map((n, i) => (
          <article className="door-person" key={n.personId}>
            <div className="door-person-head">
              <Avatar id={n.personId} size={30} />
              <span className="door-name">{name(n.personId)}</span>
              <button
                type="button"
                className="door-open"
                onClick={() => void open(n.personId, i, n.strength)}
                disabled={openingId !== null}
                aria-label={`${t.doorOpen}: ${name(n.personId)}`}
              >
                {openingId === n.personId ? t.doorOpening : t.doorOpen}
              </button>
            </div>
            {card(n.personId) && <p className="door-quote">“{card(n.personId)}”</p>}
          </article>
        ))}
      </div>
    </section>
  );
}