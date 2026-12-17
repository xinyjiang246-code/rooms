import test from 'node:test';
import assert from 'node:assert/strict';
import { PEOPLE } from '../src/seed.ts';
import { portraitReading } from '../../shared/portrait-reading.ts';
import { portraitViews } from '../../web/src/lib/portrait-views.ts';
import { portraitConnections } from '../../web/src/lib/portrait-connections.ts';
import { portraitTableExcerpt, isPassageQuestion, portraitTurnDirection, selectPortraitNote, takePortraitTurns } from '../src/chat/portrait-turn.ts';
import { buildTableSystem } from '../src/chat/prompt.ts';

const book = {
  from: 7, refs: [0, 7, 14], passages: ['opening', 'Maybe it was yesterday.', 'later page'],
  titleZh: '一封信', titleEn: 'A Letter', authorZh: '', authorEn: '', authorId: null, total: 15,
  year: null, visible: false, allVisible: false,
};
const kafka = { id: 'kafka', name: 'Kafka' };
const camus = { id: 'camus', name: 'Camus' };

const localized = value => ['zh', 'en'].every(lang => typeof value?.[lang] === 'string' && value[lang].trim().length > 0);

test('all 27 roster members have distinct bilingual sources and attributed outside views', () => {
  const ids = PEOPLE.map(p => p.id).sort();
  assert.equal(ids.length, 27);
  assert.deepEqual(Object.keys(portraitReading).sort(), ids);
  assert.deepEqual(Object.keys(portraitViews).sort(), ids);
  assert.deepEqual(Object.keys(portraitConnections).sort(), ids);
  const noteIds = new Set();
  for (const guest of PEOPLE) {
    const dossier = portraitReading[guest.id];
    assert.ok(localized(dossier.name), guest.id);
    assert.ok(localized(portraitConnections[guest.id]), guest.id);
    assert.ok(dossier.self.length >= 3, guest.id);
    assert.ok(new Set(dossier.self.map(x => x.sourceUrl)).size >= 2, guest.id);
    for (const note of dossier.self) {
      assert.ok(!noteIds.has(note.id), note.id);
      noteIds.add(note.id);
      for (const k of ['title', 'context', 'observation', 'lens']) assert.ok(localized(note[k]), note.id + ' ' + k);
      assert.ok(note.terms.length >= 3 && note.terms.every(t => typeof t === 'string' && t.length > 0), note.id);
      const cutoff = guest.id === 'nietzsche' ? 1889 : guest.died;
      assert.ok(Number(note.date.match(/\d{4}/)?.[0]) <= cutoff, note.id);
      assert.equal(new URL(note.sourceUrl).protocol, 'https:');
    }
    assert.ok(portraitViews[guest.id].length >= 2, guest.id);
    for (const view of portraitViews[guest.id]) {
      assert.ok(!noteIds.has(view.id), view.id);
      noteIds.add(view.id);
      assert.notEqual(view.author.en, dossier.name.en, view.id);
      for (const k of ['author', 'role', 'context', 'observation']) assert.ok(localized(view[k]), view.id + ' ' + k);
      assert.match(view.date, /\d{4}/);
      const date = Number(view.date.match(/\d{4}/)[0]);
      assert.ok(['lifetime', 'same-year', 'later'].includes(view.period), view.id);
      if (date > guest.died) assert.equal(view.period, 'later', view.id);
      assert.equal(new URL(view.sourceUrl).protocol, 'https:');
    }
  }
});

test('read the page in front of the table, without replacing whole-book questions or city behavior', () => {
  assert.deepEqual(portraitTableExcerpt(true, book), { ref: 7, text: 'Maybe it was yesterday.' });
  assert.equal(portraitTableExcerpt(false, book), undefined);
  assert.equal(portraitTableExcerpt(true, { ...book, from: 6 }), undefined);
  assert.ok(isPassageQuestion('这里为什么说也许？'));
  assert.ok(isPassageQuestion('What about this sentence?'));
  for (const q of ['全书', '第 12 段', '结尾', 'throughout the novel', 'paragraph 11']) {
    assert.ok(!isPassageQuestion(q), q);
  }
});

test('from the same clue, speakers select separate first-person lenses, not outside reception', () => {
  assert.equal(selectPortraitNote('kafka', '郑重的办公室里，大家不敢笑。')?.id, 'kafka-felice-1913');
  assert.equal(selectPortraitNote('kafka', 'His father asked an awkward question.')?.id, 'kafka-father-1919');
  assert.equal(selectPortraitNote('camus', '他只说也许，始终不能确定。')?.id, 'camus-preface-1955');
  assert.equal(selectPortraitNote('camus', 'In the light the shore remains.')?.id, 'camus-tipasa-1954');
  assert.equal(selectPortraitNote('camus', 'Page 12.'), undefined);
  assert.equal(selectPortraitNote('camus', '也许不能确定。', 1950), undefined);
  const prompt = portraitTurnDirection(camus, 'en', 'Maybe it was yesterday. Is it true?', { speaker: 'Kafka', text: 'Who asked him?' });
  assert.match(prompt, /1955/);
  assert.match(prompt, /specific word, detail or judgment Kafka/);
  assert.doesNotMatch(prompt, /Felice|Brod|Benjamin|Sontag|Sartre|1963|https?:/i);
  assert.match(portraitTurnDirection(kafka, 'zh', '办公室发笑', undefined), /1913/);
});

test('a larger table gets only the current passage and scoped first-person notes from its cast', () => {
  const guests = ['kant', 'kafka', 'camus'].map(id => {
    const p = PEOPLE.find(x => x.id === id);
    return {
      person: { id, name_zh: p.nameZh, name_en: p.nameEn, born: p.born, died: p.died },
      persona: { voice: '', humor: '', daily: '', unknown: '', never: '', details: [{ observation: 'UNRELATED_OLD_NOTE', source: 'test' }] },
    };
  });
  const anchor = { ...book, refs: [7], passages: ['電報。 Maybe he would answer the telegram. Should a friend keep a secret or answer?'] };
  const system = buildTableSystem(guests, 'A table', 'en', 'speak', anchor, undefined, undefined, anchor.passages[0]);
  assert.match(system, /Maybe he would answer the telegram/);
  assert.match(system, /1792/);
  assert.match(system, /1919/);
  assert.match(system, /1955/);
  assert.doesNotMatch(system, /Maria von Herbert|Max Brod|Susan Sontag|UNRELATED_OLD_NOTE/i);
  assert.doesNotMatch(system, /later page|opening/);
  assert.match(buildTableSystem(guests, 'Street', 'en', 'speak'), /UNRELATED_OLD_NOTE/);
});

test('the second speaker receives the actual first reply and can stay silent rather than fill a slot', async () => {
  const calls = [];
  const result = await takePortraitTurns([kafka, camus], async (guest, follow) => {
    calls.push([guest.id, follow]);
    return follow ? 'I would leave the date uncertain.' : 'Why does the letter omit the date?';
  });
  assert.deepEqual(calls, [
    ['kafka', undefined],
    ['camus', { speaker: 'Kafka', text: 'Why does the letter omit the date?' }],
  ]);
  assert.deepEqual(result.map(({ personId, replyTo }) => [personId, replyTo]), [['kafka', null], ['camus', 'kafka']]);
  const withoutFollowup = await takePortraitTurns([camus, kafka], async (_, follow) => follow ? 'NO_FOLLOW_UP\n' : 'Maybe is enough.');
  assert.deepEqual(withoutFollowup, [{ personId: 'camus', replyTo: null, text: 'Maybe is enough.' }]);
});
