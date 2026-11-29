import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const executable=path.resolve('release/Terms-1.0.0-Windows.exe');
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
  page.setDefaultTimeout(10000);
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
  await page.getByRole('searchbox').fill('ROI');
  await page.getByRole('link',{name:/Return on Investment/}).click();
  await page.getByRole('heading',{name:'Return on Investment.'}).waitFor();
  assert.ok((await page.locator('.definition-card').innerText()).includes('net gain'));
  if(await page.getByRole('button',{name:'Save term',exact:true}).count()) await page.getByRole('button',{name:'Save term',exact:true}).click();
  await app.close(); app=null;
  console.log('Portable launcher: extracted and opened successfully.');
  app=await launch(); page=app.page;
  await page.getByRole('button',{name:'Saved terms',exact:true}).click();
  await page.getByRole('link',{name:/Return on Investment/}).waitFor();
  console.log('PASS: the single-file .exe launches, opens definitions, and preserves saved terms across complete restarts.');
} finally { await app?.close(); }
