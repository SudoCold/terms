import { _electron as electron } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { terms } from '../src/data/terms.js';

const root=process.cwd();
const { version } = JSON.parse(await fs.readFile('package.json', 'utf8'));
const dataPath=path.join(root,'.cache','test-profile');
const executablePath=process.argv[2] ? path.resolve(process.argv[2]) : undefined;
await fs.mkdir('test-results',{recursive:true});
const options = {
  timeout: 30000,
  ...(executablePath ? {executablePath,args:[`--user-data-dir=${dataPath}`]} : {args:[root,`--user-data-dir=${dataPath}`]}),
  env: Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'ELECTRON_RUN_AS_NODE')),
};
let app;
try {
  app=await electron.launch(options);
  let page=await app.firstWindow();
  page.setDefaultTimeout(10000);
  await page.setViewportSize({width:1360,height:900});
  const errors=[];
  const remoteRequests=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',request=>{if(/^https?:/.test(request.url())) remoteRequests.push(request.url());});
  await page.getByRole('heading',{name:'Big ideas. Clear definitions.'}).waitFor();
  await page.screenshot({path:'test-results/library.png'});
  const counts=await page.locator('.total-badge').innerText();
  assert.equal(counts, `${terms.length} terms`);
  assert.equal(await page.locator('.version').innerText(), `v${version}`);
  console.log('Loaded glossary:',counts);
  const search=page.getByRole('searchbox',{name:'Search terms or abbreviations'});
  for (const [category, query, title] of [
    ['Finance', 'DSCR', 'Debt Service Coverage Ratio'],
    ['Business', 'NRR', 'Net Revenue Retention'],
    ['MBA', 'ZOPA', 'Zone of Possible Agreement'],
    ['Accounting', 'GAAP', 'Generally Accepted Accounting Principles'],
    ['Investing', 'DCA', 'Dollar-Cost Averaging'],
    ['Management', 'MBO', 'Management by Objectives'],
    ['Sales', 'BANT', 'BANT Qualification'],
    ['Marketing', 'ROAS', 'Return on Advertising Spend'],
    ['Board of Directors Essentials', 'BOD', 'Board of Directors'],
    ['Venture Capital', 'SAFE', 'Simple Agreement for Future Equity'],
  ]) {
    await page.locator('.subject-nav').getByRole('button', { name: new RegExp(category) }).click();
    assert.equal(await page.locator('.term-row').count(), 100);
    assert.ok((await page.locator('.term-row .category-badge').allTextContents()).every(text => text === category));
    await search.fill(query);
    assert.equal(await page.locator('.term-row').count(), 1);
    await page.locator('.term-link').click();
    await page.getByRole('heading', { level: 1, name: `${title}.`, exact: true }).waitFor();
    assert.equal(await page.locator('.detail-eyebrow .category-badge').innerText(), category);
    assert.equal(await page.locator('.definition-card > p').innerText(), terms.find(term => term.name === title).definition);
    if (category === 'Accounting') await page.screenshot({ path: 'test-results/accounting-definition.png' });
    if (['Investing', 'Management', 'Sales', 'Marketing', 'Board of Directors Essentials', 'Venture Capital'].includes(category)) await page.screenshot({ path: `test-results/${category.toLowerCase().replaceAll(' ', '-')}-definition.png`, animations: 'disabled' });
    await page.getByRole('link', { name: 'Back to all terms', exact: true }).click();
  }
  await page.locator('.primary-nav').getByRole('button', { name: 'All terms', exact: true }).click();
  await search.fill('P/E');
  await page.waitForFunction(()=>document.querySelectorAll('.term-link').length===1);
  await page.locator('.term-link').filter({hasText:'Price-to-Earnings Ratio'}).click();
  await page.getByRole('heading',{level:1,name:'Price-to-Earnings Ratio.'}).waitFor();
  assert.ok((await page.locator('.definition-card').innerText()).includes('earnings per share'));
  await page.screenshot({path:'test-results/definition.png'});
  if (await page.getByRole('button',{name:'Saved',exact:true}).count()) await page.getByRole('button',{name:'Saved',exact:true}).click();
  await page.getByRole('button',{name:'Save term',exact:true}).click();
  await page.getByRole('button',{name:/Saved terms/}).click();
  await page.getByRole('heading',{name:'Good ideas. Worth keeping.'}).waitFor();
  assert.ok(await page.locator('.term-link').filter({hasText:'Price-to-Earnings Ratio'}).count());
  await page.reload();
  await page.getByRole('heading',{name:'Good ideas. Worth keeping.'}).waitFor();
  assert.ok(await page.locator('.term-link').filter({hasText:'Price-to-Earnings Ratio'}).count());
  await page.getByRole('button',{name:'Recently viewed',exact:true}).click();
  await page.getByRole('heading',{name:'Keep learning. Pick up here.'}).waitFor();
  assert.ok(await page.locator('.term-link').filter({hasText:'Price-to-Earnings Ratio'}).count());
  await page.getByRole('button',{name:/MBA essentials/}).click();
  await page.getByRole('heading',{name:'Big ideas. Clear definitions.'}).waitFor();
  assert.ok((await page.locator('.term-row .category-badge').allTextContents()).every(text=>text==='MBA'));
  await page.getByRole('button',{name:'S',exact:true}).click();
  assert.ok((await page.locator('.term-name').allTextContents()).every(text=>text.startsWith('S')));
  await search.fill('does not exist');
  await page.getByRole('heading',{name:'No terms found.'}).waitFor();
  await page.getByRole('button',{name:'Reset filters'}).click();
  await search.fill('');
  await page.keyboard.press('Control+k');
  assert.equal(await search.evaluate(el=>document.activeElement===el),true);
  await page.getByRole('button',{name:'Discover a term'}).click();
  await page.locator('.definition-card').waitFor();
  await page.getByRole('link',{name:/Back to all terms/}).click();
  await page.getByRole('heading',{name:'Big ideas. Clear definitions.'}).waitFor();
  await page.setViewportSize({ width: 1200, height: 750 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await app.evaluate(({BrowserWindow})=>BrowserWindow.getAllWindows()[0].setSize(800,650));
  await page.setViewportSize({width:800,height:650});
  const lastSubjectButton = page.locator('.subject-nav').getByRole('button', { name: /Venture Capital/ });
  await lastSubjectButton.click();
  assert.equal(await page.locator('.term-row').count(), 100);
  assert.equal(await lastSubjectButton.evaluate(el => { const rect = el.getBoundingClientRect(); return rect.top >= 0 && rect.bottom <= innerHeight; }), true);
  assert.equal(await page.locator('.subject-name').evaluateAll(labels => labels.every(el => el.scrollWidth <= el.clientWidth)), true);
  await page.screenshot({path:'test-results/compact.png'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.setViewportSize({width:375,height:812});
  for (const category of ['Accounting', 'Investing', 'Management', 'Sales', 'Marketing', 'Board of Directors Essentials', 'Venture Capital']) {
    const tab = page.locator('.category-tabs').getByRole('button', { name: category, exact: true });
    await tab.click();
    assert.equal(await page.locator('.term-row').count(), 100);
    assert.ok((await page.locator('.term-row .category-badge').allTextContents()).every(text => text === category));
    await tab.focus();
    assert.equal(await tab.evaluate(el => document.activeElement === el), true);
    await page.screenshot({ path: `test-results/${category.toLowerCase()}-mobile.png`, animations: 'disabled' });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  await page.locator('.category-tabs').getByRole('button', { name: 'All terms', exact: true }).click();
  await page.screenshot({path:'test-results/mobile.png'});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.getByRole('link',{name:/Accounts Payable/}).click();
  await page.locator('.definition-card').waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  const security=await app.evaluate(({BrowserWindow})=>{
    const prefs=BrowserWindow.getAllWindows()[0].webContents.getLastWebPreferences();
    return {nodeIntegration:prefs.nodeIntegration,contextIsolation:prefs.contextIsolation,sandbox:prefs.sandbox};
  });
  assert.deepEqual(security,{nodeIntegration:false,contextIsolation:true,sandbox:true});
  assert.deepEqual(errors,[]);
  assert.deepEqual(remoteRequests,[]);
  console.log('PASS: search, definition navigation, bookmarks, reload persistence, recent history, subjects, alphabet, empty results, reset, keyboard shortcut, discovery, responsive layout, reduced motion, and Electron isolation.');
} finally {
  await app?.close();
}
