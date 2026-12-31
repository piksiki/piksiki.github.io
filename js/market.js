'use strict';
/* ---------- супермаркет «Вкусняшка»: карта отделов, полки с ценниками, холодильники, касса с лентой ---------- */
/* мелкие цифры для ценников и табло */
const TD = ['XXXX.XX.XX.XXXX', '.X.XX..X..X.XXX', 'XXX..XXXXX..XXX', 'XXX..XXX..XXXX.', 'X.XX.XXXX..X..X', 'XXXX..XXX..XXX.', 'XXXX..XXXX.XXXX', 'XXX..X..X.X..X.', 'XXXX.XXXXX.XXXX', 'XXXX.XXXX..XXXX'];
function digits(c, n, x, y, col) { c.fillStyle = col; [...String(n)].forEach((ch, j) => { const g = TD[ch]; if (g) for (let k = 0; k < 15; k++) if (g[k] === 'X') c.fillRect(x + j * 4 + k % 3, y + Math.floor(k / 3), 1, 1); }); }
const _tag = {};
/* ценник: бумажка с монеткой */
const priceTag = n => _tag[n] || (_tag[n] = (() => { const w = String(n).length * 4 + 5, q = new G(w, 9); q.rr(0, 0, w, 9, INK, 1); q.r(1, 1, w - 2, 7, '#ffffff'); q.r(1, 1, w - 2, 1, '#ff6f96'); const c = q.cv(); digits(c.getContext('2d'), n, 3, 3, INK); return c; })());

/* корзина из прутьев: задняя сетка, потом продукты, потом передняя */
const mesh = (front) => make(68, 46, g => {
  const L = front ? '#ffffff' : '#a9b4e4', top = 8, bot = 34, x0 = y => 9 + (y - top) * .22, x1 = y => 62 - (y - top) * .22;
  for (let i = 0; i <= 8; i++) { const a = i / 8; g.l(x0(top) + (x1(top) - x0(top)) * a, top, x0(bot) + (x1(bot) - x0(bot)) * a, bot, L); }
  for (let y = top + 6; y < bot; y += 7) g.l(x0(y), y, x1(y), y, L);
  if (front) {
    const R = '#ff5c93';
    g.p(q => q.rr(7, top - 2, 57, 4, R, 1)); g.p(q => q.rr(12, bot, 47, 3, R, 1)); g.p(q => q.l(9, top, 14, bot, R, 2)); g.p(q => q.l(61, top, 56, bot, R, 2));
    g.p(q => { q.l(0, 1, 8, 6, R, 3); q.rr(-1, 0, 6, 4, '#7a5cf0', 1); }); g.p(q => q.l(18, 37, 16, 41, '#8a8aa8', 2)); g.p(q => q.l(52, 37, 54, 41, '#8a8aa8', 2));
    [17, 54].forEach(x => { g.p(q => q.e(x, 42, 3.4, 3.4, '#5a5480')); g.r(x - 1, 41, 1, 1, '#ffffff'); });
  }
});
const CARTF = mesh(1), CARTB = mesh(0);
/* бумажный пакет: открытый и закрытый */
const BAGO = make(38, 44, g => { g.p(q => { q.r(2, 8, 34, 36, '#e8b87c'); q.on(z => { z.r(2, 8, 5, 36, '#d8a468'); z.r(31, 8, 5, 36, '#f4cc94'); }); }); g.p(q => q.poly([[2, 8], [6, 4], [10, 8], [14, 4], [18, 8], [22, 4], [26, 8], [30, 4], [36, 8], [36, 12], [2, 12]], '#f4cc94')); g.p(q => { q.e(15, 26, 5, 5, '#ff7eb0'); q.e(23, 26, 5, 5, '#ff7eb0'); q.poly([[10, 28], [28, 28], [19, 38]], '#ff7eb0'); }, { o: 0 }); g.r(13, 24, 2, 3, '#ffd6e6'); });
const BAGC = make(38, 40, g => { g.p(q => { q.r(2, 10, 34, 30, '#e8b87c'); q.on(z => { z.r(2, 10, 5, 30, '#d8a468'); z.r(31, 10, 5, 30, '#f4cc94'); }); }); g.p(q => q.poly([[6, 2], [32, 2], [36, 12], [2, 12]], '#f4cc94')); g.p(q => { q.e(15, 24, 5, 5, '#ff7eb0'); q.e(23, 24, 5, 5, '#ff7eb0'); q.poly([[10, 26], [28, 26], [19, 36]], '#ff7eb0'); }, { o: 0 }); g.r(13, 22, 2, 3, '#ffd6e6'); g.l(14, 2, 14, -1, '#a86a3a', 2).l(24, 2, 24, -1, '#a86a3a', 2).l(14, -1, 24, -1, '#a86a3a', 2); });
const ARROW = make(15, 11, g => g.p(q => { q.poly([[0, 5.5], [7, 0], [7, 11]], '#ff4f86'); q.r(6, 3, 9, 5, '#ff4f86'); }));
const ARROWD = make(11, 13, g => g.p(q => { q.poly([[0, 6], [11, 6], [5.5, 13]], '#ff4f86'); q.r(3, 0, 5, 7, '#ff4f86'); }));

/* план магазина: 3 ряда по 4, касса у выхода */
const PLAN = [['veg', 'bakery', 'ready'], ['meat', 'dairy', 'frozen'], ['grocery', 'sweets', 'drinks'], ['party', 'pay', 'magic']];
const ZW = 114, ZH = 56, zoneAt = k => { for (let r = 0; r < 4; r++) { const c = PLAN[r].indexOf(k); if (c >= 0) return { x: 9 + c * 126, y: 46 + r * 67 }; } };
const CLERK = { veg: ['bambusha', { hat: 'wreath' }], bakery: ['dimsam', { hat: 'chef' }], dairy: ['plyuh', { neck: 'scarf' }], meat: ['ryzhik', { neck: 'bib' }], frozen: ['aksolik', { neck: 'scarf' }], sweets: ['barash', { hat: 'bow' }], ready: ['medunya', { hat: 'chef' }], drinks: ['meduzik', { eyes: 'round' }], grocery: ['sovunya', { eyes: 'round' }], party: ['tortusha', { hat: 'party' }], magic: ['prizrak', { hat: 'tophat' }], pay: ['medunya', { hat: 'chef', neck: 'bowtie' }] };
/* гирлянда с огоньками */
function lights(c, y = 15, x0 = 0, x1 = W, sag = 6) { const cs = ['#ff7eb0', '#ffe05c', '#7fe0c0', '#8fd8ff', '#cdb4f4'], n = Math.round((x1 - x0) / 16); c.fillStyle = '#5a4a80'; for (let x = x0; x < x1; x++) c.fillRect(x, Math.round(y + Math.abs(Math.sin((x - x0) / 48 * 3.1416)) * sag), 1, 1); for (let i = 0; i < n; i++) { const x = x0 + 8 + i * 16, yy = Math.round(y + Math.abs(Math.sin((x - x0) / 48 * 3.1416)) * sag), on = Math.floor(T * 2 + i) % 3 > 0; c.fillStyle = cs[i % 5]; if (on) { c.globalAlpha = .28; pix(c, x, yy + 3, 5); c.globalAlpha = 1; } c.fillStyle = INK; c.fillRect(x - 2, yy + 1, 5, 6); c.fillStyle = on ? lt(cs[i % 5], .5) : cs[i % 5]; c.fillRect(x - 1, yy + 2, 3, 4); } }
/* мягкий круг света от лампы */
function lampGlow(c, x, y, r = 34, a = .12) { c.fillStyle = '#fff0b0'; [1, .7, .42].forEach(k => { c.globalAlpha = a; pix(c, x, y, r * k, r * k * .8); }); c.globalAlpha = 1; }
const PEND = make(22, 26, g => { g.r(10, 0, 1, 14, INK); g.p(q => q.poly([[8, 12], [14, 12], [21, 22], [0, 22]], '#ff9ec7')); g.p(q => q.e(11, 23, 4, 2.4, '#fff3b8'), { sh: 0 }); });

const Market = {
  at: 'map', cart: [], page: 0, doors: [], me: { x: 192, y: 318 }, path: null, bump: 0, lock: false, pay: null,
  enter() { this.at = 'map'; this.cart = []; this.lock = false; this.pay = null; this.path = null; this.me = { x: 192, y: 322, k: 0 }; P.x = 32; P.y = 160; P.k = 0; sayAt = [96, 128]; if (!S.c.mkt) { S.c.mkt = 1; } },
  leave() { if (this.cart.length) toast('Продукты вернулись на полки'); this.cart = []; this.at = 'map'; this.path = null; this.pay = null; tools(null); },
  sum() { return this.cart.reduce((a, e) => a + e.pr, 0); },
  list() { return DEPT[this.at] ? DEPT[this.at].it : []; },
  /* раскладка: [товар, x, y, дверца] */
  slots() {
    const d = DEPT[this.at], it = d.it, out = [];
    if (d.fr) { const n = this.doors.length, dw = this.dw(), x0 = this.dx0(); it.forEach((id, i) => { const j = i % (n * 6), dr = Math.floor(j / 6), q = j % 6; out.push([id, x0 + dr * dw + dw * (q % 2 ? .7 : .3), 45 + Math.floor(q / 2) * 28, dr]); }); return out; }
    const per = 18, l = it.slice(this.page * per, (this.page + 1) * per), cols = Math.max(4, Math.ceil(l.length / 3)), sp = 174 / cols; l.forEach((id, i) => out.push([id, 9 + sp * (i % cols + .5), 45 + Math.floor(i / cols) * 28, -1])); return out;
  },
  dw() { return Math.min(58, Math.floor(176 / this.doors.length)); }, dx0() { return 96 - this.dw() * this.doors.length / 2; },
  pages() { const d = DEPT[this.at]; return !d || d.fr ? 1 : Math.ceil(d.it.length / 18); },
  /* пешком по карте: по проходам, а не сквозь полки */
  walk(k) {
    if (this.lock || this.path) return; if (k === 'pay' && !this.cart.length) { toast('Корзина пустая. Сначала выберите вкусняшки'); return Snd.play('no'); }
    const z = zoneAt(k), tx = z.x + ZW / 2, ty = z.y + ZH + 10, m = this.me, ax = Math.abs(m.x - 129) + Math.abs(tx - 129) < Math.abs(m.x - 255) + Math.abs(tx - 255) ? 129 : 255;
    this.path = Math.abs(ty - m.y) < 2 ? [[tx, ty]] : [[ax, m.y], [ax, ty], [tx, ty]]; this.goal = k; Snd.play('tap'); hideSay();
  },
  go(k) {
    this.path = null; hideSay(); parts = [];
    if (k === 'map') { this.at = 'map'; Snd.play('close'); openSheet('market'); return; }
    if (k === 'pay') return this.checkout();
    this.at = k; this.page = 0; const z = zoneAt(k); this.me = { x: z.x + ZW / 2, y: z.y + ZH + 10, k: 0 }; const d = DEPT[k]; this.doors = d.fr ? Array.from({ length: Math.ceil(d.it.length / 6) }, () => ({ o: 0, to: 0, fog: null })) : [];
    P.x = 32; P.y = 160; P.k = 1; this.cartX = 92; sayAt = [160, 104]; Snd.play('open'); openSheet('market'); say(pick(d.hi), 2.8);
    if (d.fr && !S.c.fridge) { S.c.fridge = 1; setTimeout(() => this.at === k && toast('Потяните за ручку со стрелкой, чтобы открыть холодильник'), 900); }
  },
  /* дверца холодильника */
  door(i, open) {
    const d = this.doors[i]; if (!d) return; d.to = open === undefined ? (d.to ? 0 : 1) : open; const x = this.dx0() + i * this.dw() + this.dw() / 2;
    if (d.to) { Snd.play('open'); Snd.noise(.5, .12, 0, 700); fx('dust', x, 92, 16, { w: 22, h: 14, vy: 16, vx: 18, life: 1.5 }); fx('flake', x, 60, 6, { w: 20, h: 20, vy: 12, vx: 8, life: 1.6 }); this.brr(); } else { Snd.play('close'); d.fog = null; }
    renderSheet();
  },
  brr() { if (P.lock) return; run(async a => { a.o({ e: 'wow', m: 'wavy', a: 'hold' }); await a.t(.6, () => { P.ox = Math.round(Math.sin(T * 60)); }); P.ox = 0; a.o({ e: 'star', m: 'open', a: 'up' }); await a.hop(1, 6); }).then(() => { if (scene === 'shop') P.busy = true; }); },
  add(id) {
    if (this.lock) return; const g = goodOf(id); if (!g) return;
    if (this.cart.length >= 24) { say('Корзина уже с горкой! Пора на кассу', 2.4); return Snd.play('no'); }
    if (this.sum() + g.pr > S.coins) { toast('На это монет не хватит'); return Snd.play('no'); }
    const s = DEPT[this.at] && this.slots().find(q => q[0] === id); if (s && s[3] >= 0 && !this.doors[s[3]].to) return this.door(s[3], 1);
    const n = this.cart.length, x = s ? s[1] : 96, y = s ? s[2] - 10 : 40;
    this.cart.push({ id, pr: g.pr, land: 0, t: 0, x, y, x0: x, y0: y, r: 0, ox: -16 + n % 4 * 11 + ri(-2, 2), oy: -Math.floor(n / 4) * 6 - ri(0, 2) }); Snd.play('hop'); renderSheet();
  },
  drop(id) { if (this.lock) return; let i = this.cart.length - 1; if (id) i = this.cart.map(e => e.id).lastIndexOf(id); if (i < 0) return; const e = this.cart.splice(i, 1)[0]; if (this.at !== 'map') fx('dust', 92 + e.ox, 146 + e.oy, 5, { vx: 26, vy: -14, life: .5 }); Snd.play('close'); renderSheet(); },
  update(dt) {
    this.bump = Math.max(0, this.bump - dt * 4);
    if (this.path) { let st = 230 * dt; const m = this.me; while (st > 0 && this.path && this.path.length) { const [x, y] = this.path[0], d = Math.hypot(x - m.x, y - m.y); m.k = Math.sign(Math.round(x - m.x)); if (d <= st) { m.x = x; m.y = y; st -= d; this.path.shift(); } else { m.x += (x - m.x) / d * st; m.y += (y - m.y) / d * st; st = 0; } } if (!this.path.length) this.go(this.goal); return; }
    this.doors.forEach(d => { d.o += clamp(d.to - d.o, -dt * 4, dt * 4); });
    for (const e of this.cart) if (!e.land && DEPT[this.at]) { e.t += dt / .55; const f = Math.min(1, e.t), tx = this.cartX + e.ox, ty = 148 + e.oy; e.x = e.x0 + (tx - e.x0) * f; e.y = e.y0 + (ty - e.y0) * f - Math.sin(f * 3.14) * 26; e.r = f * 6.28; if (f >= 1) { e.land = 1; e.r = 0; this.bump = 1; Snd.play('place'); fx('spark', tx, ty - 6, 3, { vx: 24 }); if (Math.random() < .4) Shop.cheer(); } }
    if (this.pay) this.belt(dt);
  },
  /* ---- касса ---- */
  checkout() {
    if (!this.cart.length) return; this.at = 'pay'; this.lock = Shop.lock = true; stopActs(); P.busy = true; P.x = 26; P.y = 164; this.cartX = 66; this.me = { x: 192, y: 312, k: 0 }; parts = [];
    this.cart.forEach((e, i) => { e.land = 1; e.st = 'cart'; e.i = i; }); this.pay = { t: 0, next: .9, total: 0, n: 0, beep: 0, sp: 1, done: 0, paper: 0 }; sayAt = [116, 48]; Snd.play('open'); openSheet('market'); syncUI(); say(pick(['Здравствуйте! Выкладывайте на ленту', 'О, вкусный выбор!', 'Пакет нужен? Конечно нужен!']), 2.4);
  },
  belt(dt) {
    const p = this.pay; if (p.done) { if (p.done > 1 && p.paper < 1) p.paper = Math.min(1, p.paper + dt * 1.6); return; } dt *= p.sp; p.t += dt; p.beep = Math.max(0, p.beep - dt * 5); p.next -= dt;
    P.o = { e: 'happy', m: 'cat', a: this.cart.some(e => e.st === 'cart') ? 'up' : 'hold', k: 1 };
    if (p.next <= 0) { const e = this.cart.slice().reverse().find(e => e.st === 'cart'); if (e) { e.st = 'jump'; e.t = 0; e.x0 = this.cartX + e.ox; e.y0 = 148 + e.oy; p.next = .52; Snd.play('hop'); } }
    for (const e of this.cart) {
      if (e.st === 'jump') { e.t += dt / .4; const f = Math.min(1, e.t); e.x = e.x0 + (20 - e.x0) * f; e.y = e.y0 + (97 - e.y0) * f - Math.sin(f * 3.14) * 24; e.r = 0; if (f >= 1) { e.st = 'belt'; Snd.play('place'); } }
      else if (e.st === 'belt') { e.x += 46 * dt; if (!e.ok && e.x >= 92) { e.ok = 1; p.beep = 1; p.total += e.pr; p.n++; Snd.tone(1480, .09, 'square', .14); fx('coin', 92, 80, 1, { vy: -36, g: 80 }); renderSheet(); } if (e.x >= 140) { e.st = 'fall'; e.t = 0; } }
      else if (e.st === 'fall') { e.t += dt / .36; const f = Math.min(1, e.t); e.x = 140 + 26 * f; e.y = 97 - 32 * f - Math.sin(f * 3.14) * 24; e.r = f * 3; if (f >= 1) { e.st = 'bag'; this.bump = 1; Snd.play('rub'); } }
    }
    if (this.cart.every(e => e.st === 'bag')) { p.done = 1; p.sp = 1; P.o = { e: 'star', m: 'open' }; say(`С вас ${p.total}!`, 3); tools([[`Оплатить ${p.total}`, () => this.paid(), 0, 'pink'], ['Вернуть всё', () => { this.lock = Shop.lock = false; this.pay = null; this.cart = []; tools(null); toast('Продукты вернулись на полки'); this.go('map'); syncUI(); }, 0, 'white']]); renderSheet(); }
  },
  paid() {
    const p = this.pay; if (!p || p.done !== 1) return; p.done = 2; coins(-p.total); this.cart.forEach(e => { S.bag[e.id] = (S.bag[e.id] || 0) + 1; }); const n = this.cart.length; this.cart = []; if (n > 3 && Math.random() < .5) giveSticker(); save(); Snd.play('buy'); fx('heart', 166, 58, 8, { w: 14 }); fx('spark', 166, 78, 8, { w: 18, h: 16 });
    say(pick(['Спасибо! Приходите голодными!', 'Приятного чавк!', 'Пакет уже скучает по вашему дому']), 3); this.lock = Shop.lock = false; run(async a => { a.o({ e: 'heart', m: 'big', a: 'up' }); await a.hop(3, 9); }).then(() => { if (scene === 'shop') P.busy = true; });
    tools([['Домой с пакетом', () => { tools(null); leaveShop(); goHome('kitchen'); P.x = 100; P.y = 160; }, 0, 'pink'], ['Ещё погулять', () => { this.pay = null; tools(null); this.go('map'); syncUI(); }, 0, 'mint']]); refresh(); renderSheet(); syncUI();
  },
  /* ---- касания ---- */
  down(x, y) {
    this.pt = { x, y, mv: 0 };
    if (this.at === 'map') { for (const k of PLAN.flat()) { const z = zoneAt(k); if (x * 2 > z.x && x * 2 < z.x + ZW && y * 2 > z.y && y * 2 < z.y + ZH) return this.walk(k); } return; }
    if (this.at === 'pay') { if (this.pay && !this.pay.done) { this.pay.sp = 3; } return; }
    if (this.doors.length) { const i = Math.floor((x - this.dx0()) / this.dw()); if (this.doors[i] && y > 17 && y < 113) { const d = this.doors[i], lx = x - this.dx0() - i * this.dw(); if (!d.to) { this.pt.door = i; this.pt.hand = lx > this.dw() - 16; return; } if (lx < 9) return this.door(i, 0); } }
    if (this.pages() > 1) { if (y > 110 && y < 134 && x > 120 && x < 158) { this.page = (this.page + 1) % this.pages(); Snd.play('rub'); return renderSheet(true); } }
    const s = this.slots().find(([, a, b]) => Math.abs(x - a) < 14 && y > b - 24 && y < b + 9); if (s) return this.add(s[0]);
    if (Math.abs(x - this.cartX) < 32 && y > 112 && this.cart.length) return this.drop();
    if (Math.abs(x - P.x) < 18 && y > 112) { Snd.play('pet'); return Shop.cheer(); }
    if (x > 140 && y > 104) { say(pick(DEPT[this.at].hi), 2.6); Snd.play('pet'); }
  },
  move(x, y) { const p = this.pt; if (!p) return; const d = Math.hypot(x - p.x, y - p.y); p.mv += d; if (p.door >= 0 && this.doors[p.door] && !this.doors[p.door].to) { if (p.hand && p.mv > 5) { this.door(p.door, 1); p.door = -1; } else { this.wipe(p.door, p.x, p.y, x, y); if (d > 1 && Math.random() < .2) Snd.play('rub'); } } p.x = x; p.y = y; },
  up() { const p = this.pt; this.pt = null; if (this.at === 'pay' && this.pay) this.pay.sp = 1; if (p && p.door >= 0 && p.mv < 7) this.door(p.door, 1); },
  /* запотевшее стекло: можно протереть пальцем */
  fog(i) {
    const d = this.doors[i], w = this.dw() - 4, h = 88; if (d.fog) return d.fog; const c = d.fog = newCanvas(w, h), x = c.getContext('2d'); x.fillStyle = 'rgba(226,243,255,.8)'; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 90; k++) x.fillRect((k * 37 + i * 11) % w, (k * 53) % h, 1 + k % 3 % 2, 1); x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.55)'; for (let k = 0; k < 7; k++) { const a = 4 + (k * 29 + i * 13) % (w - 8), b = 8 + (k * 41) % 40; x.fillRect(a, b, 1, 10 + k * 5 % 24); x.fillRect(a - 1, b + 10 + k * 5 % 24, 3, 3); } x.globalCompositeOperation = 'source-over'; return c;
  },
  wipe(i, x0, y0, x1, y1) { const c = this.fog(i).getContext('2d'), ox = this.dx0() + i * this.dw() + 2; c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 2) + 1; for (let k = 0; k <= n; k++) pix(c, x0 + (x1 - x0) * k / n - ox, y0 + (y1 - y0) * k / n - 20, 6); c.globalCompositeOperation = 'source-over'; },
  /* ---- рисование ---- */
  drawMap(c) {
    if (!this.mapBg) {
      const o = this.mapBg = newCanvas(384, 336), x = o.getContext('2d'); for (let j = 0; j < 14; j++) for (let i = 0; i < 16; i++) { x.fillStyle = (i + j) % 2 ? '#fff3de' : '#ffe6c8'; x.fillRect(i * 24, j * 24, 24, 24); }
      x.fillStyle = '#c98a5c'; x.fillRect(0, 0, 384, 36); x.fillStyle = '#e0a878'; x.fillRect(0, 0, 384, 30); x.fillStyle = INK; x.fillRect(0, 36, 384, 2); for (let i = 0; i < 24; i++) { x.fillStyle = i % 2 ? '#fff' : '#ff7e9a'; x.fillRect(i * 16, 0, 16, 9); pix(x, i * 16 + 8, 9, 8, 6); }
      PLAN.flat().forEach(k => {
        const z = zoneAt(k), d = DEPT[k], pay = k === 'pay', a = pay ? '#ffd23f' : d.c[0], q = new G(ZW + 4, ZH + 8); q.p(g => g.rr(1, 4, ZW, ZH - 4, lt(a, .72), 5)); q.p(g => g.rr(1, 4, ZW, 27, pay ? '#8a93c0' : d.fr ? '#e4f4ff' : '#d99a5c', 5)); if (!pay && !d.fr) q.r(5, 26, ZW - 8, 2, '#a86a3a'); for (let i = 0; i < 14; i++) { const cc = i % 2 ? '#ffffff' : a; q.r(2 + i * 8, 1, 8, 6, cc); q.e(6 + i * 8, 7, 4, 3, cc); } x.drawImage(q.cv(), z.x - 1, z.y - 4);
        if (pay) { x.fillStyle = '#4b4470'; x.fillRect(z.x + 8, z.y + 16, 66, 9); x.fillStyle = '#7a73a8'; for (let i = 0; i < 8; i++) x.fillRect(z.x + 10 + i * 8, z.y + 16, 2, 9); x.drawImage(BAGO, 0, 0, 40, 46, z.x + 82, z.y + 2, 26, 30); }
        else [0, 1, 2, 3, 4].forEach(i => { const id = d.it[i * 2 % d.it.length]; x.drawImage(goodSprite(id), z.x + 4 + i * 21, z.y + 6); });
        if (d && d.fr) { x.fillStyle = 'rgba(200,232,255,.45)'; x.fillRect(z.x + 3, z.y + 8, ZW - 6, 20); x.fillStyle = '#6a8fc8'; for (let i = 0; i < 3; i++) x.fillRect(z.x + 38 + i * 36, z.y + 8, 2, 20); }
      });
      const pl = furnSprite('plant1'); x.drawImage(pl, 2, 330 - pl.height); x.drawImage(pl, 382 - pl.width, 330 - pl.height); x.fillStyle = INK; x.fillRect(148, 320, 88, 16); x.fillStyle = '#ff7eb0'; x.fillRect(150, 322, 84, 14); x.fillStyle = '#ffd0e2'; for (let i = 0; i < 10; i++) x.fillRect(154 + i * 8, 326, 4, 4);
    }
    c.drawImage(this.mapBg, 0, 0); c.save(); lights(c, 14, 0, 384, 8); c.restore();
    PLAN.flat().forEach((k, i) => { const z = zoneAt(k); if (k === 'pay' && this.cart.length || this.path && this.goal === k) c.drawImage(ARROWD, z.x + ZW / 2 - 6, z.y - 14 + Math.floor(T * 5) % 3 * 2); });
    const m = this.me, w = !!this.path; shadow(c, m.x, m.y + 6, 13); const s = petSprite(S.pet.sp, { e: (T % 3.7) < .13 ? 'blink' : 'happy', m: 'open', k: m.k, l: w ? 1 + Math.floor(T * 12) % 2 : 0, s: w ? 0 : Math.floor(T * 1.7) % 2, a: 'right' }, S.pet.wear, S.pet.dye); c.drawImage(s, Math.round(m.x) - PCX, Math.round(m.y) - PBY + 6 - (w ? Math.floor(T * 12) % 2 * 2 : 0));
    if (this.cart.length) { const bx = Math.round(m.x) + 14, by = Math.round(m.y) - 30; c.drawImage(CARTB, bx, by, 34, 24); this.cart.slice(-3).forEach((e, i) => c.drawImage(goodSprite(e.id), bx + 5 + i * 7, by - 2, 14, 14)); c.drawImage(CARTF, bx, by, 34, 24); }
  },
  interior() {
    const k = this.at, key = 'm_' + k + this.doors.length; if (_mbg[key]) return _mbg[key]; const d = DEPT[k] || { c: ['#ff6f86', '#fff'], wall: 'tileyel', floor: 'checkpink' }, o = newCanvas(W, H), x = o.getContext('2d'), q = new G(W, H); x.drawImage(roomBg(d.wall, d.floor), 0, 0);
    if (DEPT[k] && !d.fr) {
      const [a, b, e] = { bakery: ['#a8683c', '#7d4a2a', '#c98a52'], magic: ['#6a4fb0', '#4a3580', '#9a7cf0'], sweets: ['#ffc4de', '#ff9ec7', '#ffffff'], party: ['#d8c4ff', '#b48cf0', '#ffffff'], drinks: ['#a8ecd8', '#6fcfb0', '#ffffff'] }[k] || ['#e0a868', '#b87a48', '#f4cc94'];
      q.p(z => z.rr(4, 17, 184, 94, a, 2)); [22, 50, 78].forEach((y, i) => { q.r(8, y - 1, 176, 24, b); q.r(8, y - 1, 176, 2, dk(b, .3)); for (let i = 0; i < 6; i++) q.r(8 + i * 35, y + 1, 1, 21, dk(b, .12)); q.p(z => z.r(5, y + 23, 182, 6, e)); });
      if (k === 'veg') [22, 50, 78].forEach(y => { for (let i = 0; i < 6; i++) q.r(10 + i * 30, y + 18, 24, 1, '#8fdc6f'); });
    } else if (DEPT[k]) {
      const n = this.doors.length, dw = this.dw(), x0 = this.dx0(); q.p(z => z.rr(x0 - 4, 14, dw * n + 8, 98, '#dbe6fa', 2)); for (let i = 0; i < n; i++) { const a = x0 + i * dw; q.r(a + 1, 19, dw - 2, 89, '#f6fcff'); q.r(a + 1, 19, dw - 2, 2, '#ffffff'); q.r(a + 1, 19, 2, 89, '#cfe2f8'); [45, 73, 101].forEach(y => { q.r(a + 2, y, dw - 4, 2, '#a4bce0'); q.r(a + 2, y + 2, dw - 4, 1, '#ffffff'); }); } for (let i = 0; i < 24; i++) q.r(x0 - 2 + i * (dw * n + 4) / 24, 110, 2, 1, '#8aa0cc');
      if (x0 > 30) { x.drawImage(q.cv(), 0, 0); q.d.fill(null); [[4, 'plant1'], [x0 + dw * n + 8, 'flowers']].forEach(([a, f]) => { const s = furnSprite(f); x.drawImage(s, a, 118 - s.height); }); }
    } else {
      /* касса */
      const win = furnSprite('window1'); x.drawImage(skySprite(tod(), isWinter()), 120, 0, 60, 50, 14, 24, win.width - 6, win.height - 8); x.drawImage(win, 10, 22); const pl = furnSprite('flowers'); x.drawImage(pl, 60, 66 - pl.height); q.p(z => z.r(54, 65, 40, 3, WL));
      q.p(z => z.r(4, 104, 184, 40, '#ff9ec7')); for (let i = 0; i < 12; i++) q.r(7 + i * 15, 110, 7, 32, '#ffb8d6'); q.p(z => z.r(2, 97, 146, 9, '#4b4470')); q.p(z => z.r(148, 97, 42, 8, '#fff8ec'));
    }
    for (let i = 0; i < 24; i++) { const c = d.c[i % 2]; q.r(i * 8, 0, 8, 7, c); q.e(i * 8 + 4, 7, 4, 3.4, dk(c, .06)); }
    x.drawImage(q.cv(), 0, 0); return _mbg[key] = o;
  },
  clerk(c, x, y, talk) { const [sp, w] = CLERK[this.at] || CLERK.pay; c.drawImage(petSprite(sp, { s: Math.floor(T * 1.6) % 2, m: talk && Math.floor(T * 8) % 2 ? 'open' : undefined, a: talk ? 'wave' : undefined, e: (T % 3.1) < .12 ? 'blink' : 'open', k: -1 }, w), x - PCX, y - PBY); },
  drawCart(c, x) {
    const y = 122 + Math.round(this.bump * 2); shadow(c, x, 165, 24); c.drawImage(CARTB, x - 35, y); this.cart.filter(e => e.land === 1 && (!e.st || e.st === 'cart')).forEach(e => c.drawImage(goodSprite(e.id), Math.round(x + e.ox) - 10, 148 + e.oy - 14 + Math.round(this.bump * 2))); c.drawImage(CARTF, x - 35, y);
  },
  draw(c) {
    const talk = sayT > 0 && sayAt; c.drawImage(this.interior(), 0, 0);
    if (this.at === 'pay') return this.drawPay(c, talk);
    const d = DEPT[this.at]; if (this.at !== 'magic' || d.fr) [48, 144].forEach(x => { lampGlow(c, x, 40, 40, .07); });
    this.slots().forEach(([id, x, y], i) => { x = Math.round(x); const s = goodSprite(id), wide = !d.fr && this.slots().length < 13; if (wide) { c.globalAlpha = .55; c.drawImage(s, x - 17, y - 21); c.drawImage(s, x - 3, y - 21); c.globalAlpha = 1; } else { c.globalAlpha = .5; c.drawImage(s, x - 8, y - 22); c.globalAlpha = 1; } c.drawImage(s, x - 10, y - 20); });
    this.slots().forEach(([id, x, y]) => { const t = priceTag(goodOf(id).pr); c.drawImage(t, Math.round(x - t.width / 2), y); });
    this.doors.forEach((o, i) => this.drawDoor(c, o, i));
    lights(c, 9, 0, W, 5); shadow(c, 173, 156, 13); this.clerk(c, 173, 156, talk); drawPetAt(c); this.drawCart(c, Math.round(this.cartX));
    if (this.pages() > 1) { c.fillStyle = INK; c.fillRect(121, 113, 36, 17); c.fillStyle = '#fff6b8'; c.fillRect(122, 114, 34, 15); digits(c, this.page + 1, 125, 119, INK); c.fillStyle = INK; c.fillRect(130, 121, 2, 1); digits(c, this.pages(), 133, 119, INK); c.save(); c.translate(155 + Math.floor(T * 3) % 2, 116); c.scale(-1, 1); c.drawImage(ARROW, 0, 0); c.restore(); }
    this.cart.filter(e => !e.land).forEach(e => { c.save(); c.translate(Math.round(e.x), Math.round(e.y)); c.rotate(e.r); c.drawImage(goodSprite(e.id), -10, -10); c.restore(); }); props.forEach(p => p.draw(c)); drawParts(c);
  },
  drawDoor(c, o, i) {
    const dw = this.dw(), x = Math.round(this.dx0() + i * dw), f = 1 - o.o * .86, w = Math.round((dw - 1) * f); if (o.o < .98) { const g = this.fog(i); if (!o.to && Math.random() < .02) { const q = g.getContext('2d'); q.fillStyle = 'rgba(226,243,255,.06)'; q.fillRect(0, 0, g.width, g.height); } c.drawImage(g, x + 2, 20, Math.max(1, w - 4), 88); c.globalAlpha = .55; c.fillStyle = '#fff'; for (let k = 0; k < 5 * f; k++) c.fillRect(x + 5 + k, 24 + k * 3, 1, 26); c.globalAlpha = 1; } else { c.fillStyle = 'rgba(210,232,255,.8)'; c.fillRect(x + 2, 20, w - 3, 88); }
    c.fillStyle = INK; c.fillRect(x, 17, w, 1); c.fillRect(x, 109, w, 1); c.fillRect(x, 17, 1, 93); c.fillRect(x + w - 1, 17, 1, 93); c.fillStyle = '#8fb4ec'; c.fillRect(x + 1, 18, w - 2, 2); c.fillRect(x + 1, 107, w - 2, 2); c.fillRect(x + 1, 18, 2, 91); c.fillRect(x + w - 3, 18, 2, 91);
    const hx = x + w - 8; c.fillStyle = INK; c.fillRect(hx, 52, 5, 28); c.fillStyle = '#ffd23f'; c.fillRect(hx + 1, 53, 3, 26); c.fillStyle = '#fff6b8'; c.fillRect(hx + 1, 55, 1, 18);
    if (!o.to) { const b = Math.floor(T * 4 + i) % 3; c.save(); c.translate(hx - 20 + b * 2 + 17, 60); c.scale(-1, 1); c.drawImage(ARROW, 0, 0); c.restore(); }
  },
  drawPay(c, talk) {
    const p = this.pay || { total: 0, beep: 0 }; lampGlow(c, 120, 44, 46, .08); c.drawImage(PEND, 109, 5); c.save(); c.beginPath(); c.rect(0, 0, W, 98); c.clip(); this.clerk(c, 118, 112, talk); c.restore(); c.drawImage(this.interior(), 0, 96, W, 50, 0, 96, W, 50);
    const mv = p.done ? 0 : Math.floor(p.t * 46) % 10; c.fillStyle = '#7a73a8'; for (let x = 3 + mv; x < 148; x += 10) c.fillRect(x, 98, 2, 4); c.fillStyle = '#ffe05c'; c.fillRect(3, 104, 145, 1);
    /* табло и сканер */
    c.fillStyle = INK; c.fillRect(162, 0, 2, 22); c.fillRect(144, 21, 42, 21); c.fillStyle = '#8fd8ff'; c.fillRect(145, 22, 40, 19); c.fillStyle = '#20304a'; c.fillRect(148, 25, 34, 13); c.save(); c.translate(180, 26); c.scale(2, 2); const t = String(p.total); digits(c, t, -t.length * 4 + 1, 0, '#7fff9c'); c.restore();
    c.fillStyle = INK; c.fillRect(86, 70, 14, 7); c.fillStyle = '#fff'; c.fillRect(87, 71, 12, 5); c.fillRect(92, 60, 2, 10); c.fillStyle = p.beep > 0 ? '#7fe04e' : '#ff4f6d'; c.fillRect(90, 74, 6, 2); c.globalAlpha = p.beep > 0 ? .7 : .28 + .1 * Math.sin(T * 9); c.fillRect(92, 77, 2, 21); c.fillRect(86, 97, 14, 1); c.globalAlpha = 1;
    if (p.paper) { const h = Math.round(24 * p.paper); c.fillStyle = INK; c.fillRect(126, 58, 15, h + 1); c.fillStyle = '#fff'; c.fillRect(127, 58, 13, h); c.fillStyle = '#8a86b8'; for (let y = 60; y < 57 + h; y += 3) c.fillRect(129, y, 5 + y % 4, 1); }
    this.cart.filter(e => e.st === 'fall').forEach(e => { c.save(); c.translate(Math.round(e.x), Math.round(e.y) - 10); c.rotate(e.r); c.drawImage(goodSprite(e.id), -10, -10); c.restore(); });
    if (p.done !== 2) this.cart.filter(e => e.st === 'bag').slice(-5).forEach((e, i) => c.drawImage(goodSprite(e.id), 149 + i % 3 * 7, 47 - i % 2 * 3)); const b = p.done > 1 ? BAGC : BAGO; if (p.done > 1) c.drawImage(b, 146, 60 + Math.round(Math.abs(Math.sin(T * 5)) * -2)); else c.drawImage(b, 146, 56 + Math.round(this.bump * 2));
    this.cart.filter(e => e.st === 'belt' || e.st === 'jump').forEach(e => c.drawImage(goodSprite(e.id), Math.round(e.x) - 10, Math.round(e.y) - 19)); lights(c, 9, 0, W, 5); drawPetAt(c); if (p.done !== 2) this.drawCart(c, this.cartX); props.forEach(p => p.draw(c)); drawParts(c);
  }
};

/* ---------- пакет дома ---------- */
let bagP = null;
function bagTick() {
  if (!bagP && Object.keys(S.bag).length && S.pet.st) { bagP = { x: 58, y: 163, t: T, draw(c) { if (scene !== 'home') return; const j = Math.max(0, 1 - (T - this.t) * 3), y = this.y - 40 - Math.round(j * 60) + (Math.floor(T * 2.4) % 2); if (this.op) { c.drawImage(BAGO, this.x - 20, this.y - 44); return; } shadow(c, this.x, this.y, 18); c.drawImage(BAGC, this.x - 20, y); c.drawImage(ARROWD, this.x - 6, y - 17 + Math.floor(T * 5) % 3 * 2); } }; props.push(bagP); Snd.play('land'); if (!S.c.bagHint) { S.c.bagHint = 1; toast('Пакет с покупками дома! Нажмите на него'); } }
  if (bagP && !props.includes(bagP)) bagP = null;
}
function openBag() {
  const b = bagP; if (!b || b.op) return; b.op = 1; const l = Object.entries(S.bag), all = l.flatMap(([id, n]) => Array(Math.min(n, 6)).fill(id)).slice(0, 26); let nf = 0, ni = 0;
  for (const [id, n] of l) { const t = ING[id] ? S.ing : S.food; t[id] = (t[id] || 0) + n; if (ING[id]) ni += n; else nf += n; } S.bag = {}; save(); Snd.play('open'); fx('spark', b.x, b.y - 40, 8, { w: 16 });
  if (!P.busy && !S.pet.sleep && !P.lock) run(async a => { P.k = -1; a.o({ e: 'star', m: 'big', a: 'up' }); a.say(pick(['Вкусняшки приехали!', 'Это всё мне?!', 'Шуршит! Обожаю!']), 2); await a.hop(4, 9); });
  all.forEach((id, i) => setTimeout(() => { if (scene !== 'home') return; const s = goodSprite(id), x0 = b.x, p = { y: 998, f: 0, draw(c) { const f = this.f, x = x0 + (i % 7 - 3) * 22 * f + 20 * f, y = b.y - 40 - Math.sin(f * 2.3) * 88 * (.8 + i % 3 * .15); c.drawImage(s, Math.round(x) - 10, Math.round(y) - 10); } }; props.push(p); Snd.tone(520 + i * 40, .07, 'square', .08); tween(.75, f => { p.f = f; }).then(() => { props = props.filter(q => q !== p); fx('star', x0 + (i % 7 - 3) * 22 + 20, b.y - 40 - Math.sin(2.3) * 88, 2, { vx: 20 }); }); }, 260 + i * 110));
  setTimeout(() => { props = props.filter(q => q !== b); if (bagP === b) bagP = null; Snd.play('buy'); toast([nf && `Вкусняшек в кладовке: +${nf}`, ni && `для готовки: +${ni}`].filter(Boolean).join(', '), uiIcon('food')); refresh(); if (sheet === 'food') renderSheet(); }, 900 + all.length * 110);
}
