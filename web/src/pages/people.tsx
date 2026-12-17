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
import { folioOpenings } from '../lib/folio-layout';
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
  const [leafKey,setLeafKey]=useState('cover');
  const [coverFailed,setCoverFailed]=useState(false);
  // A closed book has two faces. The board carries the plate with nothing
  // printed on it, so you can turn the volume over before opening it.
  const [face, setFace] = useState<'front' | 'back'>('front');
  const [from, setFrom] = useState<number | null>(null);
  const [opened, setOpened] = useState(false);
  const [narrow, setNarrow] = useState(() => matchMedia('(max-width: 740px)').matches);
  const finger = useRef<{ x: number; y: number } | null>(null);
  const holder = useRef<HTMLDivElement>(null);
  const contents = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const outside = (e:PointerEvent) => {
      const panel=contents.current;
      if (panel?.open && e.target instanceof Node && !panel.contains(e.target)) panel.open=false;
    };
    document.addEventListener('pointerdown',outside);
    return ()=>document.removeEventListener('pointerdown',outside);
  },[]);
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
      // The leaf key, not the spread number, survives a viewport change.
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
  const notes = useMemo(() => memos.filter(m=>m.text.trim()).sort((a,b)=>a.at-b.at),[memos]);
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

    const own = memory.entries.map(e => e.content).filter(s=>s.trim());
    chunk(own, 4).forEach((group, i) => out.push({
      id: 'kept', title: (zh ? (her?'她记得的':'他记得的') : (her?'What she keeps':'What he keeps')) + (i ? (zh ? '（续）' : ' (cont.)') : ''),
      items: group.map(text => ({ text })),
    }));

    // The same line can be overheard in two sittings; it is one thing, not two.
    const seen = new Set<string>();
    const heard = memory.heard.filter(e => {
      if (!e.content.trim()) return false;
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
    ].filter(x=>x.text.trim());
    chunk(views, 3).forEach((group, i) => out.push({
      id: 'view', title: (zh ? (her?'她怎么看人':'他怎么看人') : (her?'How she reads them':'How he reads them')) + (i ? (zh ? '（续）' : ' (cont.)') : ''),
      items: group.map(v => ({ head: v.head, text: v.text })),
    }));
    return out;
  }, [memory, zh, her]);
  const impressionLeaves=([false,true] as const).filter(right=>
    !!(right?sketch?.you:sketch?.him)?.trim()
    || turns.some(t=>t.speaker===(right?(zh?'你':'you'):name)&&t.text.trim())
    || (!right && !!sketch?.others?.trim()));
  type BookLeaf =
    | {key:string;kind:'impression';right:boolean}
    | {key:string;kind:'journal';part:ReturnType<typeof journalPages>[number][number]}
    | {key:string;kind:'memory';memory:MemPage;first:boolean}
    | {key:string;kind:'note';memo:Memo;first:boolean}
    | {key:'end';kind:'end'};
  const leaves:BookLeaf[]=[
    ...impressionLeaves.map(right=>({key:right?'impression-you':'impression-author',kind:'impression' as const,right})),
    ...spreads.flat().flatMap((part,i)=>part.lines.some(l=>l.content.trim())
      ? [{key:'journal-'+i,kind:'journal' as const,part}] : []),
    ...memPages.map((memory,i)=>({key:'memory-'+i,kind:'memory' as const,memory,first:i===0})),
    ...notes.map((memo,i)=>({key:'note-'+i,kind:'note' as const,memo,first:i===0})),
    {key:'end',kind:'end'},
  ];
  const openings=folioOpenings(leaves,narrow);
  const bodyIndex=openings.findIndex(opening=>opening.some(leaf=>leaf.key===leafKey));
  const page=leafKey==='cover'?-1:leafKey==='bio'||bodyIndex<0?0:bodyIndex+1;
  const first=-1, last=openings.length;
  const activeLeaves=openings[page-1]??[];
  const activeKeys=new Set(activeLeaves.map(l=>l.key));
  const pairAt=(p:number)=>p===0||openings[p-1]?.length===2;
  function turn(to: number) {
    if (to < first || to > last || to === page || from !== null) return;
    play('paper');
    if (to > 0) setOpened(true);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches &&
        (narrow || pairAt(page)&&pairAt(to))) setFrom(page);
    setFace(to === first && page !== first && page !== last ? 'back' : 'front');
    setLeafKey(to===first?'cover':to===0?'bio':openings[to-1][0].key);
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
      if (contents.current?.open || document.querySelector('dialog[open]') || (e.target instanceof HTMLElement && (e.target.isContentEditable || e.target.closest('input,textarea,select'))) || e.altKey || e.metaKey || e.ctrlKey) return;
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
  const memoTitle=t.memoTitle;
  const memoryTitle=zh?'记忆':'Memory';
  const endTitle=zh?'本册至此':'End of the volume';
  const sectionName=(l:BookLeaf) => l.kind==='impression'?paired:l.kind==='journal'?journal+' · '+l.part.day:
    l.kind==='memory'?memoryTitle:l.kind==='note'?memoTitle:endTitle;
  const openingName=(p:number)=>p===first?cover:p===0?about:[...new Set(openings[p-1]?.map(sectionName))].join(' · ');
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
    if (p === first) return right && <>
      <div className={'cover-flip' + (face === 'back' ? ' turned' : '')}>
        <div className="cover-face front">
          {/* A finished cover already carries its name, so nothing is set over
              it; the plate goes on as the file is. */}
          {coverOf(profile!.id) && !coverFailed
            ? <img className="finished-cover" src={coverOf(profile!.id)} alt={name} draggable={false} onError={()=>setCoverFailed(true)}/>
            : <Jacket person={profile!}/>}
          <button type="button" className="open-volume" onClick={lift} aria-label={open + ' · ' + about}/>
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
    const opening=openings[p-1];
    const item=opening?.[narrow?0:right?1:0];
    if(!item) return null;
    const number=leaves.indexOf(item)+1;
    if (item.kind==='end') {
      const country=COUNTRY[COUNTRY_OF[profile!.id]??profile!.country]?.[lang]??profile!.country;
      return <article className="colophon">
        <p className="eyebrow">{endTitle}</p>
        <h2>{name}</h2>
        <p className="colophon-line">{profile!.born}–{profile!.died} · {country}</p>
        <Link className="colophon-enter" to={'/one/' + profile!.id}>{enter}</Link>
        <i className="colophon-mark">Rooms</i>
      </article>;
    }
    if(item.kind==='impression') return reflection(item.right);
    return <>
      {item.kind==='memory' && <article className="diary memory">
        {item.first && <div className="day-head"><h2>{memoryTitle}</h2><span>{memPages.length}</span></div>}
        <h3 className="mem-title">{item.memory.title}</h3>
        {item.memory.items.map((it,k)=><section key={k} className="mem-line">
          {it.head&&<b>{it.head}</b>}<p>{it.text}</p>
        </section>)}
      </article>}
      {item.kind==='note' && <article className="diary notes">
        {item.first && <div className="day-head"><h2>{memoTitle}</h2><span>{notes.length}</span></div>}
        <section className="note">
          <header><b>{noteWhere(item.memo)}</b><span>{new Intl.DateTimeFormat(zh?'zh-CN':'en-GB',{month:'short',day:'numeric'}).format(item.memo.at)}</span></header>
          <p>{item.memo.text}</p>
          <button type="button" className="note-drop" onClick={()=>dropMemo(item.memo.personId,item.memo.text)}>{t.memoRemove}</button>
        </section>
      </article>}
      {item.kind==='journal' && <article className="diary">
        <div className="day-head">
          <h2>{item.part.day}</h2>
          {item.part.lines[0]?.at && <span>{new Date(item.part.lines[0].at).toTimeString().slice(0,5)}</span>}
        </div>
        {item.part.lines.filter(l=>l.content.trim()).map((line,i)=><section key={i}>
          <header><b>{line.role==='user'?(zh?'你':'You'):names.get(line.personId!)??line.personId}</b>
            <span>{room(line.where)}　{line.at?new Date(line.at).toTimeString().slice(0,5):''}</span></header>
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
  const mobileRight = (p:number) => p<=0;
  const forward = from !== null && page > from;
  const depth = Math.min(13, 5 + Math.ceil(Math.sqrt(spreads.length)*1.8));
  const prev=page>first?openingName(page-1):cover;
  const next=page===first?open:page<last?openingName(page+1):endTitle;
  const openAt=(key:string)=> {
    const i=openings.findIndex(opening=>opening.some(x=>x.key===key));
    if (i>=0) turn(i+1);
  };
  const section=openingName(page);
  const directions=[{page:first,label:cover},{page:0,label:about},
    ...openings.map((_,i)=>({page:i+1,label:openingName(i+1)}))];
  function chooseSection(to:number) {
    if (from!==null) return;
    if(contents.current) contents.current.open=false;
    if (to===page) contents.current?.querySelector('summary')?.focus();
    else turn(to);
  }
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
    for(const item of leaves) {
      const current=activeKeys.has(item.key);
      if(item.kind==='impression') {
        const right=item.right;
        const rows=[];
        const text=right?sketch?.you:sketch?.him;
        if (text?.trim()) rows.push({label:right?sketch?.youTitle:sketch?.himTitle,text});
        const line=turns.findLast(l=>l.speaker===(right?(zh?'你':'you'):name)&&l.text.trim());
        if (line) rows.push({speaker:right?'me':id,text:sketch?.quotes?.[right?1:0]||
          line.text.slice(0,125)+(line.text.length>125?'…':'')});
        if (!right && sketch?.others?.trim()) rows.push({label:sketch.othersTitle||t.othersLabel,text:sketch.others});
        const label=right?t.impressionOfYou:t.impressionOfHim;
        if(rows.length) out.push({kind:'entry',title:her?label.replace('他','她').replace(' he ',' she '):label,current,rows});
      }
      if(item.kind==='journal') out.push({kind:'talk',title:item.part.day,current,
        rows:item.part.lines.filter(l=>l.content.trim()).map(l=>({speaker:l.role==='user'?'me':l.personId,text:l.content}))});
      if(item.kind==='memory') out.push({kind:'entry',title:item.memory.title,current,
        rows:item.memory.items.map(it=>({label:it.head,text:it.text}))});
      if(item.kind==='note') out.push({kind:'talk',title:memoTitle,current,rows:[{speaker:id,text:item.memo.text}]});
    }
    out.push({kind:'entry',title:zh?'本册至此':'End of the volume',current:activeKeys.has('end'),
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
    data-single={!narrow && page>0 && activeLeaves.length===1}
    style={{ ...jacketStyle(id), '--depth': depth+'px' } as React.CSSProperties}>
    <header className="volume-guide">
      {page===first
        ? <>
          <h1 className="volume-sr">{name}</h1>
          <button type="button" className="volume-open" onClick={lift} aria-disabled={from!==null}>
            {zh?'翻开书':'Open the book'} <span aria-hidden="true">→</span>
          </button>
        </>
        : <h1 className="volume-section"><span className="volume-sr">{name} · </span>{section}</h1>}
      <div className="volume-guide-actions">
        <details className="volume-contents" ref={contents} onKeyDown={e=>{
          if (e.key==='Escape' && contents.current?.open) {
            e.preventDefault();
            e.stopPropagation();
            contents.current.open=false;
            contents.current.querySelector('summary')?.focus();
          }
        }}>
          <summary>{zh?'目录':'Contents'} <span className="volume-contents-mark" aria-hidden="true">⌄</span>
            <span className="volume-sr"> · {zh?'当前':'Currently'} {section}</span></summary>
          <div className="volume-contents-panel">
            <p>{zh?'翻到哪一节':'Go to a section'}</p>
            <ul>{directions.map(item=><li key={item.page}>
              <button type="button" aria-current={item.page===page?'page':undefined}
                onClick={()=>chooseSection(item.page)}>{item.label}</button>
            </li>)}</ul>
          </div>
        </details>
        <ShareButton book id={id} people={people} sheets={shareSheets} label={zh?'分享与导出':'Share & export'}/>
      </div>
    </header>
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
      {narrow ? sheet(page,mobileRight(page)) : <>
        {!binding && sheet(forward ? from! : page,false)}
        {(binding || pairAt(page)) && sheet(from !== null && !forward ? from : page,true)}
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
        {memPages.length > 0 && <button type="button" onClick={()=>openAt('memory-0')}>{memoryTitle} · {memPages.length}</button>}
        {notes.length > 0 && <button type="button" onClick={()=>openAt('note-0')}>{memoTitle} · {notes.length}</button>}
        {page >= 0 && (page < last
          ? <button onClick={() => turn(page+1)}>{next} →</button>
          : <button onClick={() => turn(first)}>{zh ? '合上' : 'Close'}</button>)}
    </nav>
    {saveFailed && <p role="alert">{zh ? '浏览器未能保存最新的谈话，刷新后可能会丢失。' : 'The browser could not save your latest conversation. Reloading may lose it.'}</p>}
  </main>
  </>;
}
