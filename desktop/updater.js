'use strict';
/* Обновление без переустановки. Игра это один файл pixies.html, его и меняем: новый лежит рядом
   с сохранениями, а тот, что приехал с установщиком, остаётся запасным. */
const { app, session } = require('electron');
const fs = require('fs'), path = require('path'), { createHash } = require('crypto');

/* растёт, когда новой игре нужна и новая программа: тогда без установщика не обойтись */
const SHELL = 1, MAX = 60e6;
const test = process.env.PIKSIKI_TEST_UPDATES || '', SITE = /^http:\/\/127\.0\.0\.1:\d+\/$/.test(test) ? test : 'https://piksiki.github.io/offline/';
const BUILTIN = path.join(__dirname, 'pixies.html'), dir = () => path.join(app.getPath('userData'), 'update'), FILE = v => path.join(dir(), `pixies-${v}.html`), NOTE = () => path.join(dir(), 'note.json');
const ver = v => /^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(v) ? v.split('.').map(Number) : null;
const newer = (a, b) => { a = ver(a); b = ver(b); if (!a || !b) return false; for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false; };
const sha = b => createHash('sha256').update(b).digest('hex');
const note = () => { try { const n = JSON.parse(fs.readFileSync(NOTE(), 'utf8')); return n && typeof n === 'object' ? n : {}; } catch (e) { return {}; } };
const write = n => { fs.mkdirSync(dir(), { recursive: true }); fs.writeFileSync(NOTE() + '.new', JSON.stringify(n)); fs.renameSync(NOTE() + '.new', NOTE()); };

let now = { v: '', html: null, own: true };
/* новая не открылась: вернуться к прошлой рабочей, а эту больше не предлагать */
const back = n => { const p = n.prev, r = p && ver(p.v) ? { v: p.v, sha: p.sha, tries: 0, bad: n.v } : { bad: n.v }; write(r); return r; };
/* какую игру открывать: скачанную, если она новее, цела и не подводила, иначе свою */
function load() {
  const base = app.getVersion(); let n = note(); if (n.tries > 1) n = back(n);
  if (newer(n.v, base)) try {
    const html = fs.readFileSync(FILE(n.v)); if (sha(html) === n.sha) { write({ ...n, tries: (n.tries || 0) + 1 }); return now = { v: n.v, sha: n.sha, html, own: false }; }
  } catch (e) { /* файла нет, откроем свою */ }
  return now = { v: base, html: fs.readFileSync(BUILTIN), own: true };
}
/* игра открылась: больше не на испытании */
const good = () => { if (now.own) return; const n = note(); if (n.v === now.v && n.tries) write({ ...n, tries: 0 }); };
const bad = () => { if (now.own) return false; back(note()); load(); return true; };

const get = async (f, max, part) => {
  /* отдельная сессия: у самой игры сеть по-прежнему закрыта */
  const r = await session.fromPartition('updates').fetch(SITE + f, { cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(part ? 180000 : 12000) });
  if (!r.ok) throw new Error('ответ ' + r.status); const out = []; let n = 0;
  for (const rd = r.body.getReader(); ;) { const { done, value } = await rd.read(); if (done) break; n += value.length; if (n > max) throw new Error('слишком большой файл'); out.push(Buffer.from(value)); if (part) part(n); }
  return Buffer.concat(out);
};
let found = null;
async function check() {
  let m; try { m = JSON.parse((await get('latest.json', 20000)).toString('utf8')); } catch (e) { return { v: now.v, err: 1 }; }
  found = null; if (!m || !ver(m.v) || !/^[0-9a-f]{64}$/.test(m.sha) || !(m.size > 0 && m.size < MAX)) return { v: now.v, err: 1 };
  if (!newer(m.v, now.v) || note().bad === m.v) return { v: now.v };
  if (m.shell > SHELL) return { v: now.v, next: m.v, setup: 1 };
  found = m; return { v: now.v, next: m.v, size: m.size, news: (Array.isArray(m.news) ? m.news : []).slice(0, 8).map(s => String(s).slice(0, 160)) };
}
let busy = null;
const fetchNew = part => busy || (busy = (async () => {
  const m = found; if (!m) return { err: 1 };
  try {
    const html = await get('pixies.html?v=' + m.v, MAX, n => part(Math.min(99, Math.round(n / m.size * 100)))); if (sha(html) !== m.sha) return { err: 2 };
    fs.mkdirSync(dir(), { recursive: true }); fs.writeFileSync(FILE(m.v), html); const prev = now.own ? null : { v: now.v, sha: now.sha }; write({ v: m.v, sha: m.sha, tries: 0, prev });
    /* храним новую и прошлую, остальное место освобождаем */
    for (const f of fs.readdirSync(dir())) if (/^pixies-[\d.]+\.html$/.test(f) && f !== `pixies-${m.v}.html` && !(prev && f === `pixies-${prev.v}.html`)) fs.rmSync(path.join(dir(), f), { force: true });
    return { ok: 1 };
  } catch (e) { return { err: 1 }; }
})().finally(() => { busy = null; }));
module.exports = { load, good, bad, check, fetchNew, get now() { return now; } };
