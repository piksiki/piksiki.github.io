'use strict';
/* ---------- волейбол и бадминтон: питомец слева, житель справа, сетка посередине ---------- */
const VBALL = make(16, 16, g => { g.p(q => { q.e(8, 8, 8, 8, '#ffffff'); q.on(z => { z.poly([[8, 8], [8, -2], [18, 2]], '#ffd23f'); z.poly([[8, 8], [18, 10], [12, 18]], '#5cb8ff'); z.poly([[8, 8], [2, 17], [-2, 6]], '#ff7eb0'); }); }); g.r(4, 3, 2, 2, '#ffffff'); });
const SHUT = make(12, 12, g => { g.p(q => { q.poly([[0, 0], [11, 0], [8, 8], [3, 8]], '#ffffff'); q.on(z => z.r(0, 2, 12, 2, '#c4e4ff')); }); g.p(q => q.e(5.5, 9, 3, 2.6, '#ff7eb0')); });
const RACK = ['#ff5c93', '#5cb8ff'].map(k => make(14, 30, g => { g.p(q => q.r(6, 16, 3, 14, '#c98a5a')); g.p(q => q.e(7, 8, 7, 8, k)); g.e(7, 8, 4.6, 5.6, '#f4faff'); for (let i = 3; i < 13; i += 3) g.r(3, i, 9, 1, '#a8c0e0'); for (let i = 4; i < 12; i += 3) g.r(i, 3, 1, 11, '#a8c0e0'); }));
const CFL = 158, CTO = 5;
class Court extends MG {
  constructor(act) {
    super(); this.multi = true; const L = RES.slice().sort(() => Math.random() - .5); this.op = L[0]; this.fans = L.slice(1, 5); this.s = [0, 0]; this.a = { x: 44, tx: 44, y: 0, v: 0, d: 1, sw: 0, cd: 0 }; this.b = { x: 148, tx: 148, y: 0, v: 0, d: -1, sw: 0, cd: 0 }; this.rally = 0; this.long = 0; this.srv = 0; this.st = 'serve'; this.wt = 1.4; this.fid = null; this.say2 = 0;
    tools([[act, () => {}, 0, 'pink']]); const e = $('#tools').firstChild; e.onpointerdown = q => { q.preventDefault(); Snd.init(); this.act(); }; e.onclick = q => { if (!q.detail) this.act(); };
  }
  down(x, y, id, type) { if (type === 'mouse') { this.a.tx = x; return this.act(); } if (this.fid === null || this.fid === undefined) { this.fid = id; this.a.tx = x; this.ft = T; this.fy = y; this.fj = 0; } else this.act(); }
  move(x, y, id) { this.a.tx = x; if (this.fid !== null && id === this.fid) { if (this.fy - y > 16 && !this.fj) { this.fj = 1; this.act(); } if (y > this.fy) this.fy = y; if (this.fj && y > this.fy - 6) this.fj = 0; } }
  up(id) { if (id === this.fid) { if (T - this.ft < .2 && !this.fj) this.act(); this.fid = null; } }
  key(k) { if (k === 'ok' || k === 'upk') this.act(); }
  walk(p, lo, hi, sp, dt) { p.tx = clamp(p.tx, lo, hi); const d = clamp(p.tx - p.x, -sp * dt, sp * dt); p.x += d; p.vx = d / Math.max(dt, .001); p.mv = Math.abs(d) > .25 ? Math.sign(d) : 0; if (p.y > 0 || p.v > 0) { p.v -= 430 * dt; p.y += p.v * dt; if (p.y <= 0) { p.y = p.v = 0; fx('dust', p.x, CFL, 3, { vy: -6, vx: 24, life: .35 }); } } p.sw = Math.max(0, p.sw - dt); p.cd -= dt; }
  jump(p, v = 168) { if (p.y > 0 || p.v > 0) return false; p.v = v; Snd.play('hop'); return true; }
  steer2(dt) { if (keys.x) this.a.tx = this.a.x + keys.x * 40; }
  point(w) {
    if (this.st !== 'play') return; this.st = 'point'; this.wt = 1.7; this.s[w]++; this.win = w; this.srv = w; this.long = Math.max(this.long, this.rally); Snd.play(w ? 'sad' : 'ok'); if (!w) fx('star', this.a.x, 90, 8, { vx: 50 }); const end = this.s[w] >= CTO;
    banner(end ? w ? `${this.op.n}: победа!` : 'Победа!' : this.rally > 9 ? `Вот это розыгрыш: ${this.rally}!` : `${this.s[0]} : ${this.s[1]}`); if (end) { this.wt = 2.4; if (!w) Snd.play('win'); }
  }
  tail(dt) { if (this.st !== 'point' || (this.wt -= dt) > 0) return; if (Math.max(...this.s) >= CTO) { const won = this.s[0] > this.s[1], sc = Math.max(5, this.s[0] * 10 - this.s[1] * 4 + this.long * 2 + (won ? 25 : 0)); addFr(this.op.id, 1); Arc.over(sc, sc * .45); return; } this.st = 'serve'; this.wt = this.srv ? 1.1 : 6; this.rally = 0; this.reset(); }
  mood(w) { return this.st === 'point' ? this.win === w ? { e: 'star', m: 'big', a: 'up', l: 1 + Math.floor(T * 8) % 2 } : { e: 'sad', m: 'wavy' } : null; }
  crowd(c, y) { this.fans.forEach((r, i) => { const x = [22, 58, 134, 170][i], j = this.st === 'point' || this.rally > 7 ? Math.abs(Math.sin(T * 7 + i)) * 4 : 0; c.save(); c.translate(x, Math.round(y - j)); c.scale(.5, .5); c.drawImage(petSprite(r.sp, { e: j ? 'star' : 'open', m: j ? 'big' : 'cat', a: j ? 'up' : undefined, s: Math.floor(T * 1.6 + i) % 2 }, r.wear), -PCX, -PBY); c.restore(); }); }
  net(c, y, col) { c.fillStyle = 'rgba(42,26,90,.25)'; c.fillRect(92, CFL - 1, 12, 3); c.fillStyle = INK; c.fillRect(94, y - 2, 5, CFL - y + 3); c.fillStyle = '#ffffff'; for (let j = y + 6; j < CFL - 12; j += 5) c.fillRect(95, j, 3, 2); c.fillStyle = col; c.fillRect(95, y - 1, 3, 5); c.fillStyle = '#e8b888'; c.fillRect(95, CFL - 12, 3, 12); }
  duo(c, pa, pb) { [[this.a, pa, 0], [this.b, pb, 1]].forEach(([p, o, w]) => { shadow(c, p.x, CFL, 13 - p.y / 8); const q = this.mood(w) || { k: p.d, l: p.y > 0 ? 3 : p.mv ? 1 + Math.floor(T * 11) % 2 : 0, ...o }, y = CFL - p.y - (this.st === 'point' && this.win === w ? Math.abs(Math.sin(T * 9)) * 7 : 0); if (!w) me(c, p.x, y, q); else c.drawImage(petSprite(this.op.sp, { s: Math.floor(T * 1.7) % 2, ...q }, this.op.wear), Math.round(p.x) - PCX, Math.round(y) - PBY); }); }
  board() { hud([`${S.pet.name} ${this.s[0]}`, `${this.op.n} ${this.s[1]}`]); }
}
class Volley extends Court {
  constructor() { super('Прыжок'); this.o = { x: 44, y: 90, vx: 0, vy: 0, a: 0 }; this.srv = 0; this.wt = 6; this.nt = 108; this.reset(); }
  reset() { const p = this.srv ? this.b : this.a; this.cnt = 0; this.cs = this.srv; this.miss = false; this.side = this.srv; this.err = rnd(-1, 1); Object.assign(this.o, { x: p.x, y: 84, vx: 0, vy: 0 }); }
  act() { if (this.ended) return; if (this.st === 'serve' && !this.srv) return this.serve(); if (this.st !== 'play') return; this.a.sw = .3; this.jump(this.a); }
  serve() { const p = this.srv ? this.b : this.a; this.st = 'play'; this.rally = 0; Object.assign(this.o, { vx: p.d * rnd(66, 82), vy: -178 }); p.cd = .5; p.sw = .3; this.cnt = 0; Snd.play('boing'); }
  land(x = this.o.x, y = this.o.y, vx = this.o.vx, vy = this.o.vy, to = 112) { let q = 0; for (; q < 3 && !(vy > 0 && y >= to); q += .02) { vy += 210 * .02; x += vx * .02; y += vy * .02; if (x < 9) { x = 9; vx = Math.abs(vx) * .8; } if (x > W - 9) { x = W - 9; vx = -Math.abs(vx) * .8; } } return [x, q]; }
  touch(p, w) {
    const o = this.o, cy = CFL - p.y - 24, dx = o.x - p.x, dy = o.y - cy, l = Math.hypot(dx, dy); if (l > 26 || p.cd > 0) return; p.cd = .28; this.rally++; if (this.side !== w) { this.side = w; this.cnt = 0; } this.cnt++; const hx0 = o.x;
    if (p.y > 9 && o.y < 104 && (p.sw > 0 || w)) { /* удар сверху */ let vx = p.d * rnd(140, 185) * (w ? .8 : 1), t = (96 - hx0) / vx; if (t < 0) t = .1; let vy = 40; const lim = this.nt - 12; if (o.y + vy * t + 105 * t * t > lim) vy = (lim - o.y - 105 * t * t) / t; Object.assign(o, { vx, vy }); Snd.play('bonk'); shake = .12; fx('star', o.x, o.y, 6, { vx: 50 }); if (!w) banner('Бах!'); return; }
    let vx = p.d * 22 + clamp(dx, -14, 14) * 3.6 + (p.vx || 0) * .28, vy = -(176 + rnd(0, 14) + p.y * .4); if (this.cnt >= 3 || w && (this.cnt >= 2 || Math.random() < .55)) { const goal = w ? rnd(24, 76) : rnd(118, 168); vy = -(186 + rnd(0, 12)); vx = (goal - o.x) / ((-vy + Math.sqrt(vy * vy + 420 * Math.max(4, 118 - o.y))) / 210); } Object.assign(o, { vx, vy }); if (o.y > cy - 8) o.y = cy - 20; Snd.play('boing'); fx('tiny', o.x, o.y + 6, 3, { vx: 30 });
  }
  update(dt) {
    if (this.ended) return; this.t += dt; this.steer2(dt); const o = this.o, a = this.a, b = this.b, lead = this.s[0] - this.s[1];
    if (this.st !== 'point') { this.walk(a, 14, 82, 132, dt); let g = 146; if (o.x > 90 || o.vx > 10) { const [x, q] = this.land(); if (x > 92) g = this.miss ? x + (x > 144 ? -34 : 34) : x + 7 + this.err * clamp(7 - lead, 3, 13); if (this.st === 'play' && o.x > 104 && Math.abs(o.x - b.x) < 15 && o.y < 98 && o.y > 66 && o.vy > 0 && Math.random() < dt * 5) this.jump(b); } b.tx = g; this.walk(b, 110, 178, clamp(74 + lead * 6, 56, 108), dt); } else { a.tx = a.x; b.tx = b.x; this.walk(a, 14, 82, 100, dt); this.walk(b, 110, 178, 100, dt); }
    if (this.st === 'serve') { const p = this.srv ? b : a; o.x = p.x + p.d * 2; o.y = CFL - 62 + Math.sin(T * 5) * 3; this.wt -= dt; if (this.wt < 0) this.serve(); }
    else {
      const fast = 1 + Math.min(.35, this.rally * .012), n = Math.ceil(dt * 90), h = dt / n * fast; for (let i = 0; i < n; i++) {
        o.vy += 210 * h; const x0 = o.x; o.x += o.vx * h; o.y += o.vy * h; o.a += o.vx * h * .1; if (o.x < 9) { o.x = 9; o.vx = Math.abs(o.vx) * .8; } if (o.x > W - 9) { o.x = W - 9; o.vx = -Math.abs(o.vx) * .8; }
        if (o.y > this.nt && Math.abs(o.x - 96) < 10) { const s = Math.sign(x0 - 96) || 1; o.x = 96 + s * 10; o.vx = s * Math.abs(o.vx) * .5; } else { const l = Math.hypot(o.x - 96, o.y - this.nt); if (l < 10) { const nx = (o.x - 96) / (l || 1), ny = (o.y - this.nt) / (l || 1), v = o.vx * nx + o.vy * ny; o.x = 96 + nx * 10; o.y = this.nt + ny * 10; if (v < 0) { o.vx -= 1.5 * v * nx; o.vy -= 1.5 * v * ny; if (Math.abs(o.vx) < 14) o.vx = (nx < 0 ? -1 : 1) * 20; Snd.play('land'); } } }
        if (this.st === 'play') { this.touch(a, 0); this.touch(b, 1); if (o.y > CFL - 7) { o.y = CFL - 7; o.vy = -Math.abs(o.vy) * .5; Snd.play('land'); fx('dust', o.x, CFL, 6, { vy: -10, vx: 40, life: .5 }); this.point(o.x < 96 ? 1 : 0); this.err = rnd(-1, 1); } } else if (o.y > CFL - 7) { o.y = CFL - 7; o.vy = -Math.abs(o.vy) * .5; o.vx *= .8; }
      }
      const s = o.x < 96 ? 0 : 1; if (s !== this.cs) { this.cs = s; this.err = rnd(-1, 1); this.miss = s && Math.random() < clamp((Math.abs(o.vx) > 120 ? .34 : .13) + this.rally * .012 - lead * .025, .04, .6); }
    }
    this.board(); this.tail(dt);
  }
  draw(c) {
    const o = this.o, a = this.a, b = this.b; c.drawImage(roomBg('beach', '', true, tod()), 0, 0); this.crowd(c, 126); c.fillStyle = '#ffffff'; c.globalAlpha = .7; c.fillRect(6, CFL + 3, 180, 1); c.fillRect(6, 136, 180, 1); c.globalAlpha = 1; this.net(c, this.nt, '#ff5c93');
    if (this.st === 'play') { const [x] = this.land(o.x, o.y, o.vx, o.vy, CFL - 7); c.fillStyle = x < 96 ? '#ff4f86' : '#ffffff'; const w = 7 + Math.floor(T * 6) % 2; for (const s of [-1, 1]) { c.fillRect(Math.round(x + s * w) - 1, CFL + 1, 3, 2); c.fillRect(Math.round(x + s * (w - 3)) - 1, CFL + 3, 3, 1); } }
    shadow(c, o.x, CFL + 1, 8 - (CFL - o.y) / 24); const near = p => Math.abs(o.x - p.x) < 34 && o.y > 50, sv = this.st === 'serve'; this.duo(c, { e: near(a) ? 'star' : 'open', m: near(a) ? 'big' : 'cat', a: near(a) || a.y > 0 || sv && !this.srv ? 'up' : undefined }, { e: near(b) ? 'star' : 'open', m: near(b) ? 'open' : 'cat', a: near(b) || b.y > 0 || sv && this.srv ? 'up' : undefined });
    c.save(); c.translate(Math.round(o.x), Math.round(o.y)); c.rotate(Math.round(o.a / .5) * .5); c.drawImage(VBALL, -9, -9); c.restore(); if (sv && !this.srv) hint(c); drawParts(c);
  }
}
/* подсказка «ваша подача»: прыгающая стрелка над мячом */
function hint(c) { const y = 70 + Math.round(Math.sin(T * 7) * 2), x = Math.round(game.o ? game.o.x : 44); c.fillStyle = INK; for (let i = 0; i < 7; i++) c.fillRect(x - 6 + i, y - 1 + i, 13 - i * 2, 2); c.fillStyle = '#ffd23f'; for (let i = 0; i < 5; i++) c.fillRect(x - 4 + i, y + i, 9 - i * 2, 1); }
class Badm extends Court {
  constructor() { super('Удар'); this.o = { x: 44, y: 90, r: 0 }; this.srv = 0; this.wt = 6; this.nt = 116; this.reset(); }
  reset() { this.f = null; this.said = 0; }
  hand(p) { return [p.x + p.d * 9, CFL - p.y - 38]; }
  act() { if (this.ended) return; const a = this.a, o = this.o; if (this.st === 'serve') { if (this.srv) return; a.sw = .26; return this.shot(0, 'clear'); } if (this.st !== 'play') return; if (a.sw > .06) return; a.sw = .26; if (this.f.w === 1 && o.y < 98 && Math.abs(o.x - a.x) < 34) this.jump(a, 158); Snd.noise(.07, .1, 0, 3000); }
  shot(w, t, q = 1) {
    const o = this.o, foe = w ? this.a : this.b, m = v => w ? W - v : v, fx0 = m(foe.x), far = t === 'smash' ? rnd(132, 160) : t === 'drop' ? rnd(110, 124) : t === 'drive' ? rnd(138, 174) : fx0 < 144 ? rnd(158, 178) : rnd(112, 136), d = { clear: 1.75, drive: 1.2, drop: 1.35, smash: .72 }[t] * (w ? 1.06 : 1) / q; let ap = { clear: 46, drive: 16, drop: 14, smash: -4 }[t];
    const f = this.f = { x0: o.x, y0: o.y, x1: m(far), ap, d, t: 0, w, k: t }; for (let i = 0; i < 40; i++) { let bad = 0; for (let g = 0; g <= 1; g += .02) { const [x, y] = this.pos(f, g); if (Math.abs(x - 96) < 5 && y > this.nt - 7) bad = 1; } if (!bad) break; f.ap += 3; }
    this.st = 'play'; this.rally++; this.err = rnd(-1, 1); const lead = this.s[0] - this.s[1]; this.miss = Math.random() < clamp({ clear: .09, drive: .14, drop: .2, smash: .42 }[t] + this.rally * .012 - lead * .025, .03, .6); Snd.tone(t === 'smash' ? 900 : 620, .07, 'triangle', .26, 0, 260); if (t === 'smash') { Snd.play('bonk'); shake = .1; fx('star', o.x, o.y, 6, { vx: 50 }); if (!w) banner('Смэш!'); } else fx('tiny', o.x, o.y, 3, { vx: 30 });
  }
  pos(f, g) { const e = f.k === 'smash' ? 1.15 : 1.55; return [f.x0 + (f.x1 - f.x0) * (1 - (1 - g) ** e), f.y0 + (CFL - 4 - f.y0) * g ** (f.k === 'smash' ? 1 : 1.5) - f.ap * 4 * g * (1 - g)]; }
  update(dt) {
    if (this.ended) return; this.t += dt; this.steer2(dt); const o = this.o, a = this.a, b = this.b, f = this.f, lead = this.s[0] - this.s[1];
    this.walk(a, 14, 84, 118, dt); b.tx = this.st === 'play' && f && !f.w ? f.x1 + (this.miss ? (this.err < 0 ? -26 : 24) : 6 + this.err * 3) : 144; if (this.st === 'point') b.tx = b.x; this.walk(b, 108, 178, clamp(84 + lead * 6, 66, 120), dt);
    if (this.st === 'serve') { const p = this.srv ? b : a; [o.x, o.y] = this.hand(p); o.x += p.d * 4; o.y += 4; o.r = 0; if ((this.wt -= dt) < 0) { p.sw = .26; this.shot(this.srv, 'clear'); } }
    else if (this.st === 'play') {
      f.t += dt / f.d; const g = Math.min(1, f.t), [x, y] = this.pos(f, g), [x2, y2] = this.pos(f, Math.min(1, g + .02)); o.x = x; o.y = y; if (g < .98) o.r = Math.atan2(y2 - y, x2 - x) - 1.571;
      if (f.w === 1 && a.sw > 0 && g > .2) { const [hx1, hy] = this.hand(a), l = Math.hypot(o.x - hx1, (o.y - hy) * .85); if (l < 27) { const sm = o.y < CFL - 56 && a.y > 5, q = l < 12 ? 1.12 : 1; if (q > 1) fx('heart', o.x, o.y, 2); this.shot(0, sm ? 'smash' : keys.x > 0 || a.tx - a.x > 14 ? 'drop' : l > 20 ? 'drive' : 'clear', q); } }
      else if (f.w === 0 && !this.miss && g > .45) { const [hx1, hy] = this.hand(b), l = Math.hypot(o.x - hx1, o.y - hy); if (l < 17) { b.sw = .26; const r = Math.random(); if (o.y < 116 && r < .1 + Math.max(0, lead) * .05) { this.jump(b, 120); this.shot(1, 'smash', .82); } else this.shot(1, r < .62 ? 'clear' : r < .82 ? 'drive' : 'drop', .86 + Math.min(.16, this.rally * .01)); } }
      if (this.st === 'play' && this.f === f && g >= 1) { fx('dust', o.x, CFL, 4, { vy: -6, vx: 20, life: .4 }); Snd.play('place'); this.point(f.w); }
      if (this.f.w === 0 && this.miss && g > .8 && b.sw <= 0 && g < .9) b.sw = .26;
    }
    this.board(); this.tail(dt);
  }
  rack(c, p, w) { const s = p.sw > 0 ? p.sw / .26 : 0, a = s ? -1.5 + (1 - s) * 3 : -.35 + Math.sin(T * 3) * .06, r = RACK[w]; c.save(); c.translate(Math.round(p.x + p.d * 13), Math.round(CFL - p.y - 17)); c.scale(p.d, 1); c.rotate(a + .5); c.drawImage(r, -8, -29); c.restore(); }
  draw(c) {
    const o = this.o, a = this.a, b = this.b, f = this.f; c.drawImage(roomBg('meadow', '', true, tod()), 0, 0); this.crowd(c, 122); c.fillStyle = '#4fb87a'; c.fillRect(4, 132, 184, 34); c.fillStyle = '#5cc888'; c.fillRect(4, 132, 184, 26); c.fillStyle = '#ffffff'; for (const y of [133, 163]) c.fillRect(6, y, 180, 1); for (const x of [6, 40, 152, 185]) c.fillRect(x, 133, 1, 31); this.net(c, this.nt, '#ffd23f');
    if (f && this.st === 'play') { const x = Math.round(f.x1), w = 9 - Math.round(f.t * 4); c.fillStyle = f.w ? '#ff4f86' : '#ffffff'; for (const s of [-1, 1]) { c.fillRect(x + s * w - 1, CFL + 1, 3, 2); c.fillRect(x + s * (w - 3) - 1, CFL + 3, 3, 1); } }
    const ha = this.st === 'play' && f && f.w && Math.abs(o.x - a.x) < 36; this.duo(c, { e: ha ? 'star' : 'open', m: a.sw > 0 ? 'big' : ha ? 'open' : 'cat', a: a.sw > 0 ? 'up' : 'hold' }, { e: b.sw > 0 ? 'happy' : 'open', m: b.sw > 0 ? 'big' : 'cat', a: b.sw > 0 ? 'up' : 'hold' }); this.rack(c, a, 0); this.rack(c, b, 1); shadow(c, o.x, CFL + 1, 4);
    if (f && this.st === 'play') for (let i = 1; i < 4; i++) { const g = f.t - i * .035; if (g > 0) { const [x, y] = this.pos(f, g); c.globalAlpha = .4 - i * .1; c.fillStyle = f.k === 'smash' ? '#ff4f86' : '#ffffff'; pix(c, x, y, 3, 3); } } c.globalAlpha = 1;
    if (ha && f.t > .4) { const [hx1, hy] = this.hand(a), l = Math.hypot(o.x - hx1, (o.y - hy) * .85); if (l < 27 && a.sw <= 0) { c.fillStyle = Math.floor(T * 14) % 2 ? '#fff27a' : '#ff4f86'; for (let i = 0; i < 8; i++) c.fillRect(Math.round(o.x + Math.cos(i * .785) * 11) - 1, Math.round(o.y + Math.sin(i * .785) * 11) - 1, 2, 2); } }
    c.save(); c.translate(Math.round(o.x), Math.round(o.y)); c.rotate(o.r || 0); c.drawImage(SHUT, -7, -7); c.restore(); if (this.st === 'serve' && !this.srv) hint(c); drawParts(c);
  }
}
ARC.volley = { n: 'Волейбол', d: 'Ведите питомца под мяч и прыгайте у сетки', ic: () => VBALL, cls: () => new Volley() };
ARC.badm = { n: 'Бадминтон', d: 'Бейте, когда волан мигает рядом', ic: () => RACK[0], cls: () => new Badm() };
