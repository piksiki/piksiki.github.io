'use strict';
/* ---------- мини-гольф: пять лунок, каждая собирается случайно ---------- */
const GC = 44, GX = 16, GY = 56, GCO = 8, GRO = 6, GB = 4, GDIR = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const GTH = {
  meadow: { n: 'Лужайка', f: ['#8ee07a', '#7dd46c'], o: ['#4fae5a', '#46a052'], w: ['#d89a5c', '#a86a3c'], s: '#ffe0a0', wa: '#5cb8f0', fr: 1 },
  candy: { n: 'Конфетная страна', f: ['#ffc4dc', '#ffb4d2'], o: ['#fff0d8', '#ffe6c4'], w: ['#ffffff', '#ff5c93'], s: '#c98a5a', wa: '#8a5636', fr: 1 },
  beach: { n: 'Пляж', f: ['#8ce4d0', '#7ad8c4'], o: ['#ffe4ac', '#fbd998'], w: ['#ffffff', '#5cb0e8'], s: '#fff4d0', wa: '#4aa8ec', fr: 1 },
  space: { n: 'Космос', f: ['#8a78e0', '#7c6ad4'], o: ['#2a2260', '#241c54'], w: ['#ffd23f', '#e8952e'], s: '#5a4aa8', wa: '#120c34', fr: .8 },
  snow: { n: 'Снежная горка', f: ['#d4f0ff', '#c4e8fc'], o: ['#ffffff', '#eef6ff'], w: ['#ff7e8e', '#d84a68'], s: '#ffffff', wa: '#4a90d8', fr: .55 }
};
const GDECO = {
  tree: make(28, 34, g => { g.p(q => q.rr(11, 22, 6, 12, '#a86a3c', 1)); g.p(q => { q.e(14, 13, 13, 12, '#3f9a50'); q.e(8, 17, 7, 6, '#3f9a50'); q.e(20, 17, 7, 6, '#3f9a50'); }); [[8, 9], [17, 6], [20, 14], [11, 17]].forEach(([x, y]) => g.e(x, y, 1.8, 1.8, '#ff6f6f')); }),
  bush: make(24, 15, g => { g.p(q => { q.e(7, 9, 7, 6, '#5cc060'); q.e(16, 8, 8, 7, '#5cc060'); }); [[5, 7], [13, 5], [18, 10]].forEach(([x, y]) => g.e(x, y, 1.6, 1.6, '#ffe05c')); }),
  lolly: make(20, 36, g => { g.p(q => q.r(9, 18, 3, 18, '#ffffff')); g.p(q => { q.e(10, 10, 10, 10, '#ff7eb0'); q.on(z => { z.e(10, 10, 7, 7, '#ffffff'); z.e(10, 10, 5, 5, '#ff7eb0'); z.e(10, 10, 2, 2, '#ffffff'); }); }); }),
  cup: make(24, 22, g => { g.p(q => q.poly([[4, 11], [20, 11], [17, 22], [7, 22]], '#6cc4ff')); g.p(q => { q.e(12, 9, 11, 6, '#fff0f8'); q.e(12, 4, 6, 4, '#fff0f8'); }); g.e(12, 0, 2, 2, '#ff4f6a'); }),
  palm: make(32, 36, g => { g.p(q => q.poly([[14, 14], [18, 14], [21, 36], [15, 36]], '#c98a5a')); g.p(q => { q.poly([[16, 13], [2, 6], [0, 15], [8, 12]], '#4fc06a'); q.poly([[16, 13], [30, 6], [32, 15], [24, 12]], '#4fc06a'); q.poly([[16, 13], [8, 0], [16, 3], [24, 0]], '#5cd078'); }); g.e(14, 15, 2, 2, '#8a5636'); g.e(19, 15, 2, 2, '#8a5636'); }),
  shell: make(18, 14, g => { g.p(q => q.poly([[9, 14], [0, 6], [3, 1], [9, 0], [15, 1], [18, 6]], '#ffb0c8')); [[4, 3], [9, 2], [14, 3]].forEach(([x, y]) => g.l(x, y, 9, 12, '#ff7eb0')); }),
  planet: make(34, 24, g => { g.p(q => q.e(17, 12, 11, 11, '#ff9a5c')); g.p(q => { q.poly([[0, 15], [34, 6], [34, 9], [0, 18]], '#ffe05c'); }); g.e(13, 7, 3, 2, '#ffc48a'); }),
  star: make(16, 16, g => g.p(q => q.poly([[8, 0], [10, 6], [16, 6], [11, 10], [13, 16], [8, 12], [3, 16], [5, 10], [0, 6], [6, 6]], '#ffe05c'))),
  fir: make(26, 36, g => { g.p(q => q.r(11, 29, 5, 7, '#8a5a3a')); g.p(q => { q.poly([[13, 12], [26, 31], [0, 31]], '#3fa07a'); q.poly([[13, 5], [23, 21], [3, 21]], '#4ab088'); q.poly([[13, 0], [20, 12], [6, 12]], '#5cc098'); }); [[13, 2], [8, 13], [17, 14], [5, 26], [14, 25], [21, 27]].forEach(([x, y]) => g.r(x - 2, y, 4, 2, '#ffffff')); }),
  man: make(20, 28, g => { g.p(q => { q.e(10, 20, 9, 8, '#ffffff'); q.e(10, 9, 7, 6.4, '#ffffff'); }); g.p(q => { q.r(4, 1, 12, 3, '#ff6f8c'); }); g.r(7, 7, 2, 2, INK).r(12, 7, 2, 2, INK).r(9, 10, 4, 2, '#ff9a3d'); g.r(9, 17, 2, 2, INK).r(9, 22, 2, 2, INK); })
};
const GDK = { meadow: ['tree', 'bush'], candy: ['lolly', 'cup'], beach: ['palm', 'shell'], space: ['planet', 'star'], snow: ['fir', 'man'] };
const GFLAG = [0, 1].map(f => make(18, 32, g => { g.p(q => q.r(2, 2, 2, 30, '#ffffff')); g.p(q => q.poly(f ? [[4, 2], [17, 5], [4, 12]] : [[4, 2], [16, 8], [4, 13]], '#ff4f86')); }));
const GMUSH = make(22, 22, g => { g.p(q => q.e(11, 11, 11, 11, '#ff5c7a')); g.e(11, 11, 6, 6, '#ff8fa4'); [[5, 6], [16, 6], [4, 14], [17, 15], [11, 3], [11, 18]].forEach(([x, y]) => g.e(x, y, 2, 2, '#ffffff')); });
const GIC = make(26, 26, g => { g.p(q => { q.e(13, 20, 13, 6, '#7fd66c'); }); g.e(16, 20, 4, 1.6, INK); g.p(q => q.r(16, 2, 2, 18, '#ffffff')); g.p(q => q.poly([[17, 2], [4, 6], [17, 11]], '#ff4f86')); g.p(q => q.e(6, 20, 3, 3, '#ffffff')); });

/* одна лунка: дорожка из клеток, которая не касается сама себя, карманы и препятствия */
function golfHole(n, seed) {
  const R = zrng(seed), ri2 = (a, b) => a + Math.floor(R() * (b - a + 1)), key = (x, y) => y * GCO + x, inb = (x, y) => x >= 0 && y >= 0 && x < GCO && y < GRO && !(y === 0 && x > 5); let P0 = null, want = 4 + n + ri2(0, 1);
  for (let tr = 0; tr < 600 && !P0; tr++) {
    const p = [[ri2(0, GCO - 1), ri2(0, GRO - 1)]], used = new Set(); if (!inb(...p[0])) continue; used.add(key(...p[0])); let d = GDIR[ri2(0, 3)], turns = 0;
    while (p.length < want) { const [x, y] = p[p.length - 1], op = GDIR.filter(e => { const a = x + e[0], b = y + e[1]; return inb(a, b) && !used.has(key(a, b)) && GDIR.every(q => { const u = a + q[0], v = b + q[1]; return u === x && v === y || !inb(u, v) || !used.has(key(u, v)); }); }); if (!op.length) break; const st = op.includes(d) && R() < .5 ? d : op[ri2(0, op.length - 1)]; if (st !== d && p.length > 1) turns++; d = st; p.push([x + d[0], y + d[1]]); used.add(key(...p[p.length - 1])); }
    if (p.length === want && turns >= (n ? Math.min(3, 1 + (n >> 1)) : 0)) P0 = p; if (tr === 400) want = 5;
  }
  if (!P0) P0 = [[1, 3], [2, 3], [3, 3], [4, 3], [5, 3]];
  const L = P0.length, cell = new Map(P0.map((c, i) => [key(...c), i])), H = { path: P0, cell, el: [], coins: [], diag: [], seed, n, got: 0 }, mid = c => [GX + c[0] * GC + GC / 2, GY + c[1] * GC + GC / 2], dirs = P0.map((c, i) => { const a = P0[Math.min(i, L - 2)], b = P0[Math.min(i, L - 2) + 1]; return [b[0] - a[0], b[1] - a[1]]; });
  H.mid = mid; H.dirs = dirs; let turns = 0, bul = 0; const side = [];
  for (let i = 1; i < L - 1; i++) { if (bul >= 1 + (n >> 1) || R() > .6) continue; const c = P0[i], op = GDIR.map(e => [c[0] + e[0], c[1] + e[1]]).filter(([a, b]) => inb(a, b) && !cell.has(key(a, b)) && GDIR.every(q => { const u = a + q[0], v = b + q[1]; return u === c[0] && v === c[1] || !inb(u, v) || !cell.has(key(u, v)); })); if (!op.length) continue; const o = op[ri2(0, op.length - 1)]; cell.set(key(...o), i); side.push([i, o]); bul++; }
  let port = 0; side.forEach(([i, o]) => { const m = mid(o); if (!port && L >= 6 && i < L - 3 && R() < .75) { port = 1; const j = Math.min(L - 2, i + ri2(2, 4)), e = mid(P0[j]); H.el.push({ t: 'port', x: m[0], y: m[1], ex: e[0], ey: e[1], d: dirs[j], j }); } else H.coins.push({ x: m[0], y: m[1] }); });
  const free = []; for (let i = 1; i < L - 1; i++) { const a = dirs[i - 1], b = dirs[i], tn = a !== b && (a[0] !== b[0] || a[1] !== b[1]); if (tn) { turns++; const c = P0[i], m = mid(c), s1 = key(c[0] + a[0], c[1] + a[1]), s2 = key(c[0] - b[0], c[1] - b[1]); if (!cell.has(s1) && !cell.has(s2)) { const h = GC / 2, q = 21, x = m[0] + (a[0] - b[0]) * h, y = m[1] + (a[1] - b[1]) * h; H.diag.push({ x, y, x1: x - a[0] * q, y1: y - a[1] * q, x2: x + b[0] * q, y2: y + b[1] * q }); } } if (!H.el.some(e => e.j === i)) free.push([i, tn]); }
  let mech = 0, last = -9, sand = 0; free.sort(() => R() - .5).slice(0, 1 + n).sort((a, b) => a[0] - b[0]).forEach(([i, tn]) => {
    const [x, y] = mid(P0[i]), d = dirs[i], nr = [d[1], d[0]]; let t = tn ? 'sand' : pick2(R, i - last < 2 ? ['sand', 'water', 'boost'] : ['gate', 'mill', 'bump', 'water', 'boost', 'sand']); if (n === 0 && ['mill', 'water'].includes(t)) t = 'boost'; if (t === 'water' && side.some(q => q[0] === i)) t = 'sand'; if (['gate', 'mill', 'bump'].includes(t)) { last = i; if (t !== 'bump') mech++; }
    if (t === 'sand' && sand++ > 1) { if (!tn) t = 'boost'; else return; }
    const s = R() < .5 ? -1 : 1, e = { t, x, y, d, nr, ph: R() * 6 }; if (t === 'water') Object.assign(e, { x: x + nr[0] * s * 12, y: y + nr[1] * s * 12, w: d[0] ? 30 : 20, h: d[0] ? 20 : 30 }); if (t === 'bump') { e.x += nr[0] * s * 11; e.y += nr[1] * s * 11; } if (t === 'sand') { e.x += nr[0] * s * 7; e.y += nr[1] * s * 7; } H.el.push(e); if (t === 'water' || t === 'bump' && R() < .5) H.coins.push({ x: x - nr[0] * s * (t === 'water' ? 13 : 12), y: y - nr[1] * s * (t === 'water' ? 13 : 12) });
  });
  H.par = clamp(turns + 1 + (mech ? 1 : 0) + (L > 7 ? 1 : 0), 2, 7); H.tee = mid(P0[0]); const e = mid(P0[L - 1]); H.hole = [e[0] + ri2(-6, 6), e[1] + ri2(-6, 6)]; H.solid = (a, b) => !inb(a, b) || !cell.has(key(a, b)); return H;
}
const pick2 = (R, L) => L[Math.floor(R() * L.length)];
/* поле целиком рисуется один раз */
function golfBase(H, th) {
  const o = newCanvas(384, 336), c = o.getContext('2d'), t = GTH[th], R = zrng(H.seed + 5), F = [...H.cell.keys()].map(k => [GX + k % GCO * GC, GY + Math.floor(k / GCO) * GC]); c.imageSmoothingEnabled = false;
  for (let y = 0; y < 336; y += 24) for (let x = 0; x < 384; x += 24) { c.fillStyle = t.o[(x + y) / 24 % 2]; c.fillRect(x, y, 24, 24); }
  for (let i = 0; i < 150; i++) { const x = Math.floor(R() * 192) * 2, y = Math.floor(R() * 168) * 2; if (th === 'space') { c.fillStyle = pick2(R, ['#ffffff', '#b8a8ff', '#ffe05c']); c.fillRect(x, y, 2, 2); } else if (th === 'meadow') { if (i % 3) { c.fillStyle = '#3f9450'; c.fillRect(x, y, 2, 4); c.fillRect(x + 4, y + 2, 2, 2); } else { c.fillStyle = pick2(R, ['#ffffff', '#ffe05c', '#ff9ec7']); c.fillRect(x - 2, y, 6, 2); c.fillRect(x, y - 2, 2, 6); } } else if (th === 'candy') { c.fillStyle = pick2(R, ['#ff7eb0', '#6cc4ff', '#ffd23f', '#8ee07a']); c.fillRect(x, y, i % 2 ? 6 : 2, i % 2 ? 2 : 6); } else { c.fillStyle = th === 'beach' ? '#eec47c' : '#d4e4f8'; c.fillRect(x, y, 4, 2); } }
  const ex = (a, b, col, dy = 0) => { c.fillStyle = col; F.forEach(([x, y]) => { c.fillRect(x - a, y - b + dy, GC + a * 2, GC + b * 2); c.fillRect(x - b, y - a + dy, GC + b * 2, GC + a * 2); }); };
  c.globalAlpha = .22; ex(10, 8, '#1a1040', 8); c.globalAlpha = 1; ex(10, 8, INK, 4); ex(8, 6, t.w[1], 4); ex(10, 8, INK); ex(8, 6, t.w[0]);
  if (th === 'candy' || th === 'beach') { c.save(); c.beginPath(); F.forEach(([x, y]) => { c.rect(x - 8, y - 6, GC + 16, GC + 12); c.rect(x - 6, y - 8, GC + 12, GC + 16); }); c.clip(); c.fillStyle = t.w[1]; for (let i = -336; i < 384; i += 20) for (let y = 0; y < 336; y += 2) c.fillRect(i + y, y, 9, 2); c.restore(); }
  ex(2, 2, INK); F.forEach(([x, y]) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { c.fillStyle = t.f[(i + j) % 2]; c.fillRect(x + i * 11, y + j * 11, 11, 11); } });
  c.fillStyle = dk(t.f[1], .16); F.forEach(([x, y]) => { const a = (x - GX) / GC, b = (y - GY) / GC; if (H.solid(a, b - 1)) c.fillRect(x, y, GC, 6); if (H.solid(a - 1, b)) c.fillRect(x, y, 3, GC); });
  H.diag.forEach(d => { const poly = (k, col) => { c.fillStyle = col; const x1 = d.x + (d.x1 - d.x) * k, y1 = d.y + (d.y1 - d.y) * k, x2 = d.x + (d.x2 - d.x) * k, y2 = d.y + (d.y2 - d.y) * k, sx = Math.sign(x1 + x2 - 2 * d.x), sy = Math.sign(y1 + y2 - 2 * d.y), n = Math.max(Math.abs(x1 - d.x) + Math.abs(x2 - d.x), 1); for (let i = 0; i < n; i += 2) c.fillRect(sx > 0 ? d.x : d.x - (n - i), sy > 0 ? d.y + i : d.y - i - 2, n - i, 2); }; poly(1.1, INK); poly(.96, t.w[0]); poly(.5, t.w[1]); });
  H.el.forEach(e => {
    if (e.t === 'sand') { c.fillStyle = dk(t.s, .2); pix(c, e.x, e.y, 15, 12); c.fillStyle = t.s; pix(c, e.x, e.y + 1, 13, 10); c.fillStyle = dk(t.s, .12); for (let i = 0; i < 12; i++) c.fillRect(Math.round(e.x + (R() - .5) * 18), Math.round(e.y + (R() - .5) * 12), 2, 2); }
    if (e.t === 'water') { c.fillStyle = INK; c.fillRect(e.x - e.w / 2 - 2, e.y - e.h / 2, e.w + 4, e.h); c.fillRect(e.x - e.w / 2, e.y - e.h / 2 - 2, e.w, e.h + 4); c.fillStyle = t.wa; c.fillRect(e.x - e.w / 2, e.y - e.h / 2, e.w, e.h); c.fillStyle = dk(t.wa, .2); c.fillRect(e.x - e.w / 2, e.y - e.h / 2, e.w, 4); }
  });
  c.fillStyle = 'rgba(255,255,255,.55)'; pix(c, H.tee[0], H.tee[1], 9, 9); c.fillStyle = t.f[1]; pix(c, H.tee[0], H.tee[1], 7, 7);
  c.fillStyle = dk(t.f[1], .25); pix(c, H.hole[0], H.hole[1], 8, 8); c.fillStyle = INK; pix(c, H.hole[0], H.hole[1] + 1, 6.4, 6.4);
  const D = []; for (let b = 0; b < GRO; b++) for (let a = 0; a < GCO; a++) if (H.solid(a, b) && !(b === 0 && a > 5) && R() < .62) { const s = GDECO[GDK[th][R() < .62 ? 0 : 1]], up = !H.solid(a, b - 1), x = GX + a * GC + 22 + Math.floor((R() - .5) * 6), y = GY + b * GC + (up ? 40 : 34); D.push([s, x, y]); } D.sort((a, b) => a[2] - b[2]).forEach(([s, x, y]) => { c.globalAlpha = .25; c.fillStyle = '#1a1040'; pix(c, x, y, s.width * .42, 4); c.globalAlpha = 1; c.drawImage(s, Math.round(x - s.width / 2), Math.round(y - s.height + 2)); }); return o;
}
class Golf extends MG {
  constructor() { super(); this.hi = true; this.sh = 'golf'; this.i = 0; this.seed = ri(1, 9e6); this.ths = Object.keys(GTH).sort(() => Math.random() - .5); this.card = []; this.coin = 0; this.fxs = []; this.setup(); }
  setup() { const n = this.i, H = this.H = golfHole(n, this.seed + n * 977); this.th = this.ths[n]; this.base = golfBase(H, this.th); this.b = { x: H.tee[0], y: H.tee[1], vx: 0, vy: 0 }; this.prev = [this.b.x, this.b.y]; this.str = 0; this.st = 'aim'; this.ang = Math.atan2(H.dirs[0][1], H.dirs[0][0]); this.pw = 0; this.drag = null; this.wt = 0; this.auto = 0; this.lip = 0; this.px = this.b.x - H.dirs[0][0] * 20; this.py = this.b.y - H.dirs[0][1] * 14 + 7; this.swing = 0; this.sink = 0; banner(`Лунка ${n + 1}: ${GTH[this.th].n}`); renderSheet(); }
  gate(e, t = this.t) { return Math.sin(t * 1.9 + e.ph) * 12; }
  /* шаг мяча: стены клеток, углы, препятствия */
  step(b, h, gh) {
    const H = this.H, th = GTH[this.th]; b.x += b.vx * h; b.y += b.vy * h;
    const hit = (nx, ny, pen, e = .8, sx = 0, sy = 0) => { b.x += nx * pen; b.y += ny * pen; const v = (b.vx - sx) * nx + (b.vy - sy) * ny; if (v < 0) { b.vx -= (1 + e) * v * nx; b.vy -= (1 + e) * v * ny; if (!gh && v < -30) { Snd.tone(300 + Math.min(400, -v), .05, 'triangle', Math.min(.2, -v / 900)); } } };
    const walls = () => { const cx0 = Math.floor((b.x - GX) / GC), cy0 = Math.floor((b.y - GY) / GC); let best = null; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const a = cx0 + i, d = cy0 + j; if (!H.solid(a, d)) continue; const L = GX + a * GC, U = GY + d * GC, qx = clamp(b.x, L, L + GC), qy = clamp(b.y, U, U + GC), dx = b.x - qx, dy = b.y - qy, l = Math.hypot(dx, dy); if (l < GB && l > 0 && (!best || l < best[2])) best = [dx / l, dy / l, l]; } if (best) hit(best[0], best[1], GB - best[2]); return best; };
    walls(); walls();
    H.diag.forEach(d => { const [qx, qy] = this.near(b, d.x1, d.y1, d.x2, d.y2), nx0 = (d.x1 + d.x2) / 2 - d.x, ny0 = (d.y1 + d.y2) / 2 - d.y, l = Math.hypot(nx0, ny0), nx = nx0 / l, ny = ny0 / l, s = (b.x - qx) * nx + (b.y - qy) * ny; const t = Math.hypot(b.x - qx, b.y - qy); if (s < GB && t < GC * .5 && Math.abs((b.x - d.x) * nx + (b.y - d.y) * ny) < l + GB && this.inTri(b, d)) hit(nx, ny, GB - s); });
    const sp = Math.hypot(b.vx, b.vy); let drag = .55, dec = 55 * th.fr;
    H.el.forEach(e => {
      const dx = b.x - e.x, dy = b.y - e.y;
      if (e.t === 'sand') { if ((dx / 14) ** 2 + (dy / 11) ** 2 < 1) { drag = 2.3; dec = 75; } }
      else if (e.t === 'boost') { if (Math.abs(dx) < 15 && Math.abs(dy) < 15) { b.vx += e.d[0] * 620 * h; b.vy += e.d[1] * 620 * h; const v = Math.hypot(b.vx, b.vy); if (v > 430) { b.vx *= 430 / v; b.vy *= 430 / v; } dec = 0; if (!gh && !e.on) { e.on = 1; Snd.tone(420, .25, 'square', .08, 0, 900); } } else e.on = 0; }
      else if (e.t === 'bump') { const l = Math.hypot(dx, dy) || 1; if (l < 11 + GB) { hit(dx / l, dy / l, 11 + GB - l, .9); const v = Math.hypot(b.vx, b.vy); if (v < 260) { b.vx += dx / l * 90; b.vy += dy / l * 90; } if (!gh) { e.sq = 1; Snd.play('boing'); } } }
      else if (gh) return;
      else if (e.t === 'gate') { const o = this.gate(e), gx = e.x + e.nr[0] * o, gy = e.y + e.nr[1] * o, hw = e.d[0] ? 5 : 10, hh = e.d[0] ? 10 : 5, qx = clamp(b.x, gx - hw, gx + hw), qy = clamp(b.y, gy - hh, gy + hh), l = Math.hypot(b.x - qx, b.y - qy); if (l < GB) { const al = (b.x - gx) * e.d[0] + (b.y - gy) * e.d[1], s = Math.sign(al) || -1; if (l > .01 && Math.abs((b.x - gx) * e.nr[0] + (b.y - gy) * e.nr[1]) > 10) { hit((b.x - qx) / l, (b.y - qy) / l, GB - l, .8, e.nr[0] * 20, e.nr[1] * 20); if (walls()) { b.x += e.d[0] * s * 3; b.y += e.d[1] * s * 3; b.vx += e.d[0] * s * 30; b.vy += e.d[1] * s * 30; } } else hit(e.d[0] * s, e.d[1] * s, 5 + GB - Math.abs(al), .8); } }
      else if (e.t === 'mill') { const a = this.t * 1.5 + e.ph, ax = Math.cos(a) * 17, ay = Math.sin(a) * 17, [qx, qy] = this.near(b, e.x - ax, e.y - ay, e.x + ax, e.y + ay), l = Math.hypot(b.x - qx, b.y - qy) || .01; if (l < GB + 3) { const rx = qx - e.x, ry = qy - e.y; hit((b.x - qx) / l, (b.y - qy) / l, GB + 3 - l, .75, -ry * 1.5, rx * 1.5); walls(); } }
      else if (e.t === 'port') { if (e.cd > 0) e.cd -= h; else if (dx * dx + dy * dy < 90) { e.cd = 1; const v = Math.max(70, sp * .8); b.x = e.ex; b.y = e.ey; b.vx = e.d[0] * v; b.vy = e.d[1] * v; Snd.play('magic'); this.pop('spark', e.x, e.y, 8); this.pop('spark', e.ex, e.ey, 8); } }
    });
    const v = Math.hypot(b.vx, b.vy); if (v > 0) { const q = Math.max(0, v - (dec + v * drag) * h) / v; b.vx *= q; b.vy *= q; }
  }
  near(b, x1, y1, x2, y2) { const dx = x2 - x1, dy = y2 - y1, f = clamp(((b.x - x1) * dx + (b.y - y1) * dy) / (dx * dx + dy * dy), 0, 1); return [x1 + dx * f, y1 + dy * f]; }
  inTri(b, d) { const x = Math.min(d.x, d.x1, d.x2) - GB, y = Math.min(d.y, d.y1, d.y2) - GB; return b.x > x && b.y > y && b.x < Math.max(d.x, d.x1, d.x2) + GB && b.y < Math.max(d.y, d.y1, d.y2) + GB; }
  pop(k, x, y, n, o) { fx(k, x / 2, y / 2, n, { vx: 24, w: 4, ...o }); }
  shoot(a, p) { if (this.st !== 'aim' || p < .06) return; const v = 40 + 390 * p; this.st = 'roll'; this.rt = 0; this.str++; this.prev = [this.b.x, this.b.y]; this.b.vx = Math.cos(a) * v; this.b.vy = Math.sin(a) * v; this.ang = a; this.swing = 1; this.drag = null; this.auto = 0; Snd.play('knock'); Snd.tone(500, .08, 'triangle', .2, 0, 240); renderSheet(); }
  down(x, y) { if (this.st !== 'aim') return; this.drag = [x * 2, y * 2]; this.auto = 0; this.pw = 0; }
  move(x, y) { if (!this.drag || this.st !== 'aim') return; const dx = this.drag[0] - x * 2, dy = this.drag[1] - y * 2, l = Math.hypot(dx, dy); this.pw = clamp((l - 8) / 96, 0, 1); if (l > 8) this.ang = Math.atan2(dy, dx); }
  up() { if (!this.drag) return; this.drag = null; if (this.pw > .06) this.shoot(this.ang, this.pw); else toast('Тяните назад и отпускайте'); this.pw = 0; }
  key(k) { if (this.st !== 'aim' || k !== 'ok') return; if (!this.auto) { this.auto = 1; this.at = 0; Snd.play('tap'); } else this.shoot(this.ang, this.pw); }
  update(dt) {
    if (this.ended) return; const H = this.H, b = this.b; if (!this.t) renderSheet(true); this.t += dt; this.swing = Math.max(0, this.swing - dt * 3); H.el.forEach(e => { if (e.sq) e.sq = Math.max(0, e.sq - dt * 4); });
    if (this.st === 'aim') { if (keys.x) this.ang += keys.x * dt * 1.8; if (this.auto) { this.at += dt; this.pw = .5 - Math.cos(this.at * 2.4) * .5; } for (const e of H.el) if (e.t === 'mill' || e.t === 'gate') { const x = b.x, y = b.y; if (Math.hypot(e.x - x, e.y - y) < 40) { this.step(b, dt, 0); if (Math.hypot(b.vx, b.vy) > 6) { this.st = 'roll'; this.rt = 0; this.drag = null; } } break; } }
    else if (this.st === 'roll') {
      this.rt += dt; const n = Math.max(1, Math.ceil(Math.hypot(b.vx, b.vy) * dt / 2.2)); for (let i = 0; i < n && this.st === 'roll'; i++) { this.step(b, dt / n); this.look(); }
      if (this.st === 'roll' && (Math.hypot(b.vx, b.vy) < 5 || this.rt > 14)) { b.vx = b.vy = 0; if (this.str >= 9) return this.done(1); this.st = 'aim'; this.pw = 0; const c = this.goal(); this.ang = Math.atan2(c[1] - b.y, c[0] - b.x); if (Math.hypot(b.x - H.hole[0], b.y - H.hole[1]) < 34) this.cheer = 1; }
    } else if (this.st === 'wet') { if ((this.wt -= dt) < 0) { this.str++; b.x = this.prev[0]; b.y = this.prev[1]; b.vx = b.vy = 0; if (this.str >= 9) return this.done(1); this.st = 'aim'; renderSheet(); } }
    else if (this.st === 'in') { this.sink = Math.min(1, this.sink + dt * 4); if ((this.wt -= dt) < 0) { this.i++; if (this.i >= 5) return this.finish(); this.setup(); } }
    const dx = Math.cos(this.ang), dy = Math.sin(this.ang), tx = b.x - dx * 21, ty = b.y - dy * 13 + 8, d = Math.hypot(tx - this.px, ty - this.py), q = Math.min(d, (this.st === 'aim' ? 190 : 96) * dt); this.walk = d > 2; if (d > 0 && this.st !== 'in') { this.pk = Math.abs(tx - this.px) > 3 && this.walk ? Math.sign(tx - this.px) : Math.sign(Math.round(dx * 2)); this.px += (tx - this.px) / d * q; this.py += (ty - this.py) / d * q; }
    hud([`Лунка ${this.i + 1}/5`, `Удар ${this.str}, норма ${H.par}`]);
  }
  /* ближайшая видимая цель по дорожке: туда смотрит прицел */
  goal() { const H = this.H, b = this.b, cx0 = Math.floor((b.x - GX) / GC), cy0 = Math.floor((b.y - GY) / GC); const at = H.cell.get(cy0 * GCO + cx0) ?? 0; let g = at >= H.path.length - 1 ? H.hole : H.mid(H.path[at + 1]); for (let i = at + 1; i < H.path.length; i++) { const p = i === H.path.length - 1 ? H.hole : H.mid(H.path[i]); if (this.clear(b, p)) g = p; } return g; }
  clear(a, p) { const n = Math.ceil(Math.hypot(p[0] - a.x, p[1] - a.y) / 4); for (let i = 0; i <= n; i++) { const x = a.x + (p[0] - a.x) * i / n, y = a.y + (p[1] - a.y) * i / n; for (const [u, v] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) if (this.H.solid(Math.floor((x + u - GX) / GC), Math.floor((y + v - GY) / GC))) return false; } return true; }
  look() {
    const H = this.H, b = this.b, v = Math.hypot(b.vx, b.vy), d = Math.hypot(b.x - H.hole[0], b.y - H.hole[1]);
    H.coins = H.coins.filter(c => { if (Math.hypot(c.x - b.x, c.y - b.y) > 13) return true; this.coin++; Snd.play('coin'); this.pop('coin', c.x, c.y, 4, { vy: -40, g: 90 }); return false; });
    if (H.el.some(e => e.t === 'water' && Math.abs(b.x - e.x) < e.w / 2 && Math.abs(b.y - e.y) < e.h / 2)) { this.st = 'wet'; this.wt = 1; this.wx = [b.x, b.y]; b.vx = b.vy = 0; Snd.play('splash'); this.pop('drop', b.x, b.y, 10, { vy: -40, g: 120 }); toast('Буль! Штрафной удар'); return; }
    if (d < 8 && v < 250) return this.done(0); if (d < 17 && v < 160) { b.vx += (H.hole[0] - b.x) * .55; b.vy += (H.hole[1] - b.y) * .55; } else if (d < 8 && !this.lip) { this.lip = 1; Snd.play('bonk'); toast('Слишком сильно: перелетел!'); } if (d > 20) this.lip = 0;
  }
  done(fail) {
    const H = this.H, n = this.str - H.par; this.st = 'in'; this.wt = 2.4; this.sink = fail ? 1 : 0; this.card.push([H.par, this.str, this.th]); this.fail = fail; this.b.vx = this.b.vy = 0;
    if (!fail) { this.b.x = H.hole[0]; this.b.y = H.hole[1] + 1; Snd.play('win'); ['star', 'heart', 'petal', 'spark'].forEach(k => this.pop(k, H.hole[0], H.hole[1] - 14, 6, { vx: 60, vy: -46, g: 60, life: 1.6, w: 10 })); } else Snd.play('sad');
    banner(fail ? 'Ничего, бывает!' : this.str === 1 ? 'С одного удара!' : n <= -2 ? 'Орёл!' : n === -1 ? 'Птичка!' : n === 0 ? 'Ровно по плану' : n === 1 ? 'Почти!' : 'Закатили!'); if (this.str === 1 && !fail) giveSticker(null, 1); renderSheet();
  }
  pts() { return this.card.reduce((s, [p, n]) => s + Math.max(2, 20 + (p - n) * 6 + (n === 1 ? 10 : 0)), 0) + this.coin * 5; }
  finish() { const s = this.pts(); Arc.over(s, s * .5); }
  draw(c) {
    const H = this.H, b = this.b, t = this.t, Z = []; c.drawImage(this.base, 0, 0);
    H.el.forEach(e => {
      if (e.t === 'water') { c.fillStyle = lt(GTH[this.th].wa, .35); for (let i = 0; i < 3; i++) c.fillRect(Math.round(e.x - e.w / 2 + 3 + (i * 9 + t * 5) % (e.w - 10)), Math.round(e.y - e.h / 2 + 7 + i * 5 % (e.h - 8)), 6, 2); }
      if (e.t === 'boost') { for (let i = 0; i < 3; i++) { const o = i * 10 - 10 + Math.floor(t * 14) % 10 - 5; if (Math.abs(o) > 13) continue; const x = e.x + e.d[0] * o, y = e.y + e.d[1] * o; for (let j = -7; j <= 7; j++) { const a = -Math.abs(j) * .7; c.fillStyle = Math.abs(j) > 5 ? '#ffb52e' : '#fff27a'; c.fillRect(Math.round(x + e.d[0] * a + e.nr[0] * j) - 1, Math.round(y + e.d[1] * a + e.nr[1] * j) - 1, 3, 3); } } }
      if (e.t === 'port') { [[e.x, e.y, '#8a5cf0'], [e.ex, e.ey, '#ff9a3d']].forEach(([x, y, k], n) => { c.fillStyle = INK; pix(c, x, y, 13, 13); c.fillStyle = k; pix(c, x, y, 11, 11); c.fillStyle = n ? '#ffd89a' : '#2a1660'; pix(c, x, y, 7, 7); c.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) { const a = t * (n ? -3 : 3) + i * 2.1; c.fillRect(Math.round(x + Math.cos(a) * 7) - 1, Math.round(y + Math.sin(a) * 7) - 1, 3, 3); } }); }
    });
    H.coins.forEach(q => { const y = q.y - 5 + Math.round(Math.sin(t * 4 + q.x) * 2); c.fillStyle = 'rgba(26,16,64,.25)'; pix(c, q.x, q.y + 6, 6, 2); c.drawImage(FX.coin, q.x - 7, y - 7, 14, 14); });
    H.el.forEach(e => {
      if (e.t === 'bump') { const k = 1 + (e.sq || 0) * .2, w = 24 * k; c.fillStyle = 'rgba(26,16,64,.3)'; pix(c, e.x, e.y + 5, 12, 10); c.drawImage(GMUSH, Math.round(e.x - w / 2), Math.round(e.y - w / 2) - 2, Math.round(w), Math.round(w)); }
      if (e.t === 'gate') { const o = this.gate(e), x = Math.round(e.x + e.nr[0] * o), y = Math.round(e.y + e.nr[1] * o), w = e.d[0] ? 10 : 20, h = e.d[0] ? 20 : 10; c.fillStyle = 'rgba(26,16,64,.25)'; e.d[0] ? c.fillRect(e.x - 1, e.y - 22, 3, 44) : c.fillRect(e.x - 22, e.y - 1, 44, 3); c.fillStyle = INK; c.fillRect(x - w / 2 - 2, y - h / 2 - 8, w + 4, h + 12); c.fillStyle = '#ff9a3d'; c.fillRect(x - w / 2, y - h / 2, w, h + 2); c.fillStyle = '#ffc070'; c.fillRect(x - w / 2, y - h / 2 - 6, w, h); c.fillStyle = INK; const u = e.d[0] ? 2 : 4; c.fillRect(x - u, y - 5, 2, 3); c.fillRect(x + u - 1, y - 5, 2, 3); }
      if (e.t === 'mill') { const a = t * 1.5 + e.ph; for (const [o, k, w] of [[3, 'rgba(26,16,64,.3)', 3], [0, INK, 4.4], [0, '#ffffff', 2.6]]) { c.fillStyle = k; for (let i = -17; i <= 17; i++) { if (k === '#ffffff') c.fillStyle = Math.floor((i + 20) / 6) % 2 ? '#ff5c93' : '#ffffff'; pix(c, e.x + Math.cos(a) * i, e.y + Math.sin(a) * i + o, w, w); } } c.fillStyle = INK; pix(c, e.x, e.y, 7, 7); c.fillStyle = '#ffd23f'; pix(c, e.x, e.y, 5, 5); }
    });
    if (this.st === 'aim' && (this.pw > .04 || !this.drag)) {
      const g = { x: b.x, y: b.y, vx: Math.cos(this.ang) * 220, vy: Math.sin(this.ang) * 220 }, len = 30 + this.pw * 110; let l = 0, nx = 8; for (let i = 0; i < 160 && l < len; i++) { const x = g.x, y = g.y; const q = 220 / (Math.hypot(g.vx, g.vy) || 1); g.vx *= q; g.vy *= q; this.step(g, .01, 1); l += Math.min(4, Math.hypot(g.x - x, g.y - y)); if (l > nx) { nx += 9; const f = l / 140; c.fillStyle = INK; pix(c, g.x, g.y, 3.4, 3.4); c.fillStyle = mix('#fff27a', '#ff4f6a', clamp(f, 0, 1)); pix(c, g.x, g.y, 2.2, 2.2); } }
    }
    Z.push([H.hole[1] - 2, () => { const up = this.st === 'in' ? 14 : Math.max(0, 14 - Math.hypot(b.x - H.hole[0], b.y - H.hole[1])) | 0; c.drawImage(GFLAG[Math.floor(t * 4) % 2], Math.round(H.hole[0]) - 3, Math.round(H.hole[1]) - 32 - up); }]);
    if (this.st !== 'wet' && !(this.st === 'in' && (this.sink >= 1 || this.fail))) Z.push([b.y, () => { const r = GB + 1 - this.sink * 3; c.fillStyle = 'rgba(26,16,64,.35)'; pix(c, b.x + 1, b.y + 3, r, r * .7); c.fillStyle = INK; pix(c, b.x, b.y, r + .8, r + .8); c.fillStyle = '#ffffff'; pix(c, b.x, b.y, r - .8, r - .8); c.fillStyle = '#ff7eb0'; c.fillRect(Math.round(b.x + Math.cos(b.x * .3) * 2) - 1, Math.round(b.y + Math.sin(b.y * .3) * 2) - 1, 2, 2); }]);
    Z.push([this.py, () => { const w = this.st === 'in', p = w ? { e: this.fail ? 'sad' : 'star', m: this.fail ? 'wavy' : 'big', a: this.fail ? undefined : 'up', l: this.fail ? 0 : 1 + Math.floor(T * 8) % 2 } : this.st === 'wet' ? { e: 'wow', m: 'o', a: 'face' } : this.st === 'roll' ? { e: 'star', m: 'open', a: this.walk ? undefined : 'up', l: this.walk ? 1 + Math.floor(T * 10) % 2 : 0, k: this.pk } : { e: this.drag ? 'angry' : 'open', m: this.drag ? 'flat' : 'cat', a: 'hold', k: this.pk, l: this.walk ? 1 + Math.floor(T * 10) % 2 : 0 }; const y = this.py - (w && !this.fail ? Math.abs(Math.sin(T * 8)) * 6 : 0); shadow(c, this.px, this.py, 11); me(c, this.px, y, p); if (!w && this.st !== 'wet' && !this.walk) { const s = this.pk || 1, a = this.swing > 0 ? 1.1 - this.swing * 2.2 : -.2 - this.pw * 1.2, hx0 = this.px + s * 8, hy = this.py - 14, ex = hx0 + Math.sin(a * -s + s * .5) * 16, ey = hy + Math.cos(a) * 14; for (let i = 0; i <= 10; i++) { c.fillStyle = INK; pix(c, hx0 + (ex - hx0) * i / 10, hy + (ey - hy) * i / 10, 2, 2); } for (let i = 0; i <= 10; i++) { c.fillStyle = '#e8ecff'; c.fillRect(Math.round(hx0 + (ex - hx0) * i / 10), Math.round(hy + (ey - hy) * i / 10), 1, 1); } c.fillStyle = INK; c.fillRect(Math.round(ex) - 4, Math.round(ey) - 3, 9, 6); c.fillStyle = '#6cc4ff'; c.fillRect(Math.round(ex) - 3, Math.round(ey) - 2, 7, 4); } }]);
    Z.sort((p, q) => p[0] - q[0]).forEach(z => z[1]());
    if (this.st === 'aim' && (this.drag || this.auto)) { const x = clamp(Math.round(b.x) - 26, 4, 328), y = Math.max(96, Math.round(b.y) - 62); c.fillStyle = INK; c.fillRect(x, y, 52, 10); c.fillStyle = '#ffffff'; c.fillRect(x + 2, y + 2, 48, 6); c.fillStyle = mix('#7fe04e', '#ff4f6a', this.pw); c.fillRect(x + 2, y + 2, Math.round(48 * this.pw), 6); }
    c.save(); c.scale(2, 2); drawParts(c); c.restore();
  }
}
ARC.golf = { n: 'Мини-гольф', d: 'Тяните назад и отпускайте. Поля всегда новые', ic: () => GIC, cls: () => new Golf() };
