import { test } from 'node:test';
import assert from 'node:assert/strict';
import { journalPages, legacyRounds, roundOf, roundsFor } from '../src/lib/record.ts';

const question = { role: 'user', content: '那天呢？', where: 'one' };
const reply = { role: 'assistant', personId: 'camus', content: '阳光。', where: 'one' };
const other = { ...reply, personId: 'kant', content: '另一间' };

test('only completed exchanges with the selected speaker are kept in their book', () => {
  const rounds = legacyRounds([question, reply, question, other, question, { ...reply, kind: 'placeholder' }]);
  assert.equal(roundsFor(rounds, 'camus').length, 1);
  assert.deepEqual(roundsFor(rounds, 'camus')[0].map(t => t.content), ['那天呢？', '阳光。']);
  assert.deepEqual(roundsFor(rounds, 'luxun'), []);
});

test('a shared table belongs to both speakers and keeps the reader’s question once', () => {
  const turns = [question, reply, other].map(t => ({ ...t, where: 'table', at: 2000 }));
  const rounds = legacyRounds(turns);
  for (const id of ['camus', 'kant']) {
    assert.deepEqual(roundsFor(rounds, id)[0].map(t => t.content), turns.map(t => t.content));
  }
  assert.equal(roundOf(undefined, [reply, other]).length, 2);
});

test('a midnight reply starts a new dated spread', () => {
  const at = new Date(2026, 11, 13, 23, 59, 59).getTime();
  const spreads = journalPages([[{ ...question, at }, { ...reply, at: at + 2000 }]], 'zh');
  assert.equal(spreads.length, 2);
  assert.notEqual(spreads[0][0].day, spreads[1][0].day);
});

test('turning through a long journal yields every character in order', () => {
  const rounds = Array.from({ length: 52 }, (_, i) => roundOf(question, [{
    ...reply, content: String(i) + '海边 🌊\n'.repeat(150),
  }]));
  const leaves = journalPages(rounds, 'en').flat();
  assert.equal(leaves.flatMap(p => p.lines.map(t => t.content)).join(''), rounds.flat().map(t => t.content).join(''));
});

test('live sharing recovers earlier lines only from a matching sitting', async () => {
  const { fullConversation } = await import('../src/lib/record.ts');
  const rounds = Array.from({length:25}, (_,i)=>[
    {...question,at:i*2}, {...reply,at:i*2+1},
  ]);
  const live = rounds.flat().slice(-40);
  assert.deepEqual(fullConversation(live, rounds, 0), rounds.flat());
  assert.deepEqual(fullConversation(live, rounds, 2), rounds.slice(2).flat());
  const pending = [...live.slice(1),{...question,at:50}];
  assert.deepEqual(fullConversation(pending, rounds, 0), [...rounds.flat(),pending.at(-1)]);
  const otherRoom = live.map(t=>({...t,where:'table'}));
  assert.deepEqual(fullConversation(otherRoom, rounds, 0), otherRoom);
});
