import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { toMm, fromMm, parseNumber, newAudit, cleanAudit, makeBackup, readBackup, demoAudits } from '../js/model.js';
import { repairList, auditResults, count } from '../js/checks.js';
import { DEMO_TEXT } from '../js/strings.js';

test('units convert both ways', () => {
  assert.equal(toMm(90, 'cm'), 900);
  assert.equal(fromMm(900, 'cm'), 90);
  assert.equal(fromMm(900, 'in'), 35.43);
});

test('typed numbers', () => {
  assert.equal(parseNumber(' 85,5 '), 85.5);
  assert.equal(parseNumber('0'), 0);
  for (const bad of ['', '-3', '1e5', 'abc', '3 4', '.']) assert.equal(parseNumber(bad), null, bad);
});

test('a backup comes back the same', () => {
  const audits = demoAudits(DEMO_TEXT.en);
  assert.deepEqual(readBackup(makeBackup(audits)), audits);
  const mine = newAudit({ name: 'My shop', type: 'shop' });
  assert.deepEqual(cleanAudit(mine), { ...mine, demo: false });
});

test('a bad backup is refused and bad fields are dropped', () => {
  assert.equal(readBackup('not json'), null);
  assert.equal(readBackup('{"audits":[]}'), null);
  const a = cleanAudit({
    id: '"><img src=x>', name: 'X', type: 'castle', created: 'never', done: { '<b>': true, 'a.door_width': true },
    spaces: [
      { id: 'a', kind: 'door', answers: { door_width: 'wide', door_sill: 5, toilet_bars: true, __proto__: 1 }, photos: ['javascript:alert(1)', 'data:image/svg+xml;base64,AAAA', 'data:image/jpeg;base64,AAAA'] },
      { id: 'b', kind: 'dungeon' },
    ],
  });
  assert.match(a.id, /^[a-z0-9]+$/);
  assert.equal(a.type, 'other');
  assert.deepEqual(a.done, { 'a.door_width': true });
  assert.equal(a.spaces.length, 1);
  assert.deepEqual(a.spaces[0].answers, { door_sill: 5 });
  assert.deepEqual(a.spaces[0].photos, ['data:image/jpeg;base64,AAAA']);
});

test('demo data shows every kind of result', () => {
  const [shop, office] = demoAudits(DEMO_TEXT.en);
  assert.equal(repairList(shop)[0].check.id, 'ramp_slope', 'a 1:5 ramp comes before everything else');
  assert.equal(repairList(shop).at(-1).done, true);
  const n = count(auditResults(office));
  assert.ok(n.fix && n.ok && n.recheck && n.todo);
});

test('the offline list has every file the app loads', () => {
  const root = new URL('../', import.meta.url);
  const sw = readFileSync(new URL('sw.js', root), 'utf8');
  const listed = [...sw.match(/FILES = \[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  for (const f of listed) assert.ok(f === './' || existsSync(new URL(f, root)), f);
  const html = readFileSync(new URL('index.html', root), 'utf8');
  const used = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map((m) => m[1]);
  for (const f of ['js/app.js', 'js/checks.js', 'js/model.js', 'js/strings.js', 'js/store.js', 'js/draw.js']) used.push(f);
  for (const f of used) assert.ok(listed.includes(f), `${f} not cached`);
});
