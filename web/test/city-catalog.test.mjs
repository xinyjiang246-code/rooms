import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { CITIES, PEOPLE } from '../../server/src/seed.ts';
import { CITY_CARDS, drawCity } from '../src/lib/draw.ts';
import { SCENES } from '../src/scenes/index.ts';

const added = ["shanghai","buenos-aires","new-york","prague"];
const inBounds = (n) => Number.isFinite(n) && n > 0 && n < 100;

test('city list, stage and draw offer the same destinations', () => {
  const cityIds = CITIES.map((city) => city.id).sort();
  assert.equal(new Set(cityIds).size, cityIds.length);
  assert.deepEqual(cityIds, Object.keys(SCENES).sort());
  assert.deepEqual(cityIds, CITY_CARDS.map((card) => card.id).sort());
  for (const id of added) {
    const city = CITIES.find((item) => item.id === id);
    const scene = SCENES[id];
    const card = CITY_CARDS.find((item) => item.id === id);
    assert.ok(city && city.nameZh && city.nameEn);
    assert.ok(PEOPLE.some((person) => person.id === city.personId));
    assert.ok(scene.title.zh && scene.title.en && existsSync(new URL(`../public${scene.image}`, import.meta.url)));
    assert.equal(scene.hotspots.length, 4);
    assert.equal(new Set(scene.hotspots.map((hotspot) => hotspot.id)).size, 4);
    for (const h of scene.hotspots) {
      assert.ok(inBounds(h.x) && inBounds(h.y));
      for (const lang of ['zh', 'en']) assert.ok(h[lang].label.trim() && h[lang].prompt.trim());
    }
    assert.equal(scene.seats.length, 6);
    assert.equal(scene.stops.length, 3);
    for (const p of [...scene.seats, ...scene.stops, scene.you]) assert.ok(inBounds(p.x) && inBounds(p.y));
    for (const [guest, index] of Object.entries(scene.prefer)) {
      assert.ok(PEOPLE.some((person) => person.id === guest));
      assert.ok(scene.seats[index]);
    }
    assert.ok(card.stops.some((stop) => stop.id === card.firstStop));
    for (const stop of card.stops) assert.ok(scene.hotspots.some((h) => h.id === stop.id));
  }
});

test('old shared draw links still open the same cities; new draws include every city', () => {
  for (const [seed, id] of [['saved-18', 'paris'], ['saved-17', 'beijing'], ['saved-19', 'tokyo']]) {
    assert.equal(drawCity(seed).id, id);
  }
  const sampled = new Set(Array.from({length: 200}, (_, index) => drawCity(`city-v2:ci-${index}`).id));
  assert.deepEqual([...sampled].sort(), CITIES.map((city) => city.id).sort());
});
