'use strict';
/* ---------- букеты: мелочи для букета, вазы, отделка и стол флориста ---------- */
/* мелочи рисуются без толстого контура, чтобы не спорить с цветами; soft: контур свой, при повороте его не трогаем */
const TWG = '#6fae6a', twig = (g, by, L, c = TWG) => L.forEach(([x, y]) => g.l(Math.round(g.w / 2) - 1, by, x, y, c));
const bobs = (g, L, r, c, o) => { g.p(q => L.forEach(([x, y]) => q.e(x + .5, y + .5, r, r, c)), { sh: .1, o: o || dk(c, .45) }); L.forEach(([x, y]) => g.s(x - (r > 2 ? 1 : 0), y - 1, lt(c, .8))); };
Object.assign(FLO, {
  berr: { n: 'Ягодки', t: 'mix', pr: 2, c: 'red', w: 15, h: 19, ay: 18, soft: 1, d: (g, c) => { const L = [[3, 6], [7, 2], [11, 5], [5, 10], [11, 11]]; twig(g, 18, L); bobs(g, L, 2.3, c); } },
  wax: { n: 'Восковик', t: 'mix', pr: 2, c: 'pink', w: 16, h: 19, ay: 18, soft: 1, d: (g, c) => { const L = [[3, 5], [8, 2], [13, 6], [5, 11], [11, 12]]; twig(g, 18, L); L.forEach(([x, y]) => { g.a(x - 2, y - 2, ['.XX.', 'XooX', 'XooX', '.XX.'], { X: c, o: lt(c, .7) }); g.s(x - 2, y + 2, dk(c, .3)).s(x + 1, y + 2, dk(c, .3)); g.s(x, y, '#c0486a'); }); } },
  stat: { n: 'Статица', t: 'mix', pr: 2, c: 'violet', w: 17, h: 20, ay: 19, soft: 1, d: (g, c) => { twig(g, 19, [[3, 6], [8, 3], [13, 6], [6, 9], [11, 10]]); for (let i = 0; i < 26; i++) { const x = 1 + i * 7 % 15, y = 1 + i * 5 % 9 + Math.abs(x - 8) * .4; g.r(x, Math.round(y), 2, 2, i % 3 ? c : dk(c, .25)); if (i % 3 === 0) g.s(x, Math.round(y), '#ffffff'); } } },
  limo: { n: 'Дымка', t: 'mix', pr: 2, c: 'lilac', w: 18, h: 20, ay: 19, soft: 1, d: (g, c) => { const L = [[2, 7], [5, 3], [9, 1], [13, 4], [16, 8], [4, 11], [13, 12], [9, 7]]; twig(g, 19, L, '#8fc08a'); L.forEach(([x, y], i) => { g.s(x, y, c).s(x + 1, y - 1, lt(c, .5)).s(x - 1, y + 1, c).s(x + (i % 2 ? 2 : -2), y - 2, c).s(x, y + 2, dk(c, .2)); }); } },
  drum: { n: 'Барабанные палочки', t: 'mix', pr: 3, c: 'yellow', w: 17, h: 20, ay: 19, soft: 1, d: (g, c) => { const L = [[3, 8], [8, 3], [13, 7]]; twig(g, 19, L); bobs(g, L, 3.2, c); L.forEach(([x, y]) => g.s(x + 1, y, dk(c, .3)).s(x, y + 2, dk(c, .3)).s(x - 1, y + 1, dk(c, .2))); } },
  ster: { n: 'Синеголовник', t: 'mix', pr: 3, c: 'blue', w: 17, h: 20, ay: 19, soft: 1, d: (g, c) => { const L = [[4, 8], [11, 5], [12, 13]]; twig(g, 19, L, mix('#6fae6a', '#5a8ac0', .5)); L.forEach(([x, y]) => { [[-4, 1], [4, 1], [-3, -2], [3, -2], [0, 3], [-2, 3], [2, 3]].forEach(([a, b]) => g.l(x, y, x + a, y + b, dk(c, .2))); g.e(x + .5, y, 2, 2.6, c); g.s(x, y - 2, lt(c, .7)).s(x + 1, y, lt(c, .5)).s(x - 1, y + 1, lt(c, .5)); }); } },
  whea: { n: 'Колоски', t: 'mix', pr: 2, w: 15, h: 23, ay: 22, soft: 1, d: g => { [[3, 2], [7, 0], [11, 3]].forEach(([x, y]) => { g.l(7, 22, x, y + 6, '#c9a050'); for (let i = 0; i < 5; i++) { g.r(x - 1 + i % 2 * 2, y + 2 + i * 2, 2, 2, i % 2 ? '#e8bc5a' : '#f6d47a'); g.s(x - 2 + i % 2 * 5, y + 1 + i * 2, '#c9a050'); } g.r(x, y, 1, 3, '#f6d47a'); }); } },
  hare: { n: 'Заячьи хвостики', t: 'mix', pr: 3, c: 'cream', w: 17, h: 22, ay: 21, soft: 1, d: (g, c0) => { const c = lt(c0, .35), L = [[3, 7], [8, 4], [13, 8]]; twig(g, 21, L, '#b8b070'); g.p(q => L.forEach(([x, y]) => q.e(x + .5, y, 2.6, 4.2, c)), { sh: .1, o: dk(c, .28) }); L.forEach(([x, y]) => { g.s(x - 3, y - 2, dk(c, .14)).s(x + 4, y - 1, dk(c, .14)).s(x, y - 6, dk(c, .14)); g.r(x, y - 2, 1, 3, '#ffffff'); }); } },
  snob: { n: 'Снежные ягоды', t: 'mix', pr: 3, c: 'white', w: 17, h: 20, ay: 19, soft: 1, d: (g, c) => { const L = [[4, 4], [8, 2], [7, 7], [12, 5], [11, 10]]; twig(g, 19, L, '#8a6a4a'); bobs(g, L, 2.6, c, '#8a94b8'); } },
  tana: { n: 'Мини-ромашки', t: 'mix', pr: 2, c: 'white', w: 17, h: 20, ay: 19, soft: 1, d: (g, c) => { const L = [[3, 6], [8, 2], [13, 6], [5, 12], [12, 12]]; twig(g, 19, L); L.forEach(([x, y]) => { g.a(x - 2, y - 2, ['.X.X.', 'XXXXX', '.XoX.', 'XXXXX', '.X.X.'], { X: c, o: '#ffc52e' }); g.s(x - 1, y + 3, dk(c, .35)).s(x + 1, y + 3, dk(c, .35)).s(x + 2, y + 2, dk(c, .2)); }); } },
  asti: { n: 'Астильба', t: 'mix', pr: 3, c: 'coral', w: 13, h: 24, ay: 23, soft: 1, d: (g, c) => { g.l(6, 23, 6, 3, TWG); for (let y = 0; y < 16; y++) { const w = 1 + y * .32; for (let x = -Math.round(w); x <= w; x++) if (tHash(x + 9, y) % 5 > 1) g.s(6 + x, y, tHash(x, y) % 4 ? c : lt(c, .5)); } g.r(6, 16, 1, 7, TWG); } },
  will: { n: 'Верба', t: 'mix', pr: 2, w: 13, h: 25, ay: 24, soft: 1, d: g => { g.l(6, 24, 4, 1, '#8a5a3a').l(6, 18, 10, 4, '#8a5a3a'); [[3, 4], [7, 8], [3, 12], [11, 5], [8, 14], [5, 17]].forEach(([x, y]) => { g.p(q => q.e(x + .5, y, 1.8, 2.5, '#e8e6f0'), { sh: .08, o: '#8a86a0' }); g.s(x, y - 1, '#ffffff'); }); } },
  luna: { n: 'Лунные монетки', t: 'mix', pr: 3, w: 17, h: 22, ay: 21, soft: 1, d: g => { const L = [[4, 5], [11, 3], [6, 12], [13, 10]]; twig(g, 21, L, '#b89a6a'); g.p(q => L.forEach(([x, y]) => q.e(x + .5, y + .5, 3.2, 3.6, '#f6f0dc')), { sh: .06, o: '#c8b48a' }); L.forEach(([x, y]) => g.s(x, y, '#d8c49a').s(x + 1, y + 1, '#d8c49a').s(x - 1, y - 2, '#ffffff')); } },
  cone: { n: 'Шишка', t: 'mix', pr: 2, w: 11, h: 18, ay: 17, d: g => { g.p(q => { q.e(5.5, 7, 5, 6.6, '#a8744c'); }); for (let y = 2; y < 13; y += 3) for (let x = 2 + y % 2; x < 10; x += 3) g.r(x, y, 2, 1, '#d8a878'); g.r(5, 14, 1, 4, '#8a5a3a'); } },
  pepp: { n: 'Перчики', t: 'mix', pr: 2, c: 'red', w: 16, h: 20, ay: 19, soft: 1, d: (g, c) => { const L = [[4, 9], [9, 6], [13, 10]]; twig(g, 19, L); g.p(q => L.forEach(([x, y]) => q.poly([[x - 1, y], [x + 2, y], [x + 1, y - 7]], c)), { sh: .14, o: dk(c, .5) }); L.forEach(([x, y]) => { g.r(x - 1, y, 3, 1, '#4fae5a'); g.s(x, y - 3, '#ffffff'); }); } },
  bead: { n: 'Бусинки', t: 'mix', pr: 3, c: 'cream', w: 15, h: 23, ay: 22, soft: 1, d: (g, c) => { const L = [[7, 1], [11, 4], [9, 8], [4, 8], [3, 12], [8, 14]]; g.l(7, 22, 8, 15, '#c8b46a'); L.forEach(([x, y], i) => { if (i) g.l(L[i - 1][0], L[i - 1][1], x, y, '#c8b46a'); }); bobs(g, L, 1.8, c, '#9a8ab0'); } },
  curl: { n: 'Завиток', t: 'mix', pr: 2, c: 'pink', w: 13, h: 23, ay: 22, soft: 1, d: (g, c) => { for (let i = 0; i < 46; i++) { const y = 22 - i * .47, x = 6 + Math.sin(i * .5) * (1 + i * .09), f = Math.cos(i * .5) > 0; g.r(Math.round(x), Math.round(y), 2, 2, f ? c : dk(c, .3)); if (f && i % 4 === 0) g.s(Math.round(x), Math.round(y), lt(c, .6)); } } },
  feat: { n: 'Пёрышко', t: 'mix', pr: 3, c: 'mint', w: 11, h: 24, ay: 23, soft: 1, d: (g, c) => { g.p(q => { q.poly([[6, 0], [10, 6], [9, 14], [6, 18], [2, 14], [1, 7]], c); }, { sh: .12, o: dk(c, .4) }); g.l(6, 2, 5, 23, '#fff8ec'); [[3, 8], [8, 10], [3, 13]].forEach(([x, y]) => g.l(x, y, 5, y + 2, dk(c, .2))); } }
});
/* ещё вазы, поле то же: 38×36, горлышко на высоте 10 */
Object.assign(VAS, {
  jar: ['Банка', (g, c) => { g.p(q => q.rr(6, 13, 26, 22, c, 4)); g.p(q => q.rr(9, 9, 20, 5, lt(c, .35), 1)); g.r(8, 15, 22, 2, '#d9a05c'); g.p(q => { q.poly([[19, 16], [13, 13], [13, 20]], '#fff4dc'); q.poly([[19, 16], [25, 13], [25, 20]], '#fff4dc'); }, { sh: .1 }); g.r(10, 21, 2, 9, lt(c, .7)); }],
  bottle: ['Бутылочка', (g, c) => { g.p(q => { q.rr(14, 8, 10, 11, c, 1); q.e(19, 25, 11, 10, c); }); g.p(q => q.rr(13, 8, 12, 4, lt(c, .35), 1)); g.p(q => q.rr(13, 21, 12, 8, '#fff8e8', 1), { sh: .1 }); g.a(16, 23, ['.X.X.', 'XXXXX', '.XXX.', '..X..'], { X: '#ff6f9c' }); }],
  jug: ['Кувшин', (g, c) => { g.p(q => { q.e(31, 20, 6, 8, c); }); g.e(31, 20, 3, 5, INK); g.p(q => { q.poly([[10, 9], [27, 9], [25, 17], [13, 17]], c); q.e(19, 25, 12, 10, c); q.poly([[10, 9], [5, 8], [12, 14]], c); }); g.r(9, 25, 20, 2, lt(c, .55)); g.r(11, 29, 16, 1, lt(c, .55)); }],
  teapot: ['Чайник', (g, c) => { g.p(q => { q.poly([[8, 27], [1, 13], [6, 12], [13, 20]], c); q.e(32, 22, 5, 7, c); }); g.e(32, 22, 2.6, 4, INK); g.p(q => { q.e(19, 24, 13, 11, c); q.rr(11, 10, 16, 6, c, 2); }); g.p(q => petals(q, 19, 25, 5, 3.4, 2.4, '#ffffff'), { sh: 0, o: 0 }); g.e(19.5, 25.5, 1.6, 1.6, '#ffc52e'); }],
  bucket: ['Ведёрко', (g, c) => { for (let i = 0; i < 20; i++) { const a = i / 19 * 3.14; g.s(19 - Math.cos(a) * 16, 14 + Math.sin(a) * 9, INK); } g.p(q => q.poly([[5, 11], [33, 11], [29, 35], [9, 35]], c)); g.p(q => q.rr(3, 9, 32, 4, lt(c, .35), 1)); g.r(8, 20, 21, 1, dk(c, .25)).r(9, 28, 19, 1, dk(c, .25)); }],
  hatbox: ['Шляпная коробка', (g, c) => { g.p(q => q.rr(4, 16, 30, 19, c, 2)); for (let x = 8; x < 32; x += 6) g.r(x, 18, 2, 15, lt(c, .5)); g.p(q => q.rr(2, 10, 34, 7, lt(c, .3), 2)); g.p(q => { q.poly([[19, 20], [12, 16], [12, 25]], '#ff5c93'); q.poly([[19, 20], [26, 16], [26, 25]], '#ff5c93'); q.rr(17, 18, 5, 5, '#ff9ec2', 1); }); }],
  icecr: ['Рожок', (g, c) => { g.p(q => q.poly([[8, 14], [30, 14], [20, 36], [18, 36]], '#e8b06a')); g.on(z => { for (let i = 0; i < 9; i++) { z.l(4 + i * 4, 14, 14 + i * 4, 36, '#c98a4a'); z.l(34 - i * 4, 14, 24 - i * 4, 36, '#c98a4a'); } }); g.p(q => { [8, 15, 22, 29].forEach(x => q.e(x, 15, 4.4, 4, c)); q.rr(5, 9, 28, 6, c, 2); }); }],
  bunny: ['Зайка', (g, c) => { g.p(q => { q.e(9, 8, 3.4, 8, c); q.e(29, 8, 3.4, 8, c); q.e(19, 24, 13, 11, c); q.rr(12, 11, 14, 5, c); }); g.e(9, 8, 1.4, 5, '#ffb8d0').e(29, 8, 1.4, 5, '#ffb8d0'); g.r(13, 21, 2, 4, INK).r(23, 21, 2, 4, INK).s(13, 21, '#fff').s(23, 21, '#fff'); g.r(18, 25, 2, 2, '#ff6f9c'); g.r(17, 28, 4, 2, '#fff').r(19, 28, 1, 2, '#c8c0dc'); g.r(9, 26, 3, 2, '#ff9ec0').r(26, 26, 3, 2, '#ff9ec0'); }],
  heart: ['Сердце', (g, c) => { g.p(q => { q.e(12, 18, 9, 8, c); q.e(26, 18, 9, 8, c); q.poly([[4, 21], [34, 21], [19, 36]], c); q.rr(13, 10, 12, 8, c); }); g.p(q => q.rr(12, 9, 14, 4, lt(c, .35), 1)); g.r(7, 15, 3, 4, '#ffffff').r(7, 20, 2, 2, '#ffffff'); }],
  straw: ['Клубничка', (g, c) => { g.p(q => { q.e(19, 20, 14, 10, c); q.poly([[6, 23], [32, 23], [19, 37]], c); }); [[11, 19], [19, 18], [27, 19], [15, 24], [23, 24], [19, 29]].forEach(([x, y]) => g.r(x, y, 1, 2, '#fff1a8')); g.p(q => { [6, 13, 20, 27].forEach(x => q.poly([[x, 11], [x + 7, 11], [x + 3, 17]], '#5cba5a')); q.rr(8, 9, 22, 4, '#5cba5a', 1); }); }]
});
Object.assign(BDEC, { lady: ['Божья коровка', 3], beads: ['Бусы', 5], lamps: ['Огоньки', 6] });

/* ---- отделка: градиент, узор, поворот, размер, блеск ---- */
const FPAT = { dot: 'Крапинка', pea: 'Горошек', vein: 'Прожилки', rim: 'Светлый край', eye: 'Тёмная серединка' };
const STW = ['Ниточка', 'Тонкий', 'Обычный', 'Толстый'];
const cvD = cv => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height), isInk = (d, i) => d[i] === 43 && d[i + 1] === 29 && d[i + 2] === 82;
/* A и B: одна картинка в двух цветах. Цветная часть там, где A не похожа на C */
function dressCv(A, B, C, rad, pt) {
  const w = A.width, h = A.height, im = cvD(A), d = im.data, b = B && cvD(B).data, c = cvD(C).data, on = [], o = newCanvas(w, h); let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let i = 0; i < w * h; i++) { const q = i * 4; on[i] = d[q + 3] && Math.abs(d[q] - c[q]) + Math.abs(d[q + 1] - c[q + 1]) + Math.abs(d[q + 2] - c[q + 2]) > 12; if (on[i]) { const x = i % w, y = Math.floor(i / w); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, rw = Math.max(1, (x1 - x0) / 2), rh = Math.max(1, (y1 - y0) / 2);
  for (let i = 0; i < w * h; i++) {
    if (!on[i]) continue; const q = i * 4, x = i % w, y = Math.floor(i / w), r = Math.hypot((x - mx) / rw, (y - my) / rh);
    if (b) { const v = clamp(rad ? r : (y - y0) / Math.max(1, y1 - y0), 0, 1) * 5, t = Math.min(1, (Math.floor(v) + (v % 1 > [.2, .7, .95, .45][(y & 1) * 2 + (x & 1)] ? 1 : 0)) / 5); for (let k = 0; k < 3; k++) d[q + k] += (b[q + k] - d[q + k]) * t; }
    const hit = pt === 'dot' ? tHash(x + 3, y + 7) % 6 === 0 : pt === 'pea' ? (x + (y >> 2 & 1) * 2) % 4 < 2 && y % 4 < 2 : pt === 'vein' ? r > .32 && Math.floor((Math.atan2(y - my, x - mx) + 3.2) / .36) % 2 === 0 : pt === 'rim' ? r > .76 : pt === 'eye' ? r < .46 : 0;
    if (hit) { const L = d[q] * .3 + d[q + 1] * .6 + d[q + 2] * .1, [t, k] = pt === 'eye' ? [[120, 30, 90], .32] : L > 196 ? [[226, 92, 140], pt === 'dot' ? .5 : .3] : [[255, 253, 242], pt === 'dot' ? .6 : .42]; for (let j = 0; j < 3; j++) d[q + j] += (t[j] - d[q + j]) * k; }
  }
  o.getContext('2d').putImageData(im, 0, 0); return o;
}
/* поворот без каши: снимаем контур, трижды увеличиваем вдвое со сглаживанием углов, поворачиваем и обводим заново */
function turnCv(cv, deg, k, soft) {
  let w = cv.width, h = cv.height; const im = cvD(cv), d = im.data; let p = new Uint32Array(im.data.buffer.slice(0));
  if (!soft) { const q = p.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (d[i * 4 + 3] && isInk(d, i * 4) && (!x || !y || x === w - 1 || y === h - 1 || !q[i - 1] || !q[i + 1] || !q[i - w] || !q[i + w])) p[i] = 0; } }
  const W0 = w, H0 = h; for (let n = 0; n < 3; n++) { const o = new Uint32Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, v = p[i], a = y ? p[i - w] : v, b = x < w - 1 ? p[i + 1] : v, c = x ? p[i - 1] : v, e = y < h - 1 ? p[i + w] : v, j = y * 2 * w * 2 + x * 2; o[j] = c === a && c !== e && a !== b ? a : v; o[j + 1] = a === b && a !== c && b !== e ? b : v; o[j + w * 2] = e === c && e !== b && c !== a ? c : v; o[j + w * 2 + 1] = b === e && b !== a && e !== c ? e : v; } p = o; w *= 2; h *= 2; }
  const N = Math.ceil(Math.hypot(W0, H0) * k) + 3, o = newCanvas(N, N), x = o.getContext('2d'), out = x.createImageData(N, N), q = new Uint32Array(out.data.buffer), a = -deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const X = (i + .5 - N / 2) / k, Y = (j + .5 - N / 2) / k, u = Math.floor((X * ca - Y * sa + W0 / 2) * 8), v = Math.floor((X * sa + Y * ca + H0 / 2) * 8); if (u >= 0 && v >= 0 && u < w && v < h) q[j * N + i] = p[v * w + u]; }
  if (!soft) { const s = q.slice(), I = 0xff521d2b; for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const z = j * N + i; if (!s[z] && (s[z - 1] || s[z + 1] || s[z - N] || s[z + N])) q[z] = I; } }
  x.putImageData(out, 0, 0); return o;
}
/* m: 0 зеркальный блеск, 100 бархатная матовость */
function finishCv(cv, m) {
  const w = cv.width, h = cv.height, im = cvD(cv), d = im.data, o = newCanvas(w, h), t = m / 100, mt = Math.max(0, (t - .4) / .6), gl = Math.max(0, (.6 - t) / .6), A = [0, 0, 0]; let n = 0, y0 = h, y1 = 0;
  for (let i = 0; i < w * h; i++) { const q = i * 4; if (!d[q + 3]) continue; const y = Math.floor(i / w); y0 = Math.min(y0, y); y1 = Math.max(y1, y); if (isInk(d, q)) continue; n++; for (let k = 0; k < 3; k++) A[k] += d[q + k]; } for (let k = 0; k < 3; k++) A[k] /= Math.max(1, n);
  for (let y = y0; y <= y1; y++) {
    let l = -1, r = 0; for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3]) { if (l < 0) l = x; r = x; } const v = (y - y0) / Math.max(1, y1 - y0);
    for (let x = l; x <= r; x++) {
      const q = (y * w + x) * 4; if (!d[q + 3] || isInk(d, q)) continue; const u = (x - l) / Math.max(1, r - l), to = (c, k) => { for (let j = 0; j < 3; j++) d[q + j] += (c[j] - d[q + j]) * k; };
      if (mt) { to(A, mt * (Math.min(d[q], d[q + 1], d[q + 2]) > 238 ? .72 : .42)); to([236, 226, 232], mt * .16); const H1 = tHash(x, y) % 9; if (H1 < 2) to(H1 ? [255, 255, 255] : [90, 60, 110], mt * .13); }
      if (gl) { if (u > .8 || v > .9) to([70, 40, 120], gl * .2); if (u > .14 && u < .27 && v > .32 && v < .74 || u > .14 && u < .24 && v > .79 && v < .87) to([255, 255, 255], gl * .95); else if (u > .84 && u < .92 && v > .4 && v < .82) to([255, 255, 255], gl * .5); else if (u > .3 && u < .7 && v > .9) to([255, 255, 255], gl * .3); }
    }
  }
  o.getContext('2d').putImageData(im, 0, 0); return o;
}
const memo = (M, k, f) => { let v = M.get(k); if (!v) { if (M.size > 500) M.clear(); M.set(k, v = f()); } return v; }, _fx1 = new Map(), _fx2 = new Map();
const other = c => c === 'blue' ? 'red' : 'blue', FO0 = {}, foOf = f => f[5] || FO0;
/* цветок со всеми настройками. Центр картинки совпадает с центром цветка */
function flxSpr(f) {
  const [k, c] = f, o = foOf(f), F = FLO[k], fc = F.c && (o.g || o.p), s = (o.s || 100) / 100; if (!fc && !o.r && s === 1) return floSpr(k, c);
  return memo(_fx1, [k, c, fc ? [o.g, o.m, o.p] : '', o.r, s].join(), () => { const q = c || F.c, a = fc ? dressCv(floSpr(k, q), o.g ? floSpr(k, o.g) : null, floSpr(k, other(q)), o.m, o.p) : floSpr(k, c); return o.r || s !== 1 ? turnCv(a, o.r || 0, s, F.soft) : a; });
}
function vasFx(b, v = b.v) {
  return memo(_fx2, [v, b.c, b.g, b.gm, b.p, b.m].join(), () => { let a = vasSpr(v, b.c); if (b.g || b.p) a = dressCv(a, b.g ? vasSpr(v, b.g) : null, vasSpr(v, other(b.c)), b.gm, b.p); return b.m === undefined ? a : finishCv(a, b.m); });
}
/* настройки веточки из сохранения: только известные значения, пустое не храним */
function tidyFo(o) {
  if (!isObj(o)) return null; const r = {}, n = (k, a, b, d) => { const v = Math.round(num0(o[k], d, a, b)); if (v !== d) r[k] = v; }, own = (M, k) => Object.prototype.hasOwnProperty.call(M, k);
  n('r', -180, 180, 0); n('s', 50, 140, 100); if (o.w !== undefined) { const v = Math.round(num0(o.w, 2, 0, 3)); if (v !== 2) r.w = v; } if (o.l === 0) r.l = 0; if (own(FCOL, o.g)) { r.g = o.g; if (o.m) r.m = 1; } if (own(FPAT, o.p)) r.p = o.p; return Object.keys(r).length ? r : null;
}
function tidyVase(b) { const r = {}, own = (M, k) => Object.prototype.hasOwnProperty.call(M, k); if (b.m !== undefined) r.m = Math.round(num0(b.m, 50, 0, 100)); if (own(FCOL, b.g)) { r.g = b.g; if (b.gm) r.gm = 1; } if (own(FPAT, b.p)) r.p = b.p; return r; }
const saveF = f => { const o = tidyFo(f[5]); return o ? [...f.slice(0, 4), 0, o] : f.slice(0, 4); };

const BW = 58, BH = 72, BNX = 29, BNY = 47, BMAX = 30, BSLOT = [[29, 14], [18, 21], [40, 21], [29, 28], [22, 9], [37, 10], [12, 31], [46, 31], [21, 33], [38, 33], [29, 4], [11, 19], [47, 19], [30, 21], [16, 12], [43, 12], [25, 39], [34, 39]], GSLOT = [[9, 26], [49, 26], [13, 13], [45, 13], [29, 6], [6, 35], [52, 35], [21, 5], [37, 5]], MSLOT = [[24, 17], [35, 17], [15, 26], [43, 26], [24, 25], [34, 25], [10, 16], [48, 16], [29, 9], [17, 6], [41, 6], [8, 30], [50, 30], [29, 34]];
/* где у веточки кончается картинка и начинается стебель */
function stemAt(f) { const F = FLO[f[0]], o = foOf(f), a = (o.r || 0) * Math.PI / 180, l = F.ay ? (F.h / 2 - 1) * (o.s || 100) / 100 : 0; return [f[2] - Math.sin(a) * l, f[3] + Math.cos(a) * l]; }
function bouqCv(b, skip) {
  const o = newCanvas(BW + 2, BH), x = o.getContext('2d'), F = b.f.filter(f => f !== skip), g = new G(BW + 2, BH, 1, 1), th = f => { const w = foOf(f).w; return FLO[f[0]].t === 'fun' ? 3 : w === undefined ? 2 : w; }, end = x0 => Math.round(BNX + (x0 - BNX) * .16);
  const S0 = F.filter(f => !FLO[f[0]].air).map(f => [f, th(f), ...stemAt(f).map(Math.round)]), col = f => FLO[f[0]].t === 'fun' ? '#fff0dc' : GRN;
  g.p(q => S0.forEach(([f, w, a, y]) => { if (w > 1) q.l(a, y, end(f[2]), BNY + 3, col(f), w - 1); }), { sh: 0 });
  S0.forEach(([f, w, a, y]) => { if (w > 1) return; if (w) g.l(a + 1, y, end(f[2]) + 1, BNY + 3, '#35804a'); g.l(a, y, end(f[2]), BNY + 3, w ? '#5cba66' : '#4a9a58'); });
  /* листочки: по одному-два на стебель, чуть темнее зелени, без контура */
  S0.forEach(([f, , a, y], n) => { if (FLO[f[0]].t !== 'fl' || foOf(f).l === 0) return; const L = BNY + 3 - y; if (L < 9) return; (L > 22 ? [.42, .68] : [.55]).forEach((t, i) => { const s = (n + i) % 2 ? 1 : -1, X = Math.round(a + (end(f[2]) - a) * t), Y = Math.round(y + L * t), d = s > 0 ? 1 : 0; [[1, 0, '#4a9a58'], [2, 0, '#4a9a58'], [2, -1, '#7fd07a'], [3, -1, '#5cba66'], [4, -2, '#7fd07a'], [3, -2, '#9ae08a']].forEach(([p, q, c]) => g.s(X + s * (p + d * .01), Y + q, c)); }); });
  x.drawImage(g.cv(), 0, 0);
  const order = f => { const t = FLO[f[0]].t; return (t === 'gr' ? 0 : 1000) + f[3] - (t === 'mix' ? 5 : 0); }; F.slice().sort((a, c) => order(a) - order(c)).forEach(f => { const s = flxSpr(f); x.drawImage(s, Math.round(f[2] - s.width / 2) + 1, Math.round(f[3] - s.height / 2) + 1); });
  x.drawImage(vasFx(b), 10, 36); const D = b.d || [];
  if (D.includes('beads')) for (let i = 0; i < 9; i++) { const a = i / 8 * 3.14, X = Math.round(30 - Math.cos(a) * 11), Y = Math.round(49 + Math.sin(a) * 7); x.fillStyle = INK; x.fillRect(X - 1, Y - 1, 4, 4); x.fillStyle = i % 2 ? '#fff6ea' : '#ffc4dc'; x.fillRect(X, Y, 2, 2); }
  if (D.includes('bow')) x.drawImage(make(20, 14, g => { g.p(q => { q.poly([[10, 5], [0, 0], [0, 11]], '#ff5c93'); q.poly([[10, 5], [20, 0], [20, 11]], '#ff5c93'); q.poly([[9, 6], [4, 14], [9, 13]], '#ff5c93'); q.poly([[11, 6], [16, 14], [11, 13]], '#ff5c93'); q.rr(7, 2, 6, 7, '#ff9ec2', 1); }); }), 19, 45);
  if (D.includes('card')) x.drawImage(make(13, 11, g => { g.p(q => q.r(0, 0, 13, 11, '#fffaf0'), { sh: .1 }); g.a(4, 3, FMOT.heart, { X: '#ff4f86' }); }), 42, 47); if (D.includes('bee')) x.drawImage(make(12, 10, g => { g.p(q => { q.e(4, 2.4, 2.6, 2.4, '#e4f6ff'); q.e(8, 2.4, 2.6, 2.4, '#e4f6ff'); }, { sh: 0 }); g.p(q => { q.e(6, 6.4, 5.4, 3.4, '#ffd23f'); q.on(z => { z.r(4, 2, 2, 9, INK); z.r(8, 2, 1, 9, INK); }); }); }), 3, 2); if (D.includes('fly')) x.drawImage(floSpr('fly', 'blue'), 42, 0);
  if (D.includes('lady')) x.drawImage(make(9, 8, g => { g.p(q => { q.e(4.5, 4.5, 4, 3.4, '#f2414e'); }, { sh: .1 }); g.r(4, 1, 1, 7, INK).r(2, 3, 1, 1, INK).r(6, 3, 1, 1, INK).r(2, 5, 1, 1, INK).r(6, 5, 1, 1, INK); g.r(3, 0, 3, 2, INK); }), 14, 52);
  if (D.includes('lamps')) { const c = ['#ffe05c', '#ff7eb0', '#7fe0ff', '#9ae86a']; for (let i = 0; i < 12; i++) { const X = 5 + i * 4.3, Y = 20 + Math.sin(i * 1.25) * 9 + Math.abs(i - 5.5) * 1.4; x.fillStyle = INK; x.fillRect(Math.round(X) - 1, Math.round(Y) - 1, 4, 4); x.fillStyle = c[i % 4]; x.fillRect(Math.round(X), Math.round(Y), 2, 2); x.fillStyle = '#ffffff'; x.fillRect(Math.round(X), Math.round(Y), 1, 1); } }
  if (D.includes('spark')) [[8, 10], [50, 24], [30, 2], [16, 27], [45, 8]].forEach(([a, d]) => x.drawImage(FX.spark, a, d)); return o;
}
const bouqPr = b => 10 + b.f.reduce((a, f) => a + (f[4] ? 0 : FLO[f[0]].pr), 0) + (b.d || []).reduce((a, d) => a + BDEC[d][1], 0);
function regBouq(b) { const cv = trim(bouqCv(b)); FURN[b.id] = { n: b.n, c: 'small', pr: 0, w: cv.width - 2, h: cv.height - 2, cv, custom: 1, bouq: 1 }; for (const k in _furn) if (k.startsWith(b.id + '0')) delete _furn[k]; }

/* ---- стол флориста ---- */
/* ручка в углу рамки: потянуть по кругу повернёт, дальше или ближе изменит размер */
const HNDL = make(13, 13, g => { g.p(q => q.e(6.5, 6.5, 6, 6, '#ffd23f')); g.a(3, 3, ['.XXX.X.', 'X...XX.', 'X..XXX.', 'X......', 'X.....X', '.XXXXX.'], { X: INK }); });
class Florist {
  constructor() { this.b = { n: 'Мой букет', v: 'round', c: 'mint', m: 35, f: [], d: [] }; this.col = 'pink'; this.k = 'rose'; this.sh = 'florist'; this.undo = []; this.bump = 0; this.info(); }
  info() { hud(['Собираем букет', `${bouqPr(this.b)} монет`]); }
  snap() { this.undo.push(JSON.stringify(this.b)); if (this.undo.length > 30) this.undo.shift(); }
  back() { const u = this.undo.pop(); if (!u) return; this.b = JSON.parse(u); this.sel = null; this.info(); }
  add(k, x, y, col, like) {
    if (this.b.f.length >= BMAX) { toast(`Больше ${BMAX} веточек ваза не удержит`); return; } const o = FLO[k]; this.snap(); if (x === undefined) { const S = o.t === 'gr' ? GSLOT : o.t === 'mix' ? MSLOT : BSLOT, free = S.find(([a, d]) => !this.b.f.some(f => Math.hypot(f[2] - a, f[3] - d) < 4)) || [rnd(10, 48), rnd(8, 34)]; [x, y] = free; }
    const own = S.stems[k] > this.b.f.filter(f => f[0] === k && f[4]).length ? 1 : 0, f = [k, o.c ? col || this.col : '', Math.round(clamp(x, 6, BW - 6)), Math.round(clamp(y, 5, 42)), own, like ? { ...like } : { w: o.t === 'mix' ? 0 : 1, ...(o.t === 'mix' ? { r: Math.round((x - BNX) * .9) } : {}) }]; this.b.f.push(f); this.sel = f; this.k = k; this.fall = { f, t: 0 }; Snd.play('hop'); this.info();
  }
  paint(c) { this.col = c; if (this.sel && FLO[this.sel[0]].c) { this.snap(); this.sel[1] = c; Snd.play('rub'); } }
  del() { if (!this.sel) return; this.snap(); this.b.f = this.b.f.filter(f => f !== this.sel); this.sel = null; Snd.play('close'); this.info(); }
  /* настройка выбранной веточки или вазы */
  tune(k, v, quiet) { const f = this.sel; if (!f) return; if (!quiet) this.snap(); const o = { ...foOf(f) }; if (v === undefined || v === '') delete o[k]; else o[k] = v; f[5] = o; }
  twin() { const f = this.sel; if (f) this.add(f[0], clamp(f[2] + (f[2] > BNX ? -9 : 9), 6, BW - 6), f[3] + 3, f[1], foOf(f)); }
  random() {
    this.snap(); this.sel = null; const sh = a => a.sort(() => Math.random() - .5), C = sh(Object.keys(FCOL)).slice(0, 3), by = t => sh(Object.keys(FLO).filter(k => FLO[k].t === t)), fl = by('fl').slice(0, 3), mx = by('mix').slice(0, 2), n = ri(6, 9), b = this.b, gr = Math.random() < .45 ? C[1] : '', pt = Math.random() < .35 ? pick(Object.keys(FPAT)) : ''; b.f = [];
    const put = (k, [x, y], c, o) => b.f.push([k, FLO[k].c ? c : '', clamp(x + ri(-2, 2), 6, BW - 6), y + ri(-1, 2), 0, { w: 1, ...o }]); sh(GSLOT.slice()).slice(0, ri(2, 4)).forEach(s => put(pick(['fern', 'euc', 'gyp', 'leaf']), s, '', { r: Math.round((s[0] - BNX) * .9) })); BSLOT.slice(0, n).forEach((s, i) => put(fl[i % 3], s, C[i % 3], { s: [115, 100, 85][i % 3], r: ri(-3, 3) * 10, ...(gr && i % 3 === 0 ? { g: gr } : {}), ...(pt && i % 3 === 1 ? { p: pt } : {}) })); sh(MSLOT.slice()).slice(0, ri(4, 7)).forEach((s, i) => put(mx[i % 2], s, C[2 - i % 2], { w: 0, s: ri(7, 10) * 10, r: Math.round((s[0] - BNX) * .9) }));
    Object.assign(b, { v: pick(Object.keys(VAS)), c: pick(Object.keys(FCOL)), m: ri(0, 10) * 10, g: Math.random() < .3 ? pick(Object.keys(FCOL)) : undefined, p: Math.random() < .25 ? 'dot' : undefined, d: Math.random() < .6 ? [pick(Object.keys(BDEC))] : [] }); Snd.play('magic'); this.bump = 1; this.info();
  }
  xy(x, y) { return [(x - 38) / 2, (y - 6) / 2]; }
  box(f) { const F = FLO[f[0]], o = foOf(f), a = (o.r || 0) * Math.PI / 180, k = (o.s || 100) / 100, w = (Math.abs(Math.cos(a)) * F.w + Math.abs(Math.sin(a)) * F.h) * k * 2 + 6, h = (Math.abs(Math.sin(a)) * F.w + Math.abs(Math.cos(a)) * F.h) * k * 2 + 6, X = 39 + f[2] * 2, Y = 7 + f[3] * 2; return [Math.round(X - w / 2), Math.round(Y - h / 2), Math.round(w), Math.round(h), X, Y]; }
  grip() { const [x, y, w] = this.box(this.sel); return [clamp(x + w + 4, 8, W - 8), clamp(y - 3, 22, H - 8)]; }
  down(x, y) {
    if (this.sel && !this.fall) { const [hx, hy] = this.grip(); if (Math.hypot(x - hx, y - hy) < 10) { const [, , , , X, Y] = this.box(this.sel), o = foOf(this.sel); this.snap(); this.tw = { X, Y, a: Math.atan2(y - Y, x - X), d: Math.max(6, Math.hypot(x - X, y - Y)), r: o.r || 0, s: o.s || 100 }; Snd.play('tap'); return; } }
    const [a, d] = this.xy(x, y); let b = null, bd = 9; for (const f of this.b.f) { const q = Math.hypot(f[2] - a, f[3] - d); if (q <= bd) { bd = q; b = f; } } if (b) { this.snap(); this.sel = b; this.dr = [a - b[2], d - b[3]]; Snd.play('tap'); } else if (a > 2 && a < BW - 2 && d > 1 && d < 44) this.add(this.k, a, d); else { this.sel = null; if (d > 44 && a > 4 && a < BW - 4) { this.bump = 1; Snd.tone((this.b.m || 0) > 60 ? 300 : 1200, .12, 'sine', .1); } } renderSheet();
  }
  move(x, y) {
    const t = this.tw; if (t && this.sel) { let r = t.r + (Math.atan2(y - t.Y, x - t.X) - t.a) * 180 / Math.PI; r = Math.round(((r + 540) % 360 - 180) / 5) * 5; if (Math.abs(r) < 8) r = 0; this.tune('r', r || '', 1); const s = Math.round(clamp(t.s * Math.hypot(x - t.X, y - t.Y) / t.d, 50, 140) / 5) * 5; this.tune('s', s === 100 ? '' : s, 1); return; }
    if (!this.dr || !this.sel) return; const [a, d] = this.xy(x, y); this.sel[2] = Math.round(clamp(a - this.dr[0], 6, BW - 6)); this.sel[3] = Math.round(clamp(d - this.dr[1], 5, 42));
  }
  up() { if (this.tw) { this.tw = null; Snd.play('place'); return renderSheet(); } if (this.dr) { this.dr = null; Snd.play('place'); this.bump = .6; } }
  key(k) { const d = { left: [-1, 0], right: [1, 0], upk: [0, -1], downk: [0, 1] }[k]; if (d && this.sel) { this.sel[2] = clamp(this.sel[2] + d[0], 6, BW - 6); this.sel[3] = clamp(this.sel[3] + d[1], 5, 42); } }
  update(dt) { this.bump = Math.max(0, this.bump - dt * 3); if (this.fall && (this.fall.t += dt * 3.4) >= 1) { const f = this.fall.f; this.fall = null; this.bump = .6; Snd.play('place'); fx('leaf', 38 + f[2] * 2, 6 + f[3] * 2, 2, { vy: 8, g: 20, life: .8, sway: 10 }); } if (Math.random() < dt * .5) fx('petal', rnd(20, 170), 10, 1, { vy: 14, vx: 6, life: 4, sway: 16 }); }
  quit() { endGame('flora'); }
  finish() {
    const b = this.b, pr = bouqPr(b); if (b.f.length < 3) return toast('Для букета нужно хотя бы три веточки'); if (S.coins < pr) return toast(`Нужно ${pr} монет`); if (S.bouq.length >= 24) return toast('Дома уже 24 букета. Уберите какой-нибудь в «Букетах»'); coins(-pr); b.f.forEach(f => { if (f[4]) S.stems[f[0]]--; });
    let n = 1; while (S.bouq.some(q => q.id === 'b' + n)) n++; const o = { id: 'b' + n, n: b.n.trim().slice(0, 24) || 'Мой букет', v: b.v, c: b.c, ...tidyVase(b), f: b.f.map(saveF), d: b.d.slice() }; S.bouq.push(o); regBouq(o); const ok = autoPlace(o.id); ev('bouq'); ev('furn'); grow(12); stat('happy', 6); if (Math.random() < .5) giveSticker(); save(); flash = .5; Snd.play('win'); fx('petal', 96, 40, 18, { vx: 60, vy: 10, life: 2.4, sway: 14, w: 40 });
    modal(`<h2>Какая красота!</h2><div class="big"><img src="${src(FURN[o.id].cv)}" style="height:${FURN[o.id].cv.height * 2.4}px;max-height:180px" alt=""></div><p>«${esc(o.n)}» ${ok ? `уже ${INR[ok]}. Переставить можно в «Ремонте»` : 'ждёт на складе: дома нет места'}.</p>`, [['Домой, смотреть', () => { endGame('home'); goHome(ok || 'living'); P.y = 150; }, 'pink'], ['Собрать ещё', () => { game = new Florist(); game.id = 'florist'; renderSheet(true); }, 'mint']]);
  }
  pic() { const s = this.fall && this.fall.f, k = JSON.stringify(this.b) + (s ? this.b.f.indexOf(s) : ''); if (this.pk !== k) { this.pk = k; this.pc = bouqCv(this.b, s); } return this.pc; }
  draw(c) {
    c.drawImage(shopInterior('flora'), 0, 0); c.fillStyle = 'rgba(255,244,252,.62)'; c.fillRect(0, 0, W, 136); c.fillStyle = INK; c.fillRect(0, 134, W, 34); c.fillStyle = '#e8b888'; c.fillRect(0, 136, W, 32); c.fillStyle = '#f8d4a8'; c.fillRect(0, 136, W, 4); c.fillStyle = '#d49c68'; for (let x = 10; x < W; x += 38) c.fillRect(x, 146 + x % 3 * 4, 22, 1);
    shadow(c, 97, 150, 32); const s = this.pic(), j = Math.round(this.bump * 3); c.drawImage(s, 36 - j, 4 + j, (BW + 2) * 2 + j * 2, BH * 2 - j); if (this.fall) { const f = this.fall.f, h = flxSpr(f); c.drawImage(h, 38 + f[2] * 2 - h.width, 6 + f[3] * 2 - h.height - (1 - this.fall.t ** 2) * 80, h.width * 2, h.height * 2); }
    if (this.sel && !this.fall) { const [x, y, w, q] = this.box(this.sel); c.fillStyle = Math.floor(T * 4) % 2 ? '#ff4f86' : '#ffffff'; for (let i = 0; i < w; i += 4) { c.fillRect(x + i, y, 2, 1); c.fillRect(x + i, y + q, 2, 1); } for (let i = 0; i < q; i += 4) { c.fillRect(x, y + i, 1, 2); c.fillRect(x + w, y + i, 1, 2); } const [hx, hy] = this.grip(); c.drawImage(HNDL, Math.round(hx - 7), Math.round(hy - 7)); }
    c.save(); c.translate(172, 164); c.drawImage(petSprite(S.pet.sp, { e: this.fall ? 'star' : 'open', m: 'cat', a: this.dr || this.tw ? 'up' : 'hold', s: Math.floor(T * 2) % 2, k: -1 }, S.pet.wear, S.pet.dye), -PCX, -PBY); c.restore(); c.drawImage(CANW, 6, 138); drawParts(c);
  }
}
