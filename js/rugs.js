'use strict';
/* ---------- свои коврики: лежат на полу в той же перспективе, что и доски ---------- */
/* форма вырезается из рисунка: точки 0..1 по ширине и глубине */
const RUGSH = {
  rect: ['Прямоугольник', w => [[0, 0], [1, 0], [1, 1], [0, 1]]],
  soft: ['Мягкие углы', (w, h) => { const r = Math.min(w, h) * .3; return [[w - r, r, -90], [w - r, h - r, 0], [r, h - r, 90], [r, r, 180]].flatMap(([x, y, q]) => Array.from({ length: 9 }, (_, i) => { const u = (q + i * 11.25) * Math.PI / 180; return [(x + Math.cos(u) * r) / w, (y + Math.sin(u) * r) / h]; })); }],
  oval: ['Круг', () => arcP(60, t => [.5 + Math.cos(t) / 2, .5 + Math.sin(t) / 2])],
  heart: ['Сердце', () => SHAPE.heart.p(0, 0, 1, 1)],
  star: ['Звезда', () => { const P = starPts(0, 0, 1), X = P.map(p => p[0]), Y = P.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Y), d = Math.max(...Y); return P.map(([x, y]) => [(x - a) / (b - a), (y - c) / (d - c)]); }],
  cloud: ['Облако', () => SHAPE.cloud.p(0, 0, 1, 1)],
  flower: ['Цветок', () => arcP(96, t => { const k = .8 + .2 * Math.cos(t * 6); return [.5 + Math.cos(t) * k / 2, .5 + Math.sin(t) * k / 2]; })],
  cat: ['Ушки', () => [[.06, 0], [.34, .2], [.66, .2], [.94, 0], [1, .55], [.9, .85], [.68, 1], [.32, 1], [.1, .85], [0, .55]]],
  free: ['Своя форма', null]
};
const _rm = new Map(); const rugMask = (sh, w, h) => memo(_rm, [sh, w, h].join(), () => { const o = newCanvas(w, h), c = o.getContext('2d'), f = RUGSH[sh][1]; c.fillStyle = '#fff'; if (!f) c.fillRect(0, 0, w, h); else fillPoly(c, f(w, h).map(([x, y]) => [x * w, y * h])); return o; });
const masked = (cv, m) => { const o = newCanvas(cv.width, cv.height), c = o.getContext('2d'); c.drawImage(cv, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(m, 0, 0); return o; };

/* луч из глаза через точку экрана: где он встречает пол. К стене k растёт, вещи мельчают */
const flK = y => (H - EYE) / (y - EYE), flUV = (x, y) => { const k = flK(y); return [(x - W / 2) * k, (k - 1) * FOC]; };
const flXY = (u, v) => { const k = v / FOC + 1; return [u / k + W / 2, EYE + (H - EYE) / k]; };
/* четыре угла коврика на экране. y: середина коврика */
function rugPts(it) { const o = FURN[it.id], k = itS(it), a = itR(it) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), [u, v] = flUV(it.x, it.y), w = o.tw * k / 2, h = o.th * k / 2; return [[-w, -h], [w, -h], [w, h], [-w, h]].map(([x, y]) => flXY(u + x * c - y * s, Math.max(-FOC * .55, v - (x * s + y * c)))); }
function rugBox(it) { const P = rugPts(it), X = P.map(p => p[0]), Y = P.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), c = Math.max(FY, Math.min(...Y)), d = Math.min(H - 1, Math.max(...Y)); return { x: (a + b) / 2, y: (c + d) / 2, w: b - a, h: Math.max(4, d - c) }; }
const _rug = new Map();
function rugCv(it) {
  const o = FURN[it.id], key = [it.id, o.ver, it.x, it.y, it.s || 100, it.r || 0, it.f || 0, it.c || ''].join(); let q = _rug.get(key); if (q) return q;
  const tex = it.c ? repaint(o.tex, it.c) : o.tex, w = tex.width, h = tex.height, D = tex.getContext('2d').getImageData(0, 0, w, h).data, b = rugBox(it), x0 = Math.max(0, Math.floor(b.x - b.w / 2) - 1), x1 = Math.min(W, Math.ceil(b.x + b.w / 2) + 2), y0 = Math.max(FY, Math.floor(b.y - b.h / 2) - 1), y1 = Math.min(H, Math.ceil(b.y + b.h / 2) + 3), cw = Math.max(1, x1 - x0), ch = Math.max(1, y1 - y0);
  const cv = newCanvas(cw, ch), x = cv.getContext('2d'), im = x.createImageData(cw, ch), d = im.data, a = itR(it) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), k = itS(it), [u0, v0] = flUV(it.x, it.y);
  for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) {
    let r = 0, g = 0, e = 0, n = 0; for (let t = 0; t < 4; t++) for (let m = 0; m < 3; m++) { const [u, v] = flUV(x0 + i + (m + .5) / 3, y0 + j + (t + .5) / 4), X = u - u0, Y = v0 - v; let tx = (X * ca + Y * sa) / k; const ty = Math.floor((-X * sa + Y * ca) / k + h / 2); if (it.f) tx = -tx; tx = Math.floor(tx + w / 2); if (tx < 0 || ty < 0 || tx >= w || ty >= h) continue; const p = (ty * w + tx) * 4; if (D[p + 3] < 128) continue; r += D[p]; g += D[p + 1]; e += D[p + 2]; n++; }
    if (n >= 6) { const p = (j * cw + i) * 4; d[p] = r / n; d[p + 1] = g / n; d[p + 2] = e / n; d[p + 3] = 255; }
  }
  /* край темнее, а спереди видна толщина ворса */
  const A = (i, j) => i >= 0 && j >= 0 && i < cw && j < ch && d[(j * cw + i) * 4 + 3] === 255, edge = []; for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) if (A(i, j)) { if (!A(i - 1, j) && i + x0 > 0 || !A(i + 1, j) && i + x0 < W - 1 || !A(i, j - 1) && j + y0 > FY || !A(i, j + 1) && j + y0 < H - 1) edge.push((j * cw + i) * 4); } const lip = []; for (let j = 1; j < ch; j++) for (let i = 0; i < cw; i++) if (!A(i, j) && A(i, j - 1)) lip.push([(j * cw + i) * 4, ((j - 1) * cw + i) * 4]);
  const src0 = d.slice(); edge.forEach(p => { for (let c = 0; c < 3; c++) d[p + c] = src0[p + c] * .8; }); lip.forEach(([p, s]) => { const c = [43, 29, 82]; for (let i = 0; i < 3; i++) d[p + i] = src0[s + i] * .5 + c[i] * .32; d[p + 3] = 254; });
  x.putImageData(im, 0, 0); q = { cv, x: x0, y: y0 }; if (_rug.size > 60) _rug.delete(_rug.keys().next().value); _rug.set(key, q); return q;
}
function drawRug(c, it, jx = 0) { const q = rugCv(it); c.drawImage(q.cv, q.x + jx, q.y); if (it.off) return; }
/* рисунок из папки становится ковриком */
function regRug(a, cv) {
  const t = masked(cv, rugMask(a.fr, a.w, a.h)); const o = FURN[a.id] = { n: a.n, c: 'rug', pr: 0, w: a.w, h: 26, tw: a.w, th: a.h, tex: t, ver: (FURN[a.id] && FURN[a.id].ver || 0) + 1 + Math.random(), custom: 1, art: a }; _rug.clear();
  /* картинка для панели: тот же коврик посреди комнаты */
  o.cv = rugCv({ id: a.id, x: 96, y: 142 }).cv; o.w = o.cv.width - 2; o.h = o.cv.height - 2; for (const k in _furn) if (k.startsWith(a.id)) delete _furn[k];
}
