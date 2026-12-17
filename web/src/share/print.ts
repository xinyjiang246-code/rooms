import type { Person } from '../lib/api';
import { printableSheets, type Edition } from '../lib/lines';
import { coverOf } from '../lib/covers';
import { NATIVE } from '../lib/native';

type Context = CanvasRenderingContext2D;
type PlateImage = HTMLImageElement | HTMLCanvasElement;
const serif = '"EB Garamond","Noto Serif SC",serif';
const sans = '"Instrument Sans Variable","Noto Sans SC",sans-serif';
const script = '"Great Vibes"';
const brush = '"Ma Shan Zheng"';
const song = '"ZCOOL XiaoWei"';
const pen = '"Caveat","Noto Serif SC",serif';
const typewriter = '"Special Elite"';
const italic = '"Cormorant Garamond"';
const condensed = '"Barlow Condensed"';

// Position of the cut through the unlettered jacket, ink on the two stocks,
// name face, secondary face, and the rhythm of the title.
type Binding = [number, string, string, string, string, 'step'|'axis'|'spine'|'press'];
const bindings: Record<string, Binding> = {
  beauvoir: [.36,'#50172b','#80253d',song,script,'step'],
  zhangailing: [.39,'#481824','#902c3e',song,italic,'spine'],
  camus: [.42,'#fff6ca','#163785',sans,condensed,'press'],
  luxun: [.75,'#171713','#972e20',brush,typewriter,'press'],
  woolf: [.53,'#332441','#64507c',song,script,'axis'],
  kafka: [.78,'#241c16','#8b321d',serif,typewriter,'step'],
  kawabata: [.36,'#162d4c','#344f76',serif,italic,'spine'],
  arendt: [.68,'#122a38','#814235',sans,typewriter,'press'],
  austen: [.45,'#682530','#7a3040',song,script,'axis'],
  benjamin: [.49,'#fff0d6','#9a3722',song,italic,'axis'],
  borges: [.5,'#f1d199','#522942',song,italic,'axis'],
  calvino: [.54,'#104337','#1f6155',song,italic,'step'],
  dostoevsky: [.4,'#3e1b10','#873718',song,'"Old Standard TT"','axis'],
  foucault: [.68,'#d7e936','#285651',sans,condensed,'press'],
  hegel: [.5,'#f8dfaf','#782128',song,italic,'axis'],
  hemingway: [.43,'#053546','#15546a',sans,typewriter,'press'],
  husserl: [.36,'#173576','#264c83',serif,italic,'axis'],
  kant: [.56,'#f4dfa6','#2a4365',serif,italic,'axis'],
  marquez: [.5,'#ffe675','#27533b',song,script,'step'],
  mishima: [.58,'#241920','#a11e1a',serif,condensed,'spine'],
  nietzsche: [.4,'#211a18','#8d3118',brush,condensed,'press'],
  poe: [.5,'#e8dac5','#483651',song,italic,'axis'],
  sartre: [.56,'#231d1b','#843324',sans,typewriter,'step'],
  schopenhauer: [.25,'#352013','#66402c',brush,italic,'press'],
  sontag: [.52,'#211719','#9e2d1b',sans,condensed,'press'],
  tolstoy: [.57,'#373114','#555d29',brush,'"Old Standard TT"','step'],
  wilde: [.64,'#ffdf98','#20604a',song,script,'axis'],
};

function font(size: number, face: string) {
  const style = face === italic ? 'italic 500 ' : face === condensed ? '700 ' : '';
  return style + size + 'px ' + face;
}
function write(c: Context, value: string, x: number, y: number, size: number, face: string,
  color: string, align: CanvasTextAlign = 'left', width = 450) {
  c.fillStyle = color;
  c.font = font(size, face);
  c.textAlign = align;
  c.fillText(value,x,y,width);
}
function rule(c: Context, x: number, y: number, w: number, color: string, weight = .65) {
  c.fillStyle = color;
  c.fillRect(x,y,w,weight);
}
function crop(c: Context, img: PlateImage, x: number, y: number, w: number, h: number, focus: number) {
  const scale = Math.max(w / img.width,h / img.height);
  const sw = w / scale, sh = h / scale;
  c.drawImage(img,(img.width-sw)*focus,(img.height-sh)*.78,sw,sh,x,y,w,h);
}

// A short-repeat paper grain shared across impressions, including downloaded files.
let fibre: HTMLCanvasElement;
function grain(c: Context,x: number,y: number,w: number,h: number) {
  if (!fibre) {
    fibre = document.createElement('canvas');
    fibre.width = fibre.height = 390;
    const g = fibre.getContext('2d')!;
    const dots = g.createImageData(390,390);
    let n = 71;
    for (let i = 0; i < dots.data.length; i += 4) {
      n = Math.imul(n, 1664525) + 1013904223 | 0;
      dots.data[i] = dots.data[i+1] = dots.data[i+2] = n < 0 ? 0 : 255;
      dots.data[i+3] = (n >>> 27) * .59;
    }
    g.putImageData(dots,0,0);
  }
  c.save();
  c.scale(.46,.46);
  c.fillStyle = c.createPattern(fibre,'repeat')!;
  c.fillRect(x/.46,y/.46,w/.46,h/.46);
  c.restore();
}

function post(c: Context, img: PlateImage, focus: number, ink: string, x: number, y: number) {
  c.save();
  c.translate(x,y);
  c.rotate(-.087);
  c.shadowColor = '#38211050'; c.shadowBlur = 5; c.shadowOffsetY = 2;
  c.fillStyle = '#fffaf0';
  c.fillRect(-2,-2,77,56);
  c.shadowColor = 'transparent';
  c.beginPath();
  for (let i=0;i<=72;i+=6) for (const j of [-2,54]) { c.moveTo(i,j); c.arc(i,j,2.1,0,Math.PI*2); }
  for (let i=2;i<54;i+=6) for (const j of [-2,75]) { c.moveTo(j,i); c.arc(j,i,2.1,0,Math.PI*2); }
  c.fill();
  crop(c,img,3,3,67,46,focus);
  c.rotate(.26); c.globalAlpha = .65;
  c.strokeStyle = ink; c.lineWidth = .85;
  for (let i=0;i<4;i++) {
    const y = 24 + i*4;
    c.beginPath(); c.moveTo(-49,y); c.bezierCurveTo(-29,y-14,-15,y+14,10,y); c.stroke();
  }
  for (const r of [17,20]) {
    c.beginPath(); c.arc(31,30,r,0,Math.PI*2); c.stroke();
  }
  write(c,'R',31,36,18,serif,ink,'center');
  c.restore();
}

function thread(c: Context, ink: string, flip: number) {
  c.save();
  c.translate(101,20);
  c.scale(flip,1);
  c.shadowColor = '#43271166'; c.shadowBlur = 4; c.shadowOffsetY = 2;
  c.fillStyle = '#b39562'; c.beginPath(); c.arc(0,0,6.5,0,7); c.fill();
  c.fillStyle = '#392922'; c.beginPath(); c.arc(0,0,4.3,0,7); c.fill();
  for (const offset of [-1,1]) {
    c.beginPath();
    c.moveTo(offset,0);
    c.bezierCurveTo(-7+offset,-20,12,-34,offset*4,-47);
    c.bezierCurveTo(-29+offset*4,-75,-5,-106,24+offset*2,-69);
    c.bezierCurveTo(41+offset*2,-43,3,-43,1+offset,0);
    c.lineWidth = 1.75; c.strokeStyle = ink; c.stroke();
    c.setLineDash([1,2]); c.lineWidth = .7; c.strokeStyle = '#e9c992'; c.stroke(); c.setLineDash([]);
  }
  for (let y=-23;y<-14;y+=2) rule(c,-4,y,9,'#ae834b',1.8);
  c.restore();
}

function nameplate(c: Context, p: Person, img: PlateImage, b: Binding) {
  const [focus,letter,,face,roman,form] = b;
  const native = NATIVE[p.id];
  const name = native?.lang === 'ru' ? native.name : p.nameEn;
  const zh = native?.lang === 'ja' ? native.name.replace(' ','') : p.nameZh;
  const years = p.born+'   —   '+p.died;
  // Extend the blank top margin using a sliver of the same printed sky.
  c.drawImage(img,0,0,img.width,Math.round(img.height*.12),0,0,202,163);
  crop(c,img,0,160,202,384,focus);
  const size = roman === script ? 31 : roman === condensed ? 28 : roman === italic ? 21 : 16;
  if (form === 'spine') {
    [...zh].forEach((ch,i)=>write(c,ch,42,73+i*35,31,face,letter,'center'));
    write(c,name,182,66,17,roman,letter,'right',104);
    write(c,years,182,87,13,serif,letter,'right');
    rule(c,80,101,102,letter);
  } else if (form === 'press') {
    write(c,zh,16,81,41,face,letter,'left',170);
    rule(c,16,99,170,letter,1.7);
    write(c,name.toUpperCase(),16,133,size,roman,letter,'left',170);
    write(c,years,17,159,13,sans,letter);
  } else {
    const step = form === 'step';
    write(c,zh,step?18:101,77,35,face,letter,step?'left':'center',166);
    write(c,name,step?183:101,119,size,roman,letter,step?'right':'center',166);
    write(c,years,step?19:101,154,13,serif,letter,step?'left':'center');
    if (!step) { rule(c,18,150,29,letter); rule(c,155,150,29,letter); }
  }
}

const closing = /^[。，！？；：、”’）】》…,.!?;:]/u;
const words = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh', {granularity:'word'}) : null;
function wrap(c: Context, text: string, width: number, bookmark=false): string[] {
  const lines: string[] = [];
  let line = '';
  const add = (word: string) => {
    if (line && c.measureText(line+word).width > width && !closing.test(word)) {
      lines.push(line); line = '';
    }
    line += word;
  };
  // Short inscriptions can break on a breath, with Chinese words kept intact.
  const tokens = words && bookmark ? Array.from(words.segment(text), s=>s.segment)
    : text.match(/[\p{Script=Latin}\d’'-]+|./gsu) ?? [];
  for (const token of tokens) {
    if (token === '\n') { lines.push(line); line = ''; }
    else if (c.measureText(token).width > width) for (const ch of token) add(ch);
    else {
      if (bookmark && /[。，！？；：、]$/u.test(line) && !closing.test(token)
          && c.measureText(line).width >= width*.46) {
        lines.push(line); line='';
      }
      add(token);
    }
  }
  if (line || !lines.length || text.endsWith('\n')) lines.push(line);
  return lines;
}

const verticalHan = /^[\p{Script=Han}，。、？！：；「」『』“”《》…—]+$/u;
const verticalColumns = (text: string) => Math.ceil([...text].length / 13);
// The wider the set, the tighter the gutters: a long line keeps going down the
// strip in more columns rather than all at once turning into a whole page.
function verticalSize(text: string) {
  const cols = verticalColumns(text);
  const gap = Math.min(54, 150/cols);
  // Keep a visible gutter between columns; past nine columns it belongs on a page.
  const size = Math.min(cols === 1 ? 35 : cols === 2 ? 29 : 24, 296/Math.ceil([...text].length/cols), gap*0.85);
  // Short inscriptions hang in a slack diagonal; a fuller set stands straighter.
  return { cols, gap, size, sway: cols <= 5 ? 24 : cols === 6 ? 16 : 8 };
}
// A single spoken line travels on the bookmark as long as it can still be set
// legibly there: vertical columns for pure Chinese, shrunken lines otherwise.
function bookmarkFits(measure: Context, text: string) {
  if (text.includes('\n')) return false;
  if (verticalHan.test(text)) {
    const { cols, size } = verticalSize(text);
    return cols <= 9 && size >= 14;
  }
  for (let size=30; size>=14; size--) {
    measure.font = font(size,serif);
    if (wrap(measure,text,144,true).length*size*1.46<=315) return true;
  }
  return false;
}

// One strip holds a short inscription. A longer line goes on as another strip,
// broken where sentences (or, failing that, clauses) end; only a line too long
// for a small run of strips falls back to the printed page.
const MAX_STRIPS = 4;
function bookmarkChunks(measure: Context, text: string): string[] | null {
  if (bookmarkFits(measure, text)) return [text];
  const sentences = text.match(/[^。！？；!?;…\n]+(?:[。！？；!?;…\n]+[”’」』）)》]*\s*)?/gu) ?? [];
  const units: string[] = [];
  for (const sentence of sentences) {
    if (bookmarkFits(measure, sentence.trim())) { units.push(sentence); continue; }
    const clauses = sentence.match(/[^，、,：:—]+(?:[，、,：:—]+\s*)?/gu) ?? [];
    for (const clause of clauses) {
      if (!bookmarkFits(measure, clause.trim())) return null;
      units.push(clause);
    }
  }
  const chunks: string[] = [];
  let strip = '';
  for (const unit of units) {
    if (bookmarkFits(measure, (strip+unit).trim())) { strip += unit; continue; }
    if (strip.trim()) chunks.push(strip.trim());
    strip = unit;
  }
  if (strip.trim()) chunks.push(strip.trim());
  return chunks.length && chunks.length<=MAX_STRIPS ? chunks : null;
}

function bookmarkText(c: Context, text: string, ink: string, style: number) {
  const vertical = style !== 1 && verticalHan.test(text);
  if (vertical) {
    const chars = [...text];
    const { cols, gap, size, sway } = verticalSize(text);
    const punct: Record<string,string> = {'，':'︐','。':'︒','、':'︑','！':'︕','？':'︖','：':'︓','；':'︔','“':'﹁','”':'﹂','《':'︽','》':'︾','…':'︙','—':'︱'};
    for (let i=0;i<cols;i++) {
      const count = Math.ceil(chars.length/(cols-i));
      let cut = count;
      if (i+1<cols) {
        for (let n=count-2;n<=count+2;n++) if (closing.test(chars[n-1])) { cut = n; break; }
        if (closing.test(chars[cut])) cut++;
      }
      const col = chars.splice(0,cut);
      const x = 101 + ((cols-1)/2-i)*gap;
      const step = Math.min(size*1.16,316/col.length);
      const top = 220-col.length*step/2 + (style===2 ? 0 : (i-(cols-1)/2)*sway);
      col.forEach((ch,j)=>write(c,punct[ch]??ch,x,top+j*step+size,size,serif,ink,'center'));
    }
    return;
  }
  const face=style===1 && /^[\p{Script=Latin}\p{P}\s0-9]+$/u.test(text)?pen:serif;
  let size=face===pen?35:30, lines: string[];
  do {
    c.font = font(size,face);
    lines = wrap(c,text,144,true);
    if (lines.length*size*1.46 <= 315) break;
    size--;
  } while (size > 13);
  const top = 220-(lines.length-1)*size*.73;
  lines.forEach((l,i) => write(c,l,style===2?101:18+(i%3)*7,top+i*size*1.46,
    i===0 && style!==2?size*1.13:size,face,i%3===1 && style!==2?'#2d2520':ink,style===2?'center':'left',163));
}

type Chapter = { title:string; y:number; target:number };
type Proof = { board?: boolean; chapters?: Chapter[]; title: string; alt: string; draw: (c: Context) => void };
export type PrintRun = { bookmark: boolean; proofs: Proof[] };

async function loadImage(src: string) {
  if (!src) return null;
  try {
    const img = new Image();
    img.src = import.meta.env.BASE_URL+src.replace(/^\//,'');
    await img.decode();
    return img;
  } catch { return null; }
}

function fallbackPlate(ink:string):HTMLCanvasElement {
  const canvas=document.createElement('canvas');
  canvas.width=500; canvas.height=700;
  const c=canvas.getContext('2d')!;
  const wash=c.createLinearGradient(0,0,500,700);
  wash.addColorStop(0,'#d6c1a7');wash.addColorStop(1,ink);
  c.fillStyle=wash;c.fillRect(0,0,500,700);
  c.strokeStyle='#f7e9cc99';
  for(let i=0;i<4;i++)c.strokeRect(26+8*i,26+8*i,448-16*i,648-16*i);
  return canvas;
}

export async function typeset(edition: Edition, person: Person, people: Person[], zh: boolean): Promise<PrintRun> {
  const {style}=edition;
  const pages=printableSheets(edition.pages);
  if (!pages.length) throw new Error('No pages to print');
  const binding = bindings[person.id] ?? bindings.kant;
  const [focus,,ink,face,roman,form] = binding;
  const names = new Map(people.map(p => [p.id,zh?p.nameZh:p.nameEn]));
  names.set('me',zh?'我':'Me');
  const name = names.get(person.id)!;
  const text = [...new Set(pages.flatMap(p => [p.title,...p.rows.map(r => (r.label??'')+r.text)]).join(''))].join('');
  const headings = pages.flatMap(p=>[p.title,...p.rows.map(r=>r.label||names.get(r.speaker??'')||'')]).join('');
  const [jacket,cover] = await Promise.all([
    loadImage('jackets/'+person.id+'.jpg'),
    pages.some(p=>p.kind==='cover') ? loadImage(coverOf(person.id)) : null,
    ...[...new Set([serif,sans,face,roman,script,pen])].map(f=>document.fonts.load(font(20,f),
      (f===serif?text+headings:f===sans?headings:'')+person.nameEn+person.nameZh+(NATIVE[person.id]?.name??'')+'Rooms 我模拟对谈人物册预写示例︐︒︖')),
  ]);
  const img=jacket??fallbackPlate(ink);
  const first = pages[0], single = first.rows[0];
  const excerpt = pages.length===1 && first.kind==='talk' && first.rows.length===1 && single.speaker===person.id;
  const measure = document.createElement('canvas').getContext('2d')!;
  measure.font = font(17,serif);
  const note = edition.sample
    ? (zh ? '预写示例 · 模拟对谈' : 'Scripted sample conversation')
    : (zh ? 'AI 模拟对谈' : 'AI conversation');
  const proofs: Proof[] = [];
  const strips = excerpt ? bookmarkChunks(measure, single.text) : null;
  if (strips) {
    strips.forEach((strip,i)=>{
      const folio = strips.length>1 ? ` · ${i+1}/${strips.length}` : '';
      proofs.push({ title:name,alt:[name,note,strip].join(' · '),draw(c) {
        for (const side of [0,1]) {
          c.save(); c.translate(side ? 266 : 32,99);
          c.save(); c.shadowColor='#3c241543'; c.shadowBlur=43; c.shadowOffsetY=22; c.shadowOffsetX=9;
          c.fillStyle='#fffbf2'; c.fillRect(0,0,202,544); c.restore();
          if (!side) nameplate(c,person,img,binding);
          else {
            c.fillStyle=ink+'0b'; c.fillRect(0,0,202,544);
            const rhythm = style===0 && form==='press' ? 1 : style===1 && form==='press' ? 0 : style;
            const reverse = style===2;
            const colour = reverse ? '#fff5db' : ink;
            if (reverse) {
              c.fillStyle=ink; c.fillRect(0,0,202,544);
              c.strokeStyle=colour+'70'; c.lineWidth=.55;
              c.strokeRect(7,7,188,530);
            }
            bookmarkText(c,strip,colour,rhythm);
            if (reverse) {
              rule(c,81,424,40,colour);
              write(c,person.nameEn,101,468,roman===script?26:17,roman,colour,'center',165);
            } else post(c,img,focus,ink,103,422);
            rule(c,17,493,168,colour+'99');
            write(c,note+folio,17,522,12,sans,colour);
            write(c,'Rooms',183,524,23,script,colour,'right');
          }
          grain(c,0,0,202,544);
          thread(c,ink,side?-1:1);
          c.restore();
        }
      } });
    });
    return { bookmark:true, proofs };
  }

  const sectionStarts = new Map<string,number>();
  for (const page of pages) {
    if (page.kind==='cover' || page.kind==='back') {
      proofs.push({board:true,title:page.title,alt:name+' · '+page.title,draw(c) {
        if(page.kind==='cover' && cover) {c.drawImage(cover,0,0,500,700);return;}
        c.drawImage(img,0,0,500,700);
        if(page.kind==='cover' || !jacket) {
          rule(c,75,219,350,'#f7ead099',1);
          write(c,name,250,270,42,serif,'#fff6df','center',350);
          write(c,person.born+' – '+person.died,250,312,19,serif,'#fff6df','center',350);
          write(c,'Rooms',250,576,34,script,'#fff6df','center');
        }
      }});
      continue;
    }
    const title = page.title || (zh?'谈话摘录':'Conversation');
    if (page.kind==='index') {
      for (let i=0;i<page.rows.length;i+=8) {
        const chapters=page.rows.slice(i,i+8).map((row,j)=>({title:row.text,y:206+j*54,target:-1}));
        proofs.push({title,chapters,alt:[name,title,...chapters.map(ch=>ch.title)].join('\n'),draw(c){
          c.fillStyle='#fffaf0'; c.fillRect(0,0,500,700);
          c.fillStyle=ink+'09'; c.fillRect(0,0,500,700);
          if (style===1) crop(c,img,0,0,34,700,focus);
          const x=style===1?78:52;
          write(c,title,x,87,34,serif,ink,'left',250);
          write(c,zh?'Contents':name,x+4,125,zh?29:20,zh?script:serif,ink,'left',225);
          if (style!==2) post(c,img,focus,ink,371,57);
          else write(c,person.nameEn,450,86,20,roman,ink,'right',182);
          rule(c,x,151,450-x,ink+'77');
          for (const [n,ch] of chapters.entries()) {
            const w=ch.target<0?350:275;
            write(c,String(i+n+1).padStart(2,'0'),x,ch.y,14,sans,ink);
            write(c,ch.title,x+39,ch.y,19,serif,'#302721','left',w);
            if (ch.target<0) continue;
            const left=x+49+Math.min(c.measureText(ch.title).width,w);
            for (let dot=left;dot<413;dot+=4) rule(c,dot,ch.y-2,1,ink+'93',1);
            write(c,String(ch.target+1).padStart(2,'0'),450,ch.y,20,serif,ink,'right');
          }
          rule(c,x,627,450-x,ink+'88');
          write(c,name,x,663,17,serif,ink,'left',205);
          write(c,'Rooms',450,667,30,script,ink,'right');
          grain(c,0,0,500,700);
        }});
      }
      continue;
    }
    if (!sectionStarts.has(title)) sectionStarts.set(title,proofs.length);
    const quiet = page.kind==='bio';
    const label = quiet ? (zh?'人物册':'Album') : note;
    type Line = { text:string; y:number; heading?:boolean; lead?:boolean };
    const blocks: Line[][]=[[]];
    const size = excerpt && [...single.text].length<151 ? 22 : 20;
    const lineHeight = size*1.76;
    const width = style===1?352:382;
    let y = 0;
    for (const row of page.rows) {
      const by = row.label || names.get(row.speaker??'');
      const head = !excerpt && by;
      measure.font=font(size,serif);
      const lines=wrap(measure,row.text.trim().replace(/(?:\r?\n[ \t]*){3,}/g,'\n\n'),width);
      // Keep a short exchange intact; repeat the speaker on continuation pages.
      const height=(head?29:0)+(lines.length-1)*lineHeight;
      if (y+Math.min(height,408)>408) { blocks.push([]); y=0; }
      const heading=()=>{
        if (head) { blocks.at(-1)!.push({text:head,heading:true,y}); y+=29; }
      };
      heading();
      for (const line of lines) {
        if (y>408) { blocks.push([]); y=0; heading(); }
        blocks.at(-1)!.push({text:line,y,lead:excerpt && y===0 && style!==2});
        y+=lineHeight;
      }
      y+=17;
    }
    blocks.filter(lines=>lines.some(l=>!l.heading&&l.text.trim())).forEach(lines=>proofs.push({ title,alt:[name,title,label,...lines.map(l=>l.text)].join('\n'),draw(c) {
      c.fillStyle='#fffaf0'; c.fillRect(0,0,500,700);
      c.fillStyle=ink+'08'; c.fillRect(0,0,500,700);
      if (style===1) {crop(c,img,0,0,34,700,focus);}
      const x=style===1?78:52;
      const right=450;
      write(c,name,x,83,32,face,ink,'left',250);
      write(c,person.nameEn,x,114,roman===script?24:17,roman,ink,'left',229);
      if(style!==2) post(c,img,focus,ink,371,57);
      else write(c,person.born+' – '+person.died,right,83,17,serif,ink,'right');
      rule(c,x,142,right-x,ink+'88');
      const top=193+Math.max(0,383-lines.at(-1)!.y)*(excerpt ? .44 : .08);
      lines.forEach(l=>{
        const start=x+(l.lead && style===0?13:0);
        write(c,l.text,start,top+l.y,l.heading?14:l.lead?size+1:size,l.heading?sans:serif,
          l.heading||l.lead?ink:'#302721','left',right-start);
      });
      rule(c,x,627,right-x,ink+'88');
      write(c,title+'   ·   '+label,x,663,13,sans,ink,'left',292-x);
      write(c,'Rooms',right,667,30,script,ink,'right');
      grain(c,0,0,500,700);
    }}));
  }
  // Pagination varies with font and measure. Resolve destinations only when
  // the final stack is known. An index shared on its own has no live links.
  for (const proof of proofs) for (const ch of proof.chapters??[]) {
    ch.target=sectionStarts.get(ch.title)??-1;
  }
  if (!proofs.length) throw new Error('No proofs to print');
  return {bookmark:false,proofs};
}

export function renderProof(canvas: HTMLCanvasElement, run: PrintRun, index: number, exporting=false) {
  canvas.width=1500; canvas.height=2100;
  const c=canvas.getContext('2d')!;
  c.scale(3,3);
  if (exporting && run.bookmark) {
    c.fillStyle='#f4eee2'; c.fillRect(0,0,500,700); grain(c,0,0,500,700);
  }
  run.proofs[index].draw(c);
  if (!run.bookmark && run.proofs.length>1 && !run.proofs[index].board)
    write(c,String(index+1).padStart(2,'0'),309,664,14,serif,'#715e4e','center');
}

function toBlob(canvas: HTMLCanvasElement, type:string) {
  return new Promise<Blob>((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(),type,.92));
}
export async function saveProof(run:PrintRun, index:number, filename:string, all:boolean) {
  const canvas=document.createElement('canvas');
  let file:Blob;
  if (all) {
    const {PDFDocument}=await import('pdf-lib');
    const pdf=await PDFDocument.create();
    for (const i of run.proofs.keys()) {
      renderProof(canvas,run,i,true);
      const jpg=await pdf.embedJpg(await (await toBlob(canvas,'image/jpeg')).arrayBuffer());
      pdf.addPage([400,560]).drawImage(jpg,{x:0,y:0,width:400,height:560});
      await jpg.embed();
    }
    for (const [i,proof] of run.proofs.entries()) for (const ch of proof.chapters??[]) {
      if (ch.target<0) continue;
      const annotation=pdf.context.obj({
        Type:'Annot',Subtype:'Link',Border:[0,0,0],
        Rect:[36,(700-ch.y-15)*.8,364,(700-ch.y+35)*.8],
        Dest:[pdf.getPage(ch.target).ref,'Fit'],
      });
      pdf.getPage(i).node.addAnnot(pdf.context.register(annotation));
    }
    file=new Blob([new Uint8Array(await pdf.save())],{type:'application/pdf'});
  } else {
    renderProof(canvas,run,index,true);
    file=await toBlob(canvas,'image/png');
  }
  const a=document.createElement('a');
  a.download=filename+(all?'.pdf':'.png');
  a.href=URL.createObjectURL(file);
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
