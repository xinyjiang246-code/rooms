import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PEOPLE } from '../src/seed.ts';
import { portraitReading } from '../../shared/portrait-reading.ts';
import { portraitViews } from '../../web/src/lib/portrait-views.ts';
import { SPOKEN_SOURCES, splitDossierSources, spokenFor } from '../../shared/portrait-spoken.ts';
import { oralInteractionCue } from '../../shared/portrait-oral-cues.ts';
import { portraitSourceLens } from '../src/chat/portrait-turn.ts';

const viewFor = id => splitDossierSources(id, portraitReading[id].self, portraitViews[id]);

test('spoken archive is dated, attributed, bilingual, linked and honestly typed', () => {
  const ids = new Set(PEOPLE.map(p => p.id));
  const sourceIds = new Set();
  for (const item of SPOKEN_SOURCES) {
    assert.ok(!sourceIds.has(item.id), item.id);
    sourceIds.add(item.id);
    assert.ok(item.people.length > 0 && item.people.every(id => ids.has(id)), item.id);
    for (const k of ['title','context','locator','observation']) {
      assert.ok(item[k].zh.trim() && item[k].en.trim(), item.id + ' ' + k);
    }
    assert.ok(Number.isInteger(item.year) && item.year > 1800 && item.date.trim());
    assert.equal(new URL(item.source).protocol, 'https:');
    if(item.companion) assert.equal(new URL(item.companion).protocol, 'https:');
    for (const id of item.existed ?? []) {
      assert.ok(item.people.some(p => portraitReading[p].self.some(n=>n.id===id) || portraitViews[p].some(n=>n.id===id)), id);
    }
  }
  assert.equal(SPOKEN_SOURCES.some(s=>s.medium==='telephone-recording'), false);
  const beauvoirCall = spokenFor('beauvoir').find(s=>s.id==='beauvoir-bair-phone');
  assert.equal(beauvoirCall.medium, 'telephone-notes');
  assert.match(beauvoirCall.observation.en, /notes, not a verbatim transcript or original audio/);
  const kawabata=spokenFor('kawabata').find(s=>s.id==='kawabata-press-nobel');
  assert.equal(kawabata.medium,'video');
  assert.match(kawabata.locator.en, /not a verified recording of the call/);
  assert.equal(spokenFor('benjamin')[0].medium,'broadcast-script');
  assert.equal(spokenFor('zhangailing')[0].medium,'audio-catalogue');
  assert.match(spokenFor('zhangailing')[0].locator.en,/has not been verified/);
});

test('dossier splits correspondence and does not conflate absence, audio and transcript', () => {
  let count=0;
  for (const { id } of PEOPLE) {
    const { writings, views, spoken, correspondents } = viewFor(id);
    const visibleIds=new Set([...writings,...views].map(n=>n.id));
    for (const row of spoken) for(const replaced of row.existed ?? []) assert.ok(!visibleIds.has(replaced), replaced);
    for (const ref of correspondents) {
      assert.deepEqual(Object.keys(ref).sort(), ['date','id','label','url']);
      assert.ok(!visibleIds.has(ref.id), ref.id);
      assert.equal(new URL(ref.url).protocol,'https:');
      count++;
    }
  }
  assert.equal(count,24);
  assert.equal(viewFor('kafka').spoken.length,0);
  assert.equal(viewFor('kafka').correspondents.length,3);
  assert.equal(viewFor('kafka').writings.some(n=>n.id==='kafka-felice-1913'),false);
  assert.ok(!viewFor('arendt').views.some(n=>n.id==='scholem-critique'));
  assert.ok(viewFor('arendt').correspondents.some(n=>n.id==='scholem-critique'));
  assert.ok(spokenFor('beauvoir').some(s=>s.medium==='edited-transcript'));
});

test('model may learn an eligible public question-and-answer move, not letters, reads or a voice', () => {
  assert.match(oralInteractionCue('arendt','en','The label seems wrong.',1964), /correct it gently/);
  assert.equal(oralInteractionCue('arendt','en','The label seems wrong.',1963),'');
  assert.equal(oralInteractionCue('arendt','zh','下雨了。',1975),'');
  assert.equal(oralInteractionCue('kafka','zh','父亲办公室笑 批评这个词',1924),'');
  assert.equal(oralInteractionCue('woolf','en','the language of words',1941),'');
  assert.equal(oralInteractionCue('beauvoir','en','the phone interview with biographer Deirdre Bair',1986),'');
  assert.equal(oralInteractionCue('zhangailing','en','translation',1995),'');
  const letter = portraitSourceLens('kafka','en','a formal office with laughter',1924);
  assert.match(letter,/editorial reading lens from correspondence/);
  assert.match(letter,/Do not retell the letter or use it as a speech sample/);
  assert.doesNotMatch(letter,/superior’s solemn pose|afraid he would be caught/);
});
