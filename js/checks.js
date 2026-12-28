// Audit rules and maths. No DOM, no network, no user-facing text (that is in strings.js).
//
// Every number comes from the "Harmonised Guidelines and Space Standards for Barrier-Free Built
// Environment", Ministry of Urban Development, February 2016. `ref` is its section number.
// The 2021 edition replaces it and has NOT been compared yet. `nbc` is only the section heading of
// National Building Code 2016 that covers the topic (from the 2025 report on non-negotiable
// standards); NBC's own numbers have not been read.
// `harm` and `effort` are this project's judgement, not part of any standard.

export const STANDARD = { id: 'HG-2016', reviewed: false };

// Order a visitor meets them. Also the tie-break order of the repair list.
export const SPACE_KINDS = ['parking', 'entrance', 'ramp', 'door', 'corridor', 'counter', 'desk', 'lift', 'toilet'];

export const STARTER_SPACES = {
  shop: ['entrance', 'ramp', 'corridor', 'counter'],
  school: ['parking', 'entrance', 'ramp', 'corridor', 'door', 'toilet'],
  workplace: ['parking', 'entrance', 'ramp', 'corridor', 'desk', 'toilet'],
  other: ['entrance', 'door', 'corridor', 'toilet'],
};

const HARM_ORDER = { blocks: 0, danger: 1, hard: 2 };
const EFFORT_ORDER = { low: 0, medium: 1, high: 2 };
export const TOLERANCE_MM = 0.5; // absorbs cm and inch rounding only
const SLOPE_ROUNDING = 1.01; // 1% on a taped slope, so "1:12" typed in whole cm still passes
export const TILT_ERROR_DEG = 0.5; // assumed phone error; readings closer than this are not judged
export const HAND_ROOM_MM = 50; // rule of thumb for hands on the wheels, not from a standard
const TOO_NARROW_MM = 750; // below this we call a gap "blocks" rather than "hard"
const TOO_STEEP = 8; // steeper than 1:8 we say it shuts people out, not only that it is risky

const narrow = (v) => (v < TOO_NARROW_MM ? 'blocks' : 'hard');

// type: mm | m | yesno | slope. `info` answers feed other checks and are never judged.
// `na` lets the user say the thing is not there; only where that is not itself a barrier.
// `gap` marks a width a wheelchair must pass through; `depth` a length it must fit in.
export const CHECKS = [
  { id: 'parking_width', kind: 'parking', type: 'mm', min: 3600, harm: 'hard', effort: 'low', ref: '10.1.5', nbc: 'B-3' },
  { id: 'parking_distance', kind: 'parking', type: 'm', max: 30, harm: 'hard', effort: 'low', ref: '10.1.4', nbc: 'B-3' },
  { id: 'parking_firm', kind: 'parking', type: 'yesno', harm: 'hard', effort: 'medium', ref: '10.1.5', nbc: 'B-3' },

  { id: 'entrance_step', kind: 'entrance', type: 'mm', max: 12, harm: (v) => (v > 25 ? 'blocks' : 'hard'), effort: 'medium', ref: '5.7.3', nbc: 'B-5' },
  { id: 'entrance_door', kind: 'entrance', type: 'mm', min: 900, gap: true, harm: narrow, effort: 'high', ref: '5.4.3', nbc: 'B-5.3' },
  { id: 'entrance_space', kind: 'entrance', type: 'mm', min: 1800, harm: 'hard', effort: 'medium', ref: '5.4.3', nbc: 'B-5' },

  { id: 'ramp_rise', kind: 'ramp', type: 'mm', info: true, ref: '7.2.2', nbc: 'B-6.2' },
  { id: 'ramp_length', kind: 'ramp', type: 'mm', info: true, ref: '7.2.2', nbc: 'B-6.2' },
  { id: 'ramp_slope', kind: 'ramp', type: 'slope', harm: (n) => (n < TOO_STEEP ? 'blocks' : 'danger'), effort: 'high', ref: '7.2.2', nbc: 'B-6.2' },
  { id: 'ramp_width', kind: 'ramp', type: 'mm', min: (a) => rampRule(a.ramp_rise).width, gap: true, harm: narrow, effort: 'high', ref: '7.2.2', nbc: 'B-6.2' },
  { id: 'ramp_run', kind: 'ramp', type: 'mm', max: (a) => rampRule(a.ramp_rise).run, harm: 'hard', effort: 'high', ref: '7.2.2', nbc: 'B-6.2' },
  { id: 'ramp_landing', kind: 'ramp', type: 'mm', min: 1500, harm: 'danger', effort: 'medium', ref: '7.2.5', nbc: 'B-6.2' },
  { id: 'ramp_rails', kind: 'ramp', type: 'yesno', when: (a) => !isNum(a.ramp_rise) || a.ramp_rise > 150, harm: 'danger', effort: 'medium', ref: '7.2.6', nbc: 'B-5.5' },
  { id: 'ramp_grip', kind: 'ramp', type: 'yesno', harm: 'danger', effort: 'low', ref: '7.2.4', nbc: 'B-6.2' },

  { id: 'door_width', kind: 'door', type: 'mm', min: 900, gap: true, harm: narrow, effort: 'high', ref: '5.7.2', nbc: 'B-5.3' },
  { id: 'door_sill', kind: 'door', type: 'mm', max: 12, harm: (v) => (v > 25 ? 'blocks' : 'hard'), effort: 'low', ref: '5.7.3', nbc: 'B-5.3' },
  { id: 'door_handle', na: true, kind: 'door', type: 'mm', min: 850, max: 1100, harm: 'hard', effort: 'low', ref: '5.7.8', nbc: 'B-5.3' },
  { id: 'door_onehand', na: true, kind: 'door', type: 'yesno', harm: 'hard', effort: 'low', ref: '5.7.8', nbc: 'B-5.3' },

  { id: 'corridor_width', kind: 'corridor', type: 'mm', min: 1500, gap: true, harm: narrow, effort: 'medium', ref: '5.5.1', nbc: 'B-5' },
  { id: 'corridor_turn', kind: 'corridor', type: 'mm', min: 1500, harm: 'hard', effort: 'low', ref: '12.2.1', nbc: 'B-5' },
  { id: 'corridor_clear', kind: 'corridor', type: 'yesno', harm: 'danger', effort: 'low', ref: '5.5.3', nbc: 'B-2.6' },

  { id: 'counter_height', kind: 'counter', type: 'mm', max: 800, harm: 'hard', effort: 'medium', ref: '5.11.3', nbc: 'B-10' },
  { id: 'counter_knee', kind: 'counter', type: 'mm', min: 680, harm: 'hard', effort: 'medium', ref: '5.11.3', nbc: 'B-10' },
  { id: 'counter_floor', kind: 'counter', type: 'yesno', harm: 'hard', effort: 'low', ref: '5.11.1', nbc: 'B-10' },

  { id: 'desk_height', kind: 'desk', type: 'mm', max: 800, harm: 'hard', effort: 'low', ref: '5.11.3', nbc: 'B-8.3' },
  { id: 'desk_knee_height', kind: 'desk', type: 'mm', min: 650, harm: 'hard', effort: 'low', ref: '5.11.2', nbc: 'B-8.3' },
  { id: 'desk_knee_width', kind: 'desk', type: 'mm', min: 900, harm: 'hard', effort: 'low', ref: '5.11.2', nbc: 'B-8.3' },
  { id: 'desk_floor', kind: 'desk', type: 'yesno', harm: 'hard', effort: 'low', ref: '5.11.1', nbc: 'B-8.3' },
  { id: 'desk_switch', na: true, kind: 'desk', type: 'mm', min: 600, max: 1100, harm: 'hard', effort: 'low', ref: '5.10.2', nbc: 'B-7' },

  { id: 'lift_door', kind: 'lift', type: 'mm', min: 900, gap: true, harm: narrow, effort: 'high', ref: '7.4.3', nbc: 'B-6.4' },
  { id: 'lift_width', kind: 'lift', type: 'mm', min: 1500, harm: 'hard', effort: 'high', ref: '7.4.2', nbc: 'B-6.4' },
  { id: 'lift_depth', kind: 'lift', type: 'mm', min: 1500, depth: true, harm: 'hard', effort: 'high', ref: '7.4.2', nbc: 'B-6.4' },
  { id: 'lift_buttons', kind: 'lift', type: 'mm', min: 800, max: 1000, harm: 'hard', effort: 'medium', ref: '7.4.4', nbc: 'B-6.4' },
  { id: 'lift_gap', kind: 'lift', type: 'mm', max: 12, harm: 'danger', effort: 'medium', ref: '7.4.3', nbc: 'B-6.4' },

  { id: 'toilet_door', kind: 'toilet', type: 'mm', min: 900, gap: true, harm: narrow, effort: 'high', ref: '8.5.1', nbc: 'B-9' },
  { id: 'toilet_outward', kind: 'toilet', type: 'yesno', harm: 'danger', effort: 'low', ref: '8.5.1', nbc: 'B-9' },
  { id: 'toilet_short', kind: 'toilet', type: 'mm', min: 2000, harm: 'hard', effort: 'high', ref: '8.2', nbc: 'B-9' },
  { id: 'toilet_long', kind: 'toilet', type: 'mm', min: 2200, harm: 'hard', effort: 'high', ref: '8.2', nbc: 'B-9' },
  { id: 'toilet_side', kind: 'toilet', type: 'mm', min: 900, harm: 'hard', effort: 'medium', ref: '8.2', nbc: 'B-9' },
  { id: 'toilet_seat', kind: 'toilet', type: 'mm', min: 450, max: 480, harm: 'hard', effort: 'medium', ref: '8.6', nbc: 'B-9' },
  { id: 'toilet_bars', kind: 'toilet', type: 'yesno', harm: 'danger', effort: 'low', ref: '8.7', nbc: 'B-5.5' },
  { id: 'toilet_alarm', kind: 'toilet', type: 'yesno', harm: 'danger', effort: 'low', ref: '8.7', nbc: 'B-9' },
];

const BY_ID = new Map(CHECKS.map((c) => [c.id, c]));
export const checkById = (id) => BY_ID.get(id);
export const checksFor = (kind) => CHECKS.filter((c) => c.kind === kind);

export const isNum = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0;

// Table 7-1. With no height yet, use the shortest-ramp row, which has the smallest demands.
export function rampRule(riseMm) {
  const h = isNum(riseMm) ? riseMm : 0;
  if (h <= 300) return { ratio: 12, width: 1200, run: 5000 };
  if (h <= 750) return { ratio: 12, width: 1500, run: 9000 };
  if (h <= 3000) return { ratio: 15, width: 1800, run: 9000 };
  return { ratio: 20, width: 1800, run: 9000 };
}

// What to build for a given height. `slope` is measured along the ramp surface, `total` adds
// the flat rests in between, but not the 1500 mm flat areas at the top and bottom.
export function planRamp(riseMm) {
  if (!isNum(riseMm) || riseMm === 0) return null;
  const rule = rampRule(riseMm);
  const horizontal = riseMm * rule.ratio;
  const rests = Math.ceil(horizontal / rule.run - 1e-9) - 1;
  const slope = Math.ceil(Math.hypot(horizontal, riseMm) / 10) * 10;
  return { ...rule, rests, slope, total: slope + rests * 1500 };
}

// Ratio n in "1:n" from height and the length taped along the ramp surface.
export function ratioFromTape(riseMm, surfaceMm) {
  if (!isNum(riseMm) || !isNum(surfaceMm) || riseMm === 0 || surfaceMm <= riseMm) return null;
  return Math.sqrt(surfaceMm ** 2 - riseMm ** 2) / riseMm;
}

export const ratioFromDegrees = (deg) => (deg > 0 ? 1 / Math.tan((deg * Math.PI) / 180) : Infinity);
export const degreesFromRatio = (n) => (Math.atan(1 / n) * 180) / Math.PI;

// "Up" in the phone's own axes, from DeviceOrientation beta and gamma (degrees).
export function upVector(beta, gamma) {
  const b = (beta * Math.PI) / 180;
  const g = (gamma * Math.PI) / 180;
  return [-Math.cos(b) * Math.sin(g), Math.sin(b), Math.cos(b) * Math.cos(g)];
}

export function angleBetween(u, v) {
  const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const cos = dot / (Math.hypot(...u) * Math.hypot(...v));
  return (Math.acos(Math.min(1, Math.max(-1, cos))) * 180) / Math.PI;
}

// Average many readings; `spread` is the furthest reading from the average, in degrees.
export function averageTilt(vectors, zero = [0, 0, 1]) {
  if (!vectors.length) return null;
  const mean = [0, 1, 2].map((i) => vectors.reduce((s, v) => s + v[i], 0) / vectors.length);
  return { mean, deg: angleBetween(mean, zero), spread: Math.max(...vectors.map((v) => angleBetween(v, mean))) };
}

export function limits(check, answers = {}) {
  const get = (v) => (typeof v === 'function' ? v(answers) : v);
  if (check.type === 'slope') return { ratio: rampRule(answers.ramp_rise).ratio };
  return { min: get(check.min), max: get(check.max) };
}

function slopeResult(answers) {
  const { ratio: limit } = limits(BY_ID.get('ramp_slope'), answers);
  const { ramp_rise: rise, ramp_length: length, ramp_tilt: tilt } = answers;
  if (rise === 0) return { status: 'notneeded' };
  if (isNum(rise) && isNum(length)) {
    const ratio = ratioFromTape(rise, length);
    if (ratio === null) return { status: 'invalid' };
    return { status: ratio * SLOPE_ROUNDING >= limit ? 'pass' : 'fail', value: ratio, source: 'tape' };
  }
  if (isNum(tilt)) {
    const ratio = ratioFromDegrees(tilt);
    const off = tilt - degreesFromRatio(limit);
    if (Math.abs(off) <= TILT_ERROR_DEG) return { status: 'recheck', value: ratio, source: 'tilt' };
    return { status: off < 0 ? 'pass' : 'fail', value: ratio, source: 'tilt' };
  }
  return { status: 'todo' };
}

// status: pass | fail | recheck (too close to call) | todo | invalid | na (user said not here)
//         | notneeded (rule does not apply) | info
export function evaluate(check, answers = {}) {
  if (check.info) return { status: 'info', value: answers[check.id] };
  const value = answers[check.id];
  if (value === 'na' && check.na) return { status: 'na' };
  if (check.when && !check.when(answers)) return { status: 'notneeded' };
  if (check.type === 'slope') return slopeResult(answers);
  if (check.type === 'yesno') {
    return typeof value === 'boolean' ? { status: value ? 'pass' : 'fail', value } : { status: 'todo' };
  }
  if (!isNum(value)) return { status: 'todo' };
  const { min, max } = limits(check, answers);
  const ok = (min === undefined || value >= min - TOLERANCE_MM) && (max === undefined || value <= max + TOLERANCE_MM);
  return { status: ok ? 'pass' : 'fail', value };
}

// A likely unit slip, such as typing 90 with mm chosen.
export function looksWrong(check, value) {
  if (check.type !== 'mm' || !isNum(value)) return false;
  if (check.info) return value > 100000;
  const min = typeof check.min === 'function' ? 1200 : check.min;
  if (min !== undefined && value < min * 0.25) return true;
  return value > 100000;
}

export function harmOf(check, value) {
  return typeof check.harm === 'function' ? check.harm(value) : check.harm;
}

// A repair marked done stays a `fail` until it is measured again, but is counted apart.
export const spaceResults = (space, done = {}) =>
  checksFor(space.kind).filter((c) => !c.info).map((check) => {
    const r = evaluate(check, space.answers);
    return { check, space, ...r, done: r.status === 'fail' && !!done[fixKey(space.id, check.id)] };
  });

export const auditResults = (audit) => audit.spaces.flatMap((s) => spaceResults(s, audit.done));

export function count(results) {
  const n = { fix: 0, done: 0, ok: 0, recheck: 0, todo: 0 };
  for (const r of results) {
    if (r.status === 'fail') n[r.done ? 'done' : 'fix']++;
    else if (r.status === 'pass') n.ok++;
    else if (r.status === 'recheck') n.recheck++;
    else if (r.status === 'todo' || r.status === 'invalid') n.todo++;
  }
  return n;
}

export const fixKey = (spaceId, checkId) => `${spaceId}.${checkId}`;

// Repairs: open before done, then harm, then journey order, then the easier job.
export function repairList(audit) {
  return auditResults(audit)
    .filter((r) => r.status === 'fail')
    .map((r) => ({ ...r, harm: harmOf(r.check, r.value) }))
    .sort((a, b) => a.done - b.done
      || HARM_ORDER[a.harm] - HARM_ORDER[b.harm]
      || SPACE_KINDS.indexOf(a.space.kind) - SPACE_KINDS.indexOf(b.space.kind)
      || EFFORT_ORDER[a.check.effort] - EFFORT_ORDER[b.check.effort]);
}

export function chairFit(sizeMm, openingMm, room = HAND_ROOM_MM) {
  if (!isNum(sizeMm) || !isNum(openingMm) || sizeMm === 0) return null;
  const spare = openingMm - sizeMm;
  return { spare, verdict: spare < 0 ? 'no' : spare < room ? 'tight' : 'fits' };
}

// Every measured gap in the audit against one wheelchair.
export function chairReport(audit, chair) {
  const rows = [];
  for (const space of audit.spaces) {
    for (const check of checksFor(space.kind)) {
      const size = check.gap ? chair.width : check.depth ? chair.length : 0;
      const fit = chairFit(size, space.answers[check.id], check.depth ? 0 : HAND_ROOM_MM);
      if (fit) rows.push({ space, check, value: space.answers[check.id], ...fit });
    }
  }
  return rows;
}
