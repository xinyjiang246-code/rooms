import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import './paris-demo.css';
import './reading-demo.css';

export const READING_DEMO_HREF = '/table/reading-demo?skip=1';
export const READING_SOURCE = 'https://de.wikisource.org/wiki/Seite:Faust_I_(Goethe)_081.jpg';

const WORDS = {
  zh: {
    hall: '回到门厅', label: '同读短场 · 《浮士德》', title: '最后，写下「行动」',
    setup: '浮士德在书斋里试译《约翰福音》的开篇。他写了又改，从「言」到「意」，到「力」，最后用了「行动」。',
    steps: ['言', '意', '力', '行动'], original: '歌德原文 · 1808 初版',
    gloss: '于是放心写下：起初有行动！',
    cite: '歌德《浮士德》第一部〈书斋〉，第 1224–1237 行',
    source: '回到德语原文 ↗', translation: '本页试译；初版 That 今拼 Tat。',
    note: '下面是预写的角色演绎，不是加缪或萨特的原话，也不保存为个人记录。',
    controls: '选一位，看看他在原文里停在哪里',
    names: ['萨特', '加缪'],
    cues: ['Tat · 行动', 'getrost · 放心地'],
    lines: [
      '他写下「行动」，笔已经落下。再说「我只是想了想」，就不诚实了。狗叫起来以后，要不要开门，也还是得他自己决定。',
      '我在「行动」前面停了一下：他是「放心地」写的。过几行他就让狗出门，却连那东西是什么都没弄明白。我不放心的正是他那份放心。',
    ],
    ask: '如果不知道落笔之后会发生什么，你还会写下去吗？',
  },
  en: {
    hall: 'Back to the hall', label: 'Reading table · Faust', title: 'And finally, the deed',
    setup: 'In his study, Faust tries translating the opening of the Gospel of John. He goes from word to meaning to force before settling on deed.',
    steps: ['word', 'meaning', 'force', 'deed'], original: 'Goethe’s text · 1808 first edition',
    gloss: 'And write with confidence: In the beginning was the deed!',
    cite: 'Goethe, Faust I, “Study,” lines 1224–1237',
    source: 'Go to the German text ↗', translation: 'Our translation; the first edition’s That is now spelled Tat.',
    note: 'The voices below are scripted interpretations, not historical quotations. This scene is not saved to your conversation history.',
    controls: 'Choose a reader to see where he pauses in the text',
    names: ['Sartre', 'Camus'],
    cues: ['Tat · deed', 'getrost · with confidence'],
    lines: [
      'He writes “deed.” The pen has already touched the paper. It would be dishonest now to say he was only thinking. When the dog starts barking, he still has to decide whether to open the door.',
      'I stopped at the words just before “deed”: he writes with confidence. A few lines later he tells the dog to go out, though he doesn’t know what the creature is. It’s his confidence I don’t share.',
    ],
    ask: 'Would you still put pen to paper if you didn’t know what would happen next?',
  },
};

const GERMAN = ['Wort', 'Sinn', 'Kraft', 'Tat'];

export function ReadingDemo() {
  const { lang } = useLang();
  const w = WORDS[lang];
  const [marked, setMarked] = useState<0 | 1>(0);
  return (
    <main className="page paris-demo close-reading">
      <Link to="/">{w.hall}</Link>
      <header>
        <p className="paris-demo-label">{w.label}</p>
        <h1>{w.title}</h1>
        <p className="paris-demo-note">{w.setup}</p>
      </header>
      <ol className="deed-words">
        {GERMAN.map((word, i) => <li key={word}><span lang="de">{word}</span><small>{w.steps[i]}</small></li>)}
      </ol>
      <figure className="deed-original">
        <figcaption>{w.original}</figcaption>
        <blockquote lang="de">Und schreibe <mark data-active={marked === 1}>getrost</mark>: im Anfang war die <mark data-active={marked === 0}>That</mark>!</blockquote>
        <p>{w.gloss} <small>{w.translation}</small></p>
        <p><cite>{w.cite}</cite><br /><a href={READING_SOURCE} target="_blank" rel="noopener noreferrer">{w.source}</a></p>
      </figure>
      <p className="paris-demo-note deed-disclaimer">{w.note}</p>
      <div className="deed-readers" role="group" aria-label={w.controls}>
        {w.names.map((name, i) => (
          <article key={name}>
            <button type="button" aria-pressed={marked === i} onClick={() => setMarked(i === 0 ? 0 : 1)}>
              <strong>{name}</strong><span>{w.cues[i]}</span>
            </button>
            <p>{w.lines[i]}</p>
          </article>
        ))}
      </div>
      <p className="deed-question">{w.ask}</p>
    </main>
  );
}
