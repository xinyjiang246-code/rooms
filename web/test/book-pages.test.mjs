import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {folioOpenings} from '../src/lib/folio-layout.ts';
import {printableSheets,editionHref,parseEdition} from '../src/lib/lines.ts';

test('odd notebook and memory chapters never insert a turn with no actual leaf',()=>{
  const leaves=['impression','journal','memory-0','note-0','end'];
  assert.deepEqual(folioOpenings(leaves,true),leaves.map(x=>[x]));
  assert.deepEqual(folioOpenings(leaves,false),[
    ['impression','journal'],['memory-0','note-0'],['end'],
  ]);
  assert.deepEqual(folioOpenings(['note-0','end'],false),[['note-0','end']]);
  assert.deepEqual(folioOpenings([],false),[]);
});

test('unprinted boards are intentional but blank text/index sheets cannot enter a PDF',()=>{
  const cover={kind:'cover',title:'Cover',rows:[]};
  const a={kind:'talk',title:'First',rows:[{speaker:'me',text:'A selected question.'},{text:' \r\n '}]};
  const empty={kind:'entry',title:'Empty',rows:[{text:'  \n '}]};
  const b={kind:'talk',title:'Next',rows:[{speaker:'kafka',text:'A selected answer.'}]};
  const out=printableSheets([cover,a,empty,{kind:'index',title:'Contents',rows:[]},b]);
  assert.deepEqual(out,[cover,{...a,rows:[a.rows[0]]},b]);
  const edition={id:'kafka',style:0,pages:out,sample:true};
  assert.deepEqual(parseEdition('',editionHref(edition).split('#').map((v,i)=>i?'#'+v:v)[1]),edition);
  assert.deepEqual(printableSheets([empty]),[]);
});

test('book header owns sharing, and the print header owns download before the page artwork',()=>{
  const book=readFileSync(new URL('../src/pages/people.tsx',import.meta.url),'utf8');
  const share=readFileSync(new URL('../src/pages/line.tsx',import.meta.url),'utf8');
  assert.ok(book.indexOf('Share & export') < book.indexOf('<div className="folio"'));
  assert.ok(share.indexOf('Save booklet (PDF)') < share.indexOf('<canvas'));
  assert.match(share,/source.map\(p=>p.rows.map\(\(\)=>!book&&!!p.current\)\)/);
  assert.doesNotMatch(book,/memSpreads|noteSpreads|colophon-blank/);
});

test('the cover has one quiet reading toolbar with a native contents disclosure',()=>{
  const view=readFileSync(new URL('../src/pages/people.tsx',import.meta.url),'utf8');
  const css=readFileSync(new URL('../src/pages/folio.css',import.meta.url),'utf8');
  const toolbar=view.slice(view.indexOf('<header className="volume-guide">'),view.indexOf('<div className="folio"'));
  assert.match(toolbar,/<h1 className="volume-sr">\{name\}/);
  assert.match(toolbar,/<button[^>]*className="volume-open"[^>]*onClick=\{lift\}/);
  assert.match(toolbar,/<details className="volume-contents"/);
  assert.match(toolbar,/aria-current=\{item\.page===page\?'page'/);
  assert.doesNotMatch(toolbar,/<select|<p>\{steps\}/);
  assert.match(css,/\.volume-guide :is\(button,summary\):focus-visible/);
});
