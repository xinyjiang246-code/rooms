import { linksAtTable } from '../../../shared/table-connections';
import { useLang } from '../lib/i18n';

type SeatLabel = Readonly<{ id: string; nameZh: string; nameEn: string }>;

export function TableRelationships({ guests }: { guests: readonly SeatLabel[] }) {
  const { lang } = useLang();
  const zh = lang === 'zh';
  if (guests.length < 2) return null;
  const links = linksAtTable(guests.map(g => g.id));
  const people = new Map(guests.map(g => [g.id, zh ? g.nameZh : g.nameEn]));
  return (
    <details className="table-relationships">
      <summary>{zh ? '同席的人，有什么来往？' : 'How were these guests connected?'} {links.length > 0 && <span>· {links.length}</span>}</summary>
      <div className="table-relationships-inner">
        <p>{zh
          ? '同席是虚构的；没有记载的联系，不会在这里被补成相识。后来的阅读和评价只给读者看。'
          : 'The sitting is fictional. An unrecorded connection is not invented. Later readings and assessments are for the reader only.'}</p>
        {links.length ? <ul>{links.map(link => (
          <li key={link.id}>
            <span className="table-relationship-kind">{link.date} · {
              link.kind === 'exchange' ? (zh ? '往来' : 'Documented exchange')
                : link.kind === 'reading' ? (zh ? '阅读或翻译 · 给读者' : 'Reading or translation · for readers')
                  : (zh ? '后来的评价 · 给读者' : 'Later reception · for readers')
            }</span>
            <strong>{people.get(link.from)} → {people.get(link.to)}</strong>
            <span>{link.summary[lang]}</span>
            <a href={link.source} aria-label={(zh ? '查看出处：' : 'Source: ') + people.get(link.from) + ' / ' + people.get(link.to)}>
              {zh ? '查看出处 ↗' : 'Read the source ↗'}
            </a>
          </li>
        ))}</ul> : <p>{zh ? '这桌没有添加有出处的往来。从眼前那页和已经说过的话聊起。'
          : 'No documented connection has been added for these seats. They start with the shared page and what has already been said here.'}</p>}
      </div>
    </details>
  );
}
