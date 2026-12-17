import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PEOPLE } from '../src/seed.ts';
import { TABLE_CONNECTIONS, linksAtTable } from '../../shared/table-connections.ts';
import { directedTableSeat, keepTableHandoff, openTableOrder, sharedTableFacts, tableExchangeGuidance, tableTranscript } from '../src/chat/table-exchange.ts';

const seats = (...ids) => ids.map(id => {
  const p = PEOPLE.find(x => x.id === id);
  return { id, nameZh: p.nameZh, nameEn: p.nameEn, cutoff: id === 'nietzsche' ? 1889 : p.died };
});
const turn = (personId, content) => ({ role: 'assistant', personId, content });
const ask = content => ({ role: 'user', content });

test('historical links are directed, sourced, scoped and distinguish exchanges from later interpretation', () => {
  const ids = new Set();
  for (const link of TABLE_CONNECTIONS) {
    assert.ok(!ids.has(link.id), link.id);
    ids.add(link.id);
    assert.ok(link.from !== link.to && [link.from, link.to].every(id => PEOPLE.some(p => p.id === id)));
    assert.match(link.date, /^\d{4}/);
    assert.equal(new URL(link.source).protocol, 'https:');
    assert.ok(link.summary.zh && link.summary.en);
  }
  const known = seats('camus', 'sartre');
  assert.equal(linksAtTable(known.map(s => s.id)).length, 3);
  assert.equal(sharedTableFacts(known).length, 2);
  assert.doesNotMatch(tableExchangeGuidance(known, 'en'), /1960-01-07/);
  assert.match(tableExchangeGuidance(known, 'en'), /1952-08/);
  assert.ok(tableExchangeGuidance(seats('camus', 'sartre', 'kafka'), 'en', 'kafka').includes('fictional sitting'));
  assert.doesNotMatch(tableExchangeGuidance(seats('camus', 'sartre', 'kafka'), 'en', 'kafka'), /Jeanson/);
  assert.equal(sharedTableFacts([{ ...known[0], cutoff: 1951 }, known[1]]).length, 0);
  assert.equal(linksAtTable(['borges', 'kafka']).length, 1);
  assert.deepEqual(sharedTableFacts(seats('borges', 'kafka')), []);
  assert.doesNotMatch(tableExchangeGuidance(seats('borges', 'kafka'), 'en'), /Kafka changes the way/);
  assert.deepEqual(linksAtTable(['austen', 'foucault']), []);
});

test('named questions, optional handoff, turn alternation and fresh sittings remain distinct', () => {
  const guests = seats('camus', 'sartre', 'kafka');
  assert.equal(directedTableSeat(guests, '加缪：怎么看这里？'), 'camus');
  assert.equal(directedTableSeat(guests, 'Kafka: what is missing?'), 'kafka');
  assert.equal(directedTableSeat(guests, '加缪和萨特，怎么看？'), undefined);
  assert.equal(directedTableSeat(guests, '加缪在哪写过这个？', 'kafka'), 'kafka');
  const lastRound = [ask('first'), turn('camus', 'previous lead'), turn('sartre', 'previous follower'), ask('now')];
  assert.equal(openTableOrder(guests.slice(0,2), lastRound)[0].id, 'sartre');
  assert.equal(openTableOrder(guests.slice(0,2), [ask('fresh')])[0].id, 'camus');
  assert.deepEqual(openTableOrder([], []), []);
  assert.deepEqual(tableTranscript([turn('borges', 'speaker has left'), ask('now')], guests), [ask('now')]);
  assert.equal(keepTableHandoff([{personId:'camus',text:'Something'}, {personId:'kafka',replyTo:'sartre',text:'Parallel speech'}]).length, 1);
  assert.equal(keepTableHandoff([{personId:'camus',text:'Something'}, {personId:'kafka',replyTo:'camus',text:'Actual reply'}]).length, 2);
});

test('real HTTP route with a stubbed model: exact handoff, directed question, group, and no cross-session archive', async (t) => {
  // Even the database is in-memory. This test calls the local Hono route directly,
  // without making any external network request or bypassing the public entry guard.
  process.env.ROOMS_PUBLIC_DEMO = '1';
  process.env.MODEL_PROVIDER = 'minimax';
  process.env.MINIMAX_REGION = 'cn';
  process.env.MODEL_API_KEY = 'local-test-fixture-not-a-credential';
  const { db } = await import('../src/db.ts');
  const { chat } = await import('../src/chat/route.ts');
  const marker = 'PRIVATE-UNRELATED-SITTING-FIXTURE';
  db.prepare("INSERT INTO memory_item(id,person_id,content,version,status,created_at,kind) VALUES ('test-prior-memory', 'camus', ?, 1, 'kept', '2026-01-01', 'own')").run(marker);
  const before = db.prepare('SELECT COUNT(*) AS n FROM memory_item').get().n;
  const calls = [];
  let scripted = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(url, 'https://api.minimax.cn/v1/chat/completions');
    const req = JSON.parse(init.body);
    calls.push({ system: req.messages[0].content, input: JSON.parse(req.messages[1].content) });
    const text = scripted.shift();
    if (typeof text !== 'string') throw new Error('Unplanned model call');
    const sse = 'data: ' + JSON.stringify({ choices: [{ delta: { content: text }, finish_reason: 'stop' }] }) + '\n\ndata: [DONE]\n\n';
    return new Response(sse, { headers: { 'content-type': 'text/event-stream' } });
  });
  const post = async (guestIds, messages, sessionId) => {
    const result = await chat.request('/cities/table/turns', {
      method: 'POST',
      headers: {'content-type':'application/json'},
      body: JSON.stringify({ sessionId, guestIds, messages, lang:'en' }),
    });
    const data = await result.json();
    assert.equal(result.status, 200, JSON.stringify(data));
    return data;
  };
  scripted = ['A specific prior line about the letter.', 'I would qualify the claim about the letter.'];
  const two = await post(['camus','sartre'],[ask('What makes an honest letter?')],'fxt-room-A');
  assert.deepEqual(two.replies.map(r=>[r.personId,r.replyTo]),[['camus',null],['sartre','camus']]);
  assert.equal(calls[1].input.respondingTo.text,'A specific prior line about the letter.');
  assert.match(calls[0].system,/1952-08/);
  assert.doesNotMatch(calls.map(c=>c.system).join(' '), /PRIVATE-UNRELATED-SITTING-FIXTURE|1960-01-07/);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM turn WHERE session_id='fxt-room-A'").get().n,3);

  scripted = ['I would read the date first.'];
  const one = await post(['camus','sartre','kafka'],[ask('Kafka: What does this date tell you?')],'fxt-room-B');
  assert.deepEqual(one.replies.map(r=>r.personId),['kafka']);
  assert.equal(calls.length,3);
  assert.doesNotMatch(calls[2].system + JSON.stringify(calls[2].input),/Jeanson|specific prior line|PRIVATE-UNRELATED-SITTING-FIXTURE/);

  scripted = [JSON.stringify([{who:'borges',to:'reader',text:'I noticed the return.'},{who:'austen',to:'kafka',text:'An unrelated answer.'}])];
  const open = await post(['borges','kafka','austen'],[ask('Where does the sentence turn?')],'fxt-room-C');
  assert.deepEqual(open.replies.map(r=>r.personId),['borges']);
  assert.doesNotMatch(calls[3].system,/1951-08-19|changes the way later readers/);
  assert.deepEqual(scripted,[]);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM memory_item').get().n,before);
});
