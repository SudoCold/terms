import test from 'node:test';
import assert from 'node:assert/strict';
import { terms, categories, filterTerms, dailyTerm } from '../src/data/terms.js';

test('the offline glossary has complete, unique terms across all six subjects', () => {
  assert.deepEqual(categories, ['Finance', 'Business', 'MBA', 'Accounting', 'Investing', 'Management']);
  assert.ok(terms.length >= 600);
  assert.equal(new Set(terms.map(t => t.id)).size, terms.length);
  assert.equal(new Set(terms.map(t => t.name)).size, terms.length);
  for (const category of categories) assert.ok(terms.filter(t => t.category === category).length >= 100, category);
  for (const term of terms) {
    assert.match(term.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(term.name && typeof term.abbreviation === 'string');
    assert.ok(term.definition.length > 45, term.name);
    assert.match(term.definition, /[.!?]$/, term.name);
    assert.ok(categories.includes(term.category));
  }
});
test('search handles acronyms, punctuation, case, and spacing', () => {
  for (const query of ['P/E','p e','Price-to-Earnings','price to earnings ratio']) {
    assert.ok(filterTerms({query}).some(t => t.id === 'price-to-earnings-ratio'), query);
  }
  assert.ok(filterTerms({query:'SWOT'}).some(t => t.name === 'SWOT Analysis'));
  assert.deepEqual(filterTerms({query:'P/E'}).map(t => t.id), ['price-to-earnings-ratio']);
  assert.equal(filterTerms({query:'no such term'}).length, 0);
  for (const [query, id, category] of [
    ['DSCR', 'debt-service-coverage-ratio', 'Finance'],
    ['net revenue retention', 'net-revenue-retention', 'Business'],
    ['ZOPA', 'zone-of-possible-agreement', 'MBA'],
    ['PP&E', 'property-plant-and-equipment', 'Accounting'],
    ['GAAP', 'generally-accepted-accounting-principles', 'Accounting'],
    ['FIFO', 'first-in-first-out', 'Accounting'],
    ['DCA', 'dollar-cost-averaging', 'Investing'],
    ['REIT', 'real-estate-investment-trust', 'Investing'],
    ['P/S', 'price-to-sales-ratio', 'Investing'],
    ['PDCA', 'plan-do-check-act', 'Management'],
    ['SMART', 'smart-goals', 'Management'],
    ['WBS', 'work-breakdown-structure', 'Management'],
  ]) {
    assert.deepEqual(filterTerms({ query, category }).map(t => t.id), [id]);
  }
});
test('subject, letter, saved, and search filters intersect', () => {
  assert.ok(filterTerms({category:'Finance'}).every(t => t.category === 'Finance'));
  assert.ok(filterTerms({letter:'A'}).every(t => t.name.startsWith('A')));
  assert.equal(filterTerms({ids:[]}).length, 0);
  assert.deepEqual(filterTerms({ids:['compound-interest']}).map(t => t.id), ['compound-interest']);
  assert.equal(filterTerms({category:'MBA',ids:['compound-interest']}).length, 0);
  assert.ok(filterTerms({category:'Finance',letter:'P',query:'P/E'}).some(t => t.id === 'price-to-earnings-ratio'));
  assert.deepEqual(filterTerms({category:'Accounting',letter:'T',query:'trial balance'}).map(t => t.id), ['trial-balance']);
  assert.equal(filterTerms({category:'Finance',query:'GAAP'}).length, 0);
  assert.deepEqual(filterTerms({category:'Investing',letter:'S',query:'stop limit'}).map(t => t.id), ['stop-limit-order']);
  assert.deepEqual(filterTerms({category:'Management',letter:'S',ids:['smart-goals','stock','delegation']}).map(t => t.id), ['smart-goals']);
  assert.equal(filterTerms({category:'Management',query:'DCA'}).length, 0);
});
test('daily recommendation is stable for a local calendar day', () => {
  const a=dailyTerm(new Date(2026,10,30,1)), b=dailyTerm(new Date(2026,10,30,23));
  assert.equal(a.id,b.id);
  assert.ok(terms.includes(a));
  assert.notEqual(a.id,dailyTerm(new Date(2026,11,1)).id);
});
