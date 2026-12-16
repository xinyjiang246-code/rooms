import { useId, type CSSProperties } from 'react';
import type { Person } from '../lib/api';
import { useLang } from '../lib/i18n';
import { NATIVE } from '../lib/native';
import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/newsreader/standard-italic.css';
import './jacket-fonts.css';
import '@fontsource/old-standard-tt/cyrillic-700.css';
import '@fontsource/old-standard-tt/cyrillic-400.css';
import '@fontsource/cormorant-garamond/cyrillic-600-italic.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/unifrakturmaguntia/latin-400.css';
import '@fontsource/cinzel-decorative/latin-400.css';
import '@fontsource/special-elite/latin-400.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/caveat/latin-400.css';
import './jacket.css';

// Board, cover lettering, and the darker ink used on the facing paper.
const bindings: Record<string, [string, string, string]> = {
  camus: ['#041563', '#fdf8db', '#153e88'],
  luxun: ['#ffdfae', '#1c1712', '#972d18'],
  zhangailing: ['#f4aba2', '#3b1721', '#882539'],
  dostoevsky: ['#e6ae70', '#321c16', '#792a15'],
  kant: ['#091a30', '#f6dfb2', '#324b67'],
  hegel: ['#5a0009', '#ffe3b5', '#87392d'],
  schopenhauer: ['#d5beab', '#322115', '#65432a'],
  nietzsche: ['#ffc311', '#211e20', '#8e351b'],
  husserl: ['#dae9f6', '#153f85', '#1c4092'],
  benjamin: ['#a12815', '#fff0d6', '#913721'],
  sartre: ['#baada1', '#242220', '#82251b'],
  beauvoir: ['#eea29f', '#541529', '#873b44'],
  arendt: ['#a6bfc4', '#112e3f', '#814235'],
  foucault: ['#1c191b', '#dfec36', '#335551'],
  sontag: ['#ed2914', '#1a1210', '#a62519'],
  kafka: ['#f3e8d8', '#211e19', '#813724'],
  hemingway: ['#ffe3b8', '#043b4b', '#125b76'],
  borges: ['#250919', '#f2c995', '#69426a'],
  kawabata: ['#ece7e4', '#202e4a', '#254366'],
  woolf: ['#b49cbc', '#332345', '#615081'],
  tolstoy: ['#ffe48a', '#3c4018', '#535728'],
  poe: ['#0c0b09', '#dfd9ce', '#4c4163'],
  marquez: ['#041e19', '#ffdd68', '#7b361d'],
  mishima: ['#d6d0d0', '#231c20', '#9b1c1c'],
  wilde: ['#112c1a', '#f4dfae', '#226557'],
  austen: ['#ffe4c8', '#692434', '#843c4d'],
  calvino: ['#bde4c0', '#114c42', '#165954'],
};

export function jacketStyle(id: string): CSSProperties {
  const [board, ink, accent] = bindings[id] ?? bindings.kant;
  return { '--board': board, '--letter': ink, '--print': accent } as CSSProperties;
}

// These baselines follow the star chart and the circular plan in the two plates.
const arcs: Record<string, string> = {
  kant: 'M 6 45 Q 50 17 94 45',
  foucault: 'M 6 65 A 73 73 0 0 1 100 41',
};

function Lettering({ id, name, language }: { id: string; name: string; language: string }) {
  const path = useId();
  if (arcs[id]) return <svg viewBox="0 0 100 140" lang={language} className="arc" aria-hidden="true">
    <defs><path id={path} d={arcs[id]}/></defs>
    <text textAnchor="middle"><textPath href={'#' + path} startOffset="50%">{name.toUpperCase()}</textPath></text>
  </svg>;

  // Keep both of García Márquez’s surnames together, including their accents.
  const split = id === 'marquez' ? name.indexOf(' ') : name.lastIndexOf(' ');
  return <i lang={language} className="inscription">
    {split < 0 ? name : <><b>{name.slice(0, split)}</b>{' '}<b>{name.slice(split + 1)}</b></>}
  </i>;
}

export function Jacket({ person }: { person: Person }) {
  const { lang } = useLang();
  const { id, nameZh, nameEn, born, died } = person;
  const native = NATIVE[id];
  const japanese = native?.lang === 'ja';
  const romanized = japanese || native?.lang === 'zh' || !native;
  const titleLang = japanese ? 'ja' : native?.lang === 'ru' ? lang : 'zh';
  const title = japanese ? native.name.replaceAll(' ', '') : titleLang === 'en' ? nameEn : nameZh;
  const inscription = romanized ? nameEn : native.name;
  return <div className={'jacket j-' + id}>
    {bindings[id] && <img src={'/jackets/' + id + '.jpg'} alt="" draggable={false} fetchPriority="high"/>}
    <h1 aria-label={title + ' · ' + inscription}>
      <span className="local-name" lang={titleLang}>{title}</span>
      <Lettering id={id} name={inscription} language={romanized ? 'en' : native.lang}/>
    </h1>
    <small className="lifespan">{born} — {died}</small>
  </div>;
}
