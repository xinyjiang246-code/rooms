import './door.css';
import { useEffect, useMemo, useState } from 'react';
import { useLang } from '../lib/i18n';
import { usePeople } from '../lib/hooks';
import { useSession } from '../lib/session';
import { Avatar } from './Avatar';
import { play } from '../lib/audio';
import { nominateDoor, refusalLine, type DoorNomination } from '../lib/door';

const MAX_GUESTS = 6;

type OpenResult = {
  kind: 'entered' | 'refused';
  personId: string;
  line?: string;
};

// The door appears after the room has heard a line, not before. It names two
// or three people the room can actually justify, lets you open the door for
// one, and lets that person decline. A refusal is still an event in their own
// voice; it is not a failed button.
export function Door({ topic = '' }: { topic?: string }) {
  const { t, lang } = useLang();
  const { session, patch, sending } = useSession();
  const { data: people } = usePeople();
  const [hiddenAt, setHiddenAt] = useState<number | null>(null);
  const [result, setResult] = useState<OpenResult | null>(null);

  const length = session.turns.length;

  // A new turn is a new thing heard at the door. Clear the old answer and let
  // the door decide again from the new transcript.
  useEffect(() => {
    setResult(null);
    setHiddenAt(null);
  }, [length]);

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
  const dismissed = hiddenAt === length;
  // How far down the list a name still counts as the room's own choice. The
  // first name always comes in; the ones close behind it come in; the marginal
  // ones are allowed to say no, which is the point of having a door.
  const top = Math.max(0, ...candidates.map((c) => c.strength));
  const threshold = Math.max(2, top * 0.6);

  function close() {
    play('tick');
    setHiddenAt(length);
    setResult(null);
  }

  function open(id: string, index: number, strength: number) {
    if (full || session.guestIds.includes(id)) return;
    const person = people?.find((p) => p.id === id);
    if (!person) return;

    // The first name is the room's own recommendation and always comes in.
    // A later, weaker name is allowed to decline: the door is not a command.
    const enters = index === 0 || strength >= threshold;
    setHiddenAt(length);

    if (enters) {
      play('chair');
      patch((s) => ({ guestIds: [...s.guestIds, id] }));
      setResult({ kind: 'entered', personId: id });
      return;
    }

    play('tick');
    // Each refusal moves down the person's own pool, so saying no twice in a
    // night does not replay the same sentence.
    setResult({ kind: 'refused', personId: id, line: refusalLine(person, lang, length) });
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

  if (!heard || full || dismissed || candidates.length === 0) return null;

  return (
    <section className="door" aria-live="polite">
      <div className="door-head">
        <span className="door-kicker">{t.doorKicker}</span>
        <button type="button" className="door-close" onClick={close}>{t.doorClose}</button>
      </div>
      <p className="door-lede">{t.doorLede}</p>
      <p className="door-hint">{t.doorHint}</p>

      <div className="door-people">
        {candidates.map((n, i) => (
          <article className="door-person" key={n.personId}>
            <div className="door-person-head">
              <Avatar id={n.personId} size={30} />
              <span className="door-name">{name(n.personId)}</span>
              <button
                type="button"
                className="door-open"
                onClick={() => open(n.personId, i, n.strength)}
                aria-label={`${t.doorOpen}: ${name(n.personId)}`}
              >
                {t.doorOpen}
              </button>
            </div>
            {card(n.personId) && <p className="door-quote">“{card(n.personId)}”</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
