import type { PersonCard } from './api';
import type { Lang } from './i18n';

// The page shows the original first (only when it is neither Chinese nor
// English), then the interface language — and nothing else. A Chinese or
// English native gets one line only, in the language the page is in. There is
// no language label: the script and the quotation marks do that work.
export type CardLine = { text: string; lang: string; lead: boolean };

export function cardLines(card: PersonCard, lang: Lang): CardLine[] {
  const clean = (text: string) => text
    .replace(/([«])\s/g, '$1\u00A0')
    .replace(/\s([»])/g, '\u00A0$1');

  if (card.lang === 'zh' || card.lang === 'en') {
    const text = lang === 'zh' ? card.zh : card.en;
    return [{ text: clean(text), lang, lead: true }];
  }

  return [
    { text: clean(card.native ?? ''), lang: card.lang, lead: true },
    { text: clean(lang === 'zh' ? card.zh : card.en), lang, lead: false },
  ];
}

export function cardSource(card: PersonCard, lang: Lang): string {
  return lang === 'zh' ? card.sourceZh : card.sourceEn;
}

// Titles in the source are marked with *...* in the data. Render them as
// italics rather than letting the asterisks show on the card.
export type SourcePart = { text: string; em: boolean };

export function cardSourceParts(card: PersonCard, lang: Lang): SourcePart[] {
  const source = cardSource(card, lang);
  const parts: SourcePart[] = [];
  let at = 0;
  for (const match of source.matchAll(/\*([^*]+)\*/g)) {
    if (match.index > at) parts.push({ text: source.slice(at, match.index), em: false });
    parts.push({ text: match[1], em: true });
    at = match.index + match[0].length;
  }
  if (at < source.length) parts.push({ text: source.slice(at), em: false });
  return parts;
}
