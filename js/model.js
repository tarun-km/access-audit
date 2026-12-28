// Shape of the saved data, units, demo data and safe loading of backup files. No DOM.
import { SPACE_KINDS, STARTER_SPACES, checkById, isNum } from './checks.js';

export const UNITS = { mm: 1, cm: 10, in: 25.4 };
export const TYPES = Object.keys(STARTER_SPACES);

export const toMm = (n, unit) => n * UNITS[unit];
export function fromMm(mm, unit) {
  const digits = unit === 'mm' ? 0 : unit === 'cm' ? 1 : 2;
  return Number((mm / UNITS[unit]).toFixed(digits));
}

// Text typed by a person to a number. Accepts a decimal comma. Null when it is not a number.
export function parseNumber(text) {
  const s = String(text).trim().replace(',', '.');
  if (!/^\d+(\.\d*)?$|^\.\d+$/.test(s)) return null;
  return Number(s);
}

export const newId = () => Math.random().toString(36).slice(2, 10);

export function newSpace(kind, name = '') {
  return { id: newId(), kind, name, answers: {}, note: '', photos: [] };
}

export function newAudit({ name, type, by = '' }) {
  return {
    id: newId(), name, type, by, created: new Date().toISOString(), done: {},
    spaces: STARTER_SPACES[type].map((k) => newSpace(k)),
  };
}

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const PHOTO = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
const ID = /^[A-Za-z0-9-]{1,40}$/;

function cleanAnswers(raw, kind) {
  const out = {};
  for (const [id, v] of Object.entries(raw && typeof raw === 'object' ? raw : {})) {
    if (id === 'ramp_tilt' && kind === 'ramp') { if (isNum(v) && v < 90) out[id] = v; continue; }
    const check = checkById(id);
    if (!check || check.kind !== kind) continue;
    if ((v === 'na' && check.na) || (check.type === 'yesno' ? typeof v === 'boolean' : isNum(v))) out[id] = v;
  }
  return out;
}

// Rebuild an audit from untrusted JSON, keeping only known fields. Null when it is not an audit.
export function cleanAudit(raw) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.spaces) || !str(raw.name, 120).trim()) return null;
  const spaces = raw.spaces.filter((s) => s && SPACE_KINDS.includes(s.kind)).slice(0, 200).map((s) => ({
    id: ID.test(s.id) ? s.id : newId(),
    kind: s.kind,
    name: str(s.name, 120),
    answers: cleanAnswers(s.answers, s.kind),
    note: str(s.note, 2000),
    photos: (Array.isArray(s.photos) ? s.photos : []).filter((p) => typeof p === 'string' && PHOTO.test(p)).slice(0, 6),
  }));
  const done = {};
  for (const [k, v] of Object.entries(raw.done && typeof raw.done === 'object' ? raw.done : {})) {
    if (v === true && /^[A-Za-z0-9-]+\.[a-z_]+$/.test(k)) done[k] = true;
  }
  return {
    id: ID.test(raw.id) ? raw.id : newId(),
    name: str(raw.name, 120), by: str(raw.by, 120),
    type: TYPES.includes(raw.type) ? raw.type : 'other',
    created: Number.isNaN(Date.parse(raw.created)) ? new Date().toISOString() : new Date(raw.created).toISOString(),
    demo: raw.demo === true, done, spaces,
  };
}

export const BACKUP_FORMAT = 'access-audit-lite/1';
export const makeBackup = (audits) => JSON.stringify({ format: BACKUP_FORMAT, saved: new Date().toISOString(), audits });

export function readBackup(text) {
  let raw;
  try { raw = JSON.parse(text); } catch { return null; }
  if (raw?.format !== BACKUP_FORMAT || !Array.isArray(raw.audits)) return null;
  return raw.audits.map(cleanAudit).filter(Boolean);
}

// Invented places. Ids are fixed so docs and screenshots can link to them.
export function demoAudits(names) {
  const s = (id, kind, answers, note = '') => ({ id, kind, name: names[id] ?? '', answers, note, photos: [] });
  return [
    {
      id: 'demo-shop', name: names.shop, by: '', type: 'shop', demo: true, created: '2026-12-20T05:30:00.000Z',
      done: { 'aisle.corridor_clear': true },
      spaces: [
        s('front', 'entrance', { entrance_step: 0, entrance_door: 860, entrance_space: 1400 }),
        s('frontramp', 'ramp', { ramp_rise: 450, ramp_length: 2400, ramp_width: 1100, ramp_run: 2400, ramp_landing: 900, ramp_rails: false, ramp_grip: true }, names.rampNote),
        s('aisle', 'corridor', { corridor_width: 720, corridor_turn: 1500, corridor_clear: false }),
        s('till', 'counter', { counter_height: 1050, counter_floor: true }),
      ],
    },
    {
      id: 'demo-office', name: names.office, by: '', type: 'workplace', demo: true, created: '2026-12-22T05:30:00.000Z', done: {},
      spaces: [
        s('park', 'parking', { parking_width: 2500, parking_distance: 18, parking_firm: true }),
        s('main', 'entrance', { entrance_step: 150, entrance_door: 1000, entrance_space: 1800 }),
        s('sideramp', 'ramp', { ramp_tilt: 4.9 }),
        s('hall', 'corridor', { corridor_width: 1500, corridor_turn: 1600, corridor_clear: true }),
        s('desk1', 'desk', { desk_height: 750, desk_knee_height: 620, desk_knee_width: 900, desk_floor: true, desk_switch: 1350 }),
        s('wc', 'toilet', { toilet_door: 700, toilet_outward: false, toilet_short: 1500, toilet_long: 2200, toilet_seat: 400, toilet_bars: false }),
      ],
    },
  ];
}
