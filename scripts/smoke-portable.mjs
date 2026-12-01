import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { terms } from '../src/data/terms.js';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const executable=path.resolve(process.argv[2] || `release/Terms-${version}-Windows.exe`);
const profile=path.resolve('.cache/portable-test-profile');
async function launch() {
  const server=createServer();
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const port=server.address().port;
  await new Promise(resolve=>server.close(resolve));
  const child=spawn(executable,[`--remote-debugging-port=${port}`,`--user-data-dir=${profile}`],{
    windowsHide:true,
    env:Object.fromEntries(Object.entries(process.env).filter(([key])=>key!=='ELECTRON_RUN_AS_NODE')),
    stdio:'ignore',
  });
  const exited=once(child,'exit');
  const deadline=Date.now()+60000;
  let browser;
  while(Date.now()<deadline) {
    try {
      const response=await fetch(`http://127.0.0.1:${port}/json/version`,{signal:AbortSignal.timeout(700)});
      const endpoint=await response.json();
      browser=await chromium.connectOverCDP(endpoint.webSocketDebuggerUrl);
      break;
    } catch { await delay(250); }
  }
  if(!browser) { child.kill(); throw new Error('The portable executable did not open its app window within 60 seconds.'); }
  const page=browser.contexts()[0].pages()[0];
  page.setDefaultTimeout(30000);
  await page.bringToFront();
  await page.locator('h1').waitFor();
  return {page,async close(){
    await page.evaluate(()=>window.close()).catch(()=>{});
    await browser.close().catch(()=>{});
    await Promise.race([exited,delay(10000)]);
    if(child.exitCode===null) child.kill();
  }};
}
let app;
try {
  app=await launch();
  let page=app.page;
  await page.locator('.primary-nav').getByRole('button',{name:'All terms',exact:true}).click();
  assert.equal(await page.locator('.version').innerText(), `v${version}`);
  assert.equal(await page.locator('.total-badge').innerText(), `${terms.length} terms`);
  for (const [category, query, title] of [
    ['Investing', 'DCA', 'Dollar-Cost Averaging'],
    ['Management', 'MBO', 'Management by Objectives'],
    ['Sales', 'BANT', 'BANT Qualification'],
    ['Marketing', 'ROAS', 'Return on Advertising Spend'],
    ['Board of Directors Essentials', 'BOD', 'Board of Directors'],
    ['Venture Capital', 'SAFE', 'Simple Agreement for Future Equity'],
  ]) {
    await page.locator('.category-tabs').getByRole('button', { name: category, exact: true }).click();
    assert.equal(await page.locator('.term-row').count(), 100);
    await page.getByRole('searchbox').fill(query);
    await page.locator('.term-link').click();
    await page.getByRole('heading', { name: `${title}.`, exact: true }).waitFor();
    if (await page.getByRole('button', { name: 'Save term', exact: true }).count()) await page.getByRole('button', { name: 'Save term', exact: true }).click();
    await page.locator('.primary-nav').getByRole('button', { name: 'All terms', exact: true }).click();
  }
  await page.locator('.category-tabs').getByRole('button', { name: 'Accounting', exact: true }).click();
  assert.equal(await page.locator('.term-row').count(), 100);
  await page.getByRole('searchbox').fill('FIFO');
  await page.locator('.term-link').click();
  await page.getByRole('heading', { name: 'First-In, First-Out.', exact: true }).waitFor();
  if (await page.getByRole('button', { name: 'Save term', exact: true }).count()) await page.getByRole('button', { name: 'Save term', exact: true }).click();
  await page.locator('.primary-nav').getByRole('button', { name: 'All terms', exact: true }).click();
  await page.getByRole('searchbox').fill('ROI');
  await page.getByRole('link',{name:/Return on Investment/}).click();
  await page.getByRole('heading',{name:'Return on Investment.'}).waitFor();
  assert.equal(await page.locator('.definition-card > p').innerText(), terms.find(term => term.id === 'return-on-investment').definition);
  if(await page.getByRole('button',{name:'Save term',exact:true}).count()) await page.getByRole('button',{name:'Save term',exact:true}).click();
  await page.getByRole('button',{name:'Random 10',exact:true}).click();
  await page.getByRole('heading',{name:'Your random ten',exact:true}).waitFor();
  const randomIds=await page.locator('.term-row').evaluateAll(rows=>rows.map(row=>row.dataset.termId));
  assert.ok(randomIds.length > 0 && randomIds.length <= 10);
  const firstId=randomIds[0];
  await page.locator(`.term-row[data-term-id="${firstId}"] .term-link`).click();
  await page.locator('.definition-card').waitFor();
  await app.close(); app=null;
  console.log('Portable launcher: extracted and opened successfully.');
  app=await launch(); page=app.page;
  await page.getByRole('button',{name:'Saved terms',exact:true}).click();
  for (const title of ['Dollar-Cost Averaging', 'Management by Objectives', 'BANT Qualification', 'Return on Advertising Spend', 'Board of Directors', 'Simple Agreement for Future Equity']) {
    const savedRow = page.locator('.term-row').filter({ hasText: title });
    await savedRow.waitFor();
    assert.ok((await savedRow.getAttribute('class')).includes('is-opened'));
  }
  await page.getByRole('link', { name: /First-In, First-Out/ }).waitFor();
  await page.getByRole('link',{name:/Return on Investment/}).waitFor();
  assert.equal(await page.locator('.term-row.is-opened').filter({hasText:'Return on Investment'}).count(),1);
  await page.getByRole('button',{name:'Random 10',exact:true}).click();
  await page.getByRole('heading',{name:'Your random ten',exact:true}).waitFor();
  assert.deepEqual(await page.locator('.term-row').evaluateAll(rows=>rows.map(row=>row.dataset.termId)),randomIds);
  await page.locator(`.term-row.is-opened[data-term-id="${firstId}"]`).waitFor();
  const visited=await page.evaluate(()=>JSON.parse(localStorage.getItem('terms:visited')));
  await page.getByRole('button',{name:'Shuffle 10 terms'}).click();
  await page.waitForFunction(visited=>[...document.querySelectorAll('.term-row')].every(row=>!visited.includes(row.dataset.termId)),visited);
  console.log('PASS: the single-file .exe preserves saved terms, opened colors, and its random study set across complete restarts; shuffle excludes all previously opened terms.');
} finally { await app?.close(); }
