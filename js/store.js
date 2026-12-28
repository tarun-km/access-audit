// Saves audits (with photos) in IndexedDB and small settings in localStorage. Nothing is sent anywhere.
const SETTINGS_KEY = 'access-audit-lite:settings';

let dbPromise;
function db() {
  dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open('access-audit-lite', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('audits', { keyPath: 'id' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function run(mode, work) {
  const tx = (await db()).transaction('audits', mode);
  const req = work(tx.objectStore('audits'));
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
}

export const loadAudits = () => run('readonly', (s) => s.getAll());
export const saveAudit = (audit) => run('readwrite', (s) => s.put(audit));
export const deleteAudit = (id) => run('readwrite', (s) => s.delete(id));

export function loadSettings() {
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY)) ?? {}; } catch { return {}; }
}
export function saveSettings(s) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* private mode: settings last until the page closes */ }
}
