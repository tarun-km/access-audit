// Pure audit logic: no DOM, no network. Shared by the app and the tests.
// Thresholds and clause references are defaults that must be checked against
// the Harmonised Guidelines 2021 and NBC 2016 before a report is used as evidence.

export const AREAS = ['entrance', 'ramp', 'door', 'corridor', 'toilet'];

// Each check: id, area, kind ('number' | 'yes_no'), and a rule.
// number: pass when value >= min (or <= max). yes_no: pass when answer === expect.
export const CHECKS = [
  { id: 'entrance_step', area: 'entrance', kind: 'yes_no', expect: false, severity: 5, cost: 'medium',
    clause: { en: 'Harmonised Guidelines 2021: level entry or ramp at the entrance', hi: 'Harmonised Guidelines 2021: प्रवेश पर समतल रास्ता या रैम्प' },
    label: { en: 'Is there a step at the entrance with no ramp or lift?', hi: 'क्या प्रवेश पर सीढ़ी है और रैम्प या लिफ्ट नहीं है?' },
    fix: { en: 'Build a ramp or lift, or provide a level alternative entrance.', hi: 'रैम्प या लिफ्ट बनवाएँ, या समतल वैकल्पिक प्रवेश दें।' } },
  { id: 'ramp_slope', area: 'ramp', kind: 'number', unit: 'ratio', max: 1 / 12, severity: 5, cost: 'high',
    clause: { en: 'Harmonised Guidelines 2021: maximum ramp gradient 1:12', hi: 'Harmonised Guidelines 2021: रैम्प का अधिकतम ढलान 1:12' },
    label: { en: 'Ramp gradient (rise ÷ run), must be 1:12 or flatter', hi: 'रैम्प ढलान (ऊँचाई ÷ लंबाई), 1:12 या उससे कम' },
    fix: { en: 'Lengthen the ramp so the gradient is 1:12 or flatter, with landings.', hi: 'रैम्प लंबा करें ताकि ढलान 1:12 या कम हो, बीच में आराम स्थल (landing) रखें।' } },
  { id: 'ramp_width', area: 'ramp', kind: 'number', unit: 'mm', min: 1200, severity: 4, cost: 'high',
    clause: { en: 'Harmonised Guidelines 2021: minimum ramp width 1200 mm', hi: 'Harmonised Guidelines 2021: रैम्प की न्यूनतम चौड़ाई 1200 mm' },
    label: { en: 'Ramp clear width (mm), must be at least 1200', hi: 'रैम्प की साफ़ चौड़ाई (mm), कम से कम 1200' },
    fix: { en: 'Widen the ramp to at least 1200 mm clear.', hi: 'रैम्प की चौड़ाई कम से कम 1200 mm साफ़ रखें।' } },
  { id: 'ramp_handrail', area: 'ramp', kind: 'yes_no', expect: true, severity: 4, cost: 'medium',
    clause: { en: 'Harmonised Guidelines 2021: handrails on both sides of a ramp', hi: 'Harmonised Guidelines 2021: रैम्प के दोनों ओर हैंडरेल' },
    label: { en: 'Does the ramp have handrails on both sides?', hi: 'क्या रैम्प के दोनों ओर हैंडरेल हैं?' },
    fix: { en: 'Install continuous handrails on both sides, at two heights if possible.', hi: 'दोनों ओर लगातार हैंडरेल लगाएँ।' } },
  { id: 'ramp_landing', area: 'ramp', kind: 'yes_no', expect: true, severity: 4, cost: 'medium',
    clause: { en: 'Harmonised Guidelines 2021: level landings at top and bottom of a ramp', hi: 'Harmonised Guidelines 2021: रैम्प के ऊपर और नीचे समतल आराम स्थल' },
    label: { en: 'Is there a flat landing at the top and bottom of the ramp?', hi: 'क्या रैम्प के ऊपर और नीचे समतल जगह है?' },
    fix: { en: 'Add level landings at the top and bottom so wheelchairs can stop and turn.', hi: 'ऊपर और नीचे समतल जगह बनाएँ ताकि व्हीलचेयर रुक और मुड़ सके।' } },
  { id: 'door_width', area: 'door', kind: 'number', unit: 'mm', min: 900, severity: 4, cost: 'medium',
    clause: { en: 'Harmonised Guidelines 2021: minimum clear door width 900 mm', hi: 'Harmonised Guidelines 2021: दरवाज़े की न्यूनतम साफ़ चौड़ाई 900 mm' },
    label: { en: 'Main door clear width (mm), must be at least 900', hi: 'मुख्य दरवाज़े की साफ़ चौड़ाई (mm), कम से कम 900' },
    fix: { en: 'Widen the doorway to 900 mm clear, or add a wider accessible door.', hi: 'दरवाज़े की साफ़ चौड़ाई 900 mm करें, या चौड़ा सुलभ दरवाज़ा लगाएँ।' } },
  { id: 'corridor_width', area: 'corridor', kind: 'number', unit: 'mm', min: 1200, severity: 3, cost: 'high',
    clause: { en: 'Harmonised Guidelines 2021: corridor width 1200 mm for wheelchair passage', hi: 'Harmonised Guidelines 2021: व्हीलचेयर के लिए गलियारा 1200 mm' },
    label: { en: 'Narrowest corridor clear width (mm), must be at least 1200', hi: 'सबसे संकरे गलियारे की साफ़ चौड़ाई (mm), कम से कम 1200' },
    fix: { en: 'Clear obstacles or widen the corridor to 1200 mm.', hi: 'रुकावटें हटाएँ या गलियारा 1200 mm करें।' } },
  { id: 'toilet_door_width', area: 'toilet', kind: 'number', unit: 'mm', min: 900, severity: 4, cost: 'medium',
    clause: { en: 'NBC 2016 Part 3 / Harmonised Guidelines 2021: accessible toilet door 900 mm', hi: 'NBC 2016 भाग 3 / Harmonised Guidelines 2021: सुलभ शौचालय का दरवाज़ा 900 mm' },
    label: { en: 'Accessible toilet door clear width (mm), at least 900', hi: 'सुलभ शौचालय के दरवाज़े की साफ़ चौड़ाई (mm), कम से कम 900' },
    fix: { en: 'Widen the toilet door to 900 mm clear, opening outward.', hi: 'शौचालय का दरवाज़ा 900 mm साफ़ करें।' } },
  { id: 'toilet_grab_rails', area: 'toilet', kind: 'yes_no', expect: true, severity: 4, cost: 'low',
    clause: { en: 'Harmonised Guidelines 2021: grab rails beside the toilet pan', hi: 'Harmonised Guidelines 2021: शौचालय के पास ग्रैब रेल' },
    label: { en: 'Are there grab rails beside the toilet?', hi: 'क्या शौचालय के पास ग्रैब रेल हैं?' },
    fix: { en: 'Fix a grab rail on the side wall beside the pan.', hi: 'शौचालय के पास की दीवार पर ग्रैब रेल लगाएँ।' } },
];

const COST_ORDER = { low: 0, medium: 1, high: 2 };
const EPS = 1e-9;

// answers: { [check.id]: number | boolean | undefined }
// number checks take the measured value in mm (or slope ratio rise/run for ramp_slope).
export function evaluateCheck(check, value) {
  if (value === undefined || value === null || value === '' || Number.isNaN(value)) {
    return { id: check.id, status: 'unchecked' };
  }
  if (check.kind === 'yes_no') {
    return { id: check.id, status: value === check.expect ? 'pass' : 'fail', value };
  }
  // Small tolerance so exactly-1:12 is not failed by floating-point error.
  const ok = check.min !== undefined ? value >= check.min - EPS : value <= check.max + EPS;
  return { id: check.id, status: ok ? 'pass' : 'fail', value };
}

// Slope from a rise and a run in the same unit. Returns rise/run; run must be > 0.
export function slopeRatio(riseMm, runMm) {
  if (!(runMm > 0) || !(riseMm >= 0)) return undefined;
  return riseMm / runMm;
}

// Convert a phone inclinometer reading (degrees) to rise/run.
export function slopeFromDegrees(deg) {
  if (!Number.isFinite(deg)) return undefined;
  return Math.tan((Math.abs(deg) * Math.PI) / 180);
}

// Failed items only, ranked: most severe first, then cheapest fix first.
export function rankFixes(results) {
  const byId = new Map(CHECKS.map((c) => [c.id, c]));
  return results
    .filter((r) => r.status === 'fail')
    .map((r) => ({ ...byId.get(r.id), result: r }))
    .sort((a, b) => b.severity - a.severity || COST_ORDER[a.cost] - COST_ORDER[b.cost]);
}

export function summarise(results) {
  const counts = { pass: 0, fail: 0, unchecked: 0 };
  for (const r of results) counts[r.status]++;
  const checked = counts.pass + counts.fail;
  return { ...counts, total: results.length, score: checked ? Math.round((100 * counts.pass) / checked) : null };
}

// Format a measured value for display.
export function formatValue(check, value) {
  if (value === undefined) return '';
  if (check.kind === 'yes_no') return value ? 'Yes' : 'No';
  if (check.unit === 'ratio') return `1:${(1 / value).toFixed(1)}`;
  return `${value} ${check.unit}`;
}
