// Drives the real app in headless Chrome: user flows, layout, offline, and the README screenshots.
// Run: npm run check:browser        (set CHROME=path if Chrome is not found; AXE=path/to/axe.min.js adds axe checks)
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('..', import.meta.url));
// Each part has its own server, browser and data, so with no part named they all run at once.
const PARTS = ['flows', 'en', 'hi', 'shots'];
const part = process.argv[2];
if (!PARTS.includes(part)) {
  const codes = await Promise.all(PARTS.map((name) => new Promise((done) => {
    spawn(process.execPath, [...process.execArgv, fileURLToPath(import.meta.url), name], { stdio: ['ignore', 'inherit', 'inherit'] }).on('exit', done);
  })));
  process.exit(codes.some(Boolean) ? 1 : 0);
}
const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Chrome not found. Set CHROME.');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^[\\/]+/, '') || 'index.html';
  try { const body = readFileSync(join(root, path)); res.writeHead(200, { 'content-type': types[extname(path)] ?? 'text/plain' }); res.end(body); } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
const profile = mkdtempSync(join(tmpdir(), 'aal-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--lang=en-IN', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const portFile = join(profile, 'DevToolsActivePort');
for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
await sleep(200);
const port = readFileSync(portFile, 'utf8').split('\n')[0];
const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let seq = 0;
const waiting = new Map();
const problems = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id) { const w = waiting.get(d.id); waiting.delete(d.id); if (d.error) w.reject(new Error(d.error.message)); else w.resolve(d.result); }
  if (d.method === 'Runtime.exceptionThrown') problems.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text);
  if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') problems.push(`${d.params.entry.text} ${d.params.entry.url ?? ''}`);
  if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true });
};
const cdp = (method, params = {}) => new Promise((resolve, reject) => { const id = ++seq; waiting.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
const js = async (expression) => {
  const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? expression);
  return r.result.value;
};
const size = (width, height = 844) => cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 700 });
const go = async (hash) => { await js(`location.hash=${JSON.stringify(hash)}`); await sleep(120); };
const load = async (hash = '') => { await cdp('Page.navigate', { url: 'about:blank' }); await cdp('Page.navigate', { url: base + hash }); await sleep(900); };
const text = () => js('document.querySelector("main").innerText');
const type = async (sel, value) => {
  await js(`{const e=document.querySelector(${JSON.stringify(sel)}); e.focus(); e.select()}`);
  if (value === '') await js(`{const e=document.querySelector(${JSON.stringify(sel)}); e.value=''; e.dispatchEvent(new Event('input',{bubbles:true}))}`);
  else await cdp('Input.insertText', { text: value });
  await sleep(620);
};
const click = async (sel) => { await js(`document.querySelector(${JSON.stringify(sel)}).click()`); await sleep(150); };
const verdict = (id) => js(`document.querySelector('[data-check="${id}"] .verdict').innerText`);
const step = async (name, fn) => { await fn(); console.log(`ok  [${part}] ${name}`); };

try {
  for (const d of ['Page', 'Runtime', 'Log', 'Network']) await cdp(`${d}.enable`);
  await size(390);
  await load();

  if (part === 'flows') {
  await step('first run shows two examples', async () => assert.equal(await js('document.querySelectorAll(".grid .card").length'), 2));

  let id;
  await step('new check: name is required, then opens with starter places', async () => {
    await go('#/new');
    await click('main button');
    assert.match(await text(), /Type a name first/);
    await type('[name=name]', 'Test <b>shop</b> & "co"');
    await click('main button');
    assert.match(await text(), /Test <b>shop<\/b> & "co"/);
    assert.equal(await js('document.querySelectorAll("main > .grid .card").length'), 4);
    id = await js('location.hash.split("/")[2]');
  });

  await step('ramp: verdict, wrong numbers, unit slip and plan', async () => {
    await js('document.querySelectorAll("main > .grid .cover")[1].click()');
    await sleep(150);
    await type('#q-ramp_rise', '45');
    await type('#q-ramp_length', '30');
    assert.match(await verdict('ramp_slope'), /shorter than its height/);
    await type('#q-ramp_length', '240');
    assert.match(await verdict('ramp_slope'), /Needs fixing.*1:5\.2/s);
    assert.match(await text(), /at least 5\.42 m long and 150 cm wide/);
    assert.equal(await js('document.querySelectorAll(".ramp-art path").length'), 2);
    assert.match(await verdict('ramp_width'), /At least 150 cm/);
    await type('#q-ramp_length', '542');
    assert.match(await verdict('ramp_slope'), /OK/);
    await type('#q-ramp_width', '9');
    assert.match(await js('document.querySelector("#q-ramp_width-err").textContent'), /centimetres/);
    await type('#q-ramp_width', 'abc');
    assert.match(await js('document.querySelector("#q-ramp_width-err").textContent'), /Type a number/);
    await type('#q-ramp_width', '120');
    await js('document.querySelector("[name=ramp_rails][value=false]").click()');
    await sleep(150);
    assert.match(await verdict('ramp_rails'), /Needs fixing/);
  });

  await step('phone tilt: set to zero, then measure', async () => {
    const hold = async (beta, sel) => {
      await cdp('DeviceOrientation.setDeviceOrientationOverride', { alpha: 0, beta, gamma: 0 });
      await sleep(300);
      const tick = setInterval(() => cdp('DeviceOrientation.setDeviceOrientationOverride', { alpha: 0, beta: beta + Math.random() * 0.05, gamma: 0 }).catch(() => {}), 100);
      await click(sel);
      await sleep(2100);
      clearInterval(tick);
    };
    await type('#q-ramp_length', '');
    await hold(1, '[data-act=tilt-zero]');
    assert.match(await js('document.querySelector("#tilt-out").textContent'), /Zero is set/);
    await hold(9, '[data-act=tilt-read]');
    assert.match(await js('document.querySelector("#tilt-out").textContent'), /about (8|8\.1|7\.9)°/);
    assert.match(await verdict('ramp_slope'), /Needs fixing.*phone reading/s);
    await cdp('DeviceOrientation.clearDeviceOrientationOverride');
    await type('#q-ramp_length', '240');
  });

  await step('photo is shrunk and stored', async () => {
    const big = await js(`(async()=>{const c=document.createElement('canvas');c.width=2400;c.height=1200;c.getContext('2d').fillRect(0,0,900,900);const b=await new Promise(r=>c.toBlob(r));const d=new DataTransfer();d.items.add(new File([b],'x.png',{type:'image/png'}));const i=document.querySelector('[data-file=photo]');i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}));await new Promise(r=>setTimeout(r,700));const im=document.querySelector('.photos img');await im.decode();return im.naturalWidth+'x'+im.naturalHeight})()`);
    assert.equal(big, '1000x500');
  });

  await step('answers, photo and done marks survive a reload', async () => {
    await go(`#/a/${id}/repairs`);
    assert.match(await text(), /Ramp/);
    const n = await js('document.querySelectorAll(".repair").length');
    assert.equal(n, 3);
    await click('.repair [data-done]');
    assert.equal(await js('document.querySelector(".repair:last-child").classList.contains("done")'), true);
    await sleep(600);
    await load(`#/a/${id}/repairs`);
    assert.equal(await js('document.querySelectorAll(".repair").length'), 3);
    assert.equal(await js('document.querySelectorAll(".repair.done").length'), 1);
    await go(`#/a/${id}/report`);
    assert.equal(await js('document.querySelectorAll(".report img").length'), 1);
  });

  await step('wheelchair size gives a fit result', async () => {
    await go('#/settings');
    await type('[data-chair=width]', '70');
    await go('#/a/demo-shop/repairs');
    assert.match(await text(), /Very tight for hands\s*Main aisle/);
  });

  await step('letter follows the names until it is edited', async () => {
    await go('#/a/demo-office/letter');
    await type('[name=to]', 'Ms Rao');
    assert.match(await js('document.querySelector("#letter").value'), /Dear Ms Rao/);
    await js('{const l=document.querySelector("#letter");l.value="mine";l.dispatchEvent(new Event("input",{bubbles:true}))}');
    await type('[name=from]', 'Asha');
    assert.equal(await js('document.querySelector("#letter").value'), 'mine');
  });

  await step('delete an audit', async () => {
    await go(`#/a/${id}`);
    await click('[data-act=del-audit]');
    await sleep(300);
    assert.equal(await js('document.querySelectorAll(".grid .card").length'), 2);
  });

  await step('works with the server gone', async () => {
    await js('navigator.serviceWorker.ready.then(()=>1)');
    server.closeAllConnections();
    await new Promise((r) => server.close(r));
    await load('#/a/demo-shop/repairs');
    assert.match(await text(), /Main aisle/);
  });
  }

  const screens = ['#/', '#/new', '#/settings', '#/a/demo-shop', '#/a/demo-shop/s/frontramp', '#/a/demo-shop/s/till', '#/a/demo-office/s/wc', '#/a/demo-shop/repairs', '#/a/demo-office/repairs', '#/a/demo-shop/report', '#/a/demo-office/letter'];
  const axe = process.env.AXE && readFileSync(process.env.AXE, 'utf8');
  for (const lang of ['en', 'hi'].filter((l) => l === part)) for (const s of [1, 3]) for (const width of [320, 1200]) {
    await step(`layout ${lang}, text size ${s}, ${width}px`, async () => {
      await size(width);
      await go('#/settings');
      await click(`[name=lang][value=${lang}]`);
      await click(`[name=size][value="${s}"]`);
      for (const h of screens) {
        await go(h);
        const over = await js('document.documentElement.scrollWidth - innerWidth');
        assert.ok(over <= 0, `${h} is ${over}px too wide`);
        const small = await js(`[...document.querySelectorAll('main a.btn, button, .pill, .tick, header a, input:not([type=radio],[type=checkbox],[type=file])')].filter(e=>e.offsetParent&&(e.getBoundingClientRect().height<47.5||e.getBoundingClientRect().width<47.5)).map(e=>e.outerHTML.slice(0,90))`);
        assert.deepEqual(small, [], `${h} small targets`);
        if (axe) {
          await js(axe);
          const v = await js(`axe.run({runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target+' '+(n.any[0]?.message??'')).join(' | ')))`);
          assert.deepEqual(v, [], `${h} axe`);
        }
      }
    });
  }

  if (part === 'shots') {
    const shot = async (name, hash, width, height, y = 0) => {
      await size(width, height);
      await go(hash);
      await js(`scrollTo(0, ${typeof y === 'string' ? `document.querySelector('${y}').getBoundingClientRect().top - 16` : y})`);
      await sleep(200);
      const { data } = await cdp('Page.captureScreenshot', { format: 'png' });
      writeFileSync(join(root, 'docs/screenshots', `${name}.png`), Buffer.from(data, 'base64'));
    };
    await cdp('Emulation.setScrollbarsHidden', { hidden: true });
    const setLang = async (l) => { await go('#/settings'); await click(`[name=lang][value=${l}]`); await click('[name=size][value="1"]'); };
    await setLang('en');
    await shot('home', '#/', 1200, 900);
    await shot('home-phone', '#/', 390, 844);
    await shot('places-phone', '#/a/demo-shop', 390, 844);
    await shot('ramp-phone', '#/a/demo-shop/s/frontramp', 390, 844, '[data-check=ramp_slope]');
    await shot('repairs-phone', '#/a/demo-shop/repairs', 390, 844);
    await go('#/settings');
    await type('[data-chair=width]', '70');
    await shot('chair-phone', '#/a/demo-shop/repairs', 390, 844, '.repairs + .card');
    await shot('report', '#/a/demo-shop/report', 1200, 1000);
    await shot('letter', '#/a/demo-office/letter', 1200, 1000);
    await shot('settings-phone', '#/settings', 390, 844);
    await setLang('hi');
    await click('[data-act=demo]');
    await sleep(300);
    await js('document.querySelector("#toast").textContent=""');
    await shot('ramp-hindi-phone', '#/a/demo-shop/s/frontramp', 390, 844);
    await setLang('en');
    await click('[data-act=demo]');
    await sleep(300);
    await js('document.querySelector("#toast").textContent=""');
    await go('#/a/demo-shop/report');
    const pdf = await cdp('Page.printToPDF', { preferCSSPageSize: true, printBackground: false });
    if (process.env.PDF) writeFileSync(process.env.PDF, Buffer.from(pdf.data, 'base64'));
    console.log('ok  [shots] screenshots and PDF');
  }
  assert.deepEqual(problems, [], 'browser errors');
  console.log(`Passed: ${part}`);
} catch (e) {
  console.error(`FAILED [${part}]`, e.message, problems);
  process.exitCode = 1;
} finally {
  try { await cdp('Browser.close'); } catch { proc.kill(); }
  server.close();
  await sleep(800);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* Chrome may still hold it */ }
  process.exit();
}
