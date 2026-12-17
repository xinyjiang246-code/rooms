import { test } from 'node:test';
import assert from 'node:assert/strict';
import { leafForCursor } from '../src/lib/readingCursor.ts';
test('next, previous, and reflow work inside a single split paragraph', () => {
  const split = [[{i:0,s:0,e:80}], [{i:0,s:80,e:160}], [{i:0,s:160,e:190},{i:1,s:0,e:12}]];
  for (const [offset, expected] of [[0,0],[80,1],[160,2],[80,1]]) {
    assert.equal(leafForCursor(split,{paragraph:0,offset}),expected);
  }
  const reflow = [[{i:0,s:0,e:60}],[{i:0,s:60,e:130}],[{i:0,s:130,e:190},{i:1,s:0,e:12}]];
  assert.equal(leafForCursor(reflow,{paragraph:0,offset:80}),1);
  assert.equal(leafForCursor(reflow,{paragraph:1,offset:0}),2);
});
