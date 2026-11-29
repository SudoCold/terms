import { _electron as electron } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { terms } from '../src/data/terms.js';

const root = process.cwd();
const executablePath = process.argv[2] ? path.resolve(process.argv[2]) : undefined;
const profile = path.join(root, '.cache', 'test-learning-profile');
const options = {
  timeout: 30000,
  ...(executablePath ? { executablePath, args: [`--user-data-dir=${profile}`] } : { args: [root, `--user-data-dir=${profile}`] }),
  env: Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'ELECTRON_RUN_AS_NODE')),
};
await fs.mkdir('test-results', { recursive: true });
let app;
try {
  app = await electron.launch(options);
  const page = await app.firstWindow();
  page.setDefaultTimeout(30000);
  await app.evaluate(({ BrowserWindow }) => {
    const win = BrowserWindow.getAllWindows()[0];
    win.webContents.setBackgroundThrottling(false);
    win.show();
    win.focus();
  });
  await page.setViewportSize({ width: 1360, height: 900 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.locator('h1').waitFor();
  const nav = name => page.locator('.primary-nav').getByRole('button', { name, exact: true });
  const row = id => page.locator(`.term-row[data-term-id="${id}"]`);
  const ids = () => page.locator('.term-row').evaluateAll(rows => rows.map(row => row.dataset.termId));
  const stored = key => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);

  // Simulate an upgrade from v1 using only this test's isolated profile.
  await page.evaluate(() => {
    localStorage.clear();
    localStorage.setItem('terms:recent', JSON.stringify(['accounts-payable', 'compound-interest']));
    localStorage.setItem('terms:saved', JSON.stringify(['compound-interest']));
  });
  await page.reload();
  await row('accounts-payable').locator('.opened-label').waitFor();
  assert.equal((await stored('terms:visited')).length, 2);
  await page.getByRole('button', { name: 'Reset clicked terms', exact: true }).click();
  await page.reload();
  await page.getByRole('heading', { name: 'Big ideas. Clear definitions.' }).waitFor();
  assert.equal(await page.locator('.term-row.is-opened').count(), 0);
  assert.deepEqual(await stored('terms:visited'), []);
  assert.equal((await stored('terms:recent')).length, 2);
  assert.deepEqual(await stored('terms:saved'), ['compound-interest']);

  await nav('Random 10').click();
  await page.getByRole('heading', { name: 'Your random ten', exact: true }).waitFor();
  const batch = await ids();
  assert.equal(batch.length, 10);
  assert.equal(new Set(batch).size, 10);
  await row(batch[0]).getByRole('button').click();
  assert.equal(await page.locator('.term-row.is-opened').count(), 0, 'Bookmarking is not opening a term');
  for (let i = 0; i < batch.length; i++) {
    await row(batch[i]).locator('.term-link').click();
    await page.locator('.definition-card').waitFor();
    if (i === 0) {
      await page.reload();
      await page.locator('.definition-card').waitFor();
    }
    await page.getByRole('link', { name: 'Back to random 10', exact: true }).click();
    await row(batch[i]).locator('.opened-label').waitFor();
    assert.deepEqual(await ids(), batch, 'Opening a definition must preserve the batch and its order');
    assert.equal(await page.locator('.term-row.is-opened').count(), i + 1);
    if (i === 2) await page.screenshot({ path: 'test-results/random-ten.png' });
  }
  assert.equal(await page.getByRole('progressbar').getAttribute('value'), '10');
  await page.reload();
  await row(batch[0]).locator('.opened-label').waitFor();
  assert.deepEqual(await ids(), batch);
  assert.equal(await page.locator('.term-row.is-opened').count(), 10);
  await page.getByRole('button', { name: 'Shuffle 10 terms' }).click();
  await page.waitForFunction(previous => [...document.querySelectorAll('.term-row')].every(row => !previous.includes(row.dataset.termId)), batch);
  const secondBatch = await ids();
  assert.equal(secondBatch.length, 10);
  assert.equal(await page.locator('.term-row.is-opened').count(), 0);
  assert.ok(secondBatch.every(id => !batch.includes(id)));

  // Exhaustion: with three unread terms left, return three, never recycled visits.
  const lastThree = terms.slice(-3).map(term => term.id);
  await page.evaluate(visited => localStorage.setItem('terms:visited', JSON.stringify(visited)), terms.slice(0, -3).map(term => term.id));
  await page.reload();
  await page.getByRole('button', { name: 'Shuffle 10 terms' }).click();
  await page.waitForFunction(() => document.querySelectorAll('.term-row').length === 3);
  assert.deepEqual((await ids()).sort(), [...lastThree].sort());
  for (const id of lastThree) {
    await row(id).locator('.term-link').click();
    await page.locator('.definition-card').waitFor();
    await page.getByRole('link', { name: 'Back to random 10', exact: true }).click();
    await row(id).locator('.opened-label').waitFor();
  }
  assert.equal(await page.getByRole('button', { name: 'Shuffle 10 terms' }).isDisabled(), true);
  await page.evaluate(() => localStorage.removeItem('terms:random-ten'));
  await page.reload();
  await page.getByRole('heading', { name: 'You’ve opened every term.' }).waitFor();
  assert.equal(await page.locator('.term-row').count(), 0);
  await page.getByRole('button', { name: 'Reset and start again' }).click();
  await page.waitForFunction(() => document.querySelectorAll('.term-row').length === 10);
  assert.deepEqual(await stored('terms:visited'), []);
  assert.equal(await page.locator('.term-row.is-opened').count(), 0);
  assert.ok((await stored('terms:saved')).includes('compound-interest'));

  // Reset is global, persists, and does not change the current random set.
  const resetBatch = await ids();
  await row(resetBatch[0]).locator('.term-link').click();
  await page.locator('.definition-card').waitFor();
  await page.getByRole('link', { name: 'Back to random 10', exact: true }).click();
  await row(resetBatch[0]).locator('.opened-label').waitFor();
  await nav('All terms').click();
  await page.getByRole('heading', { name: 'Big ideas. Clear definitions.' }).waitFor();
  await page.getByRole('button', { name: 'Reset clicked terms', exact: true }).click();
  await nav('Random 10').click();
  await page.getByRole('heading', { name: 'Your random ten', exact: true }).waitFor();
  assert.deepEqual(await ids(), resetBatch);
  assert.equal(await page.locator('.term-row.is-opened').count(), 0);
  await page.reload();
  await page.getByRole('heading', { name: 'Your random ten', exact: true }).waitFor();
  assert.deepEqual(await stored('terms:visited'), []);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.screenshot({ path: 'test-results/random-mobile.png' });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.setViewportSize({ width: 1360, height: 900 });
  await nav('All terms').click();
  await row('accounts-payable').locator('.term-link').click();
  await page.locator('.definition-card').waitFor();
  await page.getByRole('link', { name: 'Back to all terms', exact: true }).click();
  await row('accounts-payable').locator('.opened-label').waitFor();
  await page.screenshot({ path: 'test-results/library-v2.png' });
  assert.deepEqual(errors, []);
  console.log('PASS: v1 migration, persistent opened colors, independent bookmarks, stable random ten, detail reload/back, complete round, unseen-only shuffle, fewer than ten remaining, exhausted catalog, global reset, preserved saved terms, and mobile layout.');
} finally { await app?.close(); }
