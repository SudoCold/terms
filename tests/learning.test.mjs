import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { terms } from '../src/data/terms.js';
import { randomTermIds } from '../src/learning.js';
import { readIds, readVisitedIds, writeIds } from '../src/storage.js';

function storage(initial = {}) {
  const values = new Map(Object.entries(initial));
  globalThis.localStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  return values;
}

test('random study sets have ten unique known terms and exclude every term already opened', () => {
  const known = new Set(terms.map(term => term.id));
  let previous = [];
  for (let i = 0; i < 100; i++) {
    const next = randomTermIds(previous);
    assert.equal(next.length, 10);
    assert.equal(new Set(next).size, 10);
    assert.ok(next.every(id => known.has(id) && !previous.includes(id)));
    previous = [...previous, ...next].slice(-100);
  }
});

test('shuffling leaves the term collection and previous study set intact', () => {
  const catalog = terms.map(term => term.id);
  const previous = catalog.slice(0, 10);
  const snapshot = [...previous];
  const result = randomTermIds(previous, () => 0);
  assert.equal(result.length, 10);
  assert.deepEqual(previous, snapshot);
  assert.deepEqual(terms.map(term => term.id), catalog);
  assert.deepEqual(randomTermIds(catalog), []);
  assert.deepEqual(randomTermIds(catalog.slice(3)).sort(), catalog.slice(0, 3).sort());
});

test('v1 recent history seeds opened markers once, and resetting does not restore old markers', () => {
  storage({ 'terms:recent': JSON.stringify(['compound-interest', 'working-capital']) });
  assert.deepEqual(readVisitedIds(), ['compound-interest', 'working-capital']);
  assert.ok(writeIds('terms:visited', []));
  assert.deepEqual(readVisitedIds(), []);
  assert.equal(readIds('terms:recent').length, 2);
});

test('opened markers persist beyond the fifty-item recent history limit', () => {
  storage();
  const ids = terms.slice(0, 100).map(term => term.id);
  assert.ok(writeIds('terms:visited', ids));
  assert.deepEqual(readVisitedIds(), ids);
});

test('stored IDs reject unknown terms, duplicates, and corrupted data', () => {
  storage({ 'ids': JSON.stringify(['compound-interest', 'invalid', 'compound-interest', null, 3]) });
  assert.deepEqual(readIds('ids'), ['compound-interest']);
  localStorage.setItem('ids', '{broken');
  assert.deepEqual(readIds('ids'), []);
  localStorage.setItem('ids', '{}');
  assert.deepEqual(readIds('ids'), []);
  globalThis.localStorage = { getItem() { throw Error('Unavailable'); }, setItem() { throw Error('Full'); } };
  assert.deepEqual(readVisitedIds(), []);
  assert.equal(writeIds('ids', []), false);
});

test('v3.0.3 progress survives the v3.0.4 definition rewrite for all 1000 terms', () => {
  const previousIds = JSON.parse(readFileSync(new URL('./fixtures/v3.0.3-term-ids.json', import.meta.url), 'utf8'));
  assert.equal(previousIds.length, 1000);
  assert.deepEqual(terms.map(term => term.id), previousIds);
  const saved = previousIds.filter((_, index) => index % 17 === 0);
  const recent = previousIds.slice(-50);
  const batch = previousIds.slice(25, 35);
  storage({
    'terms:visited': JSON.stringify(previousIds),
    'terms:saved': JSON.stringify(saved),
    'terms:recent': JSON.stringify(recent),
    'terms:random-ten': JSON.stringify(batch),
  });
  assert.deepEqual(readVisitedIds(), previousIds);
  assert.deepEqual(readIds('terms:saved'), saved);
  assert.deepEqual(readIds('terms:recent'), recent);
  assert.deepEqual(readIds('terms:random-ten'), batch);
  assert.deepEqual(randomTermIds(readVisitedIds()), []);
});

for (const [version, count] of [['v2', 174], ['v3', 400], ['v3.0.1', 600], ['v3.0.2', 800]]) {
  test(`upgrading from ${version} preserves progress and study sets while making every new term available`, () => {
    const previousIds = JSON.parse(readFileSync(new URL(`./fixtures/${version}-term-ids.json`, import.meta.url), 'utf8'));
    assert.equal(previousIds.length, count);
    const previousBatch = previousIds.slice(0, 10);
    storage({
      'terms:visited': JSON.stringify(previousIds),
      'terms:saved': JSON.stringify(previousIds.slice(0, 3)),
      'terms:recent': JSON.stringify(previousIds.slice(0, 50)),
      'terms:random-ten': JSON.stringify(previousBatch),
    });
    assert.deepEqual(readVisitedIds(), previousIds);
    assert.deepEqual(readIds('terms:saved'), previousIds.slice(0, 3));
    assert.deepEqual(readIds('terms:recent'), previousIds.slice(0, 50));
    assert.deepEqual(readIds('terms:random-ten'), previousBatch);
    const added = terms.filter(term => !previousIds.includes(term.id));
    assert.equal(added.length, terms.length - count);
    assert.equal(added.filter(term => term.category === 'Board of Directors Essentials').length, 100);
    assert.equal(added.filter(term => term.category === 'Venture Capital').length, 100);
    if (count <= 600) {
      assert.equal(added.filter(term => term.category === 'Sales').length, 100);
      assert.equal(added.filter(term => term.category === 'Marketing').length, 100);
    }
    if (count <= 400) {
      assert.equal(added.filter(term => term.category === 'Investing').length, 100);
      assert.equal(added.filter(term => term.category === 'Management').length, 100);
    }
    if (version === 'v3.0.2') assert.ok(added.every(term => ['Board of Directors Essentials', 'Venture Capital'].includes(term.category)));
    const visited = [...previousIds];
    while (visited.length < terms.length) {
      const batch = randomTermIds(visited, () => 0);
      assert.ok(batch.length > 0);
      assert.ok(batch.every(id => !visited.includes(id)));
      visited.push(...batch);
    }
    assert.equal(new Set(visited).size, terms.length);
    assert.deepEqual(randomTermIds(visited), []);
  });
}
