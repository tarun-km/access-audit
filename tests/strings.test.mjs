import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHECKS, SPACE_KINDS, limits } from '../js/checks.js';
import { UI, LANGUAGES, KIND_TEXT, CHECK_TEXT, DEMO_TEXT, fill } from '../js/strings.js';

const slots = (s) => [...new Set(s.match(/\{\w+\}/g) ?? [])].sort().join();
const langs = Object.keys(LANGUAGES);

test('every language has the same interface text and the same {slots}', () => {
  for (const lang of langs) {
    assert.deepEqual(Object.keys(UI[lang]).sort(), Object.keys(UI.en).sort(), lang);
    for (const k of Object.keys(UI.en)) assert.equal(slots(UI[lang][k]), slots(UI.en[k]), `${lang}.${k}`);
    assert.deepEqual(Object.keys(DEMO_TEXT[lang]), Object.keys(DEMO_TEXT.en));
  }
});

test('every check and place has text in every language', () => {
  assert.deepEqual(Object.keys(CHECK_TEXT).sort(), CHECKS.map((c) => c.id).sort());
  assert.deepEqual(Object.keys(KIND_TEXT).sort(), [...SPACE_KINDS].sort());
  for (const c of CHECKS) for (const lang of langs) {
    const row = CHECK_TEXT[c.id][lang];
    assert.ok(row.q && row.how && row.short, `${c.id}.${lang}`);
    if (!c.info) assert.ok(row.fix, `${c.id}.${lang} fix`);
    assert.equal(slots(row.fix), slots(CHECK_TEXT[c.id].en.fix), `${c.id}.${lang}`);
  }
});

test('repair text only uses limits its check really has', () => {
  for (const c of CHECKS.filter((x) => !x.info)) {
    const has = Object.entries(limits(c, {})).filter(([, v]) => v !== undefined).map(([k]) => k);
    for (const slot of (CHECK_TEXT[c.id].en.fix.match(/\{(\w+)\}/g) ?? [])) assert.ok(has.includes(slot.slice(1, -1)), `${c.id} ${slot}`);
  }
});

test('the app code asks only for text that exists', () => {
  const src = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  for (const [, key] of src.matchAll(/\bt\('(\w+)'/g)) assert.ok(key in UI.en, `missing text: ${key}`);
});

test('fill replaces known slots and leaves the rest', () => {
  assert.equal(fill('{a} of {b}', { a: 1 }), '1 of {b}');
});
