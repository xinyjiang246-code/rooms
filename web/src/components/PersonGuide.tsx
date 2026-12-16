import { GUIDES } from '../lib/guides';
import type { Lang } from '../lib/i18n';

// The three lines are rendered in full on the writer page (/writers/:personId).
// This collapsible version is kept for any place that wants a folded
// introduction; it is not mounted in the rooms.
export function PersonGuide({
  personId,
  lang,
  label,
  showWorks = true,
}: {
  personId: string;
  lang: Lang;
  label?: string;
  showWorks?: boolean;
}) {
  const guide = GUIDES[personId];
  if (!guide) return null;
  const zh = lang === 'zh';
  const italics = (text: string) => text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) => (
    part.startsWith('*')
      ? <em key={i}>{part.slice(1, -1)}</em>
      : <span key={i}>{part}</span>
  ));
  return (
    <details className="person-guide">
      <summary>
        {label && <span className="person-guide-kicker">{label} · </span>}
        {zh ? guide.moreZh : guide.moreEn}
      </summary>
      <p>{zh ? guide.whoZh : guide.whoEn}</p>
      {showWorks && <p>{italics(zh ? guide.worksZh : guide.worksEn)}</p>}
      {(zh ? guide.startZh : guide.startEn) && <p>{zh ? guide.startZh : guide.startEn}</p>}
    </details>
  );
}
