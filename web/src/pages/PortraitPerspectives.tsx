import { Link, useParams } from 'react-router-dom';
import { portraitReading, type Localized } from '../../../shared/portrait-reading';
import { useLang } from '../lib/i18n';
import { portraitViews, type OutsideView } from '../lib/portrait-views';
import { portraitConnections } from '../lib/portrait-connections';
import './portrait-perspectives.css';

export function hasPortraitPerspectives(id: string): boolean {
  return Object.hasOwn(portraitReading, id);
}

function SourceLink({ href, label, subject }: { href: string; label: string; subject: string }) {
  return <a className="portrait-source-link" href={href} aria-label={label + " · " + subject}>{label} <span aria-hidden="true">↗</span></a>;
}

export function PortraitPerspectives() {
  const { personId = '' } = useParams();
  const { lang } = useLang();
  const zh = lang === 'zh';
  const reading = hasPortraitPerspectives(personId) ? portraitReading[personId] : undefined;
  const local = (value: Localized) => value[lang];

  if (!reading) return (
    <main className="page portrait-reading">
      <Link to="/people">{zh ? '← 回到人物册' : '← Back to the album'}</Link>
      <h1>{zh ? '没有找到这份资料。' : 'These notes were not found.'}</h1>
    </main>
  );

  const views = portraitViews[personId] ?? [];
  const connection = portraitConnections[personId];
  const periods: { key: OutsideView['period']; title: Localized }[] = [
    { key: 'lifetime', title: { zh: '生前留下的评价', en: 'Perspectives recorded in their lifetime' } },
    { key: 'same-year', title: { zh: '同年记录', en: 'Accounts from the same year' } },
    { key: 'later', title: { zh: '身后出版或后来的读法', en: 'Posthumous publication or later readings' } },
  ];
  const name = local(reading.name);
  const source = zh ? '查看出处' : 'Read the source';

  return (
    <main className="page portrait-reading">
      <nav className="portrait-reading-nav" aria-label={zh ? '资料页导航' : 'Source navigation'}>
        <Link to={`/people/${personId}`}>{zh ? '← 回到册页' : '← Back to the profile'}</Link>
        <Link to="/people">{zh ? '人物册' : 'Album'}</Link>
      </nav>
      <header className="portrait-reading-intro">
        <p className="portrait-reading-label">{zh ? '人物册 · 资料页' : 'The album · Source notes'}</p>
        <h1>{name}</h1>
        <p>{zh
          ? '这里是据现实文献整理的读书笔记，不是原文引语。它们和书中根据模拟对谈写成的「印象」是两回事；点开出处，可以回到材料自己读。'
          : 'These are editorial notes on real documents, not direct quotations. They are separate from the profile’s fictional impressions, which are written from simulated conversations. Follow each source to read it for yourself.'}</p>
      </header>
      <nav className="portrait-reading-jumps" aria-label={zh ? '跳到资料章节' : 'Jump to section'}>
        {connection && <a href="#portrait-connection">{zh ? '并排读' : 'Read side by side'}</a>}
        <a href="#portrait-self">{zh ? '本人材料' : 'Own sources'} · {reading.self.length}</a>
        <a href="#portrait-others">{zh ? '他人视角' : 'Outside perspectives'} · {views.length}</a>
      </nav>
      {connection && <aside className="portrait-reading-tension" aria-labelledby="portrait-connection">
        <h2 id="portrait-connection">{zh ? '并排读' : 'Read side by side'}</h2>
        <p className="portrait-reading-label">{zh ? '编者串联，不是人物原话' : 'Editorial comparison, not a quotation'}</p>
        <p>{local(connection)}</p>
      </aside>}
      <section className="portrait-reading-section" aria-labelledby="portrait-self">
        <h2 id="portrait-self">{zh ? '本人怎么写' : 'In their own writing'}</h2>
        {reading.self.map(note => (
          <article className="portrait-reading-note" key={note.id}>
            <p className="portrait-reading-label">{note.date}</p>
            <h3>{local(note.title)}</h3>
            <p className="portrait-reading-context">{local(note.context)}</p>
            <p>{local(note.observation)}</p>
            <p className="portrait-reading-lens"><b>{zh ? '读法：' : 'Reading lens: '}</b>{local(note.lens)}</p>
            <SourceLink href={note.sourceUrl} label={source} subject={local(note.title)}/>
          </article>
        ))}
      </section>
      <section className="portrait-reading-section" aria-labelledby="portrait-others">
        <h2 id="portrait-others">{zh ? '别人怎么看' : 'Through other eyes'}</h2>
        <p className="portrait-reading-context">{zh
          ? '记述写下的年代，不一定是事情发生的年代。亲历回忆、转述与后来的批评分别注明。'
          : 'The date of an account is not always the date of the encounter. Firsthand recollection, reported speech and later criticism are marked separately.'}</p>
        {periods.map(({ key, title }) => {
          const notes = views.filter(note => note.period === key);
          return notes.length > 0 && <div className="portrait-view-period" key={key}>
            <h3>{local(title)}</h3>
            {notes.map(note => (
              <article className="portrait-reading-note" key={note.id}>
                <p className="portrait-reading-label">{note.date}</p>
                <h4>{local(note.author)}</h4>
                <p className="portrait-reading-context">{local(note.role)} · {local(note.context)}</p>
                <p>{local(note.observation)}</p>
                <SourceLink href={note.sourceUrl} label={source} subject={local(note.author)}/>
              </article>
            ))}
          </div>;
        })}
      </section>
    </main>
  );
}
