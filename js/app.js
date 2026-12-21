import { AREAS, CHECKS, evaluateCheck, slopeRatio, slopeFromDegrees, rankFixes, summarise, formatValue } from './checks.js';

const STRINGS = {
  en: {
    title: 'Access Audit Lite', lang: 'हिन्दी', reset: 'Reset', show: 'Show fix list', print: 'Save as PDF / Print',
    readAngle: 'Read angle', useSlope: 'Use this slope', rise: 'Rise (mm)', run: 'Run (mm)',
    noSensor: 'Phone angle sensor not available. Enter rise and run instead.',
    angleGot: (d) => `Angle ${d.toFixed(1)}°`, angleWait: 'Hold still…',
    slopeSet: (r) => `Gradient set to ${r}`,
    area: { entrance: 'Entrance', ramp: 'Ramp', door: 'Doors', corridor: 'Corridors', toilet: 'Toilets' },
    status: { pass: 'Pass', fail: 'Fail', unchecked: 'Not checked' },
    fixesTitle: 'Fix list, most important first', noFix: 'No failed items. Check the unanswered ones.',
    cost: { low: 'Low cost', medium: 'Medium cost', high: 'High cost' },
    score: 'Score', checked: 'checked', clause: 'Reference', yes: 'Yes', no: 'No', unitMm: 'mm',
    reportTitle: 'Accessibility self-audit report', date: 'Date',
  },
  hi: {
    title: 'एक्सेस ऑडिट लाइट', lang: 'English', reset: 'रीसेट', show: 'सुधार सूची दिखाएँ', print: 'PDF सहेजें / प्रिंट',
    readAngle: 'कोण पढ़ें', useSlope: 'यह ढलान उपयोग करें', rise: 'ऊँचाई (mm)', run: 'लंबाई (mm)',
    noSensor: 'फ़ोन का कोण सेंसर उपलब्ध नहीं है। ऊँचाई और लंबाई भरें।',
    angleGot: (d) => `कोण ${d.toFixed(1)}°`, angleWait: 'स्थिर रखें…',
    slopeSet: (r) => `ढलान ${r} सेट किया`,
    area: { entrance: 'प्रवेश', ramp: 'रैम्प', door: 'दरवाज़े', corridor: 'गलियारे', toilet: 'शौचालय' },
    status: { pass: 'ठीक', fail: 'सुधार ज़रूरी', unchecked: 'जाँचा नहीं' },
    fixesTitle: 'सुधार सूची, सबसे ज़रूरी पहले', noFix: 'कोई विफल आइटम नहीं। बिना उत्तर वाले आइटम जाँचें।',
    cost: { low: 'कम खर्च', medium: 'मध्यम खर्च', high: 'अधिक खर्च' },
    score: 'स्कोर', checked: 'जाँचे गए', clause: 'संदर्भ', yes: 'हाँ', no: 'नहीं', unitMm: 'mm',
    reportTitle: 'एक्सेसिबिलिटी स्व-ऑडिट रिपोर्ट', date: 'तारीख',
  },
};

const KEY = 'access-audit-lite:v1';
let lang = localStorage.getItem(KEY + ':lang') || 'en';
let answers = JSON.parse(localStorage.getItem(KEY) || '{}');
const $ = (id) => document.getElementById(id);
const t = () => STRINGS[lang];
const pick = (obj) => obj[lang] ?? obj.en;

function save() { localStorage.setItem(KEY, JSON.stringify(answers)); }

function renderForm() {
  const form = $('audit');
  form.innerHTML = '';
  for (const area of AREAS) {
    const fs = document.createElement('fieldset');
    const lg = document.createElement('legend');
    lg.textContent = t().area[area];
    fs.append(lg);
    for (const c of CHECKS.filter((x) => x.area === area)) {
      const wrap = document.createElement('div');
      wrap.className = 'check';
      const label = document.createElement('label');
      label.className = 'q';
      label.htmlFor = `in-${c.id}`;
      label.textContent = pick(c.label);
      const clause = document.createElement('div');
      clause.className = 'clause';
      clause.textContent = `${t().clause}: ${pick(c.clause)}`;
      wrap.append(label, clause);
      const row = document.createElement('div');
      row.className = 'row';
      if (c.kind === 'yes_no') {
        const sel = document.createElement('select');
        sel.id = `in-${c.id}`;
        sel.innerHTML = `<option value="">—</option><option value="yes">${t().yes}</option><option value="no">${t().no}</option>`;
        sel.value = answers[c.id] === undefined ? '' : answers[c.id] ? 'yes' : 'no';
        sel.addEventListener('change', () => {
          answers[c.id] = sel.value === '' ? undefined : sel.value === 'yes';
          save(); renderStatus(c);
        });
        row.append(sel);
      } else {
        const inp = document.createElement('input');
        inp.type = 'number'; inp.inputMode = 'decimal'; inp.id = `in-${c.id}`; inp.min = '0';
        inp.value = answers[c.id] ?? '';
        if (c.unit === 'ratio') inp.step = '0.001';
        inp.addEventListener('input', () => {
          const v = inp.value === '' ? undefined : Number(inp.value);
          answers[c.id] = v;
          save(); renderStatus(c);
        });
        row.append(inp);
        const unit = document.createElement('span');
        unit.className = 'note';
        unit.textContent = c.unit === 'ratio' ? '' : t().unitMm;
        row.append(unit);
      }
      const st = document.createElement('span');
      st.id = `st-${c.id}`;
      row.append(st);
      wrap.append(row);
      fs.append(wrap);
      renderStatus(c);
    }
    form.append(fs);
  }
}

function renderStatus(c) {
  const el = $(`st-${c.id}`);
  if (!el) return;
  const r = evaluateCheck(c, answers[c.id]);
  el.className = `badge ${r.status}`;
  el.textContent = t().status[r.status];
}

function results() {
  return CHECKS.map((c) => evaluateCheck(c, answers[c.id]));
}

function renderReport() {
  const out = $('report');
  out.innerHTML = '';
  const res = results();
  const sum = summarise(res);
  const h = document.createElement('h2');
  h.textContent = t().reportTitle;
  const meta = document.createElement('p');
  meta.className = 'note';
  meta.textContent = `${t().date}: ${new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN')} · ${t().score}: ${sum.score ?? '—'}/100 (${sum.pass + sum.fail}/${sum.total} ${t().checked})`;
  out.append(h, meta);
  const fixes = rankFixes(res);
  const fh = document.createElement('h2');
  fh.textContent = t().fixesTitle;
  out.append(fh);
  if (!fixes.length) {
    const p = document.createElement('p');
    p.textContent = t().noFix;
    out.append(p);
    return;
  }
  fixes.forEach((f, i) => {
    const d = document.createElement('div');
    d.className = 'fix';
    const title = document.createElement('strong');
    title.textContent = `${i + 1}. ${pick(f.fix)}`;
    const detail = document.createElement('div');
    detail.className = 'note';
    detail.textContent = `${pick(f.label)} — ${formatValue(f, f.result.value)} · ${t().cost[f.cost]} · ${t().clause}: ${pick(f.clause)}`;
    d.append(title, detail);
    out.append(d);
  });
}

function applyLang() {
  document.documentElement.lang = lang;
  $('title').textContent = t().title;
  document.title = t().title;
  $('lang').textContent = t().lang;
  $('reset').textContent = t().reset;
  $('show').textContent = t().show;
  $('print').textContent = t().print;
  $('slope-read').textContent = t().readAngle;
  $('slope-apply').textContent = t().useSlope;
  $('l-rise').textContent = t().rise;
  $('l-run').textContent = t().run;
  renderForm();
  renderReport();
}

// Phone tilt: when the phone lies flat on the ramp, beta/gamma give the slope.
// Uses the angle with the larger magnitude, which is the ramp direction.
$('slope-read').addEventListener('click', async () => {
  const out = $('slope-out');
  if (typeof DeviceOrientationEvent === 'undefined') { out.textContent = t().noSensor; return; }
  try {
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      if ((await DeviceOrientationEvent.requestPermission()) !== 'granted') { out.textContent = t().noSensor; return; }
    }
  } catch { out.textContent = t().noSensor; return; }
  out.textContent = t().angleWait;
  const handler = (e) => {
    if (e.beta === null || e.gamma === null) return;
    window.removeEventListener('deviceorientation', handler);
    const deg = Math.abs(e.beta) >= Math.abs(e.gamma) ? e.beta : e.gamma;
    const ratio = slopeFromDegrees(deg);
    out.textContent = t().angleGot(Math.abs(deg));
    out.dataset.ratio = String(ratio);
  };
  window.addEventListener('deviceorientation', handler);
  setTimeout(() => window.removeEventListener('deviceorientation', handler), 5000);
});

$('slope-apply').addEventListener('click', () => {
  const rise = Number($('rise').value);
  const run = Number($('run').value);
  const ratio = slopeRatio(rise, run);
  const sensorRatio = Number($('slope-out').dataset.ratio);
  const value = ratio !== undefined ? ratio : Number.isFinite(sensorRatio) ? sensorRatio : undefined;
  if (value === undefined) return;
  answers.ramp_slope = value;
  save();
  const c = CHECKS.find((x) => x.id === 'ramp_slope');
  const inp = $('in-ramp_slope');
  if (inp) inp.value = value.toFixed(4);
  renderStatus(c);
  $('slope-out').textContent = t().slopeSet(formatValue(c, value));
});

$('lang').addEventListener('click', () => {
  lang = lang === 'en' ? 'hi' : 'en';
  localStorage.setItem(KEY + ':lang', lang);
  applyLang();
});

$('reset').addEventListener('click', () => {
  if (!confirm(lang === 'hi' ? 'सभी उत्तर मिटाएँ?' : 'Clear all answers?')) return;
  answers = {};
  save();
  applyLang();
});

$('show').addEventListener('click', renderReport);
$('print').addEventListener('click', () => { renderReport(); window.print(); });

applyLang();
