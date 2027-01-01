'use strict';
/* ---------- вывески: свой пиксельный шрифт и таблички для города, супермаркета и магазинов ---------- */
const PFONT = (() => {
  const F = {}, add = (k, s) => { F[k] = s.split(' '); };
  add('А', '.XXX. X...X X...X XXXXX X...X X...X X...X'); add('Б', 'XXXXX X.... X.... XXXX. X...X X...X XXXX.'); add('В', 'XXXX. X...X X...X XXXX. X...X X...X XXXX.');
  add('Г', 'XXXXX X.... X.... X.... X.... X.... X....'); add('Д', '..XXX. .X..X. .X..X. .X..X. .X..X. XXXXXX X....X'); add('Е', 'XXXXX X.... X.... XXXX. X.... X.... XXXXX');
  add('Ж', 'X..X..X X..X..X .X.X.X. ..XXX.. .X.X.X. X..X..X X..X..X'); add('З', 'XXXX. ....X ....X .XXX. ....X ....X XXXX.'); add('И', 'X...X X...X X..XX X.X.X XX..X X...X X...X');
  add('Й', '.X.X. ..X.. X...X X..XX X.X.X XX..X X...X'); add('К', 'X...X X..X. X.X.. XX... X.X.. X..X. X...X'); add('Л', '..XXX .X..X .X..X .X..X .X..X .X..X X...X');
  add('М', 'X.....X XX...XX X.X.X.X X..X..X X.....X X.....X X.....X'); add('Н', 'X...X X...X X...X XXXXX X...X X...X X...X'); add('О', '.XXX. X...X X...X X...X X...X X...X .XXX.');
  add('П', 'XXXXX X...X X...X X...X X...X X...X X...X'); add('Р', 'XXXX. X...X X...X XXXX. X.... X.... X....'); add('С', '.XXX. X...X X.... X.... X.... X...X .XXX.');
  add('Т', 'XXXXX ..X.. ..X.. ..X.. ..X.. ..X.. ..X..'); add('У', 'X...X X...X X...X .XXXX ....X X...X .XXX.'); add('Ф', '...X... .XXXXX. X..X..X X..X..X .XXXXX. ...X... ...X...');
  add('Х', 'X...X X...X .X.X. ..X.. .X.X. X...X X...X'); add('Ц', 'X..X. X..X. X..X. X..X. X..X. XXXXX ....X'); add('Ч', 'X...X X...X X...X .XXXX ....X ....X ....X');
  add('Ш', 'X..X..X X..X..X X..X..X X..X..X X..X..X X..X..X XXXXXXX'); add('Щ', 'X..X..X. X..X..X. X..X..X. X..X..X. X..X..X. XXXXXXXX .......X'); add('Ы', 'X.....X X.....X X.....X XXXX..X X...X.X X...X.X XXXX..X');
  add('Ь', 'X.... X.... X.... XXXX. X...X X...X XXXX.'); add('Э', '.XXX. X...X ....X ..XXX ....X X...X .XXX.'); add('Ю', 'X..XXX. X.X...X X.X...X XXX...X X.X...X X.X...X X..XXX.');
  add('Я', '.XXXX X...X X...X .XXXX ..X.X .X..X X...X'); add('-', '... ... ... XXX ... ... ...'); add('!', 'X X X X X . X'); add(' ', '.. .. .. .. .. .. ..');
  return F;
})();
/* узкие буквы 14 точек в высоту: по горизонтали жирнее на точку, по вертикали вдвое */
const ptW = s => [...s].reduce((a, c) => a + PFONT[c][0].length + 2, -1);
function ptxt(g, s, x, y, col, sy = 2) { [...s].forEach((ch, n) => { const f = PFONT[ch], c = Array.isArray(col) ? col[n % col.length] : col; f.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'X') g.r(x + i, y + j * sy, sy > 1 ? 2 : 1, sy, c); }); x += f[0].length + (sy > 1 ? 2 : 1); }); }
const ptxtP = (g, s, x, y, col) => g.p(q => { ptxt(q, s, x, y, col); }, { sh: .12, lt: .2 });

/* лампочки по рамке: через одну горят */
const bulbs = (g, x, y, w, h, f, on = '#fff3a0', off = '#e89a4a') => { const P = []; for (let i = 3; i < w - 3; i += 6) P.push([x + i, y], [x + i, y + h - 2]); for (let j = 7; j < h - 6; j += 6) P.push([x, y + j], [x + w - 2, y + j]); P.forEach(([a, b]) => { const c = ((a >> 1) / 3 + (b >> 1) / 3 | 0) % 2 === f ? on : off; g.r(a, b, 2, 2, c); }); };
const heart = (g, x, y, c) => g.a(x, y, ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'], { X: c });
const glint = (g, x, y, c = '#ffffff') => { g.r(x, y - 2, 1, 5, c); g.r(x - 2, y, 5, 1, c); };
/* каждая вывеска в поле 120×44, стоит на нижнем крае */
const SGN = {
  market(g, f) {
    g.p(q => { for (let i = 0; i < 9; i++) q.e(12 + i * 12, 17, 7, 6, i % 2 ? '#ffffff' : '#ff6f86'); q.rr(4, 16, 112, 28, '#ff6f86', 4); }); g.p(q => q.rr(9, 20, 102, 20, '#fff8e4', 3), { sh: .08 }); bulbs(g, 5, 17, 110, 26, f);
    ptxtP(g, 'ВКУСНЯШКА', 35, 23, ['#ff4f6d', '#ff8a3a', '#f0b020', '#5cba4a']); g.p(q => q.poly([[14, 20], [27, 18], [18, 42], [14, 42]], '#ff9a3d'), { sh: .2 }); g.r(17, 25, 4, 1, '#e06a20').r(16, 31, 4, 1, '#e06a20'); g.p(q => { q.poly([[20, 19], [12, 7], [18, 9]], '#5cba4a'); q.poly([[21, 19], [21, 3], [25, 8]], '#7fd06a'); q.poly([[22, 19], [33, 8], [31, 14]], '#5cba4a'); });
  },
  furn(g) {
    [22, 96].forEach(x => g.l(x, 0, x, 16, '#8a5a3a', 2)); g.p(q => { q.rr(10, 16, 100, 14, '#c98a52', 2); q.rr(10, 29, 100, 14, '#d99a60', 2); }); [[16, 20], [70, 37], [92, 21], [30, 39]].forEach(([x, y]) => g.r(x, y, 11, 1, '#a86a3a')); [[13, 19], [105, 19], [13, 39], [105, 39]].forEach(([x, y]) => g.r(x, y, 2, 2, '#ffe9a0'));
    ptxtP(g, 'УГОЛОК', 53, 22, '#fff4dc'); g.p(q => q.rr(22, 20, 24, 12, '#4a9ad8', 3)); g.p(q => { q.rr(18, 26, 8, 12, '#4a9ad8', 2); q.rr(42, 26, 8, 12, '#4a9ad8', 2); q.r(25, 30, 18, 8, '#6fb8f0'); }); g.r(33, 30, 1, 7, '#3a7ab8'); g.p(q => q.rr(28, 25, 7, 6, '#ffd23f', 1));
  },
  boutique(g, f) {
    g.p(q => { q.poly([[2, 24], [18, 22], [18, 42], [2, 42], [8, 33]], '#e06aa8'); q.poly([[118, 24], [102, 22], [102, 42], [118, 42], [112, 33]], '#e06aa8'); }); g.p(q => q.rr(12, 17, 96, 24, '#ffd6ea', 7)); g.p(q => q.rr(16, 20, 88, 18, '#fff6fb', 5), { sh: .06, o: '#ff8fc4' }); ptxtP(g, 'БАНТИК', 40, 22, '#ff5c9c');
    [22, 92].forEach((x, i) => heart(g, x, 26, i === f ? '#ff8fc4' : '#cdb4f4')); g.p(q => { q.poly([[60, 12], [40, 2], [40, 22]], '#ff5c93'); q.poly([[60, 12], [80, 2], [80, 22]], '#ff5c93'); }); g.poly([[56, 12], [44, 7], [44, 17]], '#ff8fb8').poly([[64, 12], [76, 7], [76, 17]], '#ff8fb8'); g.p(q => q.rr(55, 7, 10, 11, '#ff8fb8', 3)); g.r(58, 9, 3, 2, '#ffffff');
  },
  salon(g, f) {
    g.p(q => q.rr(12, 14, 98, 29, '#b18cff', 12)); g.p(q => q.rr(18, 19, 86, 19, '#fff0fa', 8), { sh: .06 }); bulbs(g, 24, 15, 74, 27, f, '#ffffff', '#8a5ce0'); ptxtP(g, 'БЛЕСК', 48, 21, ['#ff5ca8', '#c06af0', '#5a9af0', '#c06af0']);
    g.p(q => q.rr(22, 24, 13, 19, '#6a4fb0', 2)); g.p(q => q.r(24, 17, 9, 8, '#ffd23f')); g.p(q => q.poly([[25, 17], [25, 7], [32, 2], [32, 17]], '#f0285e')); g.r(27, 8, 1, 8, '#ff8fb0'); f ? (glint(g, 92, 12, '#fff3a0'), glint(g, 40, 9)) : (glint(g, 99, 9), glint(g, 45, 12, '#fff3a0'));
  },
  arcade(g, f) {
    const a = f ? '#ff5c93' : '#5ce8ff', b = f ? '#5ce8ff' : '#ff5c93'; g.p(q => q.rr(6, 15, 108, 29, '#2a2158', 4)); g.p(q => q.rr(9, 18, 102, 23, '#1c1548', 3), { sh: 0, o: a }); for (let i = 0; i < 8; i++) g.r(14 + i * 13, 19, 4, 1, b).r(14 + i * 13, 39, 4, 1, b); ptxtP(g, 'ПИКСЕЛЬ', 53, 23, ['#ff6fa8', '#ffd23f', '#7fe04e', '#5ce8ff']);
    g.p(q => { q.rr(15, 25, 32, 14, '#6f5ad0', 5); q.e(19, 36, 5, 5, '#6f5ad0'); q.e(43, 36, 5, 5, '#6f5ad0'); }); g.r(19, 31, 7, 2, '#fff').r(21, 28, 2, 8, '#fff').r(37, 29, 3, 3, '#ff5c93').r(41, 32, 3, 3, '#7fe04e'); [[24, '#ff5c93'], [60, '#7fe04e'], [96, '#ffd23f']].forEach(([x, c], i) => g.p(q => q.a(x - 7, 3 + (i + f) % 2 * 2, ['...XXXXXX...', '.XXXXXXXXXX.', 'XX..XXXX..XX', 'XXXXXXXXXXXX', '..XX....XX..', 'XX........XX'], { X: c }), { sh: 0 }));
  },
  work(g) {
    [20, 98].forEach(x => { for (let y = 0; y < 18; y += 5) g.p(q => q.rr(x, y, 4, 6, '#b8bcd8', 1), { sh: 0 }); }); g.p(q => q.rr(4, 16, 112, 28, '#59b88a', 3)); g.p(q => q.rr(8, 20, 104, 20, '#e8c08a', 2), { sh: .1 }); g.r(12, 23, 22, 1, '#d0a068').r(60, 37, 40, 1, '#d0a068'); [[5, 17], [113, 17], [5, 41], [113, 41]].forEach(([x, y]) => g.r(x, y, 2, 2, '#ffe05c'));
    ptxtP(g, 'МАСТЕРСКАЯ', 36, 23, '#ff8a4a'); g.l(14, 40, 26, 22, '#a86a3a', 3); g.p(q => q.poly([[15, 14], [31, 21], [28, 28], [12, 21]], '#9aa0c4'));
  },
  flora(g, f) {
    g.p(q => q.rr(8, 15, 104, 28, '#8ed89a', 8)); g.p(q => q.rr(13, 19, 94, 20, '#fffaf0', 6), { sh: .06 }); ptxtP(g, 'ЛЕПЕСТОК', 41, 22, ['#ff6fa8', '#ff8f5c', '#b07cf0']); const bl = (x, y, r, c) => { g.p(q => petals(q, x, y, 6, r * .62, r * .46, c, f * .4)); g.e(x, y, r * .36, r * .36, '#ffd23f'); };
    bl(24, 26, 13, '#ff8fc0'); bl(104, 17, 8, '#ffffff'); bl(94, 13, 6, '#b18cff'); bl(38, 14, 6, '#ffc09a'); [[14, 40], [70, 15], [110, 32]].forEach(([x, y]) => g.p(q => q.poly([[x, y], [x + 8, y - 6], [x + 12, y - 1], [x + 5, y + 3]], '#5cba6a')));
  },
  yard(g, f) {
    g.p(q => q.rr(8, 16, 104, 27, '#8a5a3a', 4)); g.p(q => q.rr(12, 20, 96, 19, '#f4e0b4', 3), { sh: .08 }); ptxtP(g, 'ЛОПУХ', 46, 22, ['#4fae5a', '#8ac83a', '#4fae5a', '#f0a030', '#4fae5a']);
    g.p(q => { q.poly([[24, 2], [40, 14], [36, 32], [24, 40], [13, 32], [8, 14]], '#5cba5a'); }); g.l(24, 8, 24, 42, '#c4f0a8', 2).l(24, 24, 14, 16, '#c4f0a8').l(25, 24, 35, 16, '#c4f0a8').l(24, 32, 16, 27, '#c4f0a8').l(25, 32, 33, 27, '#c4f0a8');
    g.p(q => { q.e(100, 12 - f, 5, 4, '#f2414e'); }); g.r(100, 8 - f, 1, 8, INK).r(97, 11 - f, 2, 2, INK).r(102, 11 - f, 2, 2, INK); g.p(q => q.e(94, 12 - f, 2.4, 2.4, INK));
  },
  zoo(g, f) {
    g.p(q => q.rr(8, 16, 104, 27, '#5cc0b0', 5)); g.p(q => q.rr(13, 20, 94, 19, '#fff6e0', 4), { sh: .06 }); ptxtP(g, 'ХВОСТИК', 44, 22, ['#ff8a4a', '#3fa898', '#f0609a']); g.p(q => { q.e(25, 29, 11, 9, '#b8bcd8'); q.e(15, 17, 6, 6, '#b8bcd8'); q.e(35, 17, 6, 6, '#b8bcd8'); }); g.e(15, 17, 3.4, 3.4, '#ffb8d0'); g.e(35, 17, 3.4, 3.4, '#ffb8d0'); g.r(20, 27, 3, 4, INK).r(28, 27, 3, 4, INK).r(20, 27, 1, 2, '#fff').r(28, 27, 1, 2, '#fff').r(24, 32, 3, 2, '#ff6f9c');
    g.p(q => { q.e(98, 11 - f, 7, 7, '#ffe05c'); q.poly([[104, 9 - f], [110, 11 - f], [104, 14 - f]], '#ff9a3d'); }); g.r(99, 8 - f, 2, 3, INK); g.l(96, 17, 96, 19, '#ff9a3d').l(100, 17, 100, 19, '#ff9a3d');
  },
  home(g, f) { small(g, 'МОЙ ДОМ', '#ff8fb4', '#fff8ec', '#e84f86', q => heart(q, 0, 4, f ? '#ff5c93' : '#ff7eb0')); },
  gosha(g) { small(g, 'ГОША', '#6cc46a', '#f4ffe4', '#3f9a4a', q => { q.poly([[0, 12], [1, 4], [8, 1], [7, 9]], '#5cba4a'); q.l(0, 13, 6, 4, '#3a8a3a'); }); },
  luna(g) { small(g, 'ЛУНА', '#7a68e0', '#f0ecff', '#6a50d0', q => { q.a(0, 1, ['..XXX..', '.XXX...', 'XXX....', 'XXX....', 'XXX....', 'XXXX..X', '.XXXXX.', '..XXX..'], { X: '#ffc52e' }); }); }
};
function small(g, t, c, bg, col, ic) { const w = ptW(t) + 22, x = 60 - Math.round(w / 2); g.p(q => q.rr(x, 24, w, 20, c, 4)); g.p(q => q.rr(x + 2, 26, w - 4, 16, bg, 3), { sh: 0, o: 0 }); const q = new G(9, 14); ic(q); q.d.forEach((v, i) => { if (v) g.s(x + 5 + i % 9, 27 + Math.floor(i / 9), v); }); ptxt(g, t, x + 17, 27, col); }
const _sgn = {}, signCv = (k, f = 0) => _sgn[k + f] || (_sgn[k + f] = make(120, 44, g => SGN[k](g, f)));

/* таблички на столбиках */
const _wood = {};
const woodSign = (t, o = {}) => _wood[t] || (_wood[t] = (() => {
  const w = ptW(t) + (o.ic ? 30 : 14); return make(w, 36, g => {
    (w > 60 ? [8, w - 12] : [w / 2 - 2]).forEach(x => g.p(q => q.r(x, 14, 4, 22, '#a06a48'))); g.p(q => { if (o.arrow) q.poly([[0, 4], [w - 8, 4], [w, 14], [w - 8, 24], [0, 24]], o.c || '#e0b078'); else q.rr(0, 4, w, 21, o.c || '#e0b078', 3); }); g.r(4, 7, w - 14, 1, lt(o.c || '#e0b078', .4)); g.r(6, 22, w - 16, 1, dk(o.c || '#e0b078', .2));
    ptxtP(g, t, o.ic ? 23 : 7, 7, o.col || '#fff8ec'); if (o.ic) o.ic(g);
  });
})());
const icFish = g => { g.p(q => { q.e(11, 14, 6, 4, '#6cc4ff'); q.poly([[15, 14], [21, 9], [21, 19]], '#6cc4ff'); }); g.r(8, 13, 1, 2, INK); };
const icStar = g => g.p(q => q.poly([[11, 6], [13, 12], [19, 12], [14, 16], [16, 22], [11, 18], [6, 22], [8, 16], [3, 12], [9, 12]], '#ffb03a'));
/* знак «высокая трава» */
const GRASSIGN = make(34, 42, g => { g.p(q => q.r(15, 28, 4, 14, '#a06a48')); g.p(q => q.poly([[17, 0], [34, 16], [17, 33], [0, 16]], '#ffd23f')); g.poly([[17, 5], [28, 16], [17, 28], [6, 16]], '#fff0a0'); [[11, 13], [16, 9], [21, 13]].forEach(([x, y]) => g.poly([[x - 1, 22], [x + 1, y], [x + 3, 22]], '#3f9a4a')); });
/* портал с аркой-вывеской */
const _pgate = {}, portalGate = f => _pgate[f] || (_pgate[f] = (() => { const s = portalSprite(f), o = newCanvas(104, 98), x = o.getContext('2d'); x.drawImage(s, 23, 98 - s.height); x.drawImage(GATE, 0, 0); return o; })());
const GATE = make(102, 26, g => { g.p(q => { q.poly([[0, 8], [14, 6], [14, 25], [0, 25], [5, 16]], '#7a4ad8'); q.poly([[102, 8], [88, 6], [88, 25], [102, 25], [97, 16]], '#7a4ad8'); }); g.p(q => q.rr(8, 2, 86, 21, '#5a2fb0', 4)); g.r(12, 4, 78, 1, '#b18cff').r(12, 21, 78, 1, '#ff8fd0'); ptxtP(g, 'ПИКСИ-КВЕСТ', 13, 6, ['#ffd23f', '#ff8fd0', '#8fd8ff']); });

/* вывеска отдела: доска в цвет отдела и товар-эмблема */
const _dsg = {};
const deptSign = k => _dsg[k] || (_dsg[k] = (() => {
  const d = DEPT[k], t = (d ? d.s : 'Касса').toUpperCase(), c = d ? d.c[0] : '#ff6f86', tw = ptW(t), w = tw + 33, cv = make(w, 21, g => { g.p(q => q.rr(0, 0, w, 21, dk(c, .3), 4)); g.p(q => q.rr(3, 2, w - 6, 16, c, 3), { sh: .1, o: 0 }); g.r(6, 3, w - 12, 1, lt(c, .6)); ptxtP(g, t, 26, 4, k === 'magic' ? '#ffe05c' : '#ffffff'); }), x = cv.getContext('2d');
  x.fillStyle = INK; pix(x, 12, 11, 10); x.fillStyle = '#fffaf0'; pix(x, 12, 11, 9); x.drawImage(d ? goodSprite(d.ic) : FX.coin, d ? 3 : 7, d ? 1 : 6, d ? 18 : 11, d ? 18 : 11); return cv;
})());

/* ---------- логотип: зефирное ушастое облачко и разноцветные буквы ---------- */
const LOGOC = ['#ff6fa8', '#ff9a4a', '#ffc52e', '#6cc95a', '#4ab4f0', '#8a7cf0', '#e07ae0'];
const logoFace = (() => { const s = petSprite('zefirka', { e: 'happy', m: 'open' }, { hat: 'bow' }), t = trim(s), o = newCanvas(t.width, Math.min(t.height, 34)); o.getContext('2d').drawImage(t, 0, 0); return trim(o); })();
const logoWord = () => make(ptW('ПИКСИКИ') * 2 + 14, 40, g => { const q = new G(ptW('ПИКСИКИ') + 2, 18); let x = 0; [...'ПИКСИКИ'].forEach((c, i) => { ptxt(q, c, x, i % 2 * 2, LOGOC[i]); x += PFONT[c][0].length + 2; }); g.p(z => { q.d.forEach((v, i) => { if (v) z.r(5 + i % q.w * 2, 5 + Math.floor(i / q.w) * 2, 2, 2, v); }); }, { sh: .2, lt: .55 }); const d = g.d.slice(); for (let k = 0; k < 2; k++) g.outline(k ? '#3f6cc4' : '#ffffff'); });
let _lgb; const logoBig = () => _lgb || (_lgb = (() => { const w = logoWord(), f = logoFace, o = newCanvas(Math.max(w.width, f.width) + 2, w.height + f.height - 3), b = o.getContext('2d'); b.drawImage(f, Math.round((o.width - f.width) / 2), 0); b.drawImage(w, Math.round((o.width - w.width) / 2), f.height - 5); return o; })());
/* маленькая надпись для шапки */
const logoRow = () => make(ptW('ПИКСИКИ') + 2, 16, g => { let x = 1; [...'ПИКСИКИ'].forEach((c, i) => { ptxt(g, c, x, 1, LOGOC[i]); x += PFONT[c][0].length + 2; }); g.outline(); });
function logos() {
  const f = logoFace, V = { big: logoBig(), row: logoRow(), face: f }; document.querySelectorAll('.lg').forEach(e => { e.src = src(V[e.dataset.lg]); });
  const z = Math.max(f.width, f.height), ic = newCanvas(64, 64), c = ic.getContext('2d'), k = 62 / z; c.imageSmoothingEnabled = false; c.drawImage(f, (64 - f.width * k) / 2, (64 - f.height * k) / 2, f.width * k, f.height * k); const l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/png'; l.href = src(ic); document.head.append(l);
}
/* большой логотип показываем, только если слева от игры хватает места */
function logoFit() { const w = Math.min(230, Math.floor($('#dev').getBoundingClientRect().left) - 30); document.body.classList.toggle('lgw', w >= 104); $('#logo').style.width = Math.max(0, w) + 'px'; }
