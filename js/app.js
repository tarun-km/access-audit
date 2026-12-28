// Screens and events. Rules are in checks.js, text in strings.js, data shape in model.js.
import {
  SPACE_KINDS, checkById, checksFor, evaluate, limits, planRamp, ratioFromDegrees, looksWrong, upVector, averageTilt,
  spaceResults, auditResults, count, repairList, fixKey, chairReport, isNum,
} from './checks.js';
import { TYPES, UNITS, toMm, fromMm, parseNumber, newAudit, newSpace, newId, makeBackup, readBackup, demoAudits } from './model.js';
import { UI, LANGUAGES, KIND_TEXT, CHECK_TEXT, DEMO_TEXT, fill } from './strings.js';
import { loadAudits, saveAudit, deleteAudit, loadSettings, saveSettings } from './store.js';
import { heroDrawing, rampDrawing, KIND_ICONS, icon } from './draw.js';

const saved = loadSettings();
const settings = {
  lang: saved.lang in LANGUAGES ? saved.lang : navigator.language?.startsWith('hi') ? 'hi' : 'en',
  size: [1, 2, 3].includes(saved.size) ? saved.size : 1,
  unit: saved.unit in UNITS ? saved.unit : 'cm',
  chair: { width: isNum(saved.chair?.width) ? saved.chair.width : 0, length: isNum(saved.chair?.length) ? saved.chair.length : 0 },
  seeded: saved.seeded === true,
};
let audits = [];

const $ = (sel, root = document) => root.querySelector(sel);
const main = $('#main');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const t = (key, vars) => fill(UI[settings.lang][key] ?? UI.en[key], vars);
const ct = (id) => CHECK_TEXT[id][settings.lang] ?? CHECK_TEXT[id].en;
const kindName = (k) => KIND_TEXT[k][settings.lang];
const spaceName = (s) => s.name || kindName(s.kind);

// ---------- numbers ----------
const unitWord = () => ({ mm: 'mm', cm: 'cm', in: 'in' })[settings.unit];
const len = (mm) => `${fromMm(mm, settings.unit)} ${unitWord()}`;
const longLen = (mm) => (settings.unit === 'in' ? `${(Math.ceil(mm / 30.48) / 10).toFixed(1)} ft` : `${(Math.ceil(mm / 10) / 100).toFixed(2)} m`);
const ratio = (n) => (n >= 200 ? '0' : n.toFixed(1).replace(/\.0$/, ''));
const amount = (check, v) => (check.type === 'm' ? `${v} m` : len(v));

function limitWords(check, answers) {
  const l = limits(check, answers);
  return {
    ratio: l.ratio,
    ...(l.min !== undefined && { min: amount(check, l.min) }),
    ...(l.max !== undefined && { max: amount(check, l.max) }),
  };
}
function needText(check, answers) {
  const w = limitWords(check, answers);
  if (check.type === 'yesno') return t('needYes');
  if (check.type === 'slope') return t('needSlope', w);
  if (w.min && w.max) return t('needRange', w);
  return w.min ? t('needMin', w) : t('needMax', w);
}
function valueText(check, v) {
  if (check.type === 'yesno') return v ? t('yes') : t('no');
  if (check.type === 'slope') return v >= 200 ? t('tiltFlat') : `1:${ratio(v)}`;
  return amount(check, v);
}
function planText(rise) {
  const p = planRamp(rise);
  if (!p) return [];
  return [
    t('rampPlan', { rise: len(rise), length: longLen(p.slope), width: len(p.width) }),
    ...(p.rests ? [t('rampRests', { n: p.rests, total: longLen(p.total) })] : []),
    t('rampEnds'), t('rampIndoor'),
  ];
}
function fixText(r) {
  const base = fill(ct(r.check.id).fix, limitWords(r.check, r.space.answers));
  const rise = r.check.id === 'entrance_step' ? r.value : r.check.id === 'ramp_slope' ? r.space.answers.ramp_rise : 0;
  return { base, extra: planText(rise) };
}

// ---------- pieces ----------
const MARK = { pass: '✓', done: '✓', fail: '✕', recheck: '?', todo: '○', invalid: '!', na: '–', notneeded: '–' };
const badge = (status) => `<span class="badge ${status}"><span aria-hidden="true">${MARK[status]}</span> ${t(`s_${status}`)}</span>`;
const ticks = (results) => `<div class="ticks" aria-hidden="true">${results.filter((r) => !['na', 'notneeded'].includes(r.status)).map((r) => `<i class="${r.done ? 'done' : r.status}"></i>`).join('')}</div>`;
function countLine(results) {
  const n = count(results);
  return ['fix', 'done', 'ok', 'recheck', 'todo'].filter((k) => n[k] || k === 'fix').map((k) => `<span class="n ${k}">${t(`n_${k}`, { n: n[k] })}</span>`).join(' ');
}
const refText = (check) => `${t('ref', { ref: check.ref })}. ${t('refNbc', { nbc: check.nbc.replace('-', '\u2011') })}.`; // no line break inside "B-6.2"
const measured = (r, wrap = (v) => v) => t(r.check.type === 'yesno' ? 'youSaid' : 'youHave', { value: wrap(valueText(r.check, r.value)) });
const needed = (check, answers) => t('needed', { need: needText(check, answers) });
const date = (iso) => new Date(iso).toLocaleDateString(settings.lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const link = (href, text, cls = 'btn') => `<a class="${cls}" href="${href}">${text}</a>`;
const disclaimer = () => `<aside class="card plain"><h2>${t('disclaimerTitle')}</h2><p>${t('disclaimer')}</p>${t('draftLang') ? `<p>${t('draftLang')}</p>` : ''}</aside>`;

let toastTimer;
function toast(text) {
  $('#toast').textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('#toast').textContent = ''; }, 6000);
}

// ---------- saving ----------
const pending = new Map();
let saveTimer;
async function flush() {
  clearTimeout(saveTimer);
  const list = [...pending.values()];
  pending.clear();
  try { await Promise.all(list.map(saveAudit)); } catch { toast(t('saveFail')); }
}
function changed(audit) {
  pending.set(audit.id, audit);
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 400);
}
addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });

// ---------- screens ----------
function home() {
  const cards = audits.toSorted?.((a, b) => b.created.localeCompare(a.created)) ?? [...audits].sort((a, b) => b.created.localeCompare(a.created));
  return {
    title: t('app'), html: `
    <section class="hero">
      <div><h1 tabindex="-1">${t('heroTitle')}</h1><p>${t('heroText')}</p>${link('#/new', t('newAudit'), 'btn dark big')}</div>
      ${heroDrawing}
    </section>
    <h2>${t('yourAudits')}</h2>
    ${cards.length ? `<ul class="grid">${cards.map((a) => {
    const res = auditResults(a);
    return `<li class="card"><p class="small">${a.demo ? t('demo') : `${t(`type_${a.type}`)}, ${date(a.created)}`}</p>
      <h3><a class="cover" href="#/a/${a.id}">${esc(a.name)}</a></h3>${ticks(res)}<p>${countLine(res)}</p></li>`;
  }).join('')}</ul>` : `<p>${t('noAudits')}</p>`}
    <p class="small">${t('offline')}</p>`,
  };
}

function newScreen() {
  return {
    title: t('newAudit'), back: '#/', html: `
    <h1 tabindex="-1">${t('newAudit')}</h1>
    <form class="card" data-form="new" novalidate>
      <label class="field"><span>${t('nameLabel')}</span><small id="name-hint">${t('nameHint')}</small><input name="name" maxlength="120" aria-describedby="name-hint name-err" autocomplete="off"></label>
      <p class="error" id="name-err" role="alert"></p>
      <fieldset class="field"><legend>${t('typeLabel')}</legend><div class="pills">${TYPES.map((k, i) => `<label class="pill"><input type="radio" name="type" value="${k}" ${i ? '' : 'checked'}><span>${t(`type_${k}`)}</span></label>`).join('')}</div></fieldset>
      <label class="field"><span>${t('byLabel')}</span><input name="by" maxlength="120" autocomplete="name"></label>
      <button class="btn dark big">${t('create')}</button>
    </form>`,
  };
}

function auditScreen(a) {
  const res = auditResults(a);
  return {
    title: a.name, back: '#/', html: `
    <h1 tabindex="-1">${esc(a.name)}</h1>
    ${a.demo ? `<p class="small">${t('demo')}</p>` : ''}
    <section class="card blue">${ticks(res)}<p class="lead">${countLine(res)}</p>
      <div class="row">${link(`#/a/${a.id}/repairs`, t('seeRepairs'), 'btn dark')}${link(`#/a/${a.id}/report`, t('report'))}${a.type === 'workplace' ? link(`#/a/${a.id}/letter`, t('letter')) : ''}</div></section>
    <h2>${t('places')}</h2><p>${t('placesHint')}</p>
    <ul class="grid">${a.spaces.map((s) => {
    const r = spaceResults(s, a.done);
    return `<li class="card"><div class="head">${icon(KIND_ICONS[s.kind])}<h3><a class="cover" href="#/a/${a.id}/s/${s.id}">${esc(spaceName(s))}</a></h3></div>${s.name ? `<p class="small">${kindName(s.kind)}</p>` : ''}${ticks(r)}<p>${countLine(r)}</p></li>`;
  }).join('')}</ul>
    <h2>${t('addPlace')}</h2><p>${t('addHint')}</p>
    <div class="pills">${SPACE_KINDS.map((k) => `<button class="btn" data-act="add" data-kind="${k}">${icon(KIND_ICONS[k])}${kindName(k)}</button>`).join('')}</div>
    <p class="end"><button class="btn danger" data-act="del-audit">${t('deleteAudit')}</button></p>`,
  };
}

function checkCard(space, c) {
  const text = ct(c.id);
  const v = space.answers[c.id];
  const id = `q-${c.id}`;
  let input = '';
  if (c.type === 'yesno') {
    input = `<div class="pills">${[true, false].map((b) => `<label class="pill"><input type="radio" name="${c.id}" value="${b}" ${v === b ? 'checked' : ''}><span>${t(b ? 'yes' : 'no')}</span></label>`).join('')}</div>`;
  } else if (c.type !== 'slope') {
    const shown = isNum(v) ? (c.type === 'm' ? v : fromMm(v, settings.unit)) : '';
    input = `<div class="measure"><input id="${id}" type="text" inputmode="decimal" autocomplete="off" name="${c.id}" value="${shown}" aria-describedby="${id}-how ${id}-err"><span>${c.type === 'm' ? 'm' : unitWord()}</span></div>`;
  }
  const na = c.na ? `<label class="tick"><input type="checkbox" data-na="${c.id}" ${v === 'na' ? 'checked' : ''}><span>${t('notHere')}</span></label>` : '';
  const how = `<p class="how" id="${id}-how">${text.how}</p>`;
  const foot = `<p class="error" id="${id}-err" role="alert"></p><div class="verdict" aria-live="polite"></div>`;
  if (c.type === 'yesno') return `<fieldset class="card check" data-check="${c.id}" aria-describedby="${id}-how"><legend>${text.q}</legend>${how}${input}${na}${foot}</fieldset>`;
  const heading = c.type === 'slope' ? `<h2 class="q">${text.q}</h2>` : `<label class="q" for="${id}">${text.q}</label>`;
  return `<section class="card check" data-check="${c.id}">${heading}${how}${input}${na}${foot}${c.type === 'slope' ? '<div class="ramp-plan"></div>' : ''}</section>`;
}

const tiltTool = () => `<section class="card blue" id="tilt"><h2>${t('tiltTitle')}</h2>
  <ol><li>${t('tiltStep1')}</li><li>${t('tiltStep2')}</li></ol>
  <div class="row"><button class="btn" data-act="tilt-zero">${t('tiltZero')}</button><button class="btn dark" data-act="tilt-read">${t('tiltRead')}</button></div>
  <p class="lead" id="tilt-out" role="status"></p><p class="small">${t('tiltLimit')}</p>
  <button class="btn" data-act="tilt-clear" hidden>${t('tiltClear')}</button></section>`;

function photosHtml(s) {
  return s.photos.map((p, i) => `<li><img src="${p}" alt="${esc(t('photoAlt', { n: i + 1, name: spaceName(s) }))}"><button class="btn" data-act="del-photo" data-i="${i}">${t('removePhoto', { n: i + 1 })}</button></li>`).join('');
}

function spaceScreen(a, s) {
  const next = a.spaces[a.spaces.indexOf(s) + 1];
  return {
    title: spaceName(s), back: `#/a/${a.id}`, html: `
    <p class="small">${esc(a.name)}</p>
    <h1 tabindex="-1">${esc(spaceName(s))}</h1>
    <div id="progress"></div>
    <div class="checks" data-space="${s.id}">${checksFor(s.kind).map((c) => checkCard(s, c) + (c.id === 'ramp_slope' ? tiltTool() : '')).join('')}</div>
    <section class="card"><h2>${t('photos')}</h2><p class="how">${t('photoHint')}</p><ul class="photos">${photosHtml(s)}</ul>
      <label class="btn file"><input type="file" accept="image/*" data-file="photo"><span>${t('addPhoto')}</span></label>
      <label class="field"><span>${t('note')}</span><textarea data-field="note" rows="3" maxlength="2000">${esc(s.note)}</textarea></label>
      <label class="field"><span>${t('placeName')}</span><small>${t('placeNameHint')}</small><input data-field="name" maxlength="120" value="${esc(s.name)}" autocomplete="off"></label></section>
    <div class="row">${next ? link(`#/a/${a.id}/s/${next.id}`, t('nextPlace', { name: esc(spaceName(next)) }), 'btn dark big') : link(`#/a/${a.id}/repairs`, t('finish'), 'btn dark big')}</div>
    <p class="end"><button class="btn danger" data-act="del-space">${t('deletePlace')}</button></p>`,
    after: () => refreshSpace(s),
  };
}

// Redraw verdicts without touching the inputs, so typing is never interrupted.
function refreshSpace(s) {
  if (!$(`[data-space="${s.id}"]`)) return;
  const res = spaceResults(s, current.audit.done);
  $('#progress').innerHTML = `${ticks(res)}<p>${countLine(res)}</p>`;
  for (const card of document.querySelectorAll('.check')) {
    const check = checkById(card.dataset.check);
    if (check.info) continue;
    const r = evaluate(check, s.answers);
    const bits = [badge(r.status)];
    if (check.type === 'slope') {
      if (isNum(r.value)) bits.push(`<strong>${valueText(check, r.value)}</strong> <span>${t(`slopeFrom_${r.source}`)}.</span>`);
      if (r.status === 'todo') bits.push(`<span>${t('slopeWait')}</span>`);
      if (r.status === 'invalid') bits.push(`<span>${t('invalidRamp')}</span>`);
      if (r.status === 'recheck') bits.push(`<span>${t('recheckRamp')}</span>`);
    }
    if (!['na', 'notneeded'].includes(r.status)) bits.push(`<span>${needed(check, s.answers)}</span>`);
    const html = `<p>${bits.join(' ')}</p><p class="small">${refText(check)}</p>`;
    const box = $('.verdict', card);
    if (box.dataset.html !== html) { box.innerHTML = html; box.dataset.html = html; }
    if (check.type === 'slope') $('.ramp-plan', card).innerHTML = rampPlanHtml(s.answers, r);
  }
  const clear = $('[data-act="tilt-clear"]');
  if (clear) clear.hidden = !isNum(s.answers.ramp_tilt);
}

function rampPlanHtml(answers, r) {
  const plan = planRamp(answers.ramp_rise);
  if (!plan || r.status === 'pass') return '';
  const lines = planText(answers.ramp_rise);
  return `<figure>${rampDrawing({
    rise: answers.ramp_rise, surface: r.source === 'tape' ? answers.ramp_length : 0, needed: plan.slope,
    alt: esc(lines[0]),
  })}<figcaption><span class="key now-key" ${r.source === 'tape' ? '' : 'hidden'}>${t('rampNow')}: ${longLen(answers.ramp_length || 0)}</span> <span class="key">${t('rampNeeded')}: ${longLen(plan.slope)}</span> <span class="small">${t('rampDrawing')}</span></figcaption></figure>${lines.map((l) => `<p>${l}</p>`).join('')}`;
}

const repairItem = (a, r, i) => {
  const f = fixText(r);
  const key = fixKey(r.space.id, r.check.id);
  return `<li class="card repair ${r.harm} ${r.done ? 'done' : ''}">
    <p class="small"><span class="tag ${r.harm}">${t(`harm_${r.harm}`)}</span> <span class="tag">${t(`effort_${r.check.effort}`)}</span></p>
    <h2><span class="num">${i + 1}</span> ${esc(ct(r.check.id).short)}</h2><p class="small">${esc(spaceName(r.space))}</p>
    <p>${measured(r, (v) => `<strong>${v}</strong>`)}. ${needed(r.check, r.space.answers)}.</p>
    <p class="fix">${f.base}</p>${f.extra.map((l) => `<p class="small">${l}</p>`).join('')}
    <p class="small">${refText(r.check)}</p>
    <div class="row no-print"><label class="tick"><input type="checkbox" data-done="${key}" ${r.done ? 'checked' : ''}><span>${t('markDone')}</span></label>${link(`#/a/${a.id}/s/${r.space.id}`, t('again'))}</div></li>`;
};

function chairPanel(a) {
  if (!settings.chair.width) return `<section class="card"><h2>${t('chair')}</h2><p>${t('chairHint')}</p>${link('#/settings', t('chairSet'))}</section>`;
  const rows = chairReport(a, settings.chair);
  return `<section class="card"><h2>${t('chair')}</h2><p>${t('chairWidth')}: <strong>${len(settings.chair.width)}</strong></p>
    ${rows.length ? `<ul class="fits">${rows.map((r) => `<li><span class="badge ${{ fits: 'pass', tight: 'recheck', no: 'fail' }[r.verdict]}">${t(`fit_${r.verdict}`)}</span> <span>${esc(spaceName(r.space))}: ${ct(r.check.id).short}, ${len(r.value)}. ${t(r.spare < 0 ? 'fitShort' : 'fitSpare', { spare: len(Math.abs(r.spare)) })}.</span></li>`).join('')}</ul>` : `<p>${t('chairNone')}</p>`}
    <p class="small">${t('chairNote')}</p>${link('#/settings', t('chairSet'))}</section>`;
}

function repairsScreen(a) {
  const list = repairList(a);
  const res = auditResults(a);
  const n = count(res);
  const again = res.filter((r) => r.status === 'recheck');
  return {
    title: t('repairs'), back: `#/a/${a.id}`, html: `
    <p class="small">${esc(a.name)}</p><h1 tabindex="-1">${t('repairs')}</h1>
    ${list.length ? `<p>${t('whyOrder')}</p>` : `<p class="lead">${t('repairsNone')}</p>`}
    ${n.todo ? `<p>${t('repairsLeft', { n: n.todo })}</p>` : ''}
    <ol class="repairs">${list.map((r, i) => repairItem(a, r, i)).join('')}</ol>
    ${again.length ? `<section class="card"><h2>${t('recheckTitle')}</h2><ul>${again.map((r) => `<li>${link(`#/a/${a.id}/s/${r.space.id}`, `${esc(spaceName(r.space))}: ${ct(r.check.id).short}`, '')}. ${t('recheckRamp')}</li>`).join('')}</ul></section>` : ''}
    ${chairPanel(a)}
    ${list.length ? `<p class="small">${t('effortNote')} ${t('doneHint')}</p>` : ''}
    <div class="row">${link(`#/a/${a.id}/report`, t('report'), 'btn dark big')}${a.type === 'workplace' ? link(`#/a/${a.id}/letter`, t('letter'), 'btn big') : ''}</div>`,
  };
}

function reportScreen(a) {
  const res = auditResults(a);
  const list = repairList(a);
  return {
    title: t('report'), back: `#/a/${a.id}`, html: `
    <div class="row no-print"><button class="btn dark" data-act="print">${t('reportPrint')}</button><button class="btn" data-act="share">${t('reportShare')}</button></div>
    <article class="report">
      <p class="small">${t('reportTitle')}${a.demo ? `. ${t('demo')}` : ''}</p><h1 tabindex="-1">${esc(a.name)}</h1>
      <p>${t('reportDate', { date: date(a.created) })}${a.by ? `. ${t('reportBy', { name: esc(a.by) })}` : ''}</p>
      ${ticks(res)}<p class="lead">${countLine(res)}</p>
      ${disclaimer()}
      <h2>${t('repairs')}</h2>${list.length ? `<ol class="plain-list">${list.map((r) => {
    const f = fixText(r);
    return `<li><strong>${esc(spaceName(r.space))}: ${ct(r.check.id).short}</strong>${r.done ? ` (${t('markDone')})` : ''}<br>${t(`harm_${r.harm}`)}. ${t(`effort_${r.check.effort}`)}. ${measured(r)}. ${needed(r.check, r.space.answers)}.<br>${[f.base, ...f.extra].join(' ')}</li>`;
  }).join('')}</ol>` : `<p>${t('repairsNone')}</p>`}
      <h2>${t('reportAll')}</h2>
      ${a.spaces.map((s) => `<section class="place"><h3>${esc(spaceName(s))}</h3>
        <div class="scroll" tabindex="0" role="region" aria-label="${esc(spaceName(s))}"><table><thead><tr><th scope="col">${t('col_what')}</th><th scope="col">${t('col_measured')}</th><th scope="col">${t('col_needed')}</th><th scope="col">${t('col_result')}</th><th scope="col">${t('col_ref')}</th></tr></thead><tbody>
        ${spaceResults(s, a.done).map((r) => `<tr><th scope="row">${ct(r.check.id).short}</th><td>${r.value === undefined ? '' : valueText(r.check, r.value)}</td><td>${needText(r.check, s.answers)}</td><td>${badge(r.done ? 'done' : r.status)}</td><td>${r.check.ref}</td></tr>`).join('')}</tbody></table></div>
        ${s.note ? `<p><strong>${t('note')}:</strong> ${esc(s.note)}</p>` : ''}
        ${s.photos.length ? `<div class="photos">${s.photos.map((p, i) => `<img src="${p}" alt="${esc(t('photoAlt', { n: i + 1, name: spaceName(s) }))}">`).join('')}</div>` : ''}</section>`).join('')}
    </article>`,
  };
}

function reportText(a) {
  const items = repairList(a).map((r, i) => `${i + 1}. ${spaceName(r.space)}: ${ct(r.check.id).short}${r.done ? ` (${t('markDone')})` : ''}\n   ${measured(r)}. ${needed(r.check, r.space.answers)}.\n   ${fixText(r).base}`);
  return [`${t('reportTitle')}: ${a.name}`, t('reportDate', { date: date(a.created) }), '', ...(items.length ? items : [t('repairsNone')]), '', t('disclaimer')].join('\n');
}

function letterText(a, from, to) {
  const list = repairList(a).filter((r) => !r.done).map((r, i) => t('letterItem', { n: i + 1, place: spaceName(r.space), what: ct(r.check.id).short + '.', value: valueText(r.check, r.value), need: needText(r.check, r.space.answers) })).join('\n');
  return t('letterBody', { to: to || t('letterNobody'), from: from || t('letterMe'), date: date(new Date().toISOString()), place: a.name, list });
}

function letterScreen(a) {
  const any = repairList(a).some((r) => !r.done);
  return {
    title: t('letter'), back: `#/a/${a.id}`, html: `
    <h1 tabindex="-1">${t('letterTitle')}</h1><p>${any ? t('letterIntro') : t('letterEmpty')}</p>
    ${any ? `<div class="card" data-letter><p><span class="tag">${t('letterDraft')}</span></p>
      <label class="field"><span>${t('letterTo')}</span><input name="to" autocomplete="off"></label>
      <label class="field"><span>${t('letterFrom')}</span><input name="from" autocomplete="name"></label>
      <label class="field"><span>${t('letterLabel')}</span><textarea id="letter" rows="22">${esc(letterText(a, '', ''))}</textarea></label>
      <button class="btn dark" data-act="copy-letter">${t('letterCopy')}</button></div>` : ''}`,
  };
}

function settingsScreen(backTo) {
  const pills = (name, items, now) => `<div class="pills">${items.map(([v, label]) => `<label class="pill"><input type="radio" name="${name}" value="${v}" data-setting ${String(now) === String(v) ? 'checked' : ''}><span>${label}</span></label>`).join('')}</div>`;
  const size = (k) => (settings.chair[k] ? fromMm(settings.chair[k], settings.unit) : '');
  return {
    title: t('settings'), back: backTo, html: `
    <h1 tabindex="-1">${t('settings')}</h1>
    <fieldset class="card"><legend>${t('language')}</legend>${pills('lang', Object.entries(LANGUAGES), settings.lang)}${t('draftLang') ? `<p class="small">${t('draftLang')}</p>` : ''}</fieldset>
    <fieldset class="card"><legend>${t('textSize')}</legend>${pills('size', [1, 2, 3].map((n) => [n, t(`size_${n}`)]), settings.size)}</fieldset>
    <fieldset class="card"><legend>${t('unit')}</legend>${pills('unit', Object.keys(UNITS).map((u) => [u, t(`unit_${u}`)]), settings.unit)}</fieldset>
    <section class="card"><h2>${t('chair')}</h2><p>${t('chairHint')}</p>
      ${['width', 'length'].map((k) => `<label class="field"><span>${t(k === 'width' ? 'chairWidth' : 'chairLength')}</span><span class="measure"><input type="text" inputmode="decimal" data-chair="${k}" value="${size(k)}" autocomplete="off" aria-describedby="chair-err"><span>${unitWord()}</span></span></label>`).join('')}
      <p class="error" id="chair-err" role="alert"></p></section>
    <section class="card"><h2>${t('backup')}</h2><p>${t('backupHint')}</p><div class="row"><button class="btn" data-act="backup">${t('backupSave')}</button>
      <label class="btn file"><input type="file" accept="application/json,.json" data-file="backup"><span>${t('backupLoad')}</span></label>
      <button class="btn" data-act="demo">${t('demoAgain')}</button></div></section>
    <section class="card plain"><h2>${t('about')}</h2><p>${t('disclaimer')}</p></section>`,
  };
}

// ---------- routing ----------
let current = {};
let beforeSettings = '#/';
function route() {
  const [p, id, sub, sid] = location.hash.replace(/^#\/?/, '').split('/');
  const audit = p === 'a' ? audits.find((a) => a.id === id) : undefined;
  const space = sub === 's' ? audit?.spaces.find((s) => s.id === sid) : undefined;
  if (p !== 'settings') beforeSettings = location.hash || '#/';
  current = { audit, space };
  if (p === 'new') return newScreen();
  if (p === 'settings') return settingsScreen(beforeSettings);
  if (audit) {
    if (space) return spaceScreen(audit, space);
    const page = { repairs: repairsScreen, report: reportScreen, letter: letterScreen }[sub];
    return (page ?? auditScreen)(audit);
  }
  return home();
}

function render({ focus = true } = {}) {
  document.documentElement.lang = settings.lang;
  document.documentElement.dataset.size = settings.size;
  const s = route();
  document.title = s.title === t('app') ? s.title : `${s.title} | ${t('app')}`;
  $('#skip').textContent = t('skip');
  $('#top').innerHTML = `${s.back ? link(s.back, `<span aria-hidden="true">←</span> ${t('back')}`) : `<span class="brand">${icon(KIND_ICONS.ramp)}${t('app')}</span>`}
    ${location.hash.startsWith('#/settings') ? '' : link('#/settings', t('settings'))}`;
  main.innerHTML = s.html;
  s.after?.();
  if (focus) { scrollTo(0, 0); $('h1', main)?.focus({ preventScroll: true }); }
}
addEventListener('hashchange', () => { if (location.hash !== '#main') { flush(); render(); } });

// ---------- phone tilt ----------
let zero;
async function readTilt() {
  if (typeof DeviceOrientationEvent === 'undefined') return null;
  if (DeviceOrientationEvent.requestPermission) {
    try { if (await DeviceOrientationEvent.requestPermission() !== 'granted') return null; } catch { return null; }
  }
  const got = [];
  const on = (e) => { if (e.beta !== null && e.gamma !== null) got.push(upVector(e.beta, e.gamma)); };
  addEventListener('deviceorientation', on);
  await new Promise((r) => setTimeout(r, 1800));
  removeEventListener('deviceorientation', on);
  return averageTilt(got, zero);
}
async function tilt(kind) {
  const { audit, space } = current;
  const out = $('#tilt-out');
  out.textContent = t('tiltHold');
  if (kind === 'zero') zero = undefined;
  const r = await readTilt();
  if (current.space !== space) return;
  if (!r) { out.textContent = t('tiltNone'); return; }
  if (r.spread > 1) { out.textContent = t('tiltMoved'); return; }
  if (kind === 'zero') { zero = r.mean; out.textContent = t('tiltZeroDone'); return; }
  const deg = Math.round(r.deg * 10) / 10;
  space.answers.ramp_tilt = deg;
  changed(audit);
  out.textContent = deg < 0.3 ? t('tiltFlat') : t('tiltDone', { deg, ratio: ratio(ratioFromDegrees(deg)) });
  refreshSpace(space);
}

// ---------- actions ----------
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch { toast(t('copyFail')); }
}
async function addDemo() {
  for (const d of demoAudits(DEMO_TEXT[settings.lang])) {
    audits = [...audits.filter((a) => a.id !== d.id), d];
    changed(d);
  }
  await flush();
}
const actions = {
  add({ kind }) {
    const s = newSpace(kind);
    const list = current.audit.spaces;
    const order = SPACE_KINDS.indexOf(kind);
    const at = list.findIndex((x) => SPACE_KINDS.indexOf(x.kind) > order);
    list.splice(at < 0 ? list.length : at, 0, s);
    changed(current.audit);
    location.hash = `#/a/${current.audit.id}/s/${s.id}`;
  },
  async 'del-audit'() {
    const { audit } = current;
    if (!confirm(t('deleteAuditAsk', { name: audit.name }))) return;
    pending.delete(audit.id);
    try { await deleteAudit(audit.id); } catch { toast(t('saveFail')); return; }
    audits = audits.filter((a) => a !== audit);
    location.hash = '#/';
  },
  'del-space'() {
    const { audit, space } = current;
    if (!confirm(t('deletePlaceAsk', { name: spaceName(space) }))) return;
    audit.spaces.splice(audit.spaces.indexOf(space), 1);
    changed(audit);
    location.hash = `#/a/${audit.id}`;
  },
  'del-photo'({ i }) {
    current.space.photos.splice(Number(i), 1);
    changed(current.audit);
    $('.photos').innerHTML = photosHtml(current.space);
    $('[data-file="photo"]').focus();
  },
  'tilt-zero': () => tilt('zero'),
  'tilt-read': () => tilt('read'),
  'tilt-clear'() {
    delete current.space.answers.ramp_tilt;
    changed(current.audit);
    $('#tilt-out').textContent = '';
    refreshSpace(current.space);
    $('[data-act="tilt-read"]').focus();
  },
  print: () => print(),
  async share() {
    const text = reportText(current.audit);
    if (!navigator.share) return copy(text);
    try { await navigator.share({ title: current.audit.name, text }); } catch (e) { if (e.name !== 'AbortError') copy(text); }
  },
  'copy-letter': () => copy($('#letter').value),
  async backup() {
    await flush();
    const url = URL.createObjectURL(new Blob([makeBackup(audits)], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `access-audit-${new Date().toISOString().slice(0, 10)}.json` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  },
  async demo() { await addDemo(); toast(t('demoDone')); },
};
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (el) actions[el.dataset.act](el.dataset);
});

document.addEventListener('submit', (e) => {
  if (e.target.dataset.form !== 'new') return;
  e.preventDefault();
  const f = new FormData(e.target);
  const name = f.get('name').trim();
  if (!name) { $('#name-err').textContent = t('nameNeeded'); $('[name="name"]').focus(); return; }
  const a = newAudit({ name, type: f.get('type'), by: f.get('by').trim() });
  audits.push(a);
  changed(a);
  location.replace(`#/a/${a.id}`);
});

// Numbers are stored at once; the verdict waits until typing pauses so screen readers are not flooded.
let verdictTimer;
function setNumber(input) {
  const { audit, space } = current;
  const check = checkById(input.name);
  const text = input.value.trim();
  const n = parseNumber(text);
  const value = n === null ? undefined : check.type === 'm' ? n : toMm(n, settings.unit);
  if (value === undefined) delete space.answers[check.id]; else space.answers[check.id] = value;
  const na = $(`[data-na="${check.id}"]`);
  if (na) na.checked = false;
  changed(audit);
  clearTimeout(verdictTimer);
  verdictTimer = setTimeout(() => {
    if (current.space !== space) return;
    const bad = text && n === null;
    input.setAttribute('aria-invalid', String(!!bad));
    $(`#q-${check.id}-err`).textContent = bad ? t('notNumber') : looksWrong(check, value) ? t('unitSlip', { unit: t(`unit_${settings.unit}`).toLowerCase() }) : '';
    refreshSpace(space);
  }, 500);
}

let letterEdited = false;
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.closest('.check') && el.type === 'text') return setNumber(el);
  if (el.dataset.field) { current.space[el.dataset.field] = el.dataset.field === 'name' ? el.value.trim() : el.value; return changed(current.audit); }
  if (el.id === 'letter') { letterEdited = true; return undefined; }
  if (el.closest('[data-letter]') && !letterEdited) $('#letter').value = letterText(current.audit, $('[name="from"]').value.trim(), $('[name="to"]').value.trim());
  if (el.dataset.chair) {
    const n = parseNumber(el.value);
    $('#chair-err').textContent = el.value.trim() && n === null ? t('notNumber') : '';
    settings.chair[el.dataset.chair] = n === null ? 0 : toMm(n, settings.unit);
    saveSettings(settings);
  }
  return undefined;
});
addEventListener('hashchange', () => { letterEdited = false; });

document.addEventListener('change', async (e) => {
  const el = e.target;
  const { audit, space } = current;
  if ('setting' in el.dataset) {
    settings[el.name] = el.name === 'size' ? Number(el.value) : el.value;
    saveSettings(settings);
    render({ focus: false });
    $(`[name="${el.name}"]:checked`).focus();
  } else if (el.closest('.check') && el.type === 'radio') {
    space.answers[el.name] = el.value === 'true';
    const na = $(`[data-na="${el.name}"]`);
    if (na) na.checked = false;
    changed(audit); refreshSpace(space);
  } else if (el.dataset.na) {
    const card = el.closest('.check');
    if (el.checked) space.answers[el.dataset.na] = 'na'; else delete space.answers[el.dataset.na];
    for (const i of card.querySelectorAll('input:not([data-na])')) { if (i.type === 'radio') i.checked = false; else i.value = ''; }
    $('.error', card).textContent = '';
    changed(audit); refreshSpace(space);
  } else if (el.dataset.done) {
    if (el.checked) audit.done[el.dataset.done] = true; else delete audit.done[el.dataset.done];
    changed(audit);
    render({ focus: false });
    $(`[data-done="${el.dataset.done}"]`)?.focus();
  } else if (el.dataset.file === 'photo' && el.files[0]) {
    const file = el.files[0];
    el.value = '';
    if (space.photos.length >= 6) { toast(t('photoMax')); return; }
    try { space.photos.push(await shrink(file)); } catch { toast(t('photoBad')); return; }
    changed(audit);
    if (current.space === space) $('.photos').innerHTML = photosHtml(space);
  } else if (el.dataset.file === 'backup' && el.files[0]) {
    const list = readBackup(await el.files[0].text());
    el.value = '';
    if (!list) { toast(t('backupBad')); return; }
    for (const a of list) {
      if (audits.some((x) => x.id === a.id)) a.id = newId();
      audits.push(a); changed(a);
    }
    await flush();
    toast(t('backupDone', { n: list.length }));
  }
});

// Redrawing the picture also drops hidden data such as the GPS position.
async function shrink(file) {
  const img = await createImageBitmap(file);
  const k = Math.min(1, 1000 / Math.max(img.width, img.height));
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.7);
}

// ---------- start ----------
try { audits = await loadAudits(); } catch { toast(t('saveFail')); }
if (!settings.seeded) {
  await addDemo();
  settings.seeded = true;
  saveSettings(settings);
}
render({ focus: false });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
