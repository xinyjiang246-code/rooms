import { Link, useParams } from 'react-router-dom';
import { portraitReading, type Localized } from '../../../shared/portrait-reading';
import { useLang } from '../lib/i18n';
import { portraitViews } from '../lib/portrait-views';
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
        {views.map(note => (
          <article className="portrait-reading-note" key={note.id}>
            <p className="portrait-reading-label">{note.date}</p>
            <h3>{local(note.author)}</h3>
            <p className="portrait-reading-context">{local(note.role)} · {local(note.context)}</p>
            <p>{local(note.observation)}</p>
            <SourceLink href={note.sourceUrl} label={source} subject={local(note.author)}/>
          </article>
        ))}
      </section>
    </main>
  );
}
