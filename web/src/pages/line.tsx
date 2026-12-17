import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { usePeople } from '../lib/hooks';
import { fullConversation } from '../lib/record';
import { useSession } from '../lib/session';
import type { Person } from '../lib/api';
import { editionHref, parseEdition, printableSheets, type Edition, type Sheet } from '../lib/lines';
import { renderProof, saveProof, typeset, type PrintRun } from '../share/print';
import { jacketStyle } from './Jacket';
import './line.css';

export function LinePage() {
  const { t,lang } = useLang();
  const { search,hash } = useLocation();
  const edition = useMemo(()=>parseEdition(search,hash),[search,hash]);
  const { data:people,error } = usePeople();
  const person = people?.find(p=>p.id===edition?.id);
  const bare = new URLSearchParams(search).has('card');
  if (!edition || error || (people && !person)) return <main className="page line-page">
    <p>{t.lineMissing}</p><Link to="/">{t.backHall}</Link>
  </main>;
  if (!people || !person) return <main className="line-page">{t.loading}</main>;
  return <main className={'line-page'+(bare?' line-page--card':'')} style={jacketStyle(person.id)}>
    <Reader key={hash+search} data={edition} person={person} people={people} bare={bare}
      canReselect={edition.pages.length>1 || edition.pages[0].rows.length>1}/>
    {!bare && <nav className="print-exits">
      <Link to={'/people/'+person.id}>{lang==='zh'?'翻开人物册':'Open the book'} ↗</Link>
      <Link to={'/one/'+person.id}>{t.lineTalk}</Link>
      <Link to="/">{t.backHall}</Link>
    </nav>}
  </main>;
}

export function Reader({ data, person, people, bare=false, downloadsOnly=false, canReselect=false }: {
  data: Edition; person: Person; people: Person[]; bare?: boolean; downloadsOnly?: boolean; canReselect?: boolean;
}) {
  const { lang,t } = useLang();
  const zh = lang==='zh';
  const [style,setStyle] = useState(data.style);
  const [cut,setCut] = useState('');
  const [editing,setEditing] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  useEffect(()=>{
    if (editing) field.current?.scrollIntoView({block:'center'});
  },[editing]);
  const [page,setPage] = useState(0);
  const retainPage = useRef(0);
  const [message,setMessage] = useState('');
  const [saving,setSaving] = useState(false);
  const [failed,setFailed] = useState(false);
  const [run,setRun] = useState<PrintRun>();
  const canvas = useRef<HTMLCanvasElement>(null);
  const first = data.pages[0];
  const original = data.pages.length===1 && first?.rows.length===1 ? first.rows[0].text : '';
  const edition = useMemo(()=>({
    ...data,style,pages:printableSheets(cut?[{...first,rows:[{...first.rows[0],text:cut}]}]:data.pages),
  }),[data,style,cut,first]);
  const href = useMemo(()=>editionHref(edition),[edition]);
  // The downloaded sheet travels; a URL on this machine does not.
  const localOrigin = import.meta.env.DEV || location.protocol !== 'https:' ||
    /^(?:localhost|127(?:\.\d+){0,3}|\[::1\])$|\.(?:localhost|local)$/i.test(location.hostname);
  const canCopy = !downloadsOnly && !localOrigin && Boolean(href);

  useEffect(()=>{
    let live=true;
    setFailed(false); setRun(undefined); setPage(0); setMessage('');
    typeset(edition,person,people,zh).then(result=>{
      if (!live) return;
      setPage(Math.min(retainPage.current,result.proofs.length-1));
      retainPage.current=0;
      setRun(result);
    })
      .catch(()=>{ if(live) setFailed(true); });
    return ()=>{live=false;};
  },[edition,people,person,zh]);
  useEffect(()=>{
    if (run && canvas.current) renderProof(canvas.current,run,page);
  },[page,run]);
  useEffect(()=>{
    if (!message) return;
    const timer=setTimeout(()=>setMessage(''),2600);
    return ()=>clearTimeout(timer);
  },[message]);

  async function save(all:boolean) {
    if (!run) return;
    setSaving(true);
    try { await saveProof(run,page,'Rooms-'+person.id+(all?'':'-'+(page+1)),all); }
    catch { setMessage(zh?'保存失败，请重试':'Could not save. Try again.'); }
    finally { setSaving(false); }
  }
  const [manual,setManual] = useState('');
  async function copy() {
    if (!canCopy || !href) return;
    const url = new URL(href,location.origin).href;
    try { await navigator.clipboard.writeText(url); setMessage(t.lineCopied); }
    catch { setManual(url); }
  }
  const count=run?.proofs.length??0;
  const board = !!first && ['cover','back'].includes(first.kind) && data.pages.length===1;
  return <section className="print-reader" aria-label={zh?'书页预览':'Book preview'}>
    {!bare && <div className="print-header">
      <div className="print-intro">
        <p className="print-kicker">{zh?'分享与导出':'Share & export'}</p>
        <h2>{zh?'预览要带走的书页':'Preview the pages to keep'}</h2>
        <p>{zh?'PNG 保存当前页，PDF 将所选书页按顺序放在一起。':'PNG saves this page. PDF keeps all selected pages together in order.'}</p>
      </div>
      <div className="print-actions">
        <button className={count>1?'print-primary':undefined} disabled={!run||saving||editing} onClick={()=>save(true)}>
          {saving?'…':zh?(count>1?'保存整册（PDF）':'保存书页（PDF）'):(count>1?'Save booklet (PDF)':'Save page (PDF)')}
        </button>
        <button className={count>1?undefined:'print-primary'} disabled={!run||saving||editing} onClick={()=>save(false)}>
          {zh?'保存当前页（PNG）':'Save current page (PNG)'}</button>
        {original && <button onClick={()=>{setEditing(!editing);}}>{editing?(zh?'取消':'Cancel'):(zh?'摘选文字':'Excerpt')}</button>}
        {canReselect && <ShareButton id={person.id} people={people} label={zh?'从中摘选':'Select passages'}
          sheets={()=>data.pages} sample={data.sample} downloadsOnly={downloadsOnly}/>}
        {!board && run && !run.proofs[page]?.board && <button onClick={()=>{retainPage.current=page;setStyle((style+1)%3);}}>{zh?'换个排版':'Restyle'}</button>}
        {canCopy && <button className="print-copy" disabled={!run||editing} onClick={copy}>{message===t.lineCopied?t.lineCopied:count>1?(zh?'复制整份链接':'Copy full link'):t.lineCopy}</button>}
      </div>
    </div>}
    {count>1 && <nav className="print-pager" aria-label={zh?'整册翻页':'Booklet pages'}>
      <button disabled={!page} onClick={()=>setPage(page-1)}>← {zh?'上一页':'Previous'}</button>
      <select value={page} aria-label={zh?'目录':'Contents'} onChange={e=>setPage(Number(e.target.value))}>
        {run!.proofs.map((p,i)=><option key={i} value={i}>{i+1} / {count}　{p.title}</option>)}
      </select>
      <button disabled={page+1===count} onClick={()=>setPage(page+1)}>{zh?'下一页':'Next'} →</button>
    </nav>}
    {failed
      ? <p role="alert">{zh?'这份预览没有可排印的书页，或暂时无法排印。':'There are no printable pages in this preview, or they could not be rendered.'}</p>
      : !run ? <p className="print-loading" role="status">{zh?'正在排印书页…':'Preparing the pages…'}</p>
        : <div className={'print-proof '+(run.bookmark?'print-pair':'print-leaf')}>
          <canvas ref={canvas} width="1500" height="2100" role="img" aria-label={run.proofs[page]?.alt}/>
          {run.proofs[page]?.chapters?.map(ch=>ch.target>=0 &&
            <button key={ch.y} className="print-jump" aria-label={ch.title} onClick={()=>setPage(ch.target)}
              style={{top:(ch.y-35)/7+'%'}} />)}
        </div>}
    {!bare && <>
      {editing && <div className="print-trim">
        <label>{zh?'划选要留下的文字':'Select the passage to keep'}
          <textarea ref={field} readOnly value={original} rows={4}/>
        </label>
        <button onClick={()=>{ setCut('');setEditing(false); }}>{zh?'恢复全文':'Full text'}</button>
        <button onClick={()=>{
          const el=field.current!;
          const selected=el.value.slice(el.selectionStart,el.selectionEnd).trim();
          if (!selected) {setMessage(zh?'请先划选一段文字。':'Select a passage first.');return;}
          setCut(selected);setEditing(false);
          canvas.current?.scrollIntoView({block:'center'});
        }}>{zh?'只印选段':'Print selection'}</button>
      </div>}
      {canCopy && manual && manual.endsWith(href??'!') && <input className="print-url" readOnly aria-label={t.lineCopy}
        value={manual} onFocus={e=>e.target.select()} />}
      {!canCopy && <small>{localOrigin || downloadsOnly
        ? (zh ? '当前地址不能生成对外分享链接。保存书页后，把文件发给对方。' : 'A public link isn’t available here. To share, send the saved page.')
        : (zh ? '篇幅较长，请下载文件分享。' : 'For this length, share the downloaded file.')}</small>}
      <span role="status">{message!==t.lineCopied && message}</span>
    </>}
  </section>;
}

export function ShareConversation({people,id}:{people:Person[]|null;id?:string}) {
  const {session}=useSession();
  const {lang}=useLang();
  const author=id || session.turns.find(m=>m.personId)?.personId;
  if (!author || !session.turns.some(m=>m.kind!=='placeholder' && m.content.trim())) return null;
  return <ShareButton id={author} people={people} sheets={()=>[{
    kind:'talk',title:lang==='zh'?'这场谈话':'This conversation',
    rows:fullConversation(session.turns,session.journal,session.threadStart)
      .filter(m=>m.kind!=='placeholder' && m.content.trim())
      .map(m=>({speaker:m.role==='user'?'me':m.personId,text:m.content})),
  }]}/>;
}

// Prepare the snapshot only on demand. Selection state never enters the link.
export type Choice = Sheet & { current?: boolean };
export function ShareButton({ id, sheets, people, book=false, label, sample, downloadsOnly }: {
  id:string; sheets:()=>Choice[]; people:Person[]|null; book?:boolean; label?:string; sample?:true; downloadsOnly?:boolean;
}) {
  const { lang } = useLang();
  const [source,setSource] = useState<Choice[]>();
  if (!people?.some(p=>p.id===id)) return null;
  return <>
    <button type="button" className="share-open" onClick={()=>setSource(sheets())}>
      {label??(lang==='zh'?'分享':'Share')}
    </button>
    {source && createPortal(<Picker source={source} id={id} people={people} book={book} sample={sample} downloadsOnly={downloadsOnly}
      close={()=>setSource(undefined)}/>,document.body)}
  </>;
}

function Picker({ source,id,people,book,close,sample,downloadsOnly }: {
  source:Choice[]; id:string; people:Person[]; book:boolean; close:()=>void; sample?:true; downloadsOnly?:boolean;
}) {
  const { lang }=useLang();
  const zh=lang==='zh';
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{ const d=ref.current!; d.showModal(); return ()=>d.close(); },[]);
  const [chosen,setChosen]=useState(()=>source.map(p=>p.rows.map(()=>!book&&!!p.current)));
  const [boards,setBoards]=useState(()=>source.map(p=>!book&&!!p.current));
  const [preview,setPreview]=useState(!book && source.length===1 && !!source[0].current);
  const picked:Sheet[]=printableSheets(source.flatMap(({kind,title,rows},i)=>{
    const selected=rows.filter((_,j)=>chosen[i][j]);
    return (rows.length?selected.length:boards[i])?[{kind,title,rows:selected}]:[];
  }));
  const sections = new Set(picked.filter(p=>!['cover','back','index'].includes(p.kind)).map(p=>p.title));
  const pages = sections.size ? picked.flatMap(p=>{
    if (p.kind!=='index') return [p];
    const rows=p.rows.filter(r=>sections.has(r.text));
    return rows.length?[{...p,rows}]:[];
  }) : picked;
  const contributor=pages.flatMap(p=>p.rows).find(r=>r.speaker && r.speaker!=='me')?.speaker;
  const editionId=(!book || pages.every(p=>p.kind==='talk'))
    ? people.find(p=>p.id===contributor)?.id??id:id;
  const person=people.find(p=>p.id===editionId)!;
  const selectedCount=pages.reduce((n,p)=>n+Math.max(1,p.rows.length),0);
  const hasMe=pages.some(p=>p.rows.some(r=>r.speaker==='me'));
  function select(mode:'all'|'none'|'here') {
    const on=(p:Choice)=>mode==='all'||(mode==='here'&&!!p.current);
    setChosen(source.map(p=>p.rows.map(()=>on(p))));
    setBoards(source.map(on));
  }
  return <dialog className={'print-dialog'+(book?' print-dialog--book':'')} ref={ref} aria-label={zh?'选择分享内容':'Choose what to share'}
    style={jacketStyle(editionId)} onCancel={close} onClick={e=>{if(e.target===ref.current)close();}}>
    <div>
      <header>
        {preview?<button onClick={()=>setPreview(false)}>← {zh?'重新选择':'Choose again'}</button>:
          <h2>{zh?'先选想带走的内容':'First, choose what to keep'}</h2>}
        <button aria-label={zh?'关闭':'Close'} onClick={close}>×</button>
      </header>
      {preview&&pages.length>0?<Reader data={{id:editionId,pages,style:0,sample}} people={people} person={person} downloadsOnly={downloadsOnly}/>:
        <>
          <nav className="print-options">
            {book && <button onClick={()=>select('here')}>{zh?'当前页':'Current page'}</button>}
            <button onClick={()=>select('all')}>{book?(zh?'整本书':'Whole book'):source.length>1?(zh?'全部页面':'All pages'):(zh?'整场谈话':'Full conversation')}</button>
            <button onClick={()=>select('none')}>{zh?'清空选择':'Clear selection'}</button>
          </nav>
          <p className="print-pick-note">{zh?'只会导出你勾选的书页和段落。预览不会发送给任何人。':'Only checked pages and passages are included. Previewing does not send anything.'}</p>
          <div className="print-list">
            {source.map((p,i)=>{
              const checked=p.rows.length?chosen[i].every(Boolean):boards[i];
              return <section key={i} className={p.current?'print-current':undefined}>
                <label>
                  <input type="checkbox" checked={checked} onChange={()=>{
                    setChosen(chosen.map((group,k)=>i===k?group.map(()=>!checked):group));
                    setBoards(boards.map((b,k)=>k===i?!checked:b));
                  }}/>
                  {p.title}{p.current&&book&&<small>{zh?'当前页':'Here'}</small>}
                </label>
                {p.rows.map((r,j)=>{
                  const who=people.find(x=>x.id===r.speaker);
                  const by=r.label || (r.speaker==='me'?(zh?'我':'Me'):who&&(zh?who.nameZh:who.nameEn));
                  return <label key={j}>
                    <input type="checkbox" checked={chosen[i][j]} onChange={()=>{
                      setChosen(chosen.map((group,k)=>k===i?group.map((v,n)=>n===j?!v:v):group));
                    }}/>
                    <span>{by && <b>{by}</b>}{r.text}</span>
                  </label>;
                })}
              </section>;
            })}
          </div>
          <footer>
            <small>{zh?'已选 '+selectedCount+' 项。':selectedCount+' selected. '}{hasMe?(zh?'已包含你说的话。':'Includes your own words. '):''}
              {zh?'确认后可以保存图片或整册。':'Review your selection before saving an image or booklet.'}</small>
            <button disabled={!pages.length} onClick={()=>{setPreview(true);ref.current?.scrollTo(0,0);}}>
              {zh?'预览':'Preview'} →
            </button>
          </footer>
        </>}
    </div>
  </dialog>;
}
