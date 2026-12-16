import test from 'node:test';
import assert from 'node:assert/strict';
import { selectText } from '../src/chat/reading.ts';
import { allPassages, readAt } from '../src/books.ts';
import { WORKS } from '../src/seed.ts';

test('a question can reach the beginning, middle and end without moving the bookmark', () => {
  const text = Array.from({ length: 101 }, (_, i) => '一段话' + i);
  text[36] = '灯塔亮起';
  const r = selectText(text, 100, '灯塔为什么在开篇和第 71 段里出现？');
  assert.equal(r.refs[0], 100);
  for (const i of [0, 36, 70]) assert.ok(r.refs.includes(i));
  assert.deepEqual(r.passages, r.refs.map(i => text[i]));
  assert.ok(selectText(text, 0, '结尾').refs.includes(100));
  assert.ok(selectText(text, 0, '全书').refs.includes(50));
});

test('coverage stays bounded on long texts, empty or repeated passages are safe', () => {
  assert.deepEqual(selectText([], 4, '为什么').refs, []);
  const r = selectText(Array(30).fill('x'.repeat(2000)), 12, '第 2 段与结尾');
  assert.deepEqual(r.refs, [12, 1, 29]);
  assert.equal(r.passages.join('').length, 6000);
});

test('reader and excerpt windows use the same source positions for every installed work', () => {
  for (const w of WORKS) {
    const text = allPassages(w.id);
    if (!text.length) continue;
    assert.ok(text.every(p => p.length <= 2000));
    assert.deepEqual(readAt(w.id, text.length - 1).passages, text.slice(-1));
    const r = selectText(text, text.length - 1, '从开头到结尾');
    assert.ok(r.refs.includes(0) && r.refs.includes(text.length - 1));
  }
});
