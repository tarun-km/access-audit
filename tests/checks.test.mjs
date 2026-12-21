// Run with: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHECKS, evaluateCheck, slopeRatio, slopeFromDegrees, rankFixes, summarise, formatValue } from '../js/checks.js';

const byId = (id) => CHECKS.find((c) => c.id === id);

test('ramp slope: 1:12 passes, steeper fails, flatter passes', () => {
  const c = byId('ramp_slope');
  assert.equal(evaluateCheck(c, slopeRatio(100, 1200)).status, 'pass');
  assert.equal(evaluateCheck(c, slopeRatio(100, 1000)).status, 'fail');
  assert.equal(evaluateCheck(c, slopeRatio(50, 1200)).status, 'pass');
});

test('slope from degrees matches rise/run', () => {
  const ratio = slopeFromDegrees(Math.atan(1 / 12) * 180 / Math.PI);
  assert.ok(Math.abs(ratio - 1 / 12) < 1e-9);
  assert.equal(evaluateCheck(byId('ramp_slope'), ratio).status, 'pass');
});

test('slopeRatio rejects zero run and negative rise', () => {
  assert.equal(slopeRatio(100, 0), undefined);
  assert.equal(slopeRatio(-1, 100), undefined);
});

test('widths: minimum thresholds are inclusive', () => {
  assert.equal(evaluateCheck(byId('door_width'), 900).status, 'pass');
  assert.equal(evaluateCheck(byId('door_width'), 899).status, 'fail');
  assert.equal(evaluateCheck(byId('ramp_width'), 1199).status, 'fail');
});

test('yes/no checks respect expected answer', () => {
  assert.equal(evaluateCheck(byId('entrance_step'), false).status, 'pass');
  assert.equal(evaluateCheck(byId('entrance_step'), true).status, 'fail');
  assert.equal(evaluateCheck(byId('ramp_handrail'), true).status, 'pass');
});

test('unanswered items are unchecked, not failed', () => {
  for (const c of CHECKS) {
    assert.equal(evaluateCheck(c, undefined).status, 'unchecked');
  }
});

test('rankFixes: failed only, most severe first, cheaper first on ties', () => {
  // Every check fails: yes/no wrong answer; minimums below min; slope steeper than 1:12.
  const results = CHECKS.map((c) => evaluateCheck(c, c.kind === 'yes_no' ? !c.expect : c.min !== undefined ? c.min - 1 : 0.5));
  const fixes = rankFixes(results);
  assert.equal(fixes.length, CHECKS.length);
  for (let i = 1; i < fixes.length; i++) {
    assert.ok(fixes[i - 1].severity >= fixes[i].severity);
  }
  const fiveFirst = fixes.filter((f) => f.severity === 5);
  assert.deepEqual(fiveFirst.map((f) => f.cost), [...fiveFirst.map((f) => f.cost)].sort((a, b) => ({ low: 0, medium: 1, high: 2 })[a] - ({ low: 0, medium: 1, high: 2 })[b]));
});

test('summarise: score ignores unchecked items', () => {
  const results = [
    { id: 'a', status: 'pass' }, { id: 'b', status: 'fail' }, { id: 'c', status: 'unchecked' },
  ];
  const s = summarise(results);
  assert.equal(s.score, 50);
  assert.equal(s.unchecked, 1);
  assert.equal(summarise([{ id: 'x', status: 'unchecked' }]).score, null);
});

test('formatValue shows ratio as 1:n and mm with unit', () => {
  assert.equal(formatValue(byId('ramp_slope'), 1 / 12), '1:12.0');
  assert.equal(formatValue(byId('door_width'), 850), '850 mm');
  assert.equal(formatValue(byId('ramp_handrail'), true), 'Yes');
});

test('every check has bilingual text and a clause reference', () => {
  for (const c of CHECKS) {
    for (const k of ['label', 'fix', 'clause']) {
      assert.ok(c[k].en && c[k].hi, `${c.id}.${k} missing a language`);
    }
  }
});
