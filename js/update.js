'use strict';
/* ---------- обновление установленной игры: без переустановки ---------- */
/* на сайте версия пустая: там всегда самое свежее */
const GAMEV = '';
const Upd = {
  app: null, st: '', i: null, part: 0,
  row() {
    if (!this.app) return ''; const i = this.i, s = this.st; const [t, b] = s === 'check' ? ['Ищем новую версию…', ''] : s === 'get' ? [`Скачиваем: ${this.part}%`, ''] : s === 'done' ? ['Готово! Открываем новую версию…', ''] : i && i.setup ? [`Вышла ${i.next}. Ей нужен новый установщик`, btn('updsite', 'Скачать', 'pink')] : i && i.next ? [`Вышла новая версия ${i.next}`, btn('updget', 'Обновить', 'pink')] : [s === 'err' ? 'Не получилось. Проверьте интернет' : s === 'sum' ? 'Файл ещё едет на сайт. Загляните через 10 минут' : i ? 'У вас самая свежая версия' : 'Обновляется прямо тут, ставить заново не нужно', btn('updchk', 'Проверить', 'mint')];
    return `<h3>Версия игры</h3><div class="row"><span class="pic">${zimg(biCv('save'), 40, 40)}</span><div class="t"><b>Пиксики ${GAMEV}</b><p>${t}</p>${s === 'get' ? `<div class="bar"><b style="width:${this.part}%"></b></div>` : ''}</div>${b}</div>${i && i.next && i.news && i.news.length ? `<p class="note">${i.news.map(esc).join('<br>')}</p>` : ''}`;
  },
  show() { if (sheet === 'tasks') renderSheet(); },
  async check(quiet) { if (!this.app || this.st === 'get' || this.st === 'done') return; if (!quiet) { this.st = 'check'; this.show(); } let r = null; try { r = await this.app.check(); } catch (e) { /* программа не ответила */ } this.st = !r || r.err ? (quiet ? '' : 'err') : ''; if (r && !r.err) this.i = r; this.show(); if (quiet && r && r.next) this.offer(); },
  /* предлагаем один раз на версию, дальше кнопка ждёт в профилях */
  offer() { const i = this.i; if (ls.get('pixies-upd') === i.next) return; if (!S || !S.pet || scene !== 'home' || !$('#modal').hidden || P.lock) return setTimeout(() => this.offer(), 5000); ls.set('pixies-upd', i.next); modal(`<h2>Вышла новая версия!</h2><p>${(i.news || []).slice(0, 4).map(esc).join('<br>')}</p><p class="note">${i.setup ? 'Понадобится новый установщик. Питомцы останутся.' : 'Скачается сама за минуту, питомцы останутся на месте.'}</p>`, [[i.setup ? 'Скачать' : 'Обновить', () => { i.setup ? this.app.site() : this.get(); }, 'pink'], ['Потом', () => {}, 'white']]); },
  async get() { if (this.st === 'get') return; this.st = 'get'; this.part = 0; save(1); openSheet('tasks', 'prof'); let r = null; try { r = await this.app.get(); } catch (e) { /* ниже скажем */ } this.st = r && r.ok ? 'done' : r && r.err === 2 ? 'sum' : 'err'; if (r && r.ok) { save(1); Snd.play('win'); } this.show(); }
};
Object.assign(ACT, { updchk() { Upd.check(); }, updget() { Upd.get(); }, updsite() { Upd.app.site(); } });
{ const v0 = VIEW.prof; VIEW.prof = function () { return v0.apply(this, arguments) + Upd.row(); }; }
Upd.init = function (app) { this.app = app; app.onPart(n => { this.part = n; this.show(); }); setTimeout(() => this.check(true), 6000); };
if (window.piksikiApp) Upd.init(window.piksikiApp);
