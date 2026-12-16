import type { PersonCard } from '../lib/api';
import { cardLines, cardSourceParts } from '../lib/card';
import type { Lang } from '../lib/i18n';

// The first thing the person says, before the reader has written anything.
// It is a card, not a chat bubble: the lead line (the original when it is
// neither Chinese nor English, otherwise the page language) sits slightly
// larger; the interface translation, when there is one, sits under it, and
// the source stays small. Nothing here is generated. The introduction is not
// part of the room: it belongs to the writer page, which is not built yet.
export function OpeningCard({ card, lang }: { card: PersonCard; lang: Lang }) {
  const lines = cardLines(card, lang);
  return (
    <article className="opening-card">
      {lines.map((line) => (
        <p
          key={line.lang}
          className={`opening-line ${line.lead ? 'original' : 'translation'}`}
          lang={line.lang}
        >
          {line.text}
        </p>
      ))}
      <p className="opening-source">
        {cardSourceParts(card, lang).map((part, i) => part.em
          ? <em key={i}>{part.text}</em>
          : <span key={i}>{part.text}</span>)}
      </p>
    </article>
  );
}
