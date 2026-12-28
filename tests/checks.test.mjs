// Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CHECKS, SPACE_KINDS, checkById, evaluate, rampRule, planRamp, ratioFromTape, ratioFromDegrees, degreesFromRatio,
  upVector, averageTilt, repairList, count, auditResults, chairFit, chairReport, looksWrong,
} from '../js/checks.js';

const run = (id, answers) => evaluate(checkById(id), answers).status;
const one = (id, v) => run(id, { [id]: v });

test('ramp table follows section 7.2.2, including the edges', () => {
  const row = (h) => Object.values(rampRule(h)).join('/');
  assert.equal(row(150), '12/1200/5000');
  assert.equal(row(300), '12/1200/5000');
  assert.equal(row(301), '12/1500/9000');
  assert.equal(row(750), '12/1500/9000');
  assert.equal(row(751), '15/1800/9000');
  assert.equal(row(3000), '15/1800/9000');
  assert.equal(row(3001), '20/1800/9000');
});

test('the same slope can pass for a low ramp and fail for a high one', () => {
  assert.equal(run('ramp_slope', { ramp_rise: 300, ramp_length: 300 * 13 }), 'pass');
  assert.equal(run('ramp_slope', { ramp_rise: 900, ramp_length: 900 * 13 }), 'fail');
});

test('ramp width limit follows ramp height', () => {
  assert.equal(run('ramp_width', { ramp_rise: 200, ramp_width: 1300 }), 'pass');
  assert.equal(run('ramp_width', { ramp_rise: 500, ramp_width: 1300 }), 'fail');
});

test('the ramp we tell people to build passes our own check', () => {
  for (const rise of [20, 150, 300, 301, 450, 750, 751, 1200, 3000, 3500]) {
    const plan = planRamp(rise);
    assert.equal(run('ramp_slope', { ramp_rise: rise, ramp_length: plan.slope }), 'pass', `rise ${rise}`);
    assert.ok((plan.slope / (plan.rests + 1)) <= plan.run + 60, `rests for ${rise}`);
  }
  assert.equal(planRamp(450).slope, 5420);
  assert.equal(planRamp(0), null);
});

test('impossible or missing ramp measurements are not judged', () => {
  assert.equal(ratioFromTape(500, 400), null);
  assert.equal(run('ramp_slope', { ramp_rise: 500, ramp_length: 400 }), 'invalid');
  assert.equal(run('ramp_slope', { ramp_rise: 500 }), 'todo');
  assert.equal(run('ramp_slope', { ramp_rise: 0 }), 'notneeded');
});

test('phone tilt near the limit asks for a tape; the tape wins when both exist', () => {
  assert.ok(Math.abs(degreesFromRatio(12) - 4.76) < 0.01);
  assert.ok(Math.abs(ratioFromDegrees(degreesFromRatio(12)) - 12) < 1e-9);
  assert.equal(run('ramp_slope', { ramp_tilt: 4.9 }), 'recheck');
  assert.equal(run('ramp_slope', { ramp_tilt: 4.5 }), 'recheck');
  assert.equal(run('ramp_slope', { ramp_tilt: 3 }), 'pass');
  assert.equal(run('ramp_slope', { ramp_tilt: 8 }), 'fail');
  assert.equal(run('ramp_slope', { ramp_tilt: 3, ramp_rise: 450, ramp_length: 2400 }), 'fail');
});

test('tilt is the same whichever way the phone points, and zero removes a camera bump', () => {
  assert.ok(Math.abs(averageTilt([upVector(6, 0)]).deg - 6) < 1e-9);
  assert.ok(Math.abs(averageTilt([upVector(0, 6)]).deg - 6) < 1e-9);
  assert.ok(Math.abs(averageTilt([upVector(-6, 0)]).deg - 6) < 1e-9);
  const zeroed = averageTilt([upVector(7, 0)], upVector(1, 0));
  assert.ok(Math.abs(zeroed.deg - 6) < 1e-9);
  assert.ok(averageTilt([upVector(0, 0), upVector(10, 0)]).spread > 4);
  assert.equal(averageTilt([]), null);
});

test('limits are inclusive, with room only for rounding', () => {
  assert.equal(one('door_width', 900), 'pass');
  assert.equal(one('door_width', 35.43 * 25.4), 'pass');
  assert.equal(one('door_width', 898), 'fail');
  assert.equal(one('toilet_seat', 449), 'fail');
  assert.equal(one('toilet_seat', 465), 'pass');
  assert.equal(one('toilet_seat', 490), 'fail');
  assert.equal(one('entrance_step', 0), 'pass');
});

test('unanswered is never a pass or a fail', () => {
  for (const c of CHECKS.filter((x) => !x.info)) assert.equal(evaluate(c, {}).status, 'todo', c.id);
  assert.equal(one('door_handle', 'na'), 'na');
  assert.equal(one('ramp_rails', 'na'), 'todo', 'a missing rail is a problem, not "not here"');
  assert.equal(one('door_width', -5), 'todo');
  assert.equal(one('door_width', NaN), 'todo');
});

test('rails are not demanded on a very low ramp', () => {
  assert.equal(run('ramp_rails', { ramp_rise: 100, ramp_rails: false }), 'notneeded');
  assert.equal(run('ramp_rails', { ramp_rise: 200, ramp_rails: false }), 'fail');
});

const audit = {
  done: { 'a.entrance_step': true },
  spaces: [
    { id: 't', kind: 'toilet', answers: { toilet_door: 600, toilet_bars: false } },
    { id: 'c', kind: 'counter', answers: { counter_height: 1000 } },
    { id: 'a', kind: 'entrance', answers: { entrance_step: 150, entrance_door: 700 } },
  ],
};

test('repairs: blocked first, then danger, then hard; journey order; done last', () => {
  assert.deepEqual(repairList(audit).map((r) => r.check.id),
    ['entrance_door', 'toilet_door', 'toilet_bars', 'counter_height', 'entrance_step']);
});

test('counts cover every check that applies', () => {
  assert.deepEqual(count(auditResults(audit)), { fix: 4, done: 1, ok: 0, recheck: 0, todo: 9 });
});

test('chair fit is separate from the standard', () => {
  assert.equal(chairFit(650, 640).verdict, 'no');
  assert.equal(chairFit(650, 680).verdict, 'tight');
  assert.equal(chairFit(650, 700).verdict, 'fits');
  assert.equal(chairFit(0, 700), null);
  assert.deepEqual(chairReport(audit, { width: 650, length: 0 }).map((r) => r.verdict), ['no', 'fits']);
});

test('a likely unit slip is noticed', () => {
  assert.ok(looksWrong(checkById('door_width'), 90));
  assert.ok(!looksWrong(checkById('door_width'), 600));
  assert.ok(!looksWrong(checkById('entrance_step'), 0));
});

test('every check is complete', () => {
  assert.equal(new Set(CHECKS.map((c) => c.id)).size, CHECKS.length);
  for (const c of CHECKS) {
    assert.ok(SPACE_KINDS.includes(c.kind), c.id);
    assert.match(c.ref, /^\d+\.\d+(\.\d+)?$/, c.id);
    if (!c.info) assert.ok(c.harm && c.effort, c.id);
  }
});
