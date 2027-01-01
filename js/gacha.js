'use strict';
/* ---------- гачапон у входа в «Вкусняшку»: монета, ручка, шар, фигурка ---------- */
/* первый автомат выдаёт фигурки всех наборов и стоит дешевле, остальные держат один набор */
const GMIX = 45, GONE = 70, GMACH = () => ['', ...Object.keys(FIGSET)], gmName = s => s ? FIGSET[s][0] : 'Всякая всячина', gmCol = s => s ? FIGSET[s][1] : '#ff8fb8', gmPr = s => s ? GONE : GMIX;
const figN = () => FIGS.filter(k => S.fig[k]).length, figSpare = () => Object.keys(S.furn).reduce((a, k) => a + (FURN[k] && FURN[k].fig ? Math.max(0, S.furn[k] - (inCab(k) ? 0 : 1)) : 0), 0);
/* автомат в зале магазина */
const GACHW = make(66, 96, g => {
  g.p(q => { q.rr(6, 88, 12, 8, '#8a4a78', 2); q.rr(48, 88, 12, 8, '#8a4a78', 2); }); g.p(q => q.rr(2, 46, 62, 45, '#ff7eae', 3)); g.p(q => q.rr(4, 8, 58, 40, '#e4f8ff', 6), { sh: .06 });
  for (let i = 0; i < 17; i++) { const x = 11 + i * 11 % 45, y = 41 - Math.floor(i / 5) * 8; g.p(q => { q.e(x, y, 4.6, 4.6, CAPC[i % 5]); q.on(z => z.r(x - 6, y - 6, 12, 6, '#fff')); }, { sh: 0 }); } g.r(9, 13, 3, 16, '#fff').r(14, 12, 2, 9, '#fff');
  g.p(q => q.rr(8, 0, 50, 10, '#ffd23f', 3)); [14, 22, 30, 38, 46].forEach((x, i) => g.a(x, 2, FMOT[i % 2 ? 'heart' : 'star'], { X: i % 2 ? '#ff4f86' : '#fff' })); g.r(2, 46, 62, 3, '#ffd0e2'); g.p(q => q.e(24, 65, 10, 10, '#ffe05c')); g.p(q => q.rr(22, 56, 4, 18, '#fff8dc', 1)); g.p(q => q.rr(42, 54, 15, 14, '#fff4f8', 2)); g.r(49, 57, 2, 8, INK); g.p(q => q.rr(16, 78, 34, 10, '#4b2f60', 2)); g.r(20, 80, 26, 2, '#7a5490');
});
Mart.build = (f => function () { if (this.bg) return; f.call(this); this.put(GACHW, 21 * TL, 29 * TL); this.block(19, 27, 4, 2); this.spots.push({ k: 'gacha', x: 20.5 * TL, y: 29 * TL + 13, hx: 21 * TL, hy: 29 * TL - 98, n: 'Гачапон', sg: 1, lx: 21 * TL, ly: 29 * TL - 100, hit: [19 * TL, 29 * TL - 98, 66, 102] }); })(Mart.build);
Mart.act = (f => function (s) { if (s.k !== 'gacha') return f.call(this, s); this.nag = 0; Market.me.path = null; Snd.play('tap'); wipe(() => gachaOpen()); })(Mart.act);
function gachaOpen() { const m = Market.me; closeSheet(true); hideSay(); sayAt = null; parts = []; gameFrom = 'mart'; scene = 'game'; game = new Gacha([m.x, m.y]); game.id = 'gacha'; syncUI(); renderSheet(true); layout(); }
/* из дома и альбома ведём к автомату за руку */
function gachaGo() { closeSheet(true); if (scene === 'game') return; if (!(scene === 'shop' && Shop.k === 'market')) { ACT.shop('market'); } const t0 = T; (function wait() { if (T - t0 > 6) return; if (iris || scene !== 'shop' || Market.at !== 'map') return setTimeout(wait, 120); Mart.goTo('gacha'); })(); }

const GAX = 192, GDOME = [110, 56, 164, 118];
const gBody = s => memo(_fx2, 'gb' + s, () => make(184, 142, g => {
  const c = gmCol(s); g.p(q => { q.rr(12, 128, 34, 14, dk(c, .45), 3); q.rr(138, 128, 34, 14, dk(c, .45), 3); }); g.p(q => q.rr(0, 0, 184, 134, c, 8)); g.r(8, 4, 168, 3, lt(c, .55)).r(5, 8, 3, 112, lt(c, .35)).r(8, 124, 168, 4, dk(c, .15)); g.p(q => q.rr(0, -2, 184, 12, lt(c, .35), 4)); g.p(q => q.rr(26, 16, 74, 74, lt(c, .6), 6)); g.p(q => q.rr(116, 18, 50, 46, '#fff8ec', 4)); g.p(q => q.rr(134, 24, 14, 32, '#c8cfe8', 3)); g.r(140, 28, 3, 24, INK);
  g.p(q => q.rr(110, 76, 62, 48, '#3a2450', 6)); g.r(116, 82, 50, 5, '#5a3c74'); for (let i = 0; i < 4; i++) g.a(12 + i * 24, 104 + i % 2 * 4, FMOT[i % 2 ? 'heart' : 'star'], { X: lt(c, .7) });
}));
const gTop = s => memo(_fx2, 'gt' + s, () => make(140, 20, g => { const c = gmCol(s); g.p(q => q.rr(0, 0, 140, 20, '#ffd23f', 7)); g.p(q => q.rr(6, 4, 128, 12, '#fff8dc', 4), { o: 0, sh: 0 }); for (let i = 0; i < 9; i++) g.a(11 + i * 14, 6, FMOT[i % 2 ? 'heart' : 'star'], { X: i % 2 ? '#ff6f9c' : dk(c, .12) }); }));
const gKnob = make(56, 56, g => { g.p(q => q.e(28, 28, 27, 27, '#ffe05c')); g.p(q => q.e(28, 28, 20, 20, '#ffd03a'), { o: 0 }); g.p(q => q.rr(22, 3, 12, 50, '#fffaf0', 4)); g.r(25, 7, 3, 20, '#fff').r(26, 26, 5, 5, '#e8b020'); });
const gCoin = make(26, 26, g => { g.p(q => q.e(13, 13, 12, 12, '#ffd23f')); g.p(q => q.e(13, 13, 8, 8, '#ffe98a'), { o: '#d99a1a' }); g.a(10, 9, FMOT.star, { X: '#d99a1a' }); });
class Gacha {
  constructor(pos) { this.hi = true; this.sh = 'gacha'; this.pos = pos; this.t = 0; this.ang = 0; this.acc = 0; this.dir = 0; this.set(0, 1); document.body.classList.add('tvon'); if (!S.c.gtip) { S.c.gtip = 1; setTimeout(() => game === this && this.cap('Опустите монету, а потом крутите ручку по кругу'), 700); } }
  get s() { return GMACH()[this.i]; }
  cap(s) { sayAt = [34, 112]; say(s, Math.max(2.4, s.length * .07)); }
  set(i, first) {
    const L = GMACH(); this.i = (i + L.length) % L.length; this.ph = 'idle'; this.ball = null; this.acc = 0; this.slide = first ? 0 : 1; const [x, y, w, h] = GDOME; this.bs = Array.from({ length: 24 }, (_, k) => ({ x: x + 16 + k * 29 % (w - 32), y: y + h - 16 - Math.floor(k / 6) * 24, vx: rnd(-20, 20), vy: 0, r: 14, c: k % 5, a: rnd(0, 6) })); if (!first) Snd.play('open'); this.ui(); if (!first) renderSheet();
  }
  ui() {
    const s = this.s, pr = gmPr(s), L = s ? figsOf(s) : FIGS, tok = S.tok; hud([gmName(s), `${L.filter(k => S.fig[k]).length} из ${L.length}`]);
    const ph = innerWidth < 700;
    if (this.ph === 'idle') tools([['◀', () => this.set(this.i - 1), false, 'white'], tok ? [`Жетон (${tok})`, () => this.pay(1), false, 'mint'] : null, [ph ? `Монета (${pr})` : `Опустить монету (${pr})`, () => this.pay(), S.coins < pr, 'pink'], ...(ph ? [['Список', () => openSheet('gacha'), false, 'mint']] : []), ['▶', () => this.set(this.i + 1), false, 'white']].filter(Boolean));
    else if (this.ph === 'ready') tools([['Крутить ручку', () => this.turn(), false, 'pink']]);
    else if (this.ph === 'ball') tools([['Открыть шар!', () => this.tapBall(), false, 'pink']]);
    else if (this.ph === 'show') tools([['Ура!', () => this.again(), false, 'pink'], ['Мои фигурки', () => { this.again(); openSheet('album', 'fig'); }, false, 'white']]);
    else tools(null);
  }
  pay(tok) { if (this.ph !== 'idle') return; const pr = gmPr(this.s); if (tok ? !S.tok : S.coins < pr) { Snd.play('no'); return toast(`Один оборот стоит ${pr} монет`); } if (tok) S.tok--; else coins(-pr); this.ph = 'coin'; this.ct = 0; this.got = this.roll(); save(); Snd.play('hop'); this.ui(); renderSheet(); }
  /* фигурка известна и записана сразу после монеты: закрытая вкладка её не съест */
  roll() {
    const s = this.s, P0 = s ? figsOf(s) : FIGS, sec = Math.random() < .07, L = P0.filter(k => !!FURN[k].sec === sec), w = L.map(k => S.fig[k] ? 1 : 1.8); let r = Math.random() * w.reduce((a, b) => a + b, 0), id = L[L.length - 1]; for (let i = 0; i < L.length; i++) if ((r -= w[i]) <= 0) { id = L[i]; break; }
    S.furn[id] = (S.furn[id] || 0) + 1; ev('furn'); ev('gacha'); return { id, nw: figGot(id), c: ri(0, 4) };
  }
  turn() { if (this.ph !== 'ready' || this.auto) return; this.auto = Math.PI / 2 * (this.dir < 0 ? -1 : 1); }
  spin(d) {
    const a = this.acc; this.ang += d; this.acc += d; if (this.acc) this.dir = this.acc; if (Math.floor(Math.abs(a) / .5) !== Math.floor(Math.abs(this.acc) / .5)) { Snd.tone(220 + Math.abs(this.acc) * 30, .04, 'square', .12); Snd.noise(.05, .05, 0, 1800); this.bs.forEach(b => { b.vx += rnd(-70, 70); b.vy -= rnd(20, 130); }); this.wob = .12; }
    if (Math.abs(this.acc) >= Math.PI * 2) { this.ph = 'drop'; this.auto = 0; this.dt = 0; this.grab = null; const b = this.bs.reduce((m, q) => q.y > m.y ? q : m); b.y = GDOME[1] + 20; b.vy = 0; b.c = ri(0, 4); this.ball = { x: 251, y: 262, r: 15, k: 1, rot: 0, c: this.got.c, tap: 0 }; Snd.play('magic'); Snd.noise(.3, .08, 0, 900); this.ui(); }
  }
  tapBall() { const b = this.ball; if (this.ph !== 'ball') return; b.tap++; b.wob = .3; Snd.play(b.tap > 2 ? 'win' : 'knock'); if (b.tap < 3) return fx('star', b.x, b.y - 20, 4, { vx: 50 }); this.ph = 'open'; this.ot = 0; flash = .35; const f = FURN[this.got.id]; if (f.sec) giveSticker(); fx('heart', GAX, 150, 10, { w: 80, vx: 60 }); fx('star', GAX, 150, f.sec ? 26 : 12, { w: 90, vx: 90 }); stat('happy', 3); grow(4); this.ui(); }
  again() { this.ph = 'idle'; this.ball = null; this.acc = 0; hideSay(); this.ui(); renderSheet(); save(); }
  down(x, y) {
    x *= 2; y *= 2; if (this.ph === 'show') return this.ot > 1 && this.again(); const kx = 163, ky = 223;
    if (this.ph === 'ball' && Math.hypot(x - this.ball.x, y - this.ball.y) < 54) return this.tapBall();
    if (Math.hypot(x - kx, y - ky) < 46) { if (this.ph === 'ready') { this.grab = { a: Math.atan2(y - ky, x - kx), m: 0 }; return; } if (this.ph === 'idle') { Snd.play('no'); this.wob = .15; return this.cap('Сначала монета!'); } return; }
    if (this.ph === 'idle' && (Math.hypot(x - 320, y - 268) < 44 || x > 212 && x < 268 && y > 184 && y < 240)) return this.pay();
    const [a, b, w, h] = GDOME; if (x > a && x < a + w && y > b && y < b + h) { Snd.play('knock'); this.bs.forEach(q => { const d = Math.hypot(q.x - x, q.y - y); if (d < 60) { q.vx += (q.x - x) / (d + 4) * 160; q.vy -= 90; } }); return; }
    if (x < 90 && y > 220) { Snd.play('pet'); fx('heart', x, y - 30, 3); this.hop = .6; ev('pet'); this.cap(pick(['Хочу секретную!', 'Чур, эта моя', 'Дуй на монетку, так везёт', 'Я уже слышу, как она гремит'])); }
  }
  move(x, y) { const g = this.grab; if (!g || this.ph !== 'ready') return; const a = Math.atan2(y * 2 - 223, x * 2 - 163); let d = a - g.a; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; g.a = a; g.m += Math.abs(d); this.spin(d); }
  up() { const g = this.grab; this.grab = null; if (g && g.m < .12) this.turn(); }
  key(k) { if (k === 'ok') { if (this.ph === 'idle') this.pay(); else if (this.ph === 'ready') this.turn(); else if (this.ph === 'ball') this.tapBall(); else if (this.ph === 'show') this.again(); } else if (this.ph === 'idle' && (k === 'left' || k === 'right')) this.set(this.i + (k === 'left' ? -1 : 1)); }
  leave() { document.body.classList.remove('tvon'); sayAt = null; }
  quit() { const p = this.pos; endGame('mart'); Market.me.x = p[0]; Market.me.y = p[1]; Mart.cam(Market.me); save(); }
  update(dt) {
    this.t += dt; if (this.slide > 0) this.slide = Math.max(0, this.slide - dt * 3.4); if (this.wob > 0) this.wob -= dt; if (this.hop > 0) this.hop -= dt; if (this.auto) { const s = Math.sign(this.auto), d = Math.min(Math.abs(this.auto), dt * 4.6); this.auto -= s * d; if (Math.abs(this.auto) < .001) this.auto = 0; this.spin(s * d); }
    const [x, y, w, h] = GDOME, B = this.bs; for (const b of B) { b.vy += 620 * dt; b.vx *= .985; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.vx * dt * .05; }
    for (let n = 0; n < 3; n++) { for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const p = B[i], q = B[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || .01, o = p.r + q.r - 1 - d; if (o > 0) { const ux = dx / d, uy = dy / d; p.x -= ux * o / 2; p.y -= uy * o / 2; q.x += ux * o / 2; q.y += uy * o / 2; const v = (q.vx - p.vx) * ux + (q.vy - p.vy) * uy; if (v < 0) { p.vx += ux * v * .55; p.vy += uy * v * .55; q.vx -= ux * v * .55; q.vy -= uy * v * .55; } } } for (const b of B) { const l = x + b.r + 3, r = x + w - b.r - 3, f = y + h - b.r, u = y + b.r + 3; if (b.x < l) { b.x = l; b.vx = Math.abs(b.vx) * .4; } if (b.x > r) { b.x = r; b.vx = -Math.abs(b.vx) * .4; } if (b.y > f) { b.y = f; b.vy = -Math.abs(b.vy) * .25; b.vx *= .9; } if (b.y < u) { b.y = u; b.vy = Math.abs(b.vy) * .3; } } }
    if (this.ph === 'coin' && (this.ct += dt) > .75) { this.ph = 'ready'; Snd.play('coin'); Snd.tone(900, .1, 'square', .1, .05); fx('spark', 251, 208, 5); this.ui(); this.cap('Крути, крути, крути!'); }
    if (this.ph === 'drop') { const b = this.ball, q = this.dt += dt; if (q > .35) { const f = Math.min(1, (q - .35) / 1.1), e = 1 - (1 - f) * (1 - f); b.x = 251 + (300 - 251) * e; b.y = 262 + 32 * Math.min(1, f * 1.6) - Math.abs(Math.sin(f * Math.PI * 2.5)) * 22 * (1 - f); b.k = 1 + .9 * e; b.rot = e * 7; if (Math.floor(f * 2.5) !== this.bn) { this.bn = Math.floor(f * 2.5); Snd.play('hop'); } if (f === 1) { this.ph = 'ball'; this.ui(); this.cap('Выкатился! Стучим по шару'); } } }
    if (this.ball && this.ball.wob > 0) this.ball.wob -= dt;
    if (this.ph === 'open' || this.ph === 'show') { this.ot += dt; if (this.ph === 'open' && this.ot > .8) { this.ph = 'show'; const o = FURN[this.got.id], g = this.got; hud([o.n, o.sec ? 'Секретная!' : g.nw ? 'Новая!' : 'Повторка']); this.ui0(); sayAt = [GAX / 2, 148]; say(o.say, 5); Snd.play(o.sec ? 'win' : 'magic'); } if (Math.random() < dt * 5) fx('spark', rnd(90, 294), rnd(60, 220), 1); }
  }
  ui0() { const o = FURN[this.got.id], g = this.got; this.ui(); hud([o.n, o.sec ? 'Секретная!' : g.nw ? 'Новая!' : 'Повторка']); renderSheet(); }
  draw(c) {
    const s = this.s, t = this.t, C = (k, x, y, w, h) => { c.fillStyle = k; c.fillRect(x, y, w, h); }; for (let x = 0; x < 384; x += 24) { C(x / 24 % 2 ? '#ffe4cc' : '#ffd9bc', x, 0, 24, 250); } for (let x = 0; x < 384; x += 24) { C(x / 24 % 2 ? '#fff' : '#ff8fa8', x, 0, 24, 16); c.fillStyle = x / 24 % 2 ? '#fff' : '#ff8fa8'; pix(c, x + 12, 16, 12, 7); } C('#c98a5c', 0, 238, 384, 10); C(INK, 0, 248, 384, 2); for (let y = 250; y < 336; y += 22) for (let x = 0; x < 384; x += 32) C((x / 32 + (y - 250) / 22) % 2 ? '#fff3de' : '#ffe4c4', x, y, 32, 22);
    const e = this.slide * this.slide; c.save(); c.translate(Math.round(e * 380 + (this.wob > 0 ? Math.sin(t * 70) * 2 : 0)), 0);
    c.fillStyle = 'rgba(80,50,110,.18)'; pix(c, GAX, 314, 104, 10); const tf = s ? furnSprite(figsOf(s)[0]) : furnSprite('fgStar'); c.drawImage(tf, GAX - tf.width, 40 - tf.height * 2 + 2, tf.width * 2, tf.height * 2);
    /* купол с шарами */
    const [dx, dy, dw, dh] = GDOME; C(INK, dx - 3, dy + 2, dw + 6, dh); C(INK, dx + 3, dy - 4, dw - 6, 8); C('#dff4ff', dx, dy, dw, dh); C('#c4e4fa', dx, dy + dh - 30, dw, 30);
    c.save(); c.beginPath(); c.rect(dx, dy - 2, dw, dh + 2); c.clip(); for (const b of this.bs) { const q = capCv(CAPC[b.c], 0), h = b.r * 2 + 1; c.save(); c.translate(Math.round(b.x), Math.round(b.y)); c.rotate(Math.round(Math.sin(b.a) * 4) / 4); c.drawImage(q, 1, 4, q.width - 2, 34, -h / 2, -h / 2, h, h); c.restore(); } c.restore();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(dx + 8, dy + 10, 8, dh - 34); c.fillRect(dx + 20, dy + 10, 4, 40); c.fillRect(dx + dw - 12, dy + 30, 4, 50); c.drawImage(gTop(s), GAX - 71, 38);
    c.drawImage(gBody(s), GAX - 93, 172); c.save(); c.translate(163, 223); c.rotate(Math.round(this.ang * 12) / 12); c.drawImage(gKnob, -29, -29); c.restore();
    if (this.ph === 'ready' && !this.grab) { c.fillStyle = INK; for (let i = 0; i < 9; i++) { const a = t * 2 + i * .34; c.fillRect(Math.round(163 + Math.cos(a) * 41) - 2, Math.round(223 + Math.sin(a) * 41) - 2, 5, 5); } c.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { const a = t * 2 + i * .34; c.fillRect(Math.round(163 + Math.cos(a) * 41) - 1, Math.round(223 + Math.sin(a) * 41) - 1, 3, 3); } }
    /* лоток: створка приоткрывается, когда катится шар */
    const op = this.ph === 'drop' ? Math.min(1, this.dt * 3) : 0; c.save(); if (this.ball && this.ph === 'drop' && this.dt < .5) this.capsule(c); C(INK, 214, 252 - op * 2, 56, 34 - op * 24); C(lt(gmCol(s), .35), 216, 254 - op * 2, 52, Math.max(4, 30 - op * 24)); C('#fff', 219, 256 - op * 2, 46, 3); c.restore(); c.restore();
    /* монетка */
    if (this.ph === 'idle' && !this.slide) { const y = 262 + Math.sin(t * 3) * 3; c.fillStyle = 'rgba(80,50,110,.18)'; pix(c, 320, 296, 22, 5); c.drawImage(gCoin, 320 - 28, y - 28, 56, 56); } else if (this.ph === 'coin') { const f = Math.min(1, this.ct / .6), e2 = EASE(f), x = 320 + (251 - 320) * e2, y = 262 + (208 - 262) * e2 - Math.sin(f * Math.PI) * 60, k = 56 - 30 * e2, w = Math.max(4, k * (f > .8 ? (1 - f) * 5 : Math.abs(Math.cos(f * 9)))); if (f < 1) c.drawImage(gCoin, x - w / 2, y - k / 2, w, k); }
    /* зритель */
    const aw = S.pet.st > 0 && !S.pet.sleep, sh = this.ph === 'show' || this.ph === 'open', y = 322 - (this.hop > 0 || sh ? Math.abs(Math.sin(t * 8)) * 12 : 0); if (S.pet.st) { c.fillStyle = 'rgba(80,50,110,.18)'; pix(c, 52, 322, 26, 5); const q = petSprite(S.pet.sp, { e: (t % 3.4) < .13 ? 'blink' : sh || this.ph === 'ball' ? 'star' : this.ph === 'ready' ? 'wow' : 'happy', m: sh ? 'open' : this.ph === 'ready' ? 'o' : 'smile', a: sh ? 'up' : 'right', s: Math.floor(t * 1.7) % 2 }, S.pet.wear, S.pet.dye); c.drawImage(q, 52 - PCX * 1.25, y - PBY * 1.25, q.width * 1.25, q.height * 1.25); } if (!aw) { /* яйцо просто смотрит */ }
    if (this.ball && !(this.ph === 'drop' && this.dt < .5) && !sh) this.capsule(c); if (sh) this.show(c); drawParts(c);
  }
  capsule(c) { const b = this.ball, q = capCv(CAPC[b.c], 0), k = b.k * 1.05, w = b.wob > 0 ? Math.sin(this.t * 60) * .18 : this.ph === 'ball' ? Math.sin(this.t * 4) * .05 : b.rot; c.fillStyle = 'rgba(80,50,110,.18)'; if (this.ph !== 'drop' || this.dt > .5) pix(c, b.x, 314, 17 * b.k, 5); c.save(); c.translate(Math.round(b.x), Math.round(b.y)); c.rotate(w); c.drawImage(q, -q.width * k / 2, -q.height * k / 2, q.width * k, q.height * k); c.restore(); }
  show(c) {
    const f = Math.min(1, this.ot / .8), e = EASE(f), id = this.got.id, o = FURN[id], q = furnSprite(id), cc = CAPC[this.ball.c]; c.fillStyle = `rgba(43,29,82,${.62 * f})`; c.fillRect(0, 0, 384, 336); const cy = 172, cl = o.sec ? '#ffe98a' : gmCol(o.fig); c.save(); c.translate(GAX, cy); c.globalAlpha = .35 * f; c.fillStyle = cl; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + this.t * .4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 240, Math.sin(a) * 240); c.lineTo(Math.cos(a + .24) * 240, Math.sin(a + .24) * 240); c.fill(); } c.globalAlpha = 1; c.restore();
    c.fillStyle = cl; pix(c, GAX, cy, 84 * e, 84 * e); c.fillStyle = '#fffaf2'; pix(c, GAX, cy, 76 * e, 76 * e); const b = this.ball, x0 = b.x + (GAX - b.x) * e, y0 = b.y + (cy - b.y) * e, k = 1 + 4 * e, j = f >= 1 ? Math.round(Math.sin(this.t * 3) * 3) : 0; c.drawImage(q, Math.round(x0 - q.width * k / 2), Math.round(y0 - q.height * k / 2 + j), q.width * k, q.height * k);
    const lo = capCv(cc, 1), hf = e * 130; c.save(); c.translate(x0 - hf, y0 + 60 * e + hf * .3); c.rotate(-e * .5); c.drawImage(lo, -34, -60, 68, 80); c.restore(); const up = capCv(cc, 0); c.save(); c.translate(x0 + hf, y0 + 50 * e + hf * .3); c.rotate(e * 2.4); c.drawImage(up, 0, 0, up.width, 21, -34, -20, 68, 42); c.restore();
  }
}
/* список автоматов рядом с игрой */
VIEW.gacha = function () {
  const g = game, sp = figSpare(); return `<p class="note">Собрано ${figN()} из ${FIGS.length}. Редкий шар прячет секретную фигурку, она одна на набор.</p><div class="grid">${GMACH().map((s, i) => { const L = s ? figsOf(s) : FIGS; return card('gset:' + i, zimg(furnSprite(s ? L[0] : 'fgStar'), 54, 60), gmName(s), price(gmPr(s)), g instanceof Gacha && g.i === i ? 'on' : '', `${L.filter(k => S.fig[k]).length} из ${L.length}`); }).join('')}</div>${swapRow(sp)}`;
};
const swapRow = sp => `<h3>Повторки</h3><div class="row"><span class="pic">${zimg(gCoin, 40, 40)}</span><div class="t"><b>Жетонов: ${S.tok}</b><p>Три лишние фигурки со склада меняются на жетон. Сейчас лишних: ${sp}.</p></div>${btn('gswap', 'Обменять', 'mint', sp < 3)}</div>`;
const figAlbum = () => `<p class="note">Собрано ${figN()} из ${FIGS.length}. За обычные фигурки набора дарят стеклянный шар. Автомат стоит у входа в «Вкусняшку».</p><div class="acts">${btn('gacha', 'К гачапону', 'pink', scene === 'game')}</div>${swapRow(figSpare())}${Object.entries(FIGSET).map(([s, [n]]) => { const L = figsOf(s), ok = L.every(k => S.fig[k] || FURN[k].sec); return `<h3>${n}: ${L.filter(k => S.fig[k]).length} из ${L.length}</h3><div class="stkpage">${L.map(k => S.fig[k] ? `<div class="stk${FURN[k].sec ? ' r3' : ''}">${zimg(furnSprite(k), 56, 60)}<span>${FURN[k].n}</span></div>` : `<div class="stk no">${zimg(solid(furnSprite(k), '#cdbfe4'), 56, 60)}<span>${FURN[k].sec ? 'Секрет' : '?'}</span></div>`).join('')}</div>${S.figs.includes(s) ? '' : `<div class="acts">${btn('figgift:' + s, 'Забрать шар', 'pink', !ok)}</div>`}`; }).join('')}`;
Object.assign(TITLE, { gacha: 'Гачапон' });
Object.assign(ACT, {
  gset(i) { if (game instanceof Gacha && game.ph === 'idle') { game.set(+i); if (innerWidth < 700) closeSheet(true); } else Snd.play('no'); },
  gacha() { if (Shop.lock || Market.lock) return; gachaGo(); },
  gswap() { let n = 3; if (figSpare() < 3) return; for (const k of Object.keys(S.furn).sort((a, b) => S.furn[b] - S.furn[a])) while (n && FURN[k] && FURN[k].fig && S.furn[k] > (inCab(k) ? 0 : 1)) { S.furn[k]--; n--; if (!S.furn[k]) delete S.furn[k]; } S.tok++; Snd.play('coin'); toast('Три повторки уехали, жетон приехал', src(gCoin)); save(); if (game instanceof Gacha) game.ui(); renderSheet(); }
});
