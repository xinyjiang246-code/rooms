import { test } from 'node:test';
import assert from 'node:assert/strict';
import { editionHref, parseEdition, lineHref } from '../src/lib/lines.ts';

const open = href => {
  const url = new URL(href, 'https://example.org');
  return parseEdition(url.search, url.hash);
};

test('old line links remain readable and bare mode is independent of content', () => {
  assert.equal(open('/line?p=kafka&room=city&t=Hello%20%26%20you&card=1').pages[0].rows[0].text,'Hello & you');
  assert.equal(open('/line?p=kafka&room=invalid&t=x'), null);
});

test('a shared reply travels only in the fragment and omits private context', () => {
  const href = lineHref({personId:'woolf', room:'table', text:'风🌬️\nSea # + 50%', workId:'private-book', cityId:'paris'});
  assert.equal(href.split('#')[0], '/line?skip=1');
  assert.deepEqual(open(href).pages,[{kind:'talk',title:'',rows:[{speaker:'woolf',text:'风🌬️\nSea # + 50%'}]}]);
});

test('an edition preserves page order, two voices, and chosen layout', () => {
  const data = {id:'beauvoir',style:2,pages:[
    {kind:'cover',title:'封面',rows:[]},
    {kind:'talk',title:'冬天',rows:[{speaker:'me',text:'去哪里？'},{speaker:'beauvoir',text:'公园。'}]},
  ]};
  assert.deepEqual(open(editionHref(data)),data);
  assert.equal(open(editionHref({...data, pages:[]})),null);
  assert.equal(open(editionHref({...data, id:'../not-an-author'})),null);
  assert.equal(open('/line#v1.bad%20link'),null);
});

test('oversized snapshots fall back to file export without cutting lines', () => {
  const text='一个完整的句子。'.repeat(3000);
  assert.equal(editionHref({id:'camus',style:0,pages:[{kind:'talk',title:'',rows:[{text}]}]}),null);
  assert.equal(open(lineHref({personId:'camus',room:'one',text})).pages[0].rows[0].text,text);
});

test('a sample label survives a share link and only selected text travels', () => {
  const edition = {
    id: 'camus', style: 0, sample: true,
    pages: [{ kind: 'talk', title: '示例对谈 · 巴黎', rows: [
      { speaker: 'camus', text: '下午的阳光原来落在哪一张桌子上？' },
    ] }],
  };
  const url = new URL(editionHref(edition), 'https://rooms.example');
  assert.equal(url.pathname, '/line');
  assert.deepEqual(parseEdition(url.search, url.hash), edition);
  assert.equal(url.search, '?skip=1');
});

test('an ordinary excerpt remains distinct from a sample', () => {
  const edition = {
    id: 'camus', style: 0,
    pages: [{ kind: 'talk', title: '', rows: [{ speaker: 'camus', text: 'An ordinary excerpt.' }] }],
  };
  const url = new URL(editionHref(edition), 'https://rooms.example');
  assert.equal(parseEdition(url.search, url.hash).sample, undefined);
});
