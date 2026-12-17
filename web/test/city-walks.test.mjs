import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CITY_WALKS, WALK_ROUTE, WALKS_HREF, findWalk, walkHref } from '../src/lib/city-walks.ts';
import { CITIES, PEOPLE } from '../../server/src/seed.ts';
import { makeCarry, WALK_LENSES } from '../src/lib/paris-time-walk.ts';
import { offerWalkStageDraft, readWalkStageDraft, clearWalkStageDraft } from '../src/lib/walk-stage-draft.ts';

const read = p => readFileSync(new URL(p,import.meta.url),'utf8');
const both=copy=>{for(const lang of ['zh','en']) assert.ok(copy?.[lang]?.trim(),lang);};

test('walk catalogue covers exactly the seeded cities, with independent URLs and a clear not-found path',()=>{
  assert.deepEqual(CITY_WALKS.map(x=>x.id),CITIES.map(city=>city.id));
  assert.equal(CITY_WALKS.length,7);
  assert.equal(WALKS_HREF,'/cities/time-walks?skip=1');
  assert.equal(WALK_ROUTE,'cities/:cityId/time-walk');
  assert.equal(findWalk('__proto__'),undefined);
  assert.equal(findWalk('unknown-city'),undefined);
  for(const city of CITY_WALKS){
    assert.equal(findWalk(city.id),city);
    assert.equal(walkHref(city.id),`/cities/${city.id}/time-walk?skip=1`);
  }
});

test('city door opens the list and retired walk URLs redirect there',()=>{
  const app=read('../src/main.tsx');
  for (const path of ['"cities/time-walks"', '{WALK_ROUTE}']) {
    assert.ok(app.includes(`path=${path} element={<Navigate to="/cities" replace />}`));
  }
  assert.match(read('../src/pages/pages.tsx'), /to="\/cities" className="room"/);
  for (const page of ['pages','cities','stage']) {
    assert.doesNotMatch(read('../src/pages/'+page+'.tsx'), /WALKS_HREF|walkHref|time-walk-entry/);
  }
});

for (const stop of CITY_WALKS) test(stop.id + ' has distinct, bilingual archival and scripted layers',()=>{
  assert.match(stop.address,/\d/);
  assert.ok(stop.sources.length>=1);
  for(const copy of [stop.place,stop.title,stop.now.detail,stop.past.fact,stop.archiveLabel]) both(copy);
  const copies=new Set();
  for(const g of stop.guides){
    assert.ok(PEOPLE.some(person=>person.id===g.id),g.id);
    assert.ok(['documented','guest'].includes(g.kind));
    for(const copy of [g.name,g.role,g.boundary,g.introduction,g.stageContext,g.source.detail]) both(copy);
    const urls=new Set(stop.sources.map(src=>src.href));
    urls.add(g.source.href);
    for(const href of urls){const url=new URL(href);assert.equal(url.protocol,'https:');assert.equal(url.username,'');}
    assert.equal(g.followups.length,2);
    assert.equal(new Set(g.followups.map(f=>f.id)).size,2);
    for(const f of g.followups){both(f.prompt);both(f.reply);}
    for(const lang of ['zh','en']){
      const example=stop.example[lang];
      const carried=makeCarry(example.observation,example.question,true);
      assert.equal(carried.question,example.question);
      assert.equal(carried.observation,example.observation);
      assert.ok(g.readings[carried.lens].look[lang]);
      assert.notEqual(g.followups[0].reply[lang],g.followups[1].reply[lang]);
      for(const lens of WALK_LENSES) {
        const reading=g.readings[lens];
        for(const copy of [reading.note,reading.question,reading.look]) both(copy);
        assert.ok(!copies.has(reading.question[lang]));
        copies.add(reading.question[lang]);
        assert.notEqual(reading.question[lang],example.question);
      }
    }
  }
});

test('documented locals and literary guests are distinct for the actual scene and not assumed by city',()=>{
  for(const [city,id,kind] of [
    ['paris','sartre','documented'],['paris','kafka','guest'],
    ['prague','kafka','documented'],['beijing','luxun','documented'],
    ['tokyo','mishima','guest'],['shanghai','zhangailing','documented'],
    ['new-york','poe','guest'],['buenos-aires','borges','documented'],
  ]) assert.equal(findWalk(city).guides.find(g=>g.id===id).kind,kind);
  assert.match(findWalk('tokyo').guides[0].stageContext.en,/not an eyewitness/);
  assert.match(findWalk('prague').guides[0].stageContext.en,/without claiming it was written here/);
});

test('document-local handoff is also city-bound and replaces nothing or sends until triggered',()=>{
  const earlier=offerWalkStageDraft('paris','kafka','Sample Paris question');
  const ticket=offerWalkStageDraft('beijing','luxun','Sample Beijing question');
  assert.equal(readWalkStageDraft(earlier,'paris'),null);
  assert.equal(readWalkStageDraft(ticket,'paris'),null);
  clearWalkStageDraft(ticket,'paris');
  assert.deepEqual(readWalkStageDraft(ticket,'beijing'),{cityId:'beijing',guide:'luxun',question:'Sample Beijing question'});
  clearWalkStageDraft(ticket,'beijing');
  assert.equal(readWalkStageDraft(ticket,'beijing'),null);
  const view=read('../src/pages/CityTimeWalk.tsx');
  assert.match(view,/offerWalkStageDraft\(stop.id,guide.id,question\)/);
  assert.doesNotMatch(view,/sessionStorage|localStorage|geolocation|fetch\s*\(/);
  assert.match(view,/if \(!live\) return/);
  const stage=read('../src/pages/stage.tsx');
  assert.match(stage,/scenePrompt: \[walk\?\.guides\.find\(g=>g.id===guideId\)/);
  assert.match(stage,/opts\(walkDraft.guide\)/);
  assert.match(stage,/value=\{walkDraft\?\.question \?\? draft\}/);
});
