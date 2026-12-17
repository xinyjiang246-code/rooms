import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { walkFollowups, walkIntroductions, walkStageContext } from '../src/lib/paris-walk-followups.ts';
import { offerWalkStageDraft, readWalkStageDraft, clearWalkStageDraft } from '../src/lib/walk-stage-draft.ts';
import {
  envelopeExample, guideReading, guides, makeCarry, pickLens, WALK_LENSES, WALK_SOURCES,
  PARIS_WALK_HREF, PARIS_WALK_ROUTE,
} from '../src/lib/paris-time-walk.ts';

test('a carried note keeps the visitor’s wording; nothing invents a biography or question', () => {
  for (const lang of ['zh', 'en']) {
    const original = envelopeExample[lang];
    assert.deepEqual(makeCarry(original.observation, original.question, true), {
      ...original, lens: 'threshold', sample: true,
    });
  }
  assert.equal(makeCarry('', 'Why?'), null);
  assert.equal(makeCarry('The coffee steamed.', '  '), null);
  assert.equal(makeCarry('a'.repeat(300),'b'.repeat(200)).observation.length, 220);
  assert.equal(makeCarry('a'.repeat(300),'b'.repeat(200)).question.length, 180);
  assert.equal(PARIS_WALK_HREF, PARIS_WALK_ROUTE + '?skip=1');
});

test('rent, lease and work concerns lead to staying rather than the doorway default', () => {
  const example = makeCarry('这家搬走了，因为续租太贵。', '门还开着，谁还留得下来？');
  assert.equal(example.lens, 'staying');
  assert.equal(pickLens('The rent rose and the last café closed.', 'What would get me through the open door?'), 'staying');
  assert.equal(pickLens('街上很冷。', '哪里还可以写作？'), 'staying');
  assert.equal(pickLens('There is an old photograph.', 'What am I looking for when I come back?'), 'returning');
  assert.equal(pickLens('门口有空椅子。', '我能进去吗？'), 'threshold');
  assert.match(guideReading('sartre',example.lens,'zh').question, /负担得起/);
});

test('each guide re-asks the same carried question from materially different evidence', () => {
  for (const lang of ['zh', 'en']) {
    for (const lens of WALK_LENSES) {
      const regular = guideReading('sartre', lens, lang);
      const visitor = guideReading('kafka', lens, lang);
      assert.notEqual(regular.question, visitor.question);
      assert.notEqual(regular.look, visitor.look);
      assert.notEqual(regular.note, visitor.note);
      assert.equal(regular.source, WALK_SOURCES.sartrerecall);
      assert.equal(visitor.source, WALK_SOURCES.kafka);
    }
  }
  assert.match(guides.kafka.role.en, /not a witness/);
  assert.match(WALK_SOURCES.postcard.detail.en, /postmark is not the date/);
  assert.match(WALK_SOURCES.kafka.detail.en, /not a Paris recollection/);
});

test('the separate walk does not write drafts or call chat APIs; the portable sample is not linked to a missing route', () => {
  const view = readFileSync(new URL('../src/pages/CityTimeWalk.tsx', import.meta.url),'utf8');
  const sample = readFileSync(new URL('../src/pages/ParisDemo.tsx', import.meta.url),'utf8');
  const app = readFileSync(new URL('../src/main.tsx', import.meta.url),'utf8');
  assert.doesNotMatch(view, /localStorage|sessionStorage|geolocation|fetch\s*\(|useSession|\/api\/|URLSearchParams/);
  assert.match(view, /carry\.observation/);
  assert.match(view, /carry\.question/);
  assert.match(view, /reading\.question/);
  assert.match(sample, /timeWalk = false/);
  assert.match(app, /<ParisDemo live=\{local\} timeWalk/);
});

test('each historically distinct guide has an independent introduction and two scripted follow-ups', () => {
  for (const lang of ['zh','en']) {
    assert.notEqual(walkIntroductions.sartre[lang], walkIntroductions.kafka[lang]);
    for (const id of ['sartre','kafka']) {
      const rows=walkFollowups[id];
      assert.equal(rows.length,2);
      assert.notEqual(rows[0].prompt[lang], rows[1].prompt[lang]);
      assert.notEqual(rows[0].reply[lang], rows[1].reply[lang]);
    }
  }
  assert.match(walkStageContext('kafka','en'),/not a witness/);
  assert.match(walkStageContext('sartre','en'),/do not invent/);
});

test('the opted-in handoff ticket does not expose the question and is consumed on pickup', () => {
  const q='What happened to the old café when the rent rose?';
  const t=offerWalkStageDraft('paris','sartre', q);
  assert.equal(typeof t,'string');
  assert.ok(!t.includes('rent'));
  assert.equal(readWalkStageDraft('unexpected','paris'), null);
  assert.deepEqual(readWalkStageDraft(t,'paris'),{cityId:'paris',guide:'sartre',question:q});
  // React StrictMode can read twice before the stage body mounts.
  assert.deepEqual(readWalkStageDraft(t,'paris'),{cityId:'paris',guide:'sartre',question:q});
  clearWalkStageDraft(t,'paris');
  assert.equal(readWalkStageDraft(t,'paris'),null);
  assert.equal(offerWalkStageDraft('paris','kafka',' '),null);
});

test('only local mode offers staging and it preserves an existing stage draft until explicit send', () => {
  const view=readFileSync(new URL('../src/pages/CityTimeWalk.tsx', import.meta.url),'utf8');
  const stage=readFileSync(new URL('../src/pages/stage.tsx', import.meta.url),'utf8');
  assert.match(view,/\{live && <button[^>]*onClick=\{toStage\}/);
  assert.match(view,/state:\{walkTicket:ticket\}/);
  assert.doesNotMatch(view,/offerWalkStageDraft\([^)]*observation/);
  assert.match(stage,/value=\{walkDraft\?\.question \?\? draft\}/);
  assert.match(stage,/else updateDraft\(e\.target\.value\)/);
  assert.match(stage,/\.\.\.s\.guestIds,id/);
  assert.match(stage,/if \(!chatConfigured \|\| !guidedGuestSeated \|\| !question \|\| sending\) return/);
});
