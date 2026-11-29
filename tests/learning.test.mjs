import test from 'node:test';
import assert from 'node:assert/strict';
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
