'use strict';
/* ---------- новый адрес: питомцы переезжают со старого сайта одной кнопкой ---------- */
/* Сохранения привязаны к адресу, поэтому старый сайт отдаёт их новому в хвосте ссылки после #. На серверы этот хвост не уходит. */
const HOME = 'https://piksiki.github.io/', HOME1 = 'https://ooosanpauluyeah.github.io/Pixies/';
const Move = {
  old: () => /\.onrender\.com$|^ooosanpauluyeah\.github\.io$/.test(location.hostname),
  async zip(t, back) { const s = new Blob([t]).stream().pipeThrough(back ? new DecompressionStream('deflate-raw') : new CompressionStream('deflate-raw')); return new Uint8Array(await new Response(s).arrayBuffer()); },
  b64(u) { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  un64: t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)),
  async pack() { const ids = [Prof.cur, ...Prof.list.filter(i => i !== Prof.cur)].filter(i => i && load0(i)), t = JSON.stringify({ dev: Cloud.dev, p: ids.map(i => ({ i, s: ls.get(SKEY(i)), c: Cloud.meta(i) })) }); return window.CompressionStream ? 'z' + this.b64(await this.zip(t)) : 'r' + this.b64(new TextEncoder().encode(t)); },
  async go() { save(1); Cloud.hide(); const h = await this.pack(); if (h.length > 1.8e6) { modal('<h2>Слишком большой багаж</h2><p>Рисунков так много, что в ссылку они не влезли. Соберите чемодан, а на новом сайте выберите «У меня уже есть питомец».</p>', [['Собрать чемодан', () => { ACT.psave(); }, 'pink'], ['Закрыть', () => {}, 'white']]); return; } ls.set('pixies-moved', HOME); location.href = HOME + '#m' + h; },
  /* true: дальше адресом страницы никто не занимается */
  start() {
    const m = /^#m([zr])([\w-]+)$/.exec(location.hash); if (m) { history.replaceState(null, '', location.pathname + location.search); this.come(m[1], m[2]); return true; }
    if (!this.old()) return false; if (!Prof.list.some(i => load0(i))) { location.replace(HOME + location.hash); return true; }
    if (/^#p[0-9a-f]{8}$/.test(location.hash)) return false; /* '1': питомцы уехали на первый новый адрес, самая свежая игра там, и он сам предложит ехать дальше */
    const was = ls.get('pixies-moved'), been = was === '1' ? HOME1 : was === HOME ? HOME : '', n = Prof.list.filter(i => load0(i)).length;
    modal(`<h2>Пиксики переехали!</h2><div class="big">${img(uiCv('home'), 'style="height:84px;width:auto"')}</div><p>${been ? 'Питомцы уже перебрались в новый дом. Загляните к ним.' : `У игры новый адрес. ${n > 1 ? 'Все ваши питомцы, дома и вещи поедут' : `${esc(String(S.pet.name).slice(0, 14))}, дом и все вещи поедут`} с вами.`}</p>`, [been ? ['В новый дом', () => { location.href = been; return false; }, 'pink'] : ['Переехать', () => { this.go(); return false; }, 'pink'], been ? ['Перевезти ещё раз', () => { this.go(); return false; }, 'white'] : ['Не сейчас', () => {}, 'white']]); return true;
  },
  async come(z, b) {
    const no = () => modal('<h2>Переезд не удался</h2><p>Ссылка не прочиталась. На старом сайте всё цело, попробуйте ещё раз.</p>', [['Понятно', () => { if (!S) setTimeout(() => startScreen(), 0); }]]); let d, L = [];
    try { const u = this.un64(b); d = JSON.parse(new TextDecoder().decode(z === 'z' ? await this.zip(u, true) : u)); for (const q of d.p.slice(0, 6)) { const s = tidy(JSON.parse(q.s)); if (s) L.push({ s, c: q.c, from: /^[a-z0-9]{1,12}$/.test(d.dev) && /^p\d{1,3}$/.test(q.i) ? d.dev + ':' + q.i : '' }); } } catch (e) { L = []; } if (S) regMine(S); if (!L.length) return no();
    /* уже приезжали: тот же игрок не селится дважды, и здешняя игра никогда не затирается */
    const twin = q => q.from && Prof.list.find(i => ls.get('pixies-from-' + i) === q.from && load0(i));
    modal(`<h2>С новосельем!</h2><div class="two movers">${L.map(q => `<div class="cface">${Cloud.face(q.s)}</div>`).join('')}</div><p>Игра теперь живёт по этому адресу. Добавьте страницу в закладки.</p>`, [['Заселить', () => {
      let first = null, full = 0, here = 0; if (S) { save(1); Cloud.hide(); } const clean = !Prof.list.length; noSave = true; for (const q of L) { let id = twin(q); if (id) { first = first || id; here++; continue; } if (Prof.list.length > 5) { full++; continue; } id = newId(); if (!ls.set(SKEY(id), JSON.stringify(q.s))) { full++; continue; } Prof.list.push(id); first = first || id; if (q.from) ls.set('pixies-from-' + id, q.from); const c = q.c; if (c && /^[0-9a-f]{8}$/.test(c.w) && /^[0-9a-f]{40}$/.test(c.k)) Cloud.put({ w: c.w, k: c.k, rev: String(c.rev || ''), h: (Array.isArray(c.h) ? c.h : []).map(String).slice(-30), ps: num0(c.ps, 0), sp: 0 }, id); }
      if (clean && /^[a-z0-9]{1,12}$/.test(d.dev)) ls.set('pixies-dev', d.dev); saveProf(); noSave = false; if (first) { boot(first); Snd.play('win'); } else if (!S) startScreen(); if (here) toast(here < L.length ? 'Часть питомцев уже жила здесь, их игру не трогаю' : 'Питомцы уже живут здесь, их игру не трогаю'); if (full) toast(`Не поместились: ${full}. Мест на 6 игроков`);
    }, 'pink'], ['Не надо', () => { if (!S) setTimeout(() => startScreen(), 0); }, 'white']]);
  }
};
