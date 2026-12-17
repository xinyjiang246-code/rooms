import { WorkTitle } from '../components/WorkTitle';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, type Impression, type MemoryView, type PersonProfile } from '../lib/api';
import { useLang } from '../lib/i18n';
import { useCities, usePeople } from '../lib/hooks';
import { useSession, type Turn } from '../lib/session';
import { Avatar } from '../components/Avatar';
import { GUIDES } from '../lib/guides';
import { NATIVE } from '../lib/native';
import { dropMemo, useMemos, type Memo } from '../lib/memo';
import { journalPages, roundsFor } from '../lib/record';
import { play } from '../lib/audio';
import { Jacket, jacketStyle } from './Jacket';
import { ShareButton, type Choice } from './line';
import { coverOf } from '../lib/covers';
import { hasPortraitPerspectives } from './PortraitPerspectives';
import './folio.css';
import './back-cover.css';
import './finished-cover.css';

const COUNTRY: Record<string, { zh: string; en: string }> = {
  ar: { zh: '阿根廷', en: 'Argentina' },
  cn: { zh: '中国', en: 'China' },
  co: { zh: '哥伦比亚', en: 'Colombia' },
  de: { zh: '德国', en: 'Germany' },
  fr: { zh: '法国', en: 'France' },
  gb: { zh: '英国', en: 'Britain' },
  it: { zh: '意大利', en: 'Italy' },
  jp: { zh: '日本', en: 'Japan' },
  ru: { zh: '俄国', en: 'Russia' },
  us: { zh: '美国', en: 'US' },
  at: { zh: '奥地利', en: 'Austria' },
};

// Kafka was born in Prague, then Austria-Hungary; German was his language, not
// his country. The seed still files him under 'de', so correct it for display.
const COUNTRY_OF: Record<string, string> = { kafka: 'at' };

export function PersonPage() {
  const { personId = '' } = useParams();
  return <Volume key={personId} id={personId} />;
}

// A foil stamp does not twinkle on its own; it catches the light when the hand
// passes over it and then goes quiet again. The plate keeps its stars still and
// sets them off for one beat when the pointer moves across it.
function Plate({ id }: { id: string }) {
  const [lit, setLit] = useState(false);
  const burning = useRef(false);
  const last = useRef(0);
  const settle = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(settle.current), []);

  // One glimmer at a time: it burns for a little over a second, then goes out
  // and waits for the hand to come back.
  const twinkle = () => {
    if (burning.current) return;
    const now = Date.now();
    if (now - last.current < 300) return;
    last.current = now;
    burning.current = true;
    setLit(true);
    settle.current = window.setTimeout(() => {
      burning.current = false;
      setLit(false);
    }, 1180);
  };

  return (
    <figure
      className={'plate' + (lit ? ' lit' : '')}
      onPointerEnter={twinkle}
      onPointerMove={twinkle}
    >
      <Avatar id={id} size={120} idle/>
    </figure>
  );
}

function Biography({ profile, enter }: { profile: PersonProfile; enter: string }) {
  const { lang, t } = useLang();
  const [more, setMore] = useState(false);
  const zh = lang === 'zh';
  const guide = GUIDES[profile.id];
  const native = NATIVE[profile.id];
  return <div className="bio">
    {/* A date line ruled top and bottom, the way a programme prints the
        performance: years on the left, country on the right, everything else
        below it. */}
    <p className="bio-strip">
      <span>{profile.born}<i> – </i>{profile.died}</span>
      <span>{COUNTRY[COUNTRY_OF[profile.id] ?? profile.country]?.[lang] ?? profile.country}</span>
    </p>
    <header>
      <h2>{zh ? profile.nameZh : profile.nameEn}</h2>
      {native && native.name !== (zh ? profile.nameZh : profile.nameEn) &&
        <p className="bio-native" lang={native.lang}>{native.name}</p>}
    </header>
    {/* The portrait lives on the facing leaf in a spread; a single-page screen has
        no facing leaf, so the face comes back onto this page. */}
    <div className="bio-portrait"><Avatar id={profile.id} size={120} idle/></div>
    {guide && <div className="bio-copy">
      <p>{(zh ? guide.whoZh : guide.whoEn)
        .replace(/[，,] ?\d{4}–\d{4}/, '')
        .split(/\*([^*]+)\*/).map((part, i) => i % 2 ? <em key={i}>{part}</em> : part)}</p>
      {more && <div className="bio-extra">
        {native && <i lang={native.lang}>{native.hello}</i>}
        {(zh ? guide.startZh : guide.startEn) && <p>{zh ? guide.startZh : guide.startEn}</p>}
      </div>}
      <button aria-expanded={more} onClick={() => setMore(!more)}>
        {more ? (zh ? '− 收起' : '− Less') : (zh ? guide.moreZh : guide.moreEn)}
      </button>
    </div>}
    <section className="bibliography">
      <h3>{zh ? '代表作品' : 'Selected works'}</h3>
      <ul>{profile.works.map(w => <li key={w.id}>
        <WorkTitle work={w} person={profile}/><i/><time>{w.year}</time>
      </li>)}</ul>
    </section>
    <footer><Link to={'/one/' + profile.id}>{enter}</Link><i>Rooms</i></footer>
  </div>;
}

function useSketch(id: string, speaker: string, turns: { speaker: string; text: string }[], opened: boolean) {
  const { lang } = useLang();
  const [sketch, setSketch] = useState<Impression | null>(null);
  // The session object is rebuilt on every save, so the array identity of
  // `turns` changes while its words do not. Keying the effect on the words
  // keeps a request from being cancelled and restarted on every render.
  const print = turns.map(t => t.speaker + '¶' + t.text).join('§');
  const words = useRef(turns);
  words.current = turns;
  useEffect(() => {
    setSketch(null);
    const said = words.current;
    if (said.length < 2 || !speaker) return;
    // The file name carries the edition: an English page once cached a Chinese
    // sketch, and the fingerprint alone could not tell the two apart.
    const key = 'rooms:impression:2:' + id + ':' + lang;
    // Include the words themselves in the fingerprint, even for undated lines.
    let hash = 0;
    for (const ch of JSON.stringify(said)) hash = (Math.imul(hash, 31) + ch.codePointAt(0)!) | 0;
    const fp = 'book:' + hash;
    try {
      const cached = JSON.parse(localStorage.getItem(key) ?? 'null');
      if (cached?.fp === fp && cached.data?.kind === 'ok') {
        setSketch(cached.data);
        return;
      }
    } catch { /* Ignore an incomplete copy. */ }
    if (!opened) return;
    // The two lines the spread will quote, last word of his and last word of
    // yours, so the edition can quote them in its own language.
    const last = (who: string) => [...said].reverse().find(t => t.speaker === who)?.text.slice(0, 125) ?? '';
    const quotes = [last(speaker), last(lang === 'zh' ? '你' : 'you')];
    let live = true;
    api.impression({ lang, speaker, turns: said, quotes }).then(data => {
      if (!live) return;
      setSketch(data);
      if (data.kind === 'ok') {
        try { localStorage.setItem(key, JSON.stringify({ fp, data })); } catch { /* in memory */ }
      }
    }).catch(() => { if (live) setSketch({ kind: 'none' }); });
    return () => { live = false; };
  }, [id, lang, speaker, print, opened]);
  return sketch;
}

function Volume({ id }: { id: string }) {
  const her = ['zhangailing','arendt','beauvoir','sontag','woolf','austen'].includes(id);
  const { lang, t } = useLang();
  const zh = lang === 'zh';
  const { session, saveFailed } = useSession();
  const { data: people } = usePeople();
  const { data: cities } = useCities();
  const [profile, setProfile] = useState<PersonProfile | null>(null);
  // The notebook is filed under the person, not under the room: lines kept in a
  // one-to-one, at a table or in a city all come back here, on his page.
  const memos = useMemos(id);
  // The living layer: what he kept, what he overheard from others, and what he
  // makes of them. Read from the server, not the notebook in this browser.
  const [memory, setMemory] = useState<MemoryView | null>(null);
  const [error, setError] = useState(false);
  // -1 is the closed book, 0 the title spread. The journal starts after the impressions.
  const first = -1;
  const [page, setPage] = useState(first);
  // A closed book has two faces. The board carries the plate with nothing
  // printed on it, so you can turn the volume over before opening it.
  const [face, setFace] = useState<'front' | 'back'>('front');
  const [from, setFrom] = useState<number | null>(null);
  const [opened, setOpened] = useState(false);
  const [narrow, setNarrow] = useState(() => matchMedia('(max-width: 740px)').matches);
  const finger = useRef<{ x: number; y: number } | null>(null);
  const holder = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let live = true;
    api.profile(id).then(p => { if (live) setProfile(p); }).catch(() => { if (live) setError(true); });
    return () => { live = false; };
  }, [id]);
  // Read it with the volume, not when the reader happens to turn past page one:
  // the section has to exist before the first flip, or the book looks like it
  // never had one.
  useEffect(() => {
    let live = true;
    api.memory(id).then(m => { if (live) setMemory(m); }).catch(() => { /* the section stays closed */ });
    return () => { live = false; };
  }, [id, session.journal.length]);

  useEffect(() => {
    const media = matchMedia('(max-width: 740px)');
    const resize = () => {
      setNarrow(media.matches);
      setFrom(null);
      setPage(p => p <= 0 ? p : media.matches ? p * 2 - 1 : Math.ceil(p / 2));
    };
    media.addEventListener('change', resize);
    return () => media.removeEventListener('change', resize);
  }, []);

  const rounds = useMemo(() => roundsFor(session.journal, id), [session.journal, id]);
  const spreads = useMemo(() => journalPages(rounds, lang), [rounds, lang]);
  const name = profile ? zh ? profile.nameZh : profile.nameEn : '';
  const names = useMemo(() => new Map(people?.map(p => [p.id, zh ? p.nameZh : p.nameEn])), [people, zh]);
  const turns = useMemo(() => rounds.slice(-26).flat().slice(-26).map(t => ({
    speaker: t.role === 'user' ? zh ? '你' : 'you' : names.get(t.personId!) ?? t.personId!,
    text: t.content,
  })), [rounds, names, zh]);
  const canRead = !!people && turns.some(t => t.speaker === (zh ? '你' : 'you'));
  const sketch = useSketch(id, name, turns, opened && canRead);
  const empty = !rounds.length;
  // The volume has three parts and they never interleave: the portrait, the
  // record of what was said — which grows every time you talk — and then the
  // notebook. Each part grows after its own heading, so a long record pushes
  // the notebook later without shuffling one note in among the days, and the
  // notebook grows the same way, after itself.
  const notes = useMemo(() => [...memos].sort((a, b) => a.at - b.at), [memos]);
  // One sentence to a page. Two of them on a leaf ran past the bottom edge and
  // took the little delete with it — a page of a book holds what it holds.
  const noteSpreads = useMemo(() => {
    const out: [Memo[], Memo[]][] = [];
    for (let i = 0; i < notes.length; i += 2) out.push([notes.slice(i, i + 1), notes.slice(i + 1, i + 2)]);
    return out;
  }, [notes]);
  // The living layer, as pages: what he kept, what he overheard, what he makes
  // of the others. Three pages at most — a memory is a page, not a ledger.
  type MemPage = { id: string; title: string; items: { head?: string; text: string }[] };
  const memPages = useMemo<MemPage[]>(() => {
    if (!memory) return [];
    const out: MemPage[] = [];
    const chunk = <T,>(items: T[], size: number): T[][] => {
      const groups: T[][] = [];
      for (let i = 0; i < items.length; i += size) groups.push(items.slice(i, i + size));
      return groups;
    };
    const shorten = (text: string, max: number) => (text.length > max ? text.slice(0, max) + '…' : text);

    const own = memory.entries.map(e => e.content);
    chunk(own, 4).forEach((group, i) => out.push({
      id: 'kept', title: (zh ? (her?'她记得的':'他记得的') : (her?'What she keeps':'What he keeps')) + (i ? (zh ? '（续）' : ' (cont.)') : ''),
      items: group.map(text => ({ text })),
    }));

    // The same line can be overheard in two sittings; it is one thing, not two.
    const seen = new Set<string>();
    const heard = memory.heard.filter(e => {
      const key = e.content.slice(0, 24);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    chunk(heard, 3).forEach((group, i) => out.push({
      id: 'heard',
      title: (zh ? (her?'她听见的':'他听见的') : (her?'What she overheard':'What he overheard')) + (i ? (zh ? '（续）' : ' (cont.)') : ''),
      items: group.map(e => ({ head: e.who ?? '', text: shorten(e.content, 62) })),
    }));

    const views = [
      ...memory.views.map(v => ({ head: v.who ?? '', text: v.content })),
      ...memory.seenBy.map(v => ({ head: (v.who ?? '') + (zh ? (her?' 看她':' 看他') : (her?' on her':' on him')), text: v.content })),
    ];
    chunk(views, 3).forEach((group, i) => out.push({
      id: 'view', title: (zh ? (her?'她怎么看人':'他怎么看人') : (her?'How she reads them':'How he reads them')) + (i ? (zh ? '（续）' : ' (cont.)') : ''),
      items: group.map(v => ({ head: v.head, text: v.text })),
    }));
    return out;
  }, [memory, zh, her]);
  const memSpreads = useMemo(() => {
    const out: [MemPage | undefined, MemPage | undefined][] = [];
    for (let i = 0; i < memPages.length; i += 2) out.push([memPages[i], memPages[i + 1]]);
    return out;
  }, [memPages]);
  const start = narrow ? 3 : 2;
  const index = (p: number) => narrow ? Math.floor((p - start) / 2) : p - start;
  // The last leaf of the talk, then the notebook's leaves, then the colophon.
  const bodyLast = empty ? 1
    : start + (narrow ? spreads.length * 2 - (spreads.at(-1)?.[1].lines.length ? 0 : 1) : spreads.length) - 1;
  // Sections never interleave: the record, then the living memory, then the
  // notebook. Each grows after its own heading.
  const memStart = bodyLast + 1;
  const memLast = memStart + (narrow ? memSpreads.length * 2 : memSpreads.length) - 1;
  const afterMem = memSpreads.length ? memLast : bodyLast;
  const noteStart = afterMem + 1;
  const noteLast = noteStart + (narrow ? noteSpreads.length * 2 : noteSpreads.length) - 1;
  const last = Math.max(noteLast, afterMem, bodyLast) + 1;
  const inNotes = (p: number) => p >= noteStart && p <= noteLast;
  const inMemory = (p: number) => memSpreads.length > 0 && p >= memStart && p <= memLast;
  function turn(to: number) {
    // A trailing blank verso is visible in a spread but has no single-page stop.
    if (narrow && to >= start && to < memStart && to !== last && to % 2 === 0 && !spreads[index(to)]?.[1].lines.length) {
      to += Math.sign(to - page);
    }
    if (to < first || to > last || to === page || from !== null) return;
    play('paper');
    if (to > 0) setOpened(true);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setFrom(page);
    // You close a book by bringing the front board over the pages, so a volume
    // laid shut shows its back: the same plate, nothing printed on it.
    // Closing from the last page shuts the volume the way it was opened:
    // front board up. Turned shut from the middle, it shows its back.
    setFace(to === first && page !== first && page !== last ? 'back' : 'front');
    setPage(to);
    holder.current?.focus({ preventScroll: true });
  }

  // Picking the volume up again is one motion: the board turns over, and the
  // front cover swings open behind it. Two taps would read as two objects.
  function lift() {
    if (page !== first) return;
    if (face !== 'back') { turn(0); return; }
    play('paper');
    setFace('front');
    window.setTimeout(() => turn(0), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 470);
  }
  useEffect(() => {
    if (from === null) return;
    const timer = setTimeout(() => setFrom(null), 740);
    return () => clearTimeout(timer);
  }, [from]);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (document.querySelector('dialog[open]') || e.target instanceof HTMLSelectElement || e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === 'ArrowRight') turn(page + 1);
      if (e.key === 'ArrowLeft') turn(page - 1);
      if (e.key === 'Escape') turn(first);
    }
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  });

  if (!profile) return <main className="page">
    <Link to="/">{t.backHall}</Link><p className="stub">{error ? t.notFound : t.loading}</p>
  </main>;


  const enter = her ? zh ? '去她那一间 →' : 'Sit down with her →' : t.goToHisRoom;
  const talk = zh ? '我们的谈话' : 'Our conversations';
  const cover = zh ? '封面' : 'Cover';
  const open = zh ? '翻开' : 'Open';
  const about = zh ? '关于作者' : 'About the author';
  const paired = zh ? '彼此的印象' : 'Impressions';
  const journal = zh ? '谈话记录' : 'Journal';
  // Before anything has been said the impression leaves have nothing to print,
  // and the spread they share becomes the volume's title page instead.
  const titleLeaf = zh ? '扉页' : 'Title page';
  const titleKicker = zh ? '人物册' : 'The people';
  const day = inNotes(page) ? t.memoTitle : inMemory(page) ? (zh ? '记忆' : 'Memory') : spreads[index(page)]?.[0].day;
  const room = (where?: string) => {
    if (where === 'one') return her ? zh ? '她那一间' : 'her room' : t.placeOne;
    if (where === 'table') return t.placeTable;
    const city = cities?.find(c => where === 'city:' + c.id);
    return city ? t.placeCity.replace('{city}', zh ? city.nameZh : city.nameEn) : '';
  };

  // What goes in the margin of a note: where it was said, and who else was
  // sitting there. The speaker is the book this is bound into, so he is never
  // named on the page.
  function noteWhere(m: Memo) {
    const place = m.room === 'one'
      ? (her ? (zh ? '她那一间' : 'her room') : t.placeOne)
      : m.room === 'table'
        ? t.placeTable
        : cities?.find(c => c.id === m.cityId)?.[zh ? 'nameZh' : 'nameEn'] ?? (zh ? '城市间' : 'a city room');
    const company = (m.with ?? []).map(x => names.get(x)).filter(Boolean) as string[];
    return company.length ? `${place} · ${zh ? '同席' : 'with'} ${company.join(zh ? '、' : ', ')}` : place;
  }

  function reflection(right: boolean) {
    const title = right ? sketch?.youTitle : sketch?.himTitle;
    const text = right ? sketch?.you : sketch?.him;
    const line = turns.findLast(t => t.speaker === (right ? (zh ? '你' : 'you') : name));
    const label = right ? t.impressionOfYou : t.impressionOfHim;
    const waiting = !sketch && turns.length >= 2 && canRead;
    // The quoted line is a real turn; in the English edition the server sends the
    // same line back translated, so the page never mixes editions.
    const said = line?.text.slice(0, 125) ?? '';
    const quoted = (sketch?.quotes?.[right ? 1 : 0] || said) + (line && line.text.length > 125 ? '…' : '');
    return <article className="reflection">
      <p className="eyebrow">{her ? label.replace('他','她').replace(' he ',' she ') : label}</p>
      {text && <>{title && <h2 className="kicker">{title}</h2>}<p className="sketch">{text}</p></>}
      {line && <blockquote>“{quoted}”<cite>— {line.speaker}</cite></blockquote>}
      {!right && sketch?.others && <aside><b>{sketch.othersTitle || t.othersLabel}</b> {sketch.others}</aside>}
    </article>;
  }

  function leaf(p: number, right: boolean): ReactNode {
    // The closing leaf is a colophon, not a page of the talk.
    if (p === last) {
      // A phone turns one leaf at a time, so the closing leaf is the page
      // itself; on a spread it is set on the recto, the verso left bare.
      if (!narrow && !right) return <div className="colophon-blank" />;
      const country = COUNTRY[COUNTRY_OF[profile!.id] ?? profile!.country]?.[lang] ?? profile!.country;
      return <article className="colophon">
        <p className="eyebrow">{zh ? '本册至此' : 'Here ends the volume'}</p>
        <h2>{name}</h2>
        <p className="colophon-line">{profile!.born}–{profile!.died} · {country}</p>
        <Link className="colophon-enter" to={'/one/' + profile!.id}>{enter}</Link>
        <i className="colophon-mark">Rooms</i>
      </article>;
    }
    if (p === first) return right && <>
      <div className={'cover-flip' + (face === 'back' ? ' turned' : '')}>
        <div className="cover-face front">
          {/* A finished cover already carries its name, so nothing is set over
              it; the plate goes on as the file is. */}
          {coverOf(profile!.id)
            ? <img className="finished-cover" src={coverOf(profile!.id)} alt={name} draggable={false}/>
            : <Jacket person={profile!}/>}
          <button type="button" className="open-volume" onClick={() => turn(0)} aria-label={open + ' · ' + about}/>
        </div>
        <div className="cover-face back">
          {/* The plate itself, with nothing printed on it: the name is set by the
              page and lives only on the front. */}
          <div className="back-plate" style={{ backgroundImage: `url(/jackets/${profile!.id}.jpg)` }} aria-hidden="true"/>
          <button type="button" className="back-turn" aria-label={zh ? '翻回封面' : 'Turn to the front'}
            onClick={() => { play('paper'); setFace('front'); }}/>
        </div>
      </div>
    </>;
    // The verso of the title spread is a frontispiece: one plate, captioned, with
    // the volume's name and dates underneath. It gives the spread a left side
    // that carries weight instead of a blank endpaper.
    if (p === 0) return right ? <Biography profile={profile!} enter={enter}/> : <div className="frontispiece">
      <Plate id={profile!.id}/>
    </div>;
    // Nothing said yet: two blank leaves in the middle of a volume read as a
    // printing fault, so the impressions hand their spread to the title page —
    // half-title on the verso, the title itself on the recto, which is how a
    // printed book opens. Once there is a conversation the impressions take it
    // back.
    if (p === 1 && empty) {
      if (!narrow && !right) return <div className="half-title"><span>{name}</span></div>;
      const country = COUNTRY[COUNTRY_OF[profile!.id] ?? profile!.country]?.[lang] ?? profile!.country;
      return <article className="title-page">
        <p className="title-kicker">{titleKicker}</p>
        {/* A long name is set a step smaller rather than allowed to run past
            the leaf's margins: eight characters at the title size already fill
            nine tenths of the column. */}
        <h1 data-long={name.length > 6 ? '' : undefined}>{name}</h1>
        {zh && profile!.nameEn && <p className="title-latin">{profile!.nameEn}</p>}
        <p className="title-dates">{profile!.born}–{profile!.died} · {country}</p>
        <span className="title-rule" aria-hidden="true"/>
        <p className="title-imprint">{profile!.works.length} {zh ? '种选目' : 'works chosen'} · {zh ? '第一版' : 'First edition'}</p>
        <i className="title-mark">Rooms</i>
      </article>;
    }
    // A phone page has no facing leaf, so the line stands on the page itself.
    if (empty && !inNotes(p) && !inMemory(p)) return null;
    if (inMemory(p)) {
      const part = narrow ? Math.floor((p - memStart) / 2) : p - memStart;
      const side = narrow ? (p - memStart) % 2 : (right ? 1 : 0);
      const sheetPage = memSpreads[part]?.[side];
      const number = narrow ? p : p * 2 - (right ? 0 : 1);
      return <>
        <article className="diary memory">
          {/* The section names itself once, on its opening leaf; every leaf after
              that carries only its own small title. */}
          {p === memStart && (narrow || !right) && <div className="day-head">
            <h2>{zh ? '记忆' : 'Memory'}</h2>
            <span>{memPages.length}</span>
          </div>}
          {sheetPage && <>
            <h3 className="mem-title">{sheetPage.title}</h3>
            {sheetPage.items.map((it, k) => <section key={k} className="mem-line">
              {it.head && <b>{it.head}</b>}
              <p>{it.text}</p>
            </section>)}
          </>}
        </article>
        <small className="folio-number">{number}</small>
      </>;
    }
    if (inNotes(p)) {
      const part = narrow ? Math.floor((p - noteStart) / 2) : p - noteStart;
      const side = narrow ? (p - noteStart) % 2 : (right ? 1 : 0);
      const lines = noteSpreads[part]?.[side] ?? [];
      const number = narrow ? p : p * 2 - (right ? 0 : 1);
      return <>
        <article className="diary notes">
          {/* One heading per opening: on a spread the verso carries it, so the
              recto is the first note and not a second title. */}
          {p === noteStart && (narrow || !right) && <div className="day-head">
            <h2>{t.memoTitle}</h2>
            <span>{notes.length}</span>
          </div>}
          {lines.map((m, k) => <section key={k} className="note">
            <header><b>{noteWhere(m)}</b><span>{new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-GB', { month: 'short', day: 'numeric' }).format(m.at)}</span></header>
            <p>{m.text}</p>
            <button type="button" className="note-drop" onClick={() => dropMemo(m.personId, m.text)}>{t.memoRemove}</button>
          </section>)}
        </article>
        <small className="folio-number">{number}</small>
      </>;
    }
    const spread = spreads[index(p)];
    const part = spread?.[right ? 1 : 0];
    const number = narrow ? p : p*2 - (right ? 0 : 1);
    return <>
      {p < start ? reflection(right) : part && part.lines.length > 0 && <article className="diary">
        {(() => {
          const clock = part.lines.flatMap((l: Turn) => l.at ? [new Date(l.at).toTimeString().slice(0,5)] : []);
          const facing = spread?.[right ? 0 : 1];
          // A day opens once. The facing page carries the rule and says it is a
          // continuation, so the first lines on both sides still sit level.
          const opens = narrow || !right || !facing?.lines.length;
          return <div className={'day-head' + (opens ? '' : ' cont')}>
            {opens ? <>
              <h2>{part.day}</h2>
              {clock.length > 1 ? <span>{clock[0]} – {clock.at(-1)}</span> : clock[0] ? <span>{clock[0]}</span> : null}
            </> : null}
          </div>;
        })()}
        {part.lines.map((line: Turn, i) => <section key={i}>
          <header><b>{line.role === 'user' ? zh ? '你' : 'You' : names.get(line.personId!) ?? line.personId}</b>
            <span>{room(line.where)}　{line.at ? new Date(line.at).toTimeString().slice(0,5) : ''}</span>
          </header>
          <p>{line.content}</p>
        </section>)}
      </article>}
      <small className="folio-number">{number}</small>
    </>;
  }

  const sheet = (p: number, right: boolean) => <div key={p + ':' + right}
    className={'folio-sheet ' + (right ? 'recto' : 'verso') + (p === first ? ' outside' : p === 0 && !right ? ' endpaper' : ' inside') + (p === first && face === 'back' ? ' flipped' : '')}>
    {leaf(p, right)}
  </div>;
  const mobileRight = (p: number) => p <= 0 || empty || p%2 === 0;
  const forward = from !== null && page > from;
  const depth = Math.min(13, 5 + Math.ceil(Math.sqrt(spreads.length)*1.8));
  const noteName = t.memoTitle;
  const prev = page === 1 ? about : page === 0 ? cover
    : page === noteStart ? (empty ? titleLeaf : memSpreads.length ? (zh ? '记忆' : 'Memory') : journal)
      : page === memStart ? journal
        : zh ? '上一页' : 'Previous';
  const next = page < 0 ? open : page === 0 ? (empty ? titleLeaf : talk)
    : page === start-1 ? (empty ? (zh ? '本册至此' : 'End of the volume') : journal)
      : page === memStart - 1 ? (zh ? '记忆' : 'Memory')
        : page === noteStart - 1 ? noteName
          : zh ? '下一页' : 'Next';
  // Freeze only what can be printed. No session identifiers, model context,
  // or links back into the owner's private journal enter this edition.
  function shareSheets(): Choice[] {
    const p = profile!;
    const guide = GUIDES[id];

    const out: Choice[] = [
      {kind:'cover',title:cover,rows:[],current:page===first&&face==='front'},
      {kind:'bio',title:about,current:page===0,rows:[
        {label:p.born+' – '+p.died+'   ·   '+(COUNTRY[COUNTRY_OF[id]??p.country]?.[lang]??p.country),
          text:(zh?guide?.whoZh:guide?.whoEn)?.replaceAll('*','')||name},
        ...p.works.map(w=>({label:String(w.year),text:zh?'《'+w.titleZh+'》':w.titleEn})),
      ]},
    ];
    if (empty) out.push({kind:'entry',title:titleLeaf,current:page===1,
      rows:[{text:name+' · '+p.born+'–'+p.died+'   ·   '+
        (COUNTRY[COUNTRY_OF[id]??p.country]?.[lang]??p.country)},
        {text:zh?'第一版':'First edition'}]});
    else for (const right of [false,true]) {
      const rows=[];
      const text=right?sketch?.you:sketch?.him;
      if (text) rows.push({label:right?sketch?.youTitle:sketch?.himTitle,text});
      const line=turns.findLast(l=>l.speaker===(right?(zh?'你':'you'):name));
      if (line) rows.push({speaker:right?'me':id,text:sketch?.quotes?.[right?1:0]||
        line.text.slice(0,125)+(line.text.length>125?'…':'')});
      if (!right && sketch?.others) rows.push({label:sketch.othersTitle||t.othersLabel,text:sketch.others});
      const label=right?t.impressionOfYou:t.impressionOfHim;
      if (rows.length) out.push({kind:'entry',title:her?label.replace('他','她').replace(' he ',' she '):label,
        current:page===(narrow&&right?2:1),rows});
    }
    const onPage=(firstPage:number,i:number)=>page===firstPage+(narrow?i:Math.floor(i/2));
    spreads.flat().forEach((leaf,i)=>{
      if (leaf.lines.length) out.push({kind:'talk',title:leaf.day,current:onPage(start,i),
        rows:leaf.lines.map(l=>({speaker:l.role==='user'?'me':l.personId,text:l.content}))});
    });
    memPages.forEach((m,i)=>out.push({kind:'entry',title:m.title,current:onPage(memStart,i),
      rows:m.items.map(it=>({label:it.head,text:it.text}))}));
    notes.forEach((m,i)=>out.push({kind:'talk',title:noteName,current:onPage(noteStart,i),
      rows:[{speaker:id,text:m.text}]}));
    out.push({kind:'entry',title:zh?'本册至此':'End of the volume',current:page===last,
      rows:[{text:zh?'选目 '+p.works.length+' 种，'+rounds.length+' 次谈话。':
        p.works.length+' works, '+rounds.length+' conversations.'}]});
    out.push({kind:'back',title:zh?'封底':'Back cover',rows:[],current:page===first&&face==='back'});
    const titles=[...new Set(out.slice(1,-1).map(sheet=>sheet.title))];
    out.splice(1,0,{kind:'index',title:zh?'目录':'Contents',rows:titles.map(text=>({text}))});
    return out;
  }
  const binding = page === first || from === first;
  return <>
  {/* The way out of the volume sits at the top of the page like the name does on
      every other one; in the footer it read as another page turn. */}
  <nav className="volume-reading-nav" aria-label={zh ? "人物册导航" : "Album navigation"}>
    <Link to="/" className="volume-back">{t.backHall}</Link>
    {hasPortraitPerspectives(id) && <Link className="volume-reading-link" to={`/people/${id}/perspectives`}>
      {zh ? "读原始资料 ↗" : "Read the sources ↗"}
    </Link>}
  </nav>
  <main className="volume" data-id={id} data-closed={page === first} data-binding={binding} data-face={face}
    style={{ ...jacketStyle(id), '--depth': depth+'px' } as React.CSSProperties}>
    <div className="folio" ref={holder} tabIndex={-1} role="group" aria-label={name}
      onTouchStart={e => {
        const touch = e.touches[0];
        finger.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { finger.current = null; }}
      onTouchEnd={e => {
        if (!finger.current) return;
        const touch = e.changedTouches[0];
        const dx = finger.current.x - touch.clientX;
        const dy = finger.current.y - touch.clientY;
        finger.current = null;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 2)) turn(page + Math.sign(dx));
      }}>
      {narrow ? sheet(page, mobileRight(page)) : <>
        {!binding && sheet(forward ? from! : page, false)}
        {sheet(from !== null && !forward ? from : page, true)}
      </>}
      {from !== null && <div className={'turning ' + (forward ? 'forward' : 'backward')} inert
        onAnimationEnd={e => { if (e.target === e.currentTarget) setFrom(null); }}>
        <div>{sheet(from, narrow ? mobileRight(from) : forward)}</div>
        {!narrow && <div>{sheet(page, !forward)}</div>}
      </div>}
    </div>
    <nav className="folio-nav" aria-label={talk}>
        {page > first && <button onClick={() => turn(page-1)}>← {prev}</button>}
        {page === first && <Link to={'/one/' + id}>{enter}</Link>}
        {page === first && <button type="button" onClick={() => { play('paper'); setFace(face === 'back' ? 'front' : 'back'); }}>
          {face === 'back' ? (zh ? '翻回封面' : 'Turn to the front') : (zh ? '翻到背面' : 'Turn it over')}
        </button>}
        {page === 0 && <Link to="/table">{t.upToTable}</Link>}
        {memSpreads.length > 0 && <button type="button" onClick={() => turn(memStart)}>
          {zh ? '记忆' : 'Memory'} · {memPages.length}
        </button>}
        {memos.length > 0 && <button type="button" onClick={() => turn(noteStart)}>
          {t.memoTitle} · {memos.length}
        </button>}
        {page > 0 && !empty &&
          <label className="leaf-index">
            <span aria-live="polite">{page === last ? (zh ? '本册至此' : 'End') : day ?? paired} ﹀</span>
            <select value={
              // A section page has no spread index; without this the browser
              // falls back to the first option and the label lies about where
              // the reader is.
              page === last ? last
                : inNotes(page) ? noteStart
                  : inMemory(page) ? memStart
                    : page === 1 ? 1
                      : page === 0 ? 0
                        : page === first ? first
                          : start + index(page) * (narrow ? 2 : 1)
            } aria-label={zh ? '翻到' : 'Go to'} onChange={e => turn(Number(e.target.value))}>
              <option value={first}>{cover}</option>
              <option value="0">{about}</option>
              <option value="1">{empty ? titleLeaf : paired}</option>
              {spreads.map(([part], i) => <option key={i} value={start+i*(narrow ? 2 : 1)}>
                {part.day} · {i+1}
              </option>)}
              {memSpreads.length > 0 && <option value={memStart}>{zh ? '记忆' : 'Memory'} · {memPages.length}</option>}
              {noteSpreads.length > 0 && <option value={noteStart}>{t.memoTitle} · {notes.length}</option>}
              <option value={last}>{zh ? '本册至此' : 'End of the volume'}</option>
            </select>
          </label>}
        <ShareButton book id={id} people={people} sheets={shareSheets}/>
        {page < last
          ? <button onClick={() => (page === first ? lift() : turn(page+1))}>{next} →</button>
          : <button onClick={() => turn(first)}>{zh ? '合上' : 'Close'}</button>}
    </nav>
    {saveFailed && <p role="alert">{zh ? '浏览器未能保存最新的谈话，刷新后可能会丢失。' : 'The browser could not save your latest conversation. Reloading may lose it.'}</p>}
  </main>
  </>;
}
