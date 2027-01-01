'use strict';
/* ---------- карты с видом сверху: город и зал супермаркета ---------- */
const TL = 16, VW = W * 2, VH = H * 2;
const Cam = { x: 0, y: 0 };
const tHash = (x, y) => { let h = (x * 374761393 + y * 668265263) >>> 0; h = ((h ^ (h >>> 13)) * 1274126177) >>> 0; return (h ^ (h >>> 16)) >>> 0; };

/* шторка-кружок между улицей и домом */
let iris = null;
function wipe(fn) { if (iris && iris.fn) return; hideSay(); iris = { t: 0, fn }; Snd.play('open'); }
function irisTick(dt) { if (!iris) return; iris.t += dt; if (iris.fn && iris.t > .4) { const f = iris.fn; iris = { t: 0 }; f(); } else if (!iris.fn && iris.t > .5) iris = null; }
function irisDraw(c, w, h) {
  if (!iris) return; const f = iris.fn ? 1 - iris.t / .36 : iris.t / .46, wl = worldNow(), o = wl && wl.me(), k = w / W, X = o ? o.x - Cam.x : 96 * k, Y = o ? o.y - Cam.y - 18 : 110 * k, R = Math.max(0, f) * w * .95; c.fillStyle = INK;
  for (let y = 0; y < h; y += k) { const d = Math.abs(y - Y), s = d < R ? Math.round(Math.sqrt(R * R - d * d) / k) * k : 0; if (!s) c.fillRect(0, y, w, k); else { c.fillRect(0, y, Math.max(0, X - s), k); c.fillRect(X + s, y, w, k); } }
}

class World {
  constructor(w, h) { this.w = w; this.h = h; this.solid = new Uint8Array(w * h); this.ents = []; this.spots = []; this.near = null; }
  block(x, y, w = 1, h = 1, v = 1) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < this.w && j < this.h) this.solid[j * this.w + i] = v; }
  wallAt(i, j) { return i < 0 || j < 0 || i >= this.w || j >= this.h || !!this.solid[j * this.w + i]; }
  free(x, y) { for (const a of [x - 6, x + 6]) for (const b of [y - 5, y]) if (this.wallAt(Math.floor(a / TL), Math.floor(b / TL))) return false; return true; }
  put(sp, x, y, o = {}) { this.ents.push({ sp, x, y, ...o }); }
  /* дорога по клеткам: сначала вширь, потом назад по следам */
  route(o, x, y) {
    const { w, h } = this, sx = clamp(Math.floor(o.x / TL), 0, w - 1), sy = clamp(Math.floor((o.y - 2) / TL), 0, h - 1), from = new Int32Array(w * h).fill(-1), q = [sy * w + sx], tx = x / TL - .5, ty = y / TL - .6; from[q[0]] = q[0]; let best = q[0], bd = 1e9;
    for (let i = 0; i < q.length; i++) { const c = q[i], cx0 = c % w, cy0 = Math.floor(c / w), d = Math.hypot(cx0 - tx, cy0 - ty) + i * 1e-5; if (d < bd) { bd = d; best = c; if (d < .5) break; } for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const n = (cy0 + b) * w + cx0 + a; if (this.wallAt(cx0 + a, cy0 + b) || from[n] >= 0) continue; from[n] = c; q.push(n); } }
    const p = []; for (let c = best; c !== from[c]; c = from[c]) p.unshift([c % w * TL + 8, Math.floor(c / w) * TL + 11]); const out = []; p.forEach((a, i) => { const l = out[out.length - 1], b = p[i + 1]; if (b && l && (l[0] === a[0] && a[0] === b[0] || l[1] === a[1] && a[1] === b[1])) return; out.push(a); }); return out;
  }
  send(o, x, y, goal, end) { o.path = this.route(o, x, y); if (end) o.path.push(end); o.goal = goal || null; }
  look(o, dx, dy) { if (Math.abs(dx) >= Math.abs(dy)) { o.k = Math.sign(dx) * 1.5; o.back = false; } else { o.k = 0; o.back = dy < 0; } }
  follow(o, dt, sp) {
    if (!o.path) return false; let st = sp * dt; while (st > 0 && o.path.length) { const [x, y] = o.path[0], dx = x - o.x, dy = y - o.y, d = Math.hypot(dx, dy); if (d > .5) this.look(o, dx, dy); if (d <= st) { o.x = x; o.y = y; st -= d; o.path.shift(); } else { o.x += dx / d * st; o.y += dy / d * st; st = 0; } }
    if (!o.path.length) { o.path = null; const g = o.goal; o.goal = null; if (g) g(); } return true;
  }
  steer(o, vx, vy, dt, sp) { const l = Math.hypot(vx, vy) || 1, a = vx / l * sp * dt, b = vy / l * sp * dt; o.path = null; if (a && this.free(o.x + a, o.y)) o.x += a; if (b && this.free(o.x, o.y + b)) o.y += b; this.look(o, vx, vy); }
  /* если питомца занесло в стену, поставить на ближайшую дорожку */
  unstick(o) { if (this.free(o.x, o.y)) return; const i = clamp(Math.floor(o.x / TL), 0, this.w - 1), j = clamp(Math.floor(o.y / TL), 0, this.h - 1); for (let r = 0; r < 30; r++) for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (Math.max(Math.abs(a), Math.abs(b)) === r && !this.wallAt(i + a, j + b)) { o.x = (i + a) * TL + 8; o.y = (j + b) * TL + 11; return; } }
  cam(o, dt) { const x = clamp(o.x - VW / 2, 0, this.w * TL - VW), y = clamp(o.y - 20 - VH / 2, 0, this.h * TL - VH), k = dt === undefined ? 1 : Math.min(1, dt * 7); Cam.x += (x - Cam.x) * k; Cam.y += (y - Cam.y) * k; }
  wander(n, dt, sp = 34) { n.walk = this.follow(n, dt, sp); if (n.walk) return; n.t -= dt; if (n.t < 0) { n.t = rnd(2, 7); n.back = false; n.k = 0; const x = n.hx + ri(-4, 4) * TL, y = n.hy + ri(-3, 3) * TL; if (this.free(x, y)) this.send(n, x, y); if (n.path && n.path.length > 5) n.path = null; } }
  /* куда ведёт палец, если его держать */
  dir() { if (keys.x || keys.y) return [keys.x, keys.y]; const h = this.held, o = this.me(); if (h && T - h.t > .25) { const x = h.x * 2 + Cam.x - o.x, y = h.y * 2 + Cam.y - o.y; if (Math.hypot(x, y) > 14) return [x, y]; return [0, 0]; } return null; }
  drawNpc(c, f) { shadow(c, f.x, f.y, 12); const wk = f.walk ? Math.floor(T * 7) % 2 : 0; c.drawImage(petSprite(f.sp, { l: f.walk ? 1 + wk : 0, s: f.walk ? 0 : Math.floor(T * 1.5 + f.x) % 2, k: f.k, b: f.back && !(f.hi > T) ? 1 : 0, e: f.hi > T ? 'happy' : (T + f.hx) % 3.9 < .13 ? 'blink' : undefined, m: f.hi > T ? 'open' : undefined, a: f.hi > T ? 'up' : undefined, w: Math.floor(T * 2) % 3 === 0 }, f.wear), Math.round(f.x) - PCX, Math.round(f.y) - PBY - wk); }
  drawEnts(c, extra) {
    const L = extra.slice(); for (const e of this.ents) { const s = e.fr ? e.fr() : e.sp; if (e.x - s.width / 2 > Cam.x + VW || e.x + s.width / 2 < Cam.x || e.y < Cam.y || e.y - s.height > Cam.y + VH) continue; L.push([e.z || e.y, () => { const j = e.wob && T - e.wob < .4 ? Math.round(Math.sin(T * 50) * 1.6) : 0; if (e.sh) shadow(c, e.x, e.y - 1, e.sh); c.drawImage(s, Math.round(e.x - s.width / 2) + j, Math.round(e.y - s.height)); }]); }
    L.sort((a, b) => a[0] - b[0]).forEach(q => q[1]());
  }
  hint(c) { const n = this.near; if (n) c.drawImage(ARROWD, Math.round(n.hx) - 6, Math.round(n.hy) - 14 + Math.floor(T * 5) % 3 * 2); }
}
const worldNow = () => scene === 'town' ? Town : scene === 'shop' && Shop.k === 'market' && Market.at === 'map' ? Mart : null;

/* ---------- город ---------- */
/* x, y: левая клетка и ряд, на котором стоит дом; w, h в пикселях; d: клетка двери */
const BLD = {
  home: { x: 5, y: 14, w: 112, h: 116, d: 3, wall: '#fff4e0', roof: '#ff8fb4', type: 'gable' },
  market: { x: 16, y: 14, w: 176, h: 122, d: 5, type: 'hip' }, furn: { x: 29, y: 14, w: 144, h: 116, d: 4, type: 'hip' }, boutique: { x: 43, y: 14, w: 128, h: 120, d: 3, type: 'gable' },
  salon: { x: 4, y: 29, w: 128, h: 114, d: 3, type: 'hip' }, flora: { x: 57, y: 14, w: 144, h: 120, d: 4, type: 'gable' }, zoo: { x: 57, y: 29, w: 144, h: 116, d: 4, type: 'hip' }, arcade: { x: 43, y: 29, w: 144, h: 118, d: 4, type: 'flat' }, work: { x: 4, y: 43, w: 128, h: 116, d: 3, type: 'hip' },
  yard: { x: 57, y: 43, w: 144, h: 116, d: 4, type: 'gable' },
  gosha: { x: 17, y: 43, w: 96, h: 100, d: 2, wall: '#e4f6c8', roof: '#6cc46a', type: 'gable', res: 1, n: 'Дом Гоши' }, luna: { x: 33, y: 43, w: 96, h: 100, d: 2, wall: '#e0e4ff', roof: '#8a7cf0', type: 'hip', res: 1, n: 'Дом Луны' }
};
const doorX = k => (BLD[k].x + BLD[k].d + 1) * TL, doorY = k => BLD[k].y * TL + 11;
const FNT = { x: 28 * TL, y: 25 * TL }, PRT = { x: 48 * TL, y: 39 * TL }, PIER = { x: 28 * TL, y: 50 * TL - 5 };
const NOTE = { town: 'Пиксибург. Жителей: много. Спешащих: ноль.', beach: 'Пляж. Медуз не гладить, они щекотные.', forest: 'Осторожно, высокая трава! В ней кто-то теряет монетки.' };

function houseSprite(k, winter) {
  const b = BLD[k], s = SHOPS[k] || {}, wall = b.wall || s.col, roof = b.roof || s.roof, { w, h } = b, dx = (b.d + 1) * TL, rh = h - 54, shop = !!SHOPS[k];
  const cv = make(w, h, g => {
    g.p(q => q.r(6, rh - 10, w - 12, h - rh + 10, wall)); for (let y = rh + 4; y < h - 8; y += 6) g.r(7, y, w - 14, 1, dk(wall, .08)); g.r(6, h - 6, w - 12, 5, dk(wall, .26)); for (let x = 10; x < w - 10; x += 9) g.r(x, h - 6, 1, 5, dk(wall, .42));
    if (b.type !== 'gable') [[26, 6]].forEach(([x, y]) => b.type === 'hip' && g.p(q => { q.r(w - x - 12, y - 6, 14, 26, '#e0907a'); q.r(w - x - 14, y - 6, 18, 5, '#fff4e0'); }));
    const tiles = (q, y0) => { for (let j = 0, y = y0; y < rh; j++, y += 8) { q.r(0, y, w, 1, dk(roof, .3)); q.r(0, y + 1, w, 2, lt(roof, .22)); for (let x = j % 2 * 6; x < w; x += 12) q.r(x, y - 7, 1, 7, dk(roof, .22)); } };
    if (b.type === 'hip') g.p(q => { q.poly([[14, 6], [w - 14, 6], [w, rh - 4], [w, rh + 2], [0, rh + 2], [0, rh - 4]], roof); q.on(z => { tiles(z, 14); z.r(0, 6, w, 3, lt(roof, .5)); z.r(0, rh - 2, w, 5, lt(roof, .35)); }); });
    else if (b.type === 'gable') { const m = w / 2; g.p(q => { q.poly([[m, 0], [w, rh - 6], [w, rh + 2], [0, rh + 2], [0, rh - 6]], roof); q.on(z => tiles(z, 10)); }); g.p(q => { q.poly([[m, 18], [w - 20, rh + 4], [20, rh + 4]], lt(wall, .3)); }); g.p(q => q.e(m, rh - 16, 8, 8, '#bfeaff')); g.r(m - 1, rh - 23, 1, 14, INK).r(m - 7, rh - 16, 14, 1, INK); }
    else g.p(q => { q.rr(0, 8, w, rh - 6, roof, 3); q.on(z => { z.r(5, 13, w - 10, rh - 26, lt(roof, .35)); z.r(0, rh - 10, w, 2, dk(roof, .3)); for (let x = 6; x < w; x += 12) z.e(x, rh - 4, 2.6, 2.6, ['#ff5c93', '#7fe0ff', '#ffffff', '#8ee07a'][x / 12 & 3]); }); });
    /* дверь */
    g.p(q => q.rr(dx - 15, h - 38, 30, 38, shop ? lt(roof, .2) : '#a86a42', 4)); if (shop) { [-12, 1].forEach(a => { g.r(dx + a, h - 32, 11, 26, '#d8f6ff'); g.l(dx + a + 2, h - 12, dx + a + 8, h - 24, '#ffffff', 1); }); g.r(dx - 1, h - 34, 2, 34, INK); } else { g.r(dx - 9, h - 31, 18, 10, '#ffe9a0'); g.r(dx - 1, h - 31, 1, 10, INK); g.r(dx + 8, h - 17, 3, 3, '#ffe05c'); }
    /* окна */
    [[14, dx - 22], [dx + 22, w - 14]].forEach(([a, e]) => { if (e - a < 11) return; const ww = shop ? e - a : Math.min(24, e - a), x = shop ? a : a + Math.floor((e - a - ww) / 2); g.p(q => q.r(x, h - 34, ww, 22, '#c4f0ff')); g.r(x + 1, h - 33, ww - 2, 3, '#ffffff'); if (!shop) { g.r(x + ww / 2, h - 34, 1, 22, INK); g.p(q => q.r(x - 2, h - 13, ww + 4, 5, '#c98a62')); for (let i = 0; i < ww; i += 6) { g.r(x + i, h - 17, 4, 4, '#4fae4a'); g.r(x + i + 1, h - 19, 3, 3, ['#ff6fa8', '#ffe05c', '#ffffff'][i / 6 % 3]); } } });
    if (shop) g.p(q => { for (let i = 0; 8 + i * 9 < w - 9; i++) { const c = s.aw[i % 2]; q.r(8 + i * 9, h - 50, 9, 9, c); q.e(12.5 + i * 9, h - 41, 4.5, 4, c); } });
    if (winter) { const top = b.type === 'gable' ? null : 6; if (top) g.p(q => { const a = b.type === 'flat' ? 3 : 14; q.rr(a - 2, top - 4, w - a * 2 + 4, 10, '#ffffff', 3); for (let x = a + 4; x < w - a; x += 13) q.e(x, top + 6, 6, 3 + x % 3, '#ffffff'); }, { sh: .1 }); else g.p(q => { const m = w / 2; q.poly([[m, -1], [w, rh - 8], [w - 12, rh - 8], [m, 13], [12, rh - 8], [0, rh - 8]], '#ffffff'); }, { sh: .1 }); }
  });
  const x = cv.getContext('2d');
  if (shop) {
    const show = { gal: ['mwmona', 'mwpearl', 'mwscrm'].map(i => furnSprite(i)), market: ['apple', 'croissant', 'icecream', 'burger', 'cake', 'milk'].map(goodSprite), furn: ['cactus', 'teddy', 'duck', 'lampS', 'flowers'].map(i => furnSprite(i)), boutique: ['crown', 'cap', 'bow'].map(wearIcon), salon: ['rose', 'mint', 'rainbow'].map(dyeIcon), arcade: ['ball', 'duck', 'teddy'].map(i => furnSprite(i)), work: ['gnome', 'ball', 'lampS'].map(i => furnSprite(i)), flora: ['peony', 'sun', 'tulip', 'hyd', 'lily', 'rose'].map(i => floSpr(i)), yard: ['flam', 'gnome', 'pumpk', 'mushl', 'frogs'].map(i => furnSprite(i)), zoo: [birdSpr('volna', crit({ t: 'bird', k: 'volna', seed: 3 }, 0)), mouseSpr('snow', crit({ t: 'mouse', k: 'snow', seed: 3 }, 0), 'sit'), birdSpr('kanar', crit({ t: 'bird', k: 'kanar', seed: 3 }, 0)), mouseSpr('caram', crit({ t: 'mouse', k: 'caram', seed: 3 }, 0), 'sit')] }[k];
    let n = 0; [[16, dx - 23], [dx + 24, w - 15]].forEach(([a, e]) => { while (n < show.length) { const i = show[n], hh = Math.min(19, i.height), ww = Math.round(i.width * hh / i.height); if (a + ww > e) break; x.drawImage(i, a, h - 11 - hh, ww, hh); a += ww + 3; n++; } n = Math.max(n, 2); });
  }
  return cv;
}
const TTREE = {}, treeSprite = w => TTREE[w] || (TTREE[w] = make(38, 50, g => {
  const c = w ? '#7fc8a4' : '#5cbf5a'; g.p(q => q.r(15, 38, 9, 12, '#a06a48')); g.p(q => { q.e(19, 30, 18, 12, c); q.e(19, 20, 15, 12, c); q.e(19, 11, 11, 11, c); q.on(z => { [[10, 28], [24, 31], [15, 18], [26, 20], [17, 8]].forEach(([a, b]) => { z.e(a, b, 5, 3.4, lt(c, .3)); z.r(a - 3, b + 3, 7, 1, dk(c, .25)); }); }); });
  if (w) g.p(q => { q.e(19, 5, 10, 5.4, '#ffffff'); q.e(8, 22, 5, 2.6, '#ffffff'); q.e(30, 24, 6, 2.6, '#ffffff'); }, { sh: .08, o: 0 });
}));
const LAMP = make(16, 48, g => { g.p(q => { q.r(7, 14, 3, 32, '#5a5490'); q.rr(3, 44, 11, 4, '#5a5490', 1); }); g.p(q => q.rr(2, 2, 13, 13, '#fff1a8', 4)); g.p(q => q.r(1, 0, 15, 3, '#5a5490')); });
const BOARD = make(48, 40, g => { g.p(q => { q.r(4, 10, 4, 30, '#a06a48'); q.r(40, 10, 4, 30, '#a06a48'); }); g.p(q => q.rr(0, 4, 48, 26, '#c98a52', 2)); g.r(4, 8, 40, 18, '#e8c08a'); [[7, 10, '#fff'], [19, 9, '#ffe9a0'], [31, 11, '#ffd0e2']].forEach(([x, y, c]) => { g.r(x, y, 10, 13, c); g.r(x + 2, y + 4, 6, 1, INK).r(x + 2, y + 7, 5, 1, INK); g.r(x + 4, y, 2, 2, '#ff4f6d'); }); }), NEWS = make(60, 52, g => { g.p(q => q.rr(1, 0, 58, 15, '#ff6f9c', 4)); g.r(5, 2, 50, 1, '#ffc4da'); ptxt(g, 'НОВОСТИ', 10, 4, '#ffffff', 1); }); NEWS.getContext('2d').drawImage(BOARD, 6, 13);
const FENCE = make(17, 17, g => { g.p(q => { q.r(0, 6, 17, 3, '#fff8ec'); q.r(0, 11, 17, 3, '#fff8ec'); q.poly([[3, 17], [3, 4], [5.5, 1], [8, 4], [8, 17]], '#fff8ec'); q.poly([[11, 17], [11, 4], [13.5, 1], [16, 4], [16, 17]], '#fff8ec'); }); });
const TGR = [0, 1].map(f => make(18, 22, g => { g.r(0, 11, 18, 11, '#3f9a5a'); for (let r = 0; r < 2; r++) [0, 6, 12].forEach((x, i) => { const y = r * 8 + i % 2 * 2, c = r ? '#58bd68' : '#4aa95e'; g.poly([[x - 1, y + 13], [x + f, y + 1], [x + 3, y + 8], [x + 5 + f, y], [x + 7, y + 13]], c); g.l(x + 1 + f, y + 3, x + 2, y + 9, '#8adf8a'); }); }));
const TFLW = ['#ff7eb0', '#ffd23f', '#ffffff', '#b18cff'].map(c => [0, 1].map(f => make(12, 13, g => { g.r(5, 7, 2, 6, '#3f9a4a'); g.r(3 + f, 10, 2, 1, '#3f9a4a'); g.p(q => { q.e(6 + f, 3, 2.4, 2.4, c); q.e(3 + f, 5, 2.4, 2.4, c); q.e(9 + f, 5, 2.4, 2.4, c); q.e(4 + f, 8, 2.4, 2.4, c); q.e(8 + f, 8, 2.4, 2.4, c); }, { sh: 0 }); g.r(5 + f, 5, 2, 2, '#ff9a3d'); })));
const BOAT = make(58, 34, g => { g.p(q => q.r(27, 0, 3, 22, '#a06a48')); g.p(q => q.poly([[32, 1], [50, 18], [32, 18]], '#fff8ec')); g.p(q => q.poly([[25, 4], [25, 18], [12, 18]], '#ff9ec7')); g.p(q => q.poly([[0, 20], [58, 20], [48, 33], [9, 33]], '#ff7e6a')); g.r(4, 23, 50, 2, '#ffffff'); });
const _bfnt = {}, bigFountain = f => _bfnt[f] || (_bfnt[f] = make(96, 78, g => {
  g.p(q => q.rr(0, 46, 96, 32, '#d0ccee', 14)); g.p(q => q.e(48, 56, 42, 13, '#6cc8f8'), { sh: 0 }); for (let i = 0; i < 9; i++) g.r(14 + (i * 23 + f * 5) % 66, 49 + i * 5 % 14, 7, 1, '#d8f6ff'); g.p(q => q.r(43, 26, 11, 30, '#dcd8f6')); g.p(q => q.e(48, 28, 23, 7, '#d0ccee')); g.e(48, 27, 18, 4, '#8fd8ff'); g.p(q => q.rr(43, 12, 11, 14, '#dcd8f6', 3));
  [-1, 1].forEach(s => { for (let i = 0; i < 18; i++) if ((i + f) % 3) { g.r(48 + s * i * .85, 5 + i * i * .07, 2, 3, '#e4faff'); g.r(48 + s * (20 + i * .8), 30 + i * i * .075, 2, 3, '#e4faff'); } }); g.r(47, f % 2, 3, 13, '#e4faff');
}));

const _gl = {}, glowCv = r => _gl[r] || (_gl[r] = (() => { const o = newCanvas(r * 2, r * 2), c = o.getContext('2d'); c.globalAlpha = .06; c.fillStyle = '#ff9a3a'; [.98, .82, .64, .46, .28].forEach(k => pix(c, r, r, r * k)); return o; })());
const Town = new World(72, 52);
Object.assign(Town, {
  me: () => P, last: null, held: null, finds: 0, findT: 0,
  build() {
    if (this.mat) return; const { w, h } = this, M = this.mat = new Uint8Array(w * h), f = (x, y, a, b, v) => { for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) M[j * w + i] = v; }, win = isWinter();
    /* 1 дорожка, 2 площадь, 3 песок, 4 вода, 5 доски */
    f(4, 14, 64, 3, 1); f(4, 29, 64, 3, 1); f(4, 43, 64, 3, 1); f(53, 14, 3, 32, 1); f(13, 14, 3, 32, 1); f(39, 14, 3, 32, 1); f(27, 14, 2, 18, 1); f(23, 19, 12, 9, 2); f(27, 32, 2, 14, 1); f(46, 37, 4, 6, 1); f(0, 46, w, 2, 3); f(0, 48, w, 4, 4); f(27, 47, 2, 4, 5); f(23, 35, 3, 6, 4); f(30, 35, 3, 5, 4); f(24, 34, 2, 8, 4); f(26, 37, 5, 2, 4); f(27, 36, 2, 4, 5);
    for (let i = 0; i < w * h; i++) if (M[i] === 4) this.solid[i] = 1;
    const tr = (x, y) => { this.put(treeSprite(win), (x + 1) * TL, (y + 1) * TL, { tree: 1 }); this.block(x, y, 2, 1); };
    for (let x = 0; x < w; x += 2) { tr(x, 1); tr(x, 3); } for (let y = 5; y < 45; y += 2) { tr(0, y); if (y % 4 === 1 && ![13, 29].includes(y)) tr(2, y); tr(w - 2, y); if (y % 4 === 3) tr(w - 4, y); } this.block(0, 0, w, 4); this.block(0, 0, 2, 48); this.block(w - 2, 0, 2, 48);
    [[13, 7], [13, 10], [27, 8], [27, 11], [39, 7], [40, 10], [38, 11], [17, 18], [35, 18], [37, 22], [35, 26], [17, 34], [20, 33], [35, 33], [37, 35], [42, 33], [51, 34], [43, 36], [12, 34], [10, 32], [57, 32], [65, 32], [56, 18], [66, 18], [67, 37]].forEach(([x, y]) => tr(x, y));
    for (const k in BLD) { const b = BLD[k], sp = houseSprite(k, win), tw = b.w / TL, th = Math.ceil((b.h - 26) / TL); this.put(sp, b.x * TL + b.w / 2, b.y * TL, { k }); this.block(b.x, b.y - th, tw, th); this.block(b.x + b.d, b.y - 1, 2, 1, 0); this.ents.push({ fr: () => signCv(k, Math.floor(T * 2.4) % 2), sp: 0, sign: k, x: SHOPS[k] ? b.x * TL + b.w / 2 : doorX(k), y: b.y * TL - (SHOPS[k] ? 49 : 38), z: b.y * TL + .1 }); this.spots.push({ k, x: doorX(k), y: doorY(k), hx: doorX(k), hy: b.y * TL - 40, n: k === 'home' ? 'Мой дом' : SHOPS[k] ? SHOPS[k].n : b.n, sg: 1, lx: b.x * TL + b.w / 2, ly: b.y * TL - b.h + 4, hit: [b.x * TL, b.y * TL - b.h, b.w, b.h], door: 1 }); }
    /* площадь, причал, портал, таблички */
    this.ents.push({ fr: () => bigFountain(Math.floor(T * 6) % 3), sp: 0, x: FNT.x, y: FNT.y + 4 }); this.block(25, 22, 6, 3); this.spots.push({ k: 'fountain', x: FNT.x, y: FNT.y + 13, hx: FNT.x, hy: FNT.y - 72, n: 'Фонтан', lx: FNT.x, ly: FNT.y - 74, hit: [FNT.x - 48, FNT.y - 74, 96, 78] });
    this.ents.push({ fr: () => portalGate(Math.floor(T * 7) % 9), sp: 0, x: PRT.x, y: PRT.y }); this.block(47, 38, 2, 1); this.spots.push({ k: 'portal', x: PRT.x, y: PRT.y + 13, hx: PRT.x, hy: PRT.y - 72, n: 'Пикси-квест', sg: 1, lx: PRT.x, ly: PRT.y - 74, hit: [PRT.x - 28, PRT.y - 72, 56, 72] });
    this.spots.push({ k: 'pier', x: PIER.x, y: PIER.y, hx: PIER.x, hy: PIER.y - 44, n: 'Рыбалка', sg: 1, lx: PIER.x, ly: PIER.y + 10, hit: [PIER.x - 16, PIER.y - 30, 32, 44] }); this.block(27, 51, 2, 1); this.put(BOAT, 35 * TL, 50 * TL + 6, { sea: 1 });
    this.put(woodSign('РЫБАЛКА', { c: '#6cb4e8', ic: icFish }), 31 * TL + 8, 48 * TL - 3, { sh: 34 }); this.block(29, 47, 5, 1);
    [['town', 22, 17, woodSign('ПИКСИБУРГ', { c: '#c98a52', col: '#fff4dc' }), 2], ['forest', 62, 17, GRASSIGN, 0], ['beach', 20, 46, woodSign('ПЛЯЖ', { c: '#ffd890', col: '#ff7e6a', ic: icStar }), 1]].forEach(([k, x, y, sp, r]) => { this.put(sp, x * TL + 8, y * TL + 14, { sh: r ? r * 16 : 9 }); this.block(x - r, y, r * 2 + 1, 1); this.spots.push({ k: 'n_' + k, x: x * TL + 8, y: y * TL + 27, hx: x * TL + 8, hy: y * TL - 24, hit: [x * TL + 8 - sp.width / 2, y * TL - 24, sp.width, 40] }); });
    this.put(NEWS, 33 * TL, 21 * TL - 4); this.block(32, 20, 2, 1); this.spots.push({ k: 'news', x: 33 * TL, y: 21 * TL + 11, hx: 33 * TL, hy: 17 * TL + 8, hit: [31.5 * TL, 18 * TL, 48, 46] });
    [[4, 18], [12, 13], [26, 18], [29, 28], [38, 18], [42, 28], [16, 33], [38, 42], [42, 42], [22, 42], [45, 40], [50, 40], [56, 13], [56, 28], [67, 28], [56, 42]].forEach(([x, y]) => { this.put(LAMP, x * TL + 8, y * TL + 12, { sh: 7, lamp: 1 }); this.block(x, y); });
    [[6, 14.7], [36, 27.5], [24, 20.6]].forEach(([x, y], i) => { if (!i) return; const s = furnSprite('bench'); this.put(s, x * TL + 12, y * TL + 8, { sh: 20 }); this.block(Math.floor(x) - 1, Math.floor(y), 3, 1); });
    [4, 5, 6, 7, 10, 11, 12].forEach(x => { this.put(FENCE, x * TL + 8, 18 * TL, {}); this.block(x, 17); }); const mb = furnSprite('mailbox'); this.put(mb, 9 * TL + 18, 18 * TL, { sh: 8 }); this.block(10, 17);
    const X = furnSprite(win ? 'xmas' : 'sakura', 0); if (win) this.ents.push({ fr: () => furnSprite('xmas', Math.floor(T * 2.6) % 3), sp: 0, x: 23.5 * TL, y: 25 * TL }); else this.put(X, 23.5 * TL, 25 * TL); this.block(23, 24, 1, 1); if (win) { this.put(furnSprite('snowman'), 32.5 * TL, 25 * TL, { sh: 14 }); this.block(32, 24); }
    this.grass = []; for (let y = 18; y < 22; y++) for (let x = 58; x < 66; x++) if (!this.wallAt(x, y)) this.grass.push([x, y]); for (let y = 33; y < 41; y++) for (let x = 43; x < 46; x++) if (!this.wallAt(x, y) && !M[y * w + x]) this.grass.push([x, y]);
    this.gset = new Set(this.grass.map(([x, y]) => y * w + x)); this.flw = []; for (let y = 5; y < 46; y++) for (let x = 3; x < w - 3; x++) { const q = tHash(x, y) % 100; if (!M[y * w + x] && !this.wallAt(x, y) && !this.gset.has(y * w + x) && (q < 11 || (x > 34 && x < 39 && y > 19 && y < 27 && q < 65) || (x > 57 && x < 67 && y > 32 && y < 42 && q < 72))) this.flw.push([x, y, q % 4]); }
  },
  /* земля рисуется один раз, попиксельно: дорожки со скруглёнными краями */
  ground() {
    if (this.bg) return this.bg; this.build(); const { w, h, mat } = this, PWd = w * TL, PH0 = h * TL, o = this.bg = newCanvas(PWd, PH0), x = o.getContext('2d'), im = x.createImageData(PWd, PH0), D = im.data, win = isWinter(), px = new Uint8Array(PWd * PH0), at = (i, j) => i < 0 || j < 0 || i >= w || j >= h ? mat[clamp(j, 0, h - 1) * w + clamp(i, 0, w - 1)] : mat[j * w + i];
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const m = at(i, j); for (let b = 0; b < TL; b++) for (let a = 0; a < TL; a++) { let v = m; const L = a < 8, U = b < 8, da = L ? a : 15 - a, db = U ? b : 15 - b, n1 = at(i + (L ? -1 : 1), j), n2 = at(i, j + (U ? -1 : 1)); if (m && m !== 2 && m !== 5 && n1 !== m && n2 !== m && n1 === n2 && Math.hypot(7 - da, 7 - db) > 7.4 && da < 7 && db < 7) v = n1; else if (!m && n1 === n2 && n1 && n1 !== 2 && n1 !== 5 && at(i + (L ? -1 : 1), j + (U ? -1 : 1)) === n1 && Math.hypot(5 - da, 5 - db) > 5.6 && da < 5 && db < 5) v = n1; px[(j * TL + b) * PWd + i * TL + a] = v; } }
    const G0 = win ? ['#b8e4c4', '#cdeed4', '#9ad0ac'] : ['#9ce08a', '#b4ec9e', '#7fcc74'], c3 = {}, C = k => c3[k] || (c3[k] = rgb(k)), P1 = win ? '#f0e6da' : '#f6e0b0', P2 = win ? '#e4d6cc' : '#ecd096', set = (p, k) => { const q = C(k); D[p * 4] = q[0]; D[p * 4 + 1] = q[1]; D[p * 4 + 2] = q[2]; D[p * 4 + 3] = 255; };
    for (let y = 0; y < PH0; y++) for (let X = 0; X < PWd; X++) {
      const p = y * PWd + X, m = px[p], up = y > 1 ? px[p - PWd * 2] : m, dn = y < PH0 - 2 ? px[p + PWd * 2] : m, le = X > 1 ? px[p - 2] : m, ri0 = X < PWd - 2 ? px[p + 2] : m, u5 = y > 5 ? px[p - PWd * 5] : m, edge = up !== m || dn !== m || le !== m || ri0 !== m, H0 = tHash(X >> 1, y >> 1) % 211; let k;
      if (!m) k = win && Math.sin(X * .021 + Math.sin(y * .03) * 2) + Math.sin(y * .027 + X * .008) > 1.05 ? H0 < 6 ? '#dcecfa' : '#f6fbff' : ((X >> 4) + (y >> 4)) % 2 ? G0[0] : mix(G0[0], G0[1], .28);
      else if (m === 1) k = edge ? (up === 0 ? '#c79a66' : '#dcb67e') : H0 < 5 ? P2 : H0 < 7 ? '#fff2d0' : P1;
      else if (m === 2) { const r = y >> 3, a = X + (r % 2) * 8; k = edge ? '#c094ac' : y % 8 === 0 || a % 16 === 0 ? '#e4b8c8' : ((a >> 4) * 7 + r * 5) % 6 === 0 ? '#ffe4ec' : ((a >> 4) + r * 3) % 7 === 0 ? '#f0c6d4' : '#f8d4e0'; }
      else if (m === 3) k = up === 1 || up === 0 ? '#d8b878' : H0 < 6 ? '#e8c888' : H0 < 9 ? '#fff6d4' : dn === 4 ? '#dcc08a' : '#fae8b4';
      else if (m === 4) k = u5 !== 4 && u5 !== 5 ? (up !== 4 ? (u5 === 3 ? '#ffffff' : '#a87c54') : u5 === 3 ? '#c8f2ff' : '#8a6448') : edge && dn !== 5 && up !== 5 ? '#d4f6ff' : (y >> 4) % 2 ? '#62bdf2' : '#6cc6f6';
      else k = y % 6 === 0 ? '#8a5a3a' : X % 32 < 2 || X % 32 > 29 ? '#a87048' : y % 6 === 1 ? '#e8b888' : '#d49c68';
      set(p, k);
    }
    x.putImageData(im, 0, 0); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!at(i, j)) { const q = tHash(i, j), a = i * TL + q % 11, b = j * TL + (q >> 5) % 11; if (q % 3 === 0) { x.fillStyle = G0[2]; x.fillRect(a, b, 1, 3); x.fillRect(a + 2, b - 1, 1, 4); x.fillRect(a + 4, b, 1, 3); } else if (q % 7 === 1) { x.fillStyle = G0[1]; x.fillRect(a, b, 3, 1); } }
    x.fillStyle = 'rgba(60,40,110,.2)'; for (const k in BLD) { const b = BLD[k]; x.fillRect(b.x * TL + 4, b.y * TL - 1, b.w - 4, 5); } this.ents.forEach(e => { if (e.tree) { x.beginPath(); x.ellipse(e.x, e.y - 3, 17, 6, 0, 0, 7); x.fill(); } }); return o;
  },
  arrive(k) { this.ground(); P.x = k ? doorX(k) : doorX('home'); P.y = k ? doorY(k) + 4 : doorY('home') + 4; P.path = null; P.goal = null; P.back = false; P.k = 0; P.speed = 100; this.held = null; this.cam(P); iris = { t: 0 }; },
  act(s) {
    const k = s.k; P.path = null; if (s.f) return greet(s.f);
    if (k === 'home') return wipe(() => { S.room = 'living'; scene = ''; stopActs(); P.x = 96; P.y = 148; goHome('living'); });
    if (k === 'fountain') { P.back = false; this.hard = S.coins >= 10; return wish(); } if (k === 'portal') return Quest.portal(); if (k === 'work') return wipe(() => Craft.open()); if (k === 'pier') return Arc.start('fish');
    if (k === 'news') { P.back = false; Snd.play('open'); sayAt = [33 * TL, 18 * TL + 6]; say(pick(news()), 6); setTimeout(() => { if (scene === 'town' && sayAt && sayAt[0] === 33 * TL) sayAt = null; }, 6000); return; }
    if (k.startsWith('n_')) { Snd.play('tap'); return say(NOTE[k.slice(2)], 4); }
    if (BLD[k] && BLD[k].res) { P.y = Math.max(P.y, doorY(k) + 2); P.path = null; Snd.play('place'); Snd.tone(300, .06, 'square', .1, .15); const r = resOf(k), f = friends.find(q => q.id === k); fx('note', P.x, P.y - 40, 2); return say(f ? `Никого. ${r.n} гуляет где-то в городе` : pick([`Тук-тук! «${r.l[0]}»`, `Тук-тук! «Я в ванной! Приходи потом!»`, `За дверью пахнет пирогом`]), 3); }
    if (SHOPS[k]) wipe(() => enterShop(k));
  },
  goTo(k) { const s = this.spots.find(q => q.k === k); if (!s || P.lock || iris) return; if (this.hard && this.acting()) return; Snd.init(); Snd.play('tap'); stopActs(); closeSheet(true); P.busy = true; P.speed = 100; this.send(P, s.x, s.y, () => { this.look(P, 0, s.k === 'pier' ? 1 : -1); this.act(s); }, s.door ? [s.x, s.y - 6] : null); },
  acting() { return tweens.some(w => w.my === tok); },
  tap(x, y) {
    if (P.lock || iris) return; if (this.hard && this.acting()) return; const f = friends.find(f => Math.abs(f.x - x) < 17 && y < f.y + 4 && y > f.y - 46);
    if (Math.abs(x - P.x) < 15 && y < P.y + 3 && y > P.y - 44) { Snd.play('pet'); fx('heart', P.x, P.y - 40, 3); P.back = false; P.path = null; return say(pick(['Гуляем!', 'Туда! Нет, туда!', 'Ножки идут сами'])); }
    if (f) { stopActs(); closeSheet(true); P.busy = true; P.speed = 100; f.path = null; f.t = 9; const d = f.x > P.x ? -30 : 30; this.send(P, f.x + (this.free(f.x + d, f.y) ? d : -d), f.y, () => greet(f)); return; }
    const s = this.spots.find(q => q.hit && x > q.hit[0] && x < q.hit[0] + q.hit[2] && y > q.hit[1] && y < q.hit[1] + q.hit[3]); if (s) return this.goTo(s.k);
    const tr = this.ents.find(e => e.tree && Math.abs(e.x - x) < 16 && y < e.y && y > e.y - 46); if (tr) { tr.wob = T; fx('leaf', tr.x, tr.y - 30, 5, { vy: 12, g: 14, life: 1.4, sway: 12, w: 14 }); Snd.play('rub'); }
    stopActs(); closeSheet(true); P.busy = true; P.speed = 100; this.send(P, x, y); Snd.play('tap');
  },
  key() { if (P.lock || iris || this.acting()) return; if (this.near) { Snd.play('tap'); if (this.near.f) { stopActs(); P.busy = true; } this.act(this.near); } else { P.back = false; fx('heart', P.x, P.y - 40, 2); Snd.play('pet'); } },
  update(dt) {
    const ac = this.acting(), v = iris || P.lock ? null : this.dir(); P.walk = false; if (ac) P.back = false; else this.hard = false; P.speed = 100;
    if (v && (v[0] || v[1]) && !(ac && this.hard)) { if (ac) { stopActs(); talkTo = null; sayAt = null; } P.busy = true; this.steer(P, v[0], v[1], dt, 125); P.walk = true; P.goal = null; const d = this.spots.find(s => s.door && Math.abs(P.x - s.x) < 15 && P.y < s.y - 14 && P.y > s.y - 40); if (d) { if (BLD[d.k].res) P.y = s0(d); this.act(d); } }
    else if (!ac && !iris && P.path) { P.walk = true; this.follow(P, dt, 125); if (scene !== 'town') return; }
    if (!iris) this.unstick(P); this.last = [P.x, P.y]; this.cam(P, dt);
    for (const f of friends) if (!(f.hi > T)) this.wander(f, dt); else f.walk = false;
    this.near = null; if (!ac && !P.path && !iris) { let bd = 30; for (const s of this.spots) { const d = Math.hypot(P.x - s.x, P.y - s.y); if (d < bd) { bd = d; this.near = s; } } for (const f of friends) { const d = Math.hypot(P.x - f.x, P.y - f.y); if (d < Math.min(bd, 38)) { bd = d; this.near = { f, hx: f.x, hy: f.y - 44 }; } } }
    /* высокая трава шуршит, и в ней иногда что-то есть */
    const gi = Math.floor((P.y - 2) / TL) * this.w + Math.floor(P.x / TL); if (P.walk && this.gset.has(gi) && gi !== this.gi) { fx('leaf', P.x, P.y - 4, 2, { vy: -20, g: 60, life: .6 }); if (Math.random() < .5) Snd.play('rub'); if (T > this.findT && Math.random() < .12) { this.findT = T + 25; if (Math.random() < .6) { const n = ri(2, 8); coins(n); toast(`В траве нашлось ${n} монет!`, src(FX.coin)); fx('coin', P.x, P.y - 30, 3); } else { const i = pick(['strawb', 'apple', 'carrot', 'marsh'].filter(i => goodOf(i))), t = ING[i] ? S.ing : S.food; t[i] = (t[i] || 0) + 1; toast(`В траве нашлось: ${goodOf(i).n.toLowerCase()}`, src(goodSprite(i))); } Snd.play('coin'); } } this.gi = gi;
    if (isWinter() && Math.random() < dt * 12) fx('flake', Cam.x + rnd(-20, VW + 20), Cam.y - 6, 1, { vy: 34, vx: 6, life: 11, sway: 14 }); else if (!isWinter() && Math.random() < dt * .8) fx('petal', Cam.x + rnd(0, VW), Cam.y - 4, 1, { vy: 22, vx: 14, life: 9, sway: 18 });
    if ((this.mt = (this.mt || 0) - dt) < 0) { this.mt = .15; this.mini(); }
  },
  draw(c) {
    const g = this.ground(), x = Math.round(Cam.x), y = Math.round(Cam.y), i0 = Math.floor(x / TL), j0 = Math.floor(y / TL); c.drawImage(g, x, y, VW, VH, 0, 0, VW, VH); c.save(); c.translate(-x, -y);
    for (let j = j0; j <= j0 + 21; j++) for (let i = i0; i <= i0 + 24; i++) if (this.mat[j * this.w + i] === 4) { const q = tHash(i, j), a = (T * .9 + q % 40 / 10) % 4; if (a < 2) { const l = Math.round(Math.sin(a / 2 * 3.14) * 9), wx = i * TL + q % 6 + (15 - l) / 2 | 0, wy = j * TL + 6 + (q >> 4) % 8; c.fillStyle = '#d8f6ff'; c.fillRect(wx, wy, l, 1); c.fillStyle = '#4fa8e4'; c.fillRect(wx, wy + 1, l, 1); } }
    this.flw.forEach(([i, j, k]) => { if (i >= i0 - 1 && i <= i0 + 24 && j >= j0 - 1 && j <= j0 + 21) c.drawImage(TFLW[k][Math.floor(T * 1.6 + i) % 2], i * TL + 2, j * TL + 2); });
    const L = friends.map(f => [f.y, () => this.drawNpc(c, f)]); L.push([P.y, () => drawPetAt(c)]); props.forEach(p => L.push([p.y, () => p.draw(c)])); this.grass.forEach(([i, j]) => { if (i >= i0 - 1 && i <= i0 + 24 && j >= j0 - 1 && j <= j0 + 21) L.push([j * TL + 15, () => c.drawImage(TGR[Math.floor(T * 1.4 + i + j) % 2], i * TL - 1, j * TL - 6)]); });
    this.drawEnts(c, L); this.hint(c); drawParts(c); c.restore();
    const t = tod(); if (t !== 'day') { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = t === 'night' ? '#c2baf8' : t === 'dusk' ? '#ffd8c0' : '#fff0e0'; c.fillRect(0, 0, VW, VH); if (t !== 'dawn') { c.globalCompositeOperation = 'lighter'; const gl = (X, Y, r) => { if (X > -r && Y > -r && X < VW + r && Y < VH + r) c.drawImage(glowCv(r), Math.round(X) - r, Math.round(Y) - r); }; this.ents.forEach(e => e.lamp && gl(e.x - x, e.y - y - 40, 50)); for (const k in BLD) { const b = BLD[k]; gl(doorX(k) - x, b.y * TL - y - 20, 36); }
      /* вывески светятся поверх сумерек */ c.globalCompositeOperation = 'source-over'; c.globalAlpha = t === 'night' ? .8 : .5; this.ents.forEach(e => { if (!e.sign) return; const s = e.fr(); c.drawImage(s, Math.round(e.x - s.width / 2) - x, Math.round(e.y - s.height) - y); }); } c.restore(); }
  },
  /* ---- карта города в панели ---- */
  mini() {
    const m = $('#mini'); if (!m) return; const c = m.getContext('2d'), k = 4; if (!this.mbg) { const o = this.mbg = newCanvas(this.w * k, this.h * k), x = o.getContext('2d'); for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) { x.fillStyle = ['#a4e094', '#f6e0b0', '#f8d4e0', '#fae8b4', '#6cc6f6', '#c98a52'][this.mat[j * this.w + i]]; x.fillRect(i * k, j * k, k, k); } this.ents.forEach(e => { if (e.tree) { x.fillStyle = '#5cb45c'; pix(x, e.x / TL * k, (e.y / TL - 1) * k, 4); } }); for (const b in BLD) { const q = BLD[b], X = q.x * k, w = q.w / TL * k, h = 20, Y = q.y * k - h; x.fillStyle = INK; x.fillRect(X - 1, Y - 1, w + 2, h + 2); x.fillStyle = q.roof || SHOPS[b].roof; x.fillRect(X, Y, w, 12); x.fillStyle = q.wall || SHOPS[b].col; x.fillRect(X, Y + 12, w, 8); if (SIGN[b]) x.drawImage(sign(b), X + w / 2 - 10, Y - 2); } x.fillStyle = INK; pix(x, 28 * k, 24 * k, 9, 6); x.fillStyle = '#8fd8ff'; pix(x, 28 * k, 24 * k, 8, 5); x.fillStyle = INK; pix(x, 48 * k, 38 * k, 8); x.fillStyle = '#b18cff'; pix(x, 48 * k, 38 * k, 7); }
    c.drawImage(this.mbg, 0, 0); friends.forEach(f => { c.fillStyle = INK; pix(c, f.x / 4, f.y / 4, 3); c.fillStyle = '#ffffff'; pix(c, f.x / 4, f.y / 4, 2); }); const b = Math.floor(T * 3) % 2; c.fillStyle = INK; pix(c, P.x / 4, P.y / 4 - 1, 5 + b); c.fillStyle = '#ff4f86'; pix(c, P.x / 4, P.y / 4 - 1, 4 + b);
  }
});
const s0 = d => d.y + 2;

/* ---------- зал супермаркета ---------- */
/* x: левая клетка, y: ряд, на котором стоит полка */
const HALL = { meat: [2, 5], dairy: [12, 5], frozen: [22, 5], veg: [2, 11], bakery: [12, 11], ready: [22, 11], grocery: [2, 17], sweets: [12, 17], drinks: [22, 17], party: [2, 23], magic: [22, 23], pay: [2, 28] };
function shelfSprite(k) {
  const d = DEPT[k], c = d.c[0], w = 128, wood = { sweets: '#ffc4de', party: '#d8c4ff', magic: '#8a6cd8', drinks: '#a8ecd8' }[k] || '#e0a868';
  const cv = make(w, 74, g => {
    if (d.fr) {
      g.p(q => q.rr(0, 6, w, 68, '#dbe6fa', 3)); for (let i = 0; i < 3; i++) { const x = 4 + i * 41; g.p(q => q.r(x, 18, 38, 50, '#f2faff')); g.r(x + 1, 42, 36, 2, '#a4bce0'); g.r(x + 1, 65, 36, 2, '#a4bce0'); }
    } else { g.p(q => q.rr(0, 6, w, 68, wood, 3)); [20, 45].forEach(y => { g.r(5, y, w - 10, 22, dk(wood, .26)); g.r(5, y, w - 10, 2, dk(wood, .42)); g.p(q => q.r(2, y + 21, w - 4, 4, lt(wood, .4))); }); }
    g.p(q => { for (let i = 0; i < 13; i++) { const e = i % 2 ? d.c[1] : c; q.r(i * 10 - 1, 0, 10, 11, e); q.e(i * 10 + 4, 11, 5, 4, e); } });
  }), x = cv.getContext('2d'), n = 6;
  for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) { const s = goodSprite(d.it[(r * n + i) % d.it.length]); x.drawImage(s, 6 + i * 20, r ? 48 : 24); }
  if (d.fr) for (let i = 0; i < 3; i++) { const a = 5 + i * 41; x.fillStyle = 'rgba(206,234,255,.42)'; x.fillRect(a + 1, 20, 36, 48); x.fillStyle = 'rgba(255,255,255,.75)'; for (let q = 0; q < 6; q++) x.fillRect(a + 5 + q, 24 + q * 3, 2, 10); for (let q = 0; q < 12; q++) x.fillRect(a + 2 + (q * 13 + i * 7) % 34, 22 + (q * 17) % 42, 1, 2); x.fillStyle = INK; x.fillRect(a + 31, 38, 5, 16); x.fillStyle = '#ffd23f'; x.fillRect(a + 32, 39, 3, 14); }
  const o = newCanvas(cv.width, 88), z = o.getContext('2d'), s = deptSign(k); z.drawImage(cv, 0, 88 - cv.height); z.drawImage(s, Math.round((o.width - s.width) / 2), d.fr ? 9 : 2); return o;
}
const COUNTER = make(180, 40, g => { g.p(q => q.rr(0, 8, 180, 32, '#ff9ec7', 3)); for (let i = 0; i < 12; i++) g.r(6 + i * 15, 20, 7, 18, '#ffb8d6'); g.p(q => q.rr(-1, 4, 182, 11, '#fff8ec', 2)); g.p(q => q.r(8, 6, 96, 7, '#4b4470')); for (let i = 0; i < 9; i++) g.r(12 + i * 10, 7, 1, 5, '#8a83b8'); g.p(q => { q.rr(116, -4, 26, 16, '#8a93c0', 2); q.r(119, -2, 20, 6, '#7fff9c'); }); g.p(q => q.rr(52, 18, 76, 20, '#fff8e4', 3), { sh: .08 }); ptxtP(g, 'КАССА', 74, 21, '#ff4f86'); [60, 114].forEach(x => heart(g, x, 25, '#ff8fb4')); });
const HEAP = make(66, 62, g => { g.p(q => q.e(33, 52, 33, 9, '#ff7eb0')); g.p(q => q.e(33, 49, 28, 6, '#ffd0e2')); [[9, 32, '#8fd8ff'], [25, 32, '#ffd23f'], [41, 32, '#a8ecd0'], [17, 17, '#ff9ec7'], [33, 17, '#cdb4f4'], [25, 2, '#ffb35c']].forEach(([x, y, c]) => { g.p(q => q.rr(x, y, 16, 16, c, 2)); g.r(x + 7, y, 2, 16, '#ffffff').r(x, y + 7, 16, 2, '#ffffff'); }); });
const BASKETS = make(26, 30, g => { [20, 13, 6].forEach(y => { g.p(q => q.rr(0, y, 26, 10, '#ff7e9a', 2)); for (let x = 4; x < 24; x += 4) g.r(x, y + 3, 1, 5, '#ffd0dc'); }); g.r(5, 1, 1, 6, INK).r(20, 1, 1, 6, INK).r(5, 1, 16, 1, INK); });

const Mart = new World(32, 32);
Object.assign(Mart, {
  me: () => Market.me, held: null, npc: [],
  build() {
    if (this.bg) return; const { w, h } = this; this.block(0, 0, w, 5); this.block(0, 0, 1, h); this.block(w - 1, 0, 1, h); this.block(0, h - 1, w, 1); this.block(15, h - 1, 2, 1, 0);
    for (const k in HALL) { const [x, y] = HALL[k], X = (x + 4) * TL; if (k === 'pay') { this.put(COUNTER, x * TL + 90, y * TL); this.block(x - 1, y - 6, 13, 6); this.spots.push({ k, x: X, y: y * TL + 13, hx: X + 60, hy: y * TL - 44, n: 'Касса', sg: 1, lx: x * TL + 90, ly: y * TL - 8, hit: [x * TL, y * TL - 60, 180, 62] }); continue; } if (y > 5) this.block(x, y - 2, 8, 2); this.put(shelfSprite(k), X, y * TL); this.spots.push({ k, x: X, y: y * TL + 13, hx: X, hy: y * TL - 72, n: DEPT[k].s, sg: 1, lx: X, ly: y * TL - 76, hit: [x * TL, y * TL - 74, 128, 76] }); }
    const pl = furnSprite('plant1'); [[13.5, 23], [20.5, 23]].forEach(([x, y]) => { this.put(pl, x * TL, y * TL); this.block(Math.floor(x), y - 1); }); this.put(HEAP, 17 * TL, 23 * TL); this.block(15, 21, 4, 2); [[11, 30], [13, 30]].forEach(([x, y]) => { this.put(BASKETS, x * TL + 8, y * TL); this.block(x, y - 1); });
    [[24, 29, 'sofa1'], [28.6, 29, 'plant1'], [29.9, 29, 'lampF']].forEach(([x, y, f], i) => { const s = furnSprite(f); this.put(s, (x + (i ? .5 : 1.5)) * TL, y * TL); }); this.block(22, 28, 8, 1);
    const o = this.bg = newCanvas(w * TL, h * TL), x = o.getContext('2d'); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { x.fillStyle = (i + j) % 2 ? '#fff3de' : '#ffe8cc'; x.fillRect(i * TL, j * TL, TL, TL); x.fillStyle = (i + j) % 2 ? '#fffaf0' : '#fff0da'; x.fillRect(i * TL, j * TL, TL, 1); x.fillRect(i * TL, j * TL, 1, TL); }
    x.fillStyle = '#ffd9b8'; x.fillRect(0, 0, w * TL, 74); for (let i = 0; i < w * 2; i++) { x.fillStyle = i % 2 ? '#ffcfa8' : '#ffdcbc'; x.fillRect(i * 8, 0, 8, 66); } x.fillStyle = '#c98a5c'; x.fillRect(0, 66, w * TL, 8); x.fillStyle = INK; x.fillRect(0, 74, w * TL, 1); x.fillStyle = 'rgba(80,50,110,.16)'; x.fillRect(0, 75, w * TL, 8); for (let i = 0; i < w; i++) { x.fillStyle = i % 2 ? '#fff' : '#ff7e9a'; x.fillRect(i * TL, 0, TL, 7); pix(x, i * TL + 8, 7, 8, 5); }
    [0, w * TL - 10].forEach(a => { x.fillStyle = '#c98a5c'; x.fillRect(a, 74, 10, h * TL); x.fillStyle = INK; x.fillRect(a ? a : 9, 74, 1, h * TL); }); x.fillStyle = '#c98a5c'; x.fillRect(0, h * TL - 12, w * TL, 12); x.fillStyle = INK; x.fillRect(0, h * TL - 12, w * TL, 1);
    const rug = (X, Y, W0, H0, a, b) => { x.fillStyle = INK; x.fillRect(X - 1, Y - 1, W0 + 2, H0 + 2); x.fillStyle = a; x.fillRect(X, Y, W0, H0); x.fillStyle = b; for (let i = 4; i < W0 - 4; i += 8) { x.fillRect(X + i, Y + 3, 4, 2); x.fillRect(X + i, Y + H0 - 5, 4, 2); } }; rug(14.5 * TL, 29.5 * TL, 3 * TL, 2.5 * TL, '#ff7eb0', '#ffd0e2'); x.drawImage(ARROWD, 16 * TL - 6, 30.3 * TL); rug(22 * TL, 27.4 * TL, 8 * TL, 2 * TL, '#a8d8c8', '#e8fff6');
    x.fillStyle = 'rgba(80,50,110,.16)'; for (const k in HALL) { const [a, b] = HALL[k]; x.fillRect(a * TL + 2, b * TL - 2, k === 'pay' ? 178 : 126, 6); }
  },
  arrive() { this.build(); const m = Market.me; m.x = 16 * TL; m.y = 29.6 * TL; m.k = 0; m.back = true; m.path = m.goal = null; this.held = null; this.nag = 0; const at = [[10, 7], [21, 13], [11, 19], [20, 25]]; this.npc = RES.slice().sort(() => Math.random() - .5).slice(0, 3).map((r, i) => { const x = at[i][0] * TL + 8, y = at[i][1] * TL + 11; return { id: r.id, sp: r.sp, wear: r.wear, x, y, hx: x, hy: y, k: 0, t: rnd(0, 3), hi: 0 }; }); this.cam(m); iris = { t: 0 }; },
  act(s) {
    const m = Market.me; m.path = null; if (s.f) { const f = s.f; f.hi = T + 2.4; f.path = null; f.t = 4; sayAt = [f.x, f.y - 50]; Snd.play('pet'); say(pick(['Пришёл за хлебом. Ухожу с тремя тортами.', 'Не ходи в магазин голодным! Поздно, да?', 'Список дома. Беру всё.', ...resOf(f.id).l]), 2.8); setTimeout(() => { if (Market.at === 'map') sayAt = null; }, 2800); return; }
    if (s.k === 'pay' && !Market.cart.length) { Snd.play('no'); return toast('Корзина пустая. Сначала выберите вкусняшки'); } wipe(() => Market.go(s.k));
  },
  goTo(k) { const s = this.spots.find(q => q.k === k), m = Market.me; if (!s || Market.lock || iris) return; if (k === 'pay' && !Market.cart.length) return this.act(s); Snd.play('tap'); hideSay(); sayAt = null; this.send(m, s.x, s.y, () => { this.look(m, 0, -1); this.act(s); }); },
  tap(x, y) { if (Market.lock || iris) return; const m = Market.me, f = this.npc.find(f => Math.abs(f.x - x) < 17 && y < f.y + 4 && y > f.y - 46); if (f) { const d = f.x > m.x ? -30 : 30; f.path = null; f.t = 6; return this.send(m, f.x + (this.free(f.x + d, f.y) ? d : -d), f.y, () => { this.look(m, f.x - m.x, 0); this.act({ f }); }); } const s = this.spots.find(q => x > q.hit[0] && x < q.hit[0] + q.hit[2] && y > q.hit[1] && y < q.hit[1] + q.hit[3]); if (s) return this.goTo(s.k); if (y > 30.6 * TL && Math.abs(x - 16 * TL) < 30) { this.send(m, 16 * TL, 30 * TL, () => this.leave()); return; } this.send(m, x, y); Snd.play('tap'); },
  leave() { const m = Market.me; if (Market.cart.length) { m.y = 29.8 * TL; m.path = null; if (T > this.nag) { this.nag = T + 3; Snd.play('no'); sayAt = null; say('Ой, а заплатить? Касса слева!', 2.6); } return; } wipe(() => leaveShop()); },
  key() { if (Market.lock || iris) return; if (this.near) { Snd.play('tap'); this.act(this.near); } },
  update(dt) {
    const m = Market.me, v = iris ? null : this.dir(); m.walk = false; if (v && (v[0] || v[1])) { this.steer(m, v[0], v[1], dt, 125); m.walk = true; m.goal = null; if (m.y > 30.7 * TL) this.leave(); } else if (m.path && !iris) { m.walk = true; this.follow(m, dt, 135); if (Market.at !== 'map') return; }
    this.unstick(m); this.cam(m, dt); this.npc.forEach(f => { if (!(f.hi > T)) this.wander(f, dt, 28); else f.walk = false; });
    this.near = null; if (!m.path && !iris) { let bd = 30; for (const s of this.spots) { const dx = Math.max(0, Math.abs(m.x - s.x) - 48), d = Math.hypot(dx, m.y - s.y); if (d < bd && m.y > s.y - 8) { bd = d; this.near = s; } } for (const f of this.npc) { const d = Math.hypot(m.x - f.x, m.y - f.y); if (d < Math.min(bd, 34)) { bd = d; this.near = { f, hx: f.x, hy: f.y - 44 }; } } }
  },
  draw(c) {
    this.build(); const x = Math.round(Cam.x), y = Math.round(Cam.y), m = Market.me; c.drawImage(this.bg, x, y, VW, VH, 0, 0, VW, VH); c.save(); c.translate(-x, -y); c.save(); lights(c, 12, 0, this.w * TL, 8); c.restore();
    const L = this.npc.map(f => [f.y, () => this.drawNpc(c, f)]), wk = m.walk ? Math.floor(T * 11) % 2 : 0, cl = CLERK.pay;
    L.push([27 * TL - 6, () => c.drawImage(petSprite(cl[0], { s: Math.floor(T * 1.6) % 2, e: (T % 3.1) < .12 ? 'blink' : 'happy', m: 'open', a: Math.floor(T / 2) % 3 === 0 ? 'wave' : undefined }, cl[1]), 10 * TL - PCX, 27 * TL - PBY)]); L.push([28 * TL + 1, () => c.drawImage(KITTY, 2.4 * TL, 28 * TL - 48)]);
    const cart = () => { const bx = Math.round(m.x) + (m.k < 0 ? -44 : 10), by = Math.round(m.y) - 23 + (m.back ? -5 : 1); c.drawImage(CARTB, bx, by, 34, 24); Market.cart.slice(-3).forEach((e, i) => c.drawImage(goodSprite(e.id), bx + 5 + i * 7, by - 2, 14, 14)); c.drawImage(CARTF, bx, by, 34, 24); };
    L.push([m.y, () => { if (m.back) cart(); shadow(c, m.x, m.y, 12); c.drawImage(petSprite(S.pet.sp, { e: (T % 3.7) < .13 ? 'blink' : 'happy', m: 'open', k: m.k, b: m.back ? 1 : 0, l: m.walk ? 1 + wk : 0, s: m.walk ? 0 : Math.floor(T * 1.7) % 2, a: m.k < 0 ? 'left' : 'right' }, S.pet.wear, S.pet.dye), Math.round(m.x) - PCX, Math.round(m.y) - PBY - wk); if (!m.back) cart(); }]);
    this.drawEnts(c, L); this.hint(c); drawParts(c); c.restore();
  }
});
/* название места, как табличка при входе */
let banT2 = 0;
function banner(t) { let e = $('#place'); if (!e) { e = document.createElement('div'); e.id = 'place'; $('#screen').append(e); } e.textContent = t; e.className = ''; void e.offsetWidth; e.className = 'on'; clearTimeout(banT2); banT2 = setTimeout(() => { e.className = ''; }, 3000); }
