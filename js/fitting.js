'use strict';
/* ---------- примерочная: каждую вещь можно сдвинуть, растянуть и повернуть ---------- */
const FITZ = [40, 220], FITP = [96, 149], wornOf = w => ['hat', 'eyes', 'neck', 'back'].map(c => w[c]).filter(Boolean).concat(w.make || []);
const FITBG = make(190, 166, g => {
  for (let x = 0; x < 190; x += 10) { g.r(x, 0, 10, 124, x / 10 % 2 ? '#ffd6ea' : '#ffe4f1'); g.r(x, 0, 1, 124, '#ffc6e0'); } for (let y = 124; y < 166; y += 10) for (let x = 0; x < 190; x += 19) g.r(x, y, 19, 10, (x / 19 + (y - 124) / 10) % 2 ? '#f0d8b8' : '#fbeed8'); g.r(0, 122, 190, 3, '#c98ab4'); g.r(0, 125, 190, 1, INK);
  g.p(q => q.rr(38, 4, 114, 124, '#ffcf5c', 8)); g.p(q => q.rr(44, 10, 102, 112, '#dff2ff', 6), { sh: 0 }); for (let i = 0; i < 46; i++) { g.r(56 + i, 70 - i, 9, 1, '#f4fbff'); g.r(74 + i, 74 - i, 3, 1, '#f4fbff'); } for (let y = 102; y < 121; y += 6) for (let x = 46; x < 144; x += 14) g.r(x, y, 14, 6, (x / 14 + y / 6 | 0) % 2 ? '#dcd0c8' : '#e8e0d8');
  [[41, 20], [41, 46], [41, 72], [41, 98], [149, 20], [149, 46], [149, 72], [149, 98]].forEach(([x, y]) => g.p(q => q.e(x, y, 3.4, 3.4, '#fff8c4')));
  [0, 1].forEach(s => { const X = s ? 158 : 0; g.p(q => { q.r(X, 0, 32, 112, '#e85a94'); q.poly(s ? [[158, 60], [190, 60], [190, 112], [172, 112]] : [[0, 60], [32, 60], [18, 112], [0, 112]], '#e85a94'); }); for (let i = 3; i < 30; i += 7) g.r(X + i, 2, 2, 62, '#c83e78').r(X + i + 2, 2, 1, 62, '#ff86b6'); g.p(q => q.rr(s ? 158 : 20, 60, 12, 6, '#ffd23f', 2)); });
  g.p(q => q.rr(0, -3, 190, 9, '#b83a70', 2)); for (let x = 0; x < 190; x += 12) g.p(q => q.e(x + 6, 6, 6, 5, '#e85a94'), { sh: 0 }); g.p(q => q.e(95, 148, 62, 9, '#ff9ec7')); g.p(q => q.e(95, 146, 54, 7, '#ffd0e4'), { o: 0 });
});
class Fit {
  constructor(sel) { this.b = 0; this.undo = []; this.sel = sel || wornOf(S.pet.wear)[0] || null; this.info(); }
  info() { hud([this.sel ? WEAR[this.sel].n : 'Примерочная']); tools([[this.b ? 'Лицом' : 'Спиной', () => { this.b ^= 1; Snd.play('hop'); this.info(); }, false, 'white'], ['Отменить', () => this.back(), !this.undo.length, 'white'], ['Готово', () => this.quit(), false, 'pink']]); }
  snap() { this.undo.push(JSON.stringify(S.pet.wear)); if (this.undo.length > 40) this.undo.shift(); }
  back() { const u = this.undo.pop(); if (!u) return; S.pet.wear = JSON.parse(u); if (!wornOf(S.pet.wear).includes(this.sel)) this.sel = null; Snd.play('tap'); this.info(); renderSheet(); }
  pos() { return (S.pet.wear.pos || {})[this.sel] || {}; }
  opt(o, q) { if (!this.sel) return; if (!q) this.snap(); const w = S.pet.wear, n = { ...this.pos(), ...o }, r = {}; if (n.x) r.x = clamp(Math.round(n.x), -40, 40); if (n.y) r.y = clamp(Math.round(n.y), -46, 50); if (n.s && n.s !== 100) r.s = clamp(Math.round(n.s / 5) * 5, ...FITZ); if (n.r) r.r = Math.round(n.r); if (n.f) r.f = 1; w.pos = { ...(w.pos || {}) }; if (Object.keys(r).length) w.pos[this.sel] = r; else delete w.pos[this.sel]; }
  spr() { return petSprite(S.pet.sp, { e: (T % 3.6) < .12 ? 'blink' : this.dr || Grip.g ? 'star' : 'open', m: this.dr || Grip.g ? 'open' : 'smile', s: 0, b: this.b ? 1 : 0, fit: 1 }, S.pet.wear, S.pet.dye); }
  box(id) { const b = (this.spr().wb || {})[id]; return b && { x: FITP[0] + (b[0] - PCX) * 2, y: FITP[1] + (b[1] - PBY) * 2, w: b[2] * 2, h: b[3] * 2 }; }
  grips() { const b = this.sel && this.box(this.sel); return b ? Grip.pts(b, true) : null; }
  under(x, y) { return wornOf(S.pet.wear).filter(id => { const b = this.box(id); return b && Math.abs(x - b.x) <= b.w / 2 + 3 && Math.abs(y - b.y) <= b.h / 2 + 3; }).sort((a, b) => { const p = this.box(a), q = this.box(b); return p.w * p.h - q.w * q.h; }); }
  down(x, y, id, type) {
    const g = this.grips(); if (g) { const i = Grip.hit(g, x, y, type); if (i >= 0) { const p = this.pos(); this.snap(); Grip.start(g, i, x, y, p.s || 100, (this.b ? -1 : 1) * (p.r || 0)); this.info(); return; } }
    const L = this.under(x, y), old = L.includes(this.sel), k = old ? this.sel : L[0]; this.sel = k || null; if (k) { const p = this.pos(); this.dr = { x, y, a: p.x || 0, b: p.y || 0, next: old ? L[(L.indexOf(k) + 1) % L.length] : null }; Snd.play('tap'); } else if (Math.abs(x - 96) < 40 && y > 50) { Snd.play('pet'); fx('heart', x, y - 8, 3); } this.info(); renderSheet();
  }
  move(x, y) {
    if (Grip.g && this.sel) { let [s, r] = Grip.pull(x, y); s = Math.round(clamp(s, ...FITZ) / 5) * 5; r *= this.b ? -1 : 1; this.opt({ s, r }, 1); slSet('s', s); slSet('r', r); return; }
    const D = this.dr; if (!D) { const g = this.grips(); view.style.cursor = g && Grip.cur(g, x, y) || (this.under(x, y).length ? 'grab' : 'default'); return; }
    if (!D.on) { if (Math.hypot(x - D.x, y - D.y) < 2) return; D.on = 1; this.snap(); this.info(); } this.opt({ x: D.a + (x - D.x) / 2 * (this.b ? -1 : 1), y: D.b + (y - D.y) / 2 }, 1);
  }
  up() { if (Grip.g) { Grip.g = null; Snd.play('place'); save(); return renderSheet(); } const D = this.dr; this.dr = null; if (!D) return; if (D.on) { Snd.play('place'); save(); renderSheet(); } else if (D.next && D.next !== this.sel) { this.sel = D.next; this.info(); renderSheet(); } }
  key(k) { const d = { left: [-1, 0], right: [1, 0], upk: [0, -1], downk: [0, 1] }[k], p = this.pos(); if (d && this.sel) this.opt({ x: (p.x || 0) + d[0], y: (p.y || 0) + d[1] }, 1); }
  update() {} leave() { Grip.g = null; } quit() { endGame('home'); save(); ev('fitw'); ev('dress'); Snd.play('magic'); fx('spark', P.x, P.y - 24, 10, { w: 20 }); if (!S.pet.sleep) run(async a => { a.o({ e: 'star', m: 'open', a: 'out' }); await a.spin(.5); a.say(pick(['Вот теперь сидит!', 'Сам себе модельер', 'Зеркало ахнуло'])); await a.w(1.2); }); }
  draw(c) {
    c.drawImage(FITBG, 0, 0); const s = this.spr(); c.globalAlpha = .2; c.fillStyle = INK; pix(c, FITP[0], FITP[1] - 1, 34, 5); c.globalAlpha = 1; c.drawImage(s, FITP[0] - PCX * 2, FITP[1] - PBY * 2, s.width * 2, s.height * 2); const g = this.grips(); if (g) Grip.draw(c, g); drawParts(c);
  }
}
TABS.fit = () => ({ tune: 'Подгонка', hat: 'Шапки', eyes: 'Очки', neck: 'На шею', back: 'На спину', make: 'Макияж' });
VIEW.fit = function (t) {
  const g = game, w = S.pet.wear, L = wornOf(w); if (!(g instanceof Fit)) return ''; const lay = L.length ? layers('fsel', 'foff', 'Надето', L.map(k => [wicon(k), WEAR[k].n, k === g.sel])) : '';
  if (t !== 'tune') { const l = S.own.wear.filter(k => WEAR[k].c === t); return lay + (l.length ? `<div class="grid">${l.map(k => card('fput:' + k, zimg(wicon(k)), WEAR[k].n, '', L.includes(k) ? 'on' : '')).join('')}</div>` : `<p class="note">Полка пустая. Загляните в ${t === 'make' ? 'салон «Блеск»' : 'бутик «Бантик»'}.</p>`); }
  const p = g.pos(); return lay + (g.sel ? `<h3>${WEAR[g.sel].n}</h3><div class="sls">${slider('s', 'Размер', p.s || 100, ...FITZ, 5, SLF.s)}${slider('r', 'Поворот', p.r || 0, -180, 180, 5, SLF.r)}</div><div class="acts">${btn('fflip', img(uiCv('flip')) + 'Отразить')}${btn('fplain', 'Как было', 'white')}${btn('foff:' + L.indexOf(g.sel), 'Снять', 'white')}</div>` : '') + `<p class="note" style="margin-top:12px">${L.length ? 'Потяните вещь пальцем. Уголки рамки меняют размер, жёлтый кружок поворачивает. Питомец будет носить её так везде.' : 'Наденьте что-нибудь из вкладок, и оно появится в зеркале.'}</p>`;
};
Object.assign(TITLE, { fit: 'Примерочная' });
Object.assign(ACT, {
  fit(k) { if (S.pet.st === 0) return toast('Скорлупу пока не подогнать'); if (scene !== 'home') return toast('Зеркало стоит дома'); if (P.lock || bath) return; stopActs(); closeSheet(true); hideSay(); parts = []; gameFrom = 'home'; scene = 'game'; game = new Fit(k); game.id = 'fit'; game.sh = 'fit'; syncUI(); openSheet('fit', 'tune'); },
  fsel(i) { game.sel = wornOf(S.pet.wear)[i]; game.info(); Snd.play('tap'); renderSheet(); },
  foff(i) { const k = wornOf(S.pet.wear)[i], w = S.pet.wear; if (!k) return; game.snap(); if (WEAR[k].c === 'make') w.make = w.make.filter(x => x !== k); else w[WEAR[k].c] = null; if (game.sel === k) game.sel = null; Snd.play('close'); save(); game.info(); renderSheet(); },
  fput(k) { const w = S.pet.wear, c = WEAR[k].c; game.snap(); if (c === 'make') w.make = w.make.includes(k) ? w.make.filter(x => x !== k) : [...w.make, k]; else w[c] = w[c] === k ? null : k; game.sel = wornOf(w).includes(k) ? k : null; if (c === 'back' && game.sel) game.b = 1; else if (c !== 'hat') game.b = 0; Snd.play('magic'); save(); game.info(); renderSheet(); },
  fflip() { game.opt({ f: game.pos().f ? 0 : 1 }); Snd.play('tap'); save(); game.info(); }, fplain() { if (!game.sel) return; game.snap(); delete (S.pet.wear.pos || {})[game.sel]; Snd.play('tap'); save(); game.info(); renderSheet(); }
});
$('#sbody').addEventListener('input', e => { if (!(game instanceof Fit) || scene !== 'game') return; const k = e.target.dataset.sl, v = +e.target.value; if (!k || !game.sel) return; if (!game.sl) { game.snap(); game.sl = 1; } game.opt({ [k]: v }, 1); e.target.nextElementSibling.textContent = SLF[k](v); Snd.tone(300 + v * 3, .03, 'sine', .05); });
$('#sbody').addEventListener('change', e => { if (game instanceof Fit && e.target.dataset.sl) { game.sl = 0; game.info(); save(); } });
QUESTS.push({ k: 'fitw', n: 1, r: 40, t: 'Подогнать наряд в примерочной', ok: () => S.own.wear.length > 1 });
