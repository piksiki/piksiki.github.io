'use strict';
/* ---------- маленькие соседи: рамки, птички, мышки и экран наблюдения ---------- */
const GLX = 16, GLY = 30;
const FRM = {
  oak: { n: 'Дубовая', c: '#d08a50', m: 'dot', mc: '#8a5230', pr: 0 }, milk: { n: 'Молочная', c: '#fff6ea', m: 'dot', mc: '#ff9ec7', pr: 0 }, rose: { n: 'Сердечки', c: '#ff9ec7', m: 'heart', mc: '#ff4f86', pr: 20 }, mint: { n: 'Листики', c: '#9ae4c4', m: 'leaf', mc: '#3f9a5a', pr: 20 },
  night: { n: 'Ночная', c: '#5a50b0', m: 'star', mc: '#ffe05c', pr: 30 }, gold: { n: 'Золотая', c: '#ffcb3c', m: 'gem', mc: '#ff5c93', pr: 60 }, sea: { n: 'Морская', c: '#7cc8f4', m: 'shell', mc: '#fff4e4', pr: 30 }, candy: { n: 'Карамельная', c: '#ffffff', m: 'cane', mc: '#ff5c7a', pr: 40 }
};
const FMOT = { heart: ['.X.X.', 'XXXXX', 'XXXXX', '.XXX.', '..X..'], leaf: ['...XX', '.XXXX', 'XXXXX', 'XXXX.', 'XX...'], star: ['..X..', '.XXX.', 'XXXXX', '.XXX.', '..X..'], gem: ['.XXX.', 'XXXXX', 'XXXXX', '.XXX.', '..X..'], shell: ['.XXX.', 'XXXXX', 'X.X.X', 'XXXXX', '.XXX.'], dot: ['.XX.', 'XXXX', 'XXXX', '.XX.'] };
const _mot = {}, motif = k => _mot[k] || (_mot[k] = (() => { const F = FRM[k], r = FMOT[F.m] || FMOT.dot, q = new G(7, 7, 1, 1); q.a(0, 0, r, { X: F.mc }); q.outline(dk(F.mc, .5)); return q.cv(); })());
/* рамка в виде четырёх планок, внутри пусто */
function frameBox(c, x, y, w, h, t, k) {
  const F = FRM[k], bars = [[x, y, w, t], [x, y + h - t, w, t], [x, y, t, h], [x + w - t, y, t, h]]; c.fillStyle = INK; bars.forEach(([a, b, e, f]) => c.fillRect(a - 1, b - 1, e + 2, f + 2)); c.fillStyle = F.c; bars.forEach(([a, b, e, f]) => c.fillRect(a, b, e, f));
  if (F.m === 'cane') { c.fillStyle = F.mc; const s = Math.max(3, t); for (let i = 0; i < w; i += s * 2) { c.fillRect(x + i, y, s, t); c.fillRect(x + i, y + h - t, s, t); } for (let i = t; i < h - t; i += s * 2) { c.fillRect(x, y + i, t, s); c.fillRect(x + w - t, y + i, t, s); } }
  const u = t > 8 ? 2 : 1; c.fillStyle = lt(F.c, .6); c.fillRect(x, y, w, u); c.fillRect(x, y, u, h); c.fillRect(x + t - u, y + h - t, w - t * 2 + u, u); c.fillStyle = dk(F.c, .26); c.fillRect(x, y + h - u, w, u); c.fillRect(x + w - u, y, u, h); c.fillRect(x + t - u, y + t - u, w - t * 2 + u * 2, u);
  if (t > 8 && F.m !== 'cane') { const m = motif(k), P = (a, b) => c.drawImage(m, Math.round(a - 3.5), Math.round(b - 3.5)); const nx = Math.round(w / 30), ny = Math.round(h / 30); for (let i = 0; i <= nx; i++) { P(x + t / 2 + (w - t) * i / nx, y + t / 2); P(x + t / 2 + (w - t) * i / nx, y + h - t / 2); } for (let i = 1; i < ny; i++) { P(x + t / 2, y + t / 2 + (h - t) * i / ny); P(x + w - t / 2, y + t / 2 + (h - t) * i / ny); } } else if (t > 2 && F.m !== 'cane') { c.fillStyle = F.mc; [[x + 1, y + 1], [x + w - 3, y + 1], [x + 1, y + h - 3], [x + w - 3, y + h - 3], [x + w / 2 - 1, y + 1]].forEach(([a, b]) => c.fillRect(Math.round(a), b, 2, 2)); }
}
const frameSw = k => { const s = _mot['s' + k]; if (s) return s; const o = newCanvas(44, 38), c = o.getContext('2d'); c.fillStyle = '#d8f2ff'; c.fillRect(6, 6, 32, 26); frameBox(c, 1, 1, 42, 36, 9, k); return _mot['s' + k] = o; };

/* ---- угощения ---- */
const _sn = {}, snk = (n, k, w, h, d) => ({ n, cv: () => _sn[k] || (_sn[k] = make(w, h, d)) });
const SNACK = {
  ant: {
    sugar: snk('Сахарок', 'sugar', 16, 15, g => { g.p(q => q.rr(0, 2, 16, 13, '#ffffff', 1), { sh: .14 }); [[3, 5], [9, 4], [6, 9], [12, 10]].forEach(([x, y]) => g.r(x, y, 2, 2, '#dce8fa')); }), leaf: snk('Листик', 'aleaf', 22, 13, g => { g.p(q => q.poly([[0, 9], [8, 0], [22, 3], [14, 13]], '#7fd06a')); g.l(3, 8, 18, 5, '#4a9a48'); }),
    berry: snk('Ягодка', 'aberry', 16, 16, g => { g.p(q => q.e(8, 9, 7.5, 7, '#ff5c7a')); g.r(4, 6, 3, 3, '#ffc4d0'); g.p(q => q.poly([[8, 4], [3, 0], [13, 0]], '#5cba5a')); }), cookie: snk('Печенька', 'acook', 18, 16, g => { g.p(q => q.e(9, 8, 9, 8, '#e8b068')); [[5, 5], [11, 4], [8, 9], [13, 10], [4, 10]].forEach(([x, y]) => g.r(x, y, 2, 2, '#7a4a2a')); })
  },
  bird: {
    seed: snk('Семечки', 'seed', 18, 13, g => { [[3, 8], [9, 9], [14, 8], [6, 4], [11, 4]].forEach(([x, y]) => g.p(q => { q.e(x, y, 2.4, 3.6, '#5a5470'); q.r(x, y - 2, 1, 4, '#fff'); })); }), millet: snk('Колосок', 'millet', 20, 16, g => { g.l(1, 15, 12, 5, '#c8a040', 1); g.p(q => { for (let i = 0; i < 7; i++) q.e(7 + i * 1.8, 9 - i * 1.1, 2.4, 2.4, '#ffd060'); }); }),
    apple: snk('Яблочко', 'bapple', 16, 16, g => { g.p(q => { q.e(5.5, 9, 5.5, 6.5, '#ff6f6f'); q.e(10.5, 9, 5.5, 6.5, '#ff6f6f'); }); g.r(7, 0, 2, 4, '#8a5230'); g.r(3, 6, 2, 3, '#ffc4c4'); }), berry: snk('Рябинка', 'rowan', 18, 16, g => { g.l(9, 0, 9, 5, '#8a5230'); [[4, 8], [9, 7], [14, 8], [6, 12], [11, 12]].forEach(([x, y]) => g.p(q => q.e(x, y, 3, 3, '#ff7a3a'))); })
  },
  mouse: {
    cheese: snk('Сыр', 'mcheese', 20, 15, g => { g.p(q => q.poly([[0, 8], [18, 0], [20, 8], [20, 15], [0, 15]], '#ffd23f')); [[5, 11], [12, 9], [15, 12]].forEach(([x, y]) => g.e(x, y, 1.8, 1.8, '#e0a020')); }), nut: snk('Орешек', 'mnut', 15, 16, g => { g.p(q => q.e(7.5, 9, 6.5, 7, '#d08a4a')); g.p(q => q.rr(0, 2, 15, 6, '#8a5a3a', 2)); g.r(7, 0, 2, 3, '#6a4030'); }),
    cracker: snk('Крекер', 'mcrack', 17, 15, g => { g.p(q => q.rr(0, 0, 17, 15, '#f4cc88', 1)); [[4, 4], [11, 4], [4, 10], [11, 10], [8, 7]].forEach(([x, y]) => g.r(x, y, 2, 2, '#c08a48')); }), carrot: snk('Морковка', 'mcar', 22, 12, g => { g.p(q => q.poly([[6, 1], [22, 7], [6, 11]], '#ff9a3d')); g.p(q => { q.poly([[7, 6], [0, 1], [3, 6], [0, 11]], '#5cba5a'); }); })
  }
};

/* ---- птички 32×30 и мышки 34×26, смотрят вправо ---- */
const BKIND = {
  volna: { n: 'Волнистые', d: 'Болтают без умолку', pr: 180, pal: [['#7fd8f4', '#fff4b0', '#4a90e0'], ['#a8e46a', '#fff08a', '#3f9a4a'], ['#cdb0ff', '#fff4fb', '#7a5ce0']] }, kanar: { n: 'Канарейки', d: 'Поют целыми днями', pr: 190, pal: [['#ffe05c', '#ffe05c', '#f0a030'], ['#ffc48a', '#ffd4a4', '#f08a4a'], ['#fff6d0', '#fff6d0', '#ffcf5c']] },
  popug: { n: 'С хохолком', d: 'Важные и любопытные', pr: 230, pal: [['#e4e6f4', '#fff08a', '#9aa0c0'], ['#ffc4dc', '#ffe4ee', '#ff7eb0'], ['#ffffff', '#ffe05c', '#c4cce4']] }, sneg: { n: 'Снегири', d: 'Любят холод и объятия', pr: 170, pal: [['#ff7a6a', '#4b4470', '#7a80a8'], ['#ff8f9a', '#4b4470', '#8a90b8']] }, vorob: { n: 'Воробьи', d: 'Спорят из-за крошек, потом мирятся', pr: 120, pal: [['#e8d0b0', '#a86a44', '#8a5230'], ['#f0dcc0', '#c08050', '#a0643c']] }
};
const MKIND = {
  snow: { n: 'Снежные', d: 'Белые, как зефир', pr: 150, pal: [['#ffffff', '#ffc4d8'], ['#f0f2ff', '#ffb8d0']] }, grey: { n: 'Домовые', d: 'Знают, где лежит сыр', pr: 130, pal: [['#b8bcd8', '#ffc4d8'], ['#9a9ec4', '#ffb0c8']] }, caram: { n: 'Карамельные', d: 'Спят больше всех', pr: 170, pal: [['#f0b070', '#ffd8c0'], ['#ffcf94', '#ffc4b0']] },
  spot: { n: 'Пятнистые', d: 'Два пятна и сто идей', pr: 180, pal: [['#fff8ec', '#ffc4d8', '#c98a62'], ['#fff8ec', '#ffc4d8', '#7a78a0']] }, mint: { n: 'Мятные', d: 'Пахнут жвачкой', pr: 210, pal: [['#b4f0dc', '#ff9ec7'], ['#cdb8ff', '#ff9ec7']] }
};
const KINDS = { ant: AKIND, bird: BKIND, mouse: MKIND };
const BNAME = ['Кеша', 'Чик', 'Пуговка', 'Рио', 'Феня', 'Лимон', 'Тучка', 'Пёрышко', 'Гоша', 'Фьють', 'Нота', 'Кнопа', 'Рыжик', 'Клюква', 'Зефир', 'Тиша'], MNAME = ['Пик', 'Сырник', 'Шуша', 'Норка', 'Пухля', 'Крекер', 'Мышель', 'Соня', 'Чеддер', 'Кроха', 'Бублик', 'Фундук', 'Лапша', 'Тоффи', 'Пипа', 'Шнурок'];
const TRAIT = ['Главный хулиган', 'Всего боится, но лезет', 'Душа компании', 'Мечтает о море', 'Любит поспать', 'Считает себя крупным зверем', 'Собирает блестящее', 'Поёт мимо нот', 'Знает все сплетни', 'Обнимает без спроса'];
const crit = (l, i) => { const R = zrng(l.seed + i * 131), K = KINDS[l.t][l.k], N = l.t === 'bird' ? BNAME : MNAME; return { i, n: N[(l.seed + i * 5) % N.length], pal: K.pal[(l.seed + i) % K.pal.length], bow: R() < .3 ? pick(['#ff5c93']) : 0, tr: TRAIT[(l.seed + i * 3) % TRAIT.length], tone: 2 ** (R() * .5) }; };
const _bs = {};
function birdSpr(k, b, p = 'stand', f = 0) {
  const key = k + b.pal + p + f + b.bow; if (_bs[key]) return _bs[key]; const [c, h, a] = b.pal;
  return _bs[key] = make(34, 32, g => {
    const dn = p === 'eat' ? 6 : 0, sl = p === 'sleep', y = p === 'fly' ? -2 : 0; g.p(q => { q.poly([[8, 19 + y], [0, 25 + y], [1, 29 + y], [12, 25 + y]], a); }); if (p !== 'fly' && !sl) g.r(14, 27, 2, 4, '#f08a3a').r(19, 27, 2, 4, '#f08a3a').r(14, 30, 4, 1, '#f08a3a').r(19, 30, 4, 1, '#f08a3a');
    if (p === 'fly' && f) g.p(q => q.poly([[12, 14], [4, 0], [18, 10]], a));
    g.p(q => { q.e(16, 19 + y, 10, 9 + (sl ? .8 : 0), c); q.on(z => z.e(20, 22 + y, 6, 5.6, k === 'sneg' ? c : lt(c, .5))); });
    g.p(q => { q.e(20, 10 + dn + y, 8.6, 8, h); q.on(z => { if (k === 'volna') { for (let i = 0; i < 4; i++) z.r(12 + i % 2, 4 + i * 3 + dn + y, 5, 1, a); z.r(21, 14 + dn + y, 3, 2, '#4a6af0'); } if (k === 'vorob') { z.r(10, 14 + dn + y, 20, 6, '#fff0dc'); z.r(18, 16 + dn + y, 6, 3, '#4b3a40'); } if (k === 'sneg') z.r(8, 15 + dn + y, 22, 5, c); }); });
    if (k === 'popug') { g.p(q => { q.poly([[17, 4 + dn + y], [8, -2 + dn + y + f], [20, 1 + dn + y]], '#ffd23f'); q.poly([[20, 4 + dn + y], [15, -5 + dn + y + f], [24, 1 + dn + y]], '#ffd23f'); }); g.e(22, 13 + dn + y, 2.6, 2.4, '#ff8a4a'); }
    const bk = k === 'vorob' || k === 'sneg' ? '#5a5470' : '#ff9a3d'; if (p === 'sing' && f) g.p(q => { q.poly([[27, 8 + y], [34, 7 + y], [27, 11 + y]], bk); q.poly([[27, 12 + y], [32, 15 + y], [26, 14 + y]], bk); }); else g.p(q => q.poly([[27, 9 + dn + y], [33, 12 + dn + y], [27, 15 + dn + y]], bk));
    if (sl || p === 'happy') { g.r(21, 10 + dn + y, 4, 1, INK); if (p === 'happy') g.r(20, 11 + y, 1, 1, INK).r(25, 11 + y, 1, 1, INK); } else { g.r(21, 7 + dn + y, 4, 5, INK); g.r(22, 7 + dn + y, 2, 2, '#fff'); } g.r(18, 14 + dn + y, 3, 2, '#ff8fb8');
    if (p === 'fly' && !f) g.p(q => q.poly([[10, 16], [18, 16], [6, 29]], a)); if (p !== 'fly') g.p(q => { q.e(12, 19, 5, 6 - (p === 'sing' ? f : 0), a); q.on(z => z.r(9, 22, 6, 1, lt(a, .4))); }); if (b.bow) g.p(q => { q.poly([[17, 3 + dn + y], [12, 0 + dn + y], [12, 6 + dn + y]], b.bow); q.poly([[17, 3 + dn + y], [22, 0 + dn + y], [22, 6 + dn + y]], b.bow); });
  });
}
const _ms = {};
function mouseSpr(k, b, p = 'run', f = 0) {
  const key = k + b.pal + p + f + b.bow; if (_ms[key]) return _ms[key]; const [c, e, s] = b.pal, sp = q => s && q.on(z => { z.e(9, 13, 5, 4, s); z.e(24, 7, 4, 4, s); });
  return _ms[key] = make(36, 28, g => {
    if (p === 'sleep') { g.p(q => { q.e(17, 20, 12, 8, c); sp(q); }); g.p(q => { q.e(25, 21, 6.6, 6, c); q.e(20, 15, 4, 4, c); }); g.e(20, 15, 2, 2, e); g.r(26, 21, 4, 1, INK); g.r(31, 22, 2, 2, '#ff7eb0'); g.l(6, 26, 26, 27, e, 2); return; }
    if (p === 'sit') { g.l(4, 26, 12, 24, e, 2); g.p(q => { q.e(18, 20, 8, 8, c); q.on(z => z.e(20, 21, 5, 6, lt(c, .5))); }); g.p(q => { q.e(12, 4, 4.6, 4.6, c); q.e(24, 4, 4.6, 4.6, c); q.e(18, 11, 9, 7, c); if (s) q.on(z => { z.e(24, 5, 5, 6, s); }); }); g.e(12, 4, 2.4, 2.4, e); g.e(24, 4, 2.4, 2.4, e); g.r(14, 9, 3, 4, INK).r(21, 9, 3, 4, INK).r(14, 9, 1, 2, '#fff').r(21, 9, 1, 2, '#fff'); g.r(18, 13, 2, 2, '#ff6f9c'); g.r(11, 14, 3, 2, '#ffb0cb').r(24, 14, 3, 2, '#ffb0cb'); g.p(q => { q.e(14, 19 - f, 2.4, 2, c); q.e(23, 19 - (1 - f), 2.4, 2, c); }); g.p(q => { q.e(13, 27, 3.4, 1.8, e); q.e(23, 27, 3.4, 1.8, e); }); }
    else { const y = p === 'run' && f ? -1 : 0; g.l(1, 14 - f * 3, 8, 20, e, 2); [[9, 0], [14, 1], [20, 0], [25, 1]].forEach(([x, o]) => { const d = p === 'run' ? (o === f ? 2 : -2) : 0; g.r(x + d, 24, 3, 3, e); }); g.p(q => { q.e(15, 18 + y, 11, 7.6, c); sp(q); }); g.p(q => { q.e(19, 7 + y, 4.8, 4.8, c); q.e(27, 7 + y, 4, 4.4, c); q.e(25, 15 + y, 7.6, 6.6, c); if (s) q.on(z => z.e(20, 8 + y, 5, 5, s)); }); g.e(19, 7 + y, 2.6, 2.6, e); g.r(26, 12 + y, 3, 4, INK).r(26, 12 + y, 1, 2, '#fff'); g.r(32, 15 + y, 2, 2, '#ff6f9c'); g.r(23, 17 + y, 3, 2, '#ffb0cb'); }
    if (b.bow) { const [x, y] = p === 'sit' ? [18, 2] : [23, 5]; g.p(q => { q.poly([[x, y], [x - 5, y - 3], [x - 5, y + 3]], b.bow); q.poly([[x, y], [x + 5, y - 3], [x + 5, y + 3]], b.bow); }); }
  });
}

/* ---- общий предок птичек и мышек ---- */
class CritSim {
  constructor(l) { this.l = l; this.cr = []; this.L = []; for (let i = 0; i < l.num; i++) this.L.push(this.born(crit(l, i))); }
  sad() { return this.l.food < 6 && !this.cr.length; }
  gx(x) { return x + GLX; } gy(y) { return y + GLY; }
  drop(k) { if (this.l.food + this.cr.reduce((s, c) => s + c.bits * 4, 0) > 94) return pick(['Животики уже круглые!', 'Наелись. Просят сказку']); const x = this.food0(); this.cr.push({ k, x, y: -8, v: 0, bits: 6 }); Snd.play('fall'); this.L.forEach(a => { if (a.act !== 'eat') a.t = Math.min(a.t, rnd(.2, .8)); }); }
  fall(dt, y) { for (const c of this.cr) if (!c.land) { c.v += 420 * dt; c.y += c.v * dt; if (c.y > y) { c.y = y; c.land = 1; Snd.play('land'); fx('dust', this.gx(c.x), this.gy(c.y), 5, { vx: 30, vy: -8, life: .4 }); } } }
  bite(c, a) { c.bits--; this.l.food = Math.min(100, this.l.food + 4); Snd.play('eat'); fx('tiny', this.gx(a.x + a.d * 14), this.gy(a.y - 8), 2, { vx: 18, vy: -10, g: 80, life: .4 }); if (c.bits <= 0) { this.cr = this.cr.filter(q => q !== c); fx('mini', this.gx(a.x), this.gy(a.y - 30), 3); } if (T - (this.ft || 0) > .3) { this.ft = T; renderSheet(); } }
  drawFood(c) { this.cr.forEach(k => { const s = SNACK[this.l.t][k.k].cv(), z = .5 + k.bits / 12; c.drawImage(s, Math.round(k.x - s.width * z / 2), Math.round(k.y - s.height * z), Math.round(s.width * z), Math.round(s.height * z)); }); }
  leave() { this.l.food = Math.min(100, this.l.food + this.cr.reduce((s, c) => s + c.bits * 4, 0)); this.l.num = this.L.length; }
  tap(x, y) { let b = null, bd = 24; for (const a of this.L) { const d = Math.hypot(a.x - x, a.y - 14 - y); if (d < bd) { bd = d; b = a; } } return b; }
  text(a) { return `${a.n} ${a.txt}`; }
  stats() { return [[this.l.t === 'bird' ? 'Птичек' : 'Мышек', this.L.length + ' из 4']]; }
  find(i) { return this.L[+i]; }
  mark(c, a) { if (!this.sad()) return; c.drawImage(FX.bang, Math.round(a.x) - 1, Math.round(a.y - 46 + Math.sin(T * 5 + a.i) * 2)); }
}
/* где птичка может сидеть */
const BSP = { l1: [56, 150], l2: [98, 144], r1: [250, 120], r2: [296, 114], sw: [176, 134], bath: [66, 232], f1: [136, 240], f2: [178, 240], home: [74, 78] };
const BTXT = { sit: ['сидит и думает о важном', 'смотрит по сторонам'], sing: ['поёт песню собственного сочинения', 'репетирует концерт'], preen: ['чистит пёрышки', 'наводит красоту'], sleep: ['спит, спрятав нос', 'дремлет на одной ноге'], swing: ['качается на качелях', 'кричит «выше!»'], bath: ['купается и брызгается', 'устроил бассейн'], bell: ['звонит в колокольчик. Опять', 'проверяет колокольчик'], mirror: ['познакомился с красавцем в зеркале', 'строит рожицы зеркалу'], eat: ['клюёт угощение', 'обедает'], dance: ['танцует вприсядку', 'кивает в такт'], talk: ['рассказывает новости', 'учит новое слово'], cuddle: ['обнимается', 'греется о друга'], fly: ['летит', 'проверяет крылья'], sad: ['ждёт обеда', 'смотрит на пустую кормушку'] };
const BSAY = ['Кто хороший? Я хороший!', 'Алло! Это птица!', 'Где печенье?', 'Чик-чирик. Перевод: привет', 'Повторяю: ничего не повторяю', 'Я видел кота. Во сне', 'Тише, я в эфире'];
class BirdSim extends CritSim {
  born(b) { const k = pick(Object.keys(BSP)), [x, y] = BSP[k]; return { ...b, x, y, sp: k, act: 'sit', txt: BTXT.sit[0], t: rnd(.5, 3), d: 1 }; }
  food0() { return 292 + rnd(-6, 6); }
  bg() {
    const l = this.l, key = l.k + l.fr + tod(); if (this.bk === key) return this.bc; this.bk = key; const o = this.bc = newCanvas(AGW, AGH), c = o.getContext('2d'), F = FRM[l.fr], n = tod() === 'night', S1 = n ? ['#4a4a9a', '#5a5ab0', '#6c70c4'] : ['#bfe8ff', '#d2f0ff', '#e6f8ff'];
    c.imageSmoothingEnabled = false; S1.forEach((k, i) => { c.fillStyle = k; c.fillRect(0, i * 76, AGW, 90); }); c.fillStyle = n ? '#7c80d0' : '#ffffff'; [[60, 46], [230, 34], [310, 80], [140, 96]].forEach(([x, y]) => { pix(c, x, y, 24, 8); pix(c, x - 10, y - 6, 12, 8); pix(c, x + 8, y - 8, 14, 9); }); if (n) { c.fillStyle = '#fff6c0'; for (let i = 0; i < 26; i++) c.fillRect(tHash(i, 1) % AGW, tHash(i, 2) % 150, 2, 2); }
    c.fillStyle = n ? '#4a7a8a' : '#a8e4a8'; for (let i = 0; i < 12; i++) pix(c, i * 34, 232, 30, 34 + i % 3 * 12); c.fillStyle = n ? '#5c94a0' : '#c0f0b8'; for (let i = 0; i < 12; i++) pix(c, i * 34 + 16, 242, 26, 26 + i % 2 * 10);
    for (let x = 10; x < AGW; x += 24) { c.fillStyle = dk(F.c, .3); c.fillRect(x, 0, 4, AGH); c.fillStyle = lt(F.c, .4); c.fillRect(x, 0, 2, AGH); } [70, 172].forEach(y => { c.fillStyle = dk(F.c, .3); c.fillRect(0, y, AGW, 4); c.fillStyle = lt(F.c, .4); c.fillRect(0, y, AGW, 2); });
    const br = (x0, y0, x1, y1, w) => { const g = new G(AGW, AGH); g.p(q => { q.l(x0, y0, x1, y1, '#a8744c', w); }); g.p(q => { [.25, .55, .85].forEach((k, i) => { const X = x0 + (x1 - x0) * k, Y = y0 + (y1 - y0) * k; q.poly([[X, Y], [X + 6, Y - 13], [X + 15, Y - 10], [X + 8, Y]], i % 2 ? '#7fd07a' : '#5cba6a'); q.poly([[X + 2, Y + 7], [X + 12, Y + 17], [X + 16, Y + 11]], '#5cba6a'); }); }); c.drawImage(g.cv(), 0, 0); };
    br(0, 156, 124, 146, 6); br(351, 114, 226, 124, 6); c.fillStyle = INK; c.fillRect(0, 236, AGW, 20); c.fillStyle = '#ffe9b4'; c.fillRect(0, 238, AGW, 18); c.fillStyle = '#e8c884'; for (let i = 0; i < 70; i++) c.fillRect(tHash(i, 9) % AGW, 241 + tHash(i, 8) % 14, 2, 2);
    c.drawImage(make(64, 72, g => { g.r(31, 0, 2, 8, INK); g.p(q => q.rr(8, 22, 48, 44, '#ffd0a0', 3)); g.p(q => q.poly([[32, 4], [64, 28], [0, 28]], '#ff7e8f')); g.p(q => q.e(32, 42, 11, 11, '#5a3a4a'), { sh: 0 }); g.p(q => q.r(28, 58, 30, 4, '#a8744c')); g.a(29, 13, FMOT.heart, { X: '#ffffff' }); }), 10, 2);
    c.drawImage(make(66, 20, g => { g.p(q => { q.e(33, 8, 32, 7, '#c4d8f4'); q.poly([[4, 9], [62, 9], [48, 20], [18, 20]], '#c4d8f4'); }); g.p(q => q.e(33, 7, 27, 4.4, '#6cc8f8'), { sh: 0 }); }), 34, 228); c.drawImage(make(56, 20, g => { g.p(q => { q.poly([[0, 6], [56, 6], [48, 20], [8, 20]], F.c); }); g.p(q => q.r(-1, 3, 58, 5, lt(F.c, .4))); g.a(26, 10, FMOT.heart, { X: '#ff5c93' }); }), 264, 230);
    c.drawImage(make(24, 30, g => { g.p(q => q.rr(0, 0, 22, 28, F.c, 4)); g.p(q => q.rr(3, 3, 16, 22, '#e0f8ff', 3), { sh: 0 }); g.l(6, 14, 12, 6, '#fff', 2); }), 322, 72); return o;
  }
  set(b, act, t) { b.act = act; b.txt = pick(BTXT[act]); b.t = t; }
  think(b) {
    if (b.next) { const n = b.next; b.next = null; this.set(b, n, rnd(3, 6)); if (n === 'sing') b.tune = 0; if (n === 'talk') { this.sp = { a: b, t: pick(BSAY) }; b.t = 3; } return; }
    const c = this.cr.find(c => c.land); if (c && b.act !== 'eat') { return this.fly(b, 'eat', [272 + (b.i % 4) * 14, 236], 'eat'); } if (c && b.act === 'eat') { b.t = rnd(.5, .8); return this.bite(c, b); } if (this.sad() && Math.random() < .7) return this.set(b, 'sad', rnd(2, 5));
    const o = [['sing', 2, ['l1', 'l2', 'r1', 'home']], ['preen', 1.6], ['sleep', tod() === 'night' ? 4 : .8, ['home', 'l1', 'l2']], ['swing', 1.8, ['sw']], ['bath', 1.2, ['bath']], ['bell', 1.2, ['r1']], ['mirror', 1.2, ['r2']], ['dance', 1.4], ['talk', this.l.k === 'volna' || this.l.k === 'popug' ? 2 : .6], ['cuddle', this.L.length > 1 ? 1.3 : 0], ['sit', 1.4]]; let r = Math.random() * o.reduce((s, q) => s + q[1], 0); const [k, , at] = o.find(q => (r -= q[1]) < 0);
    if (k === 'cuddle') { const m = this.L.find(z => z !== b && !z.f && z.act !== 'eat'); if (m) return this.fly(b, m.sp, [m.x + (m.x > 180 ? -21 : 21), m.y], k); }
    const busy = s => this.L.some(z => z !== b && z.sp === s), ch = (at || Object.keys(BSP).filter(s => s !== 'sw' && s !== 'bath')).filter(s => !busy(s)); if (!ch.length) return this.set(b, 'preen', 2); const s = pick(ch); if (s === b.sp) { b.next = k; b.t = .01; return; } this.fly(b, s, BSP[s], k);
  }
  fly(b, sp, [x, y], next) { b.f = { x0: b.x, y0: b.y, x, y, t: 0, d: Math.max(.5, Math.hypot(x - b.x, y - b.y) / 130) }; b.sp = sp; b.next = next; b.act = 'fly'; b.txt = pick(BTXT.fly); if (Math.abs(x - b.x) > 4) b.d = x > b.x ? 1 : -1; Snd.noise(.09, .04, 0, 1800); }
  update(dt) {
    this.fall(dt, 238); this.sw = Math.sin(T * 1.5) * (this.L.some(b => b.act === 'swing') ? 20 : 4); this.bl = Math.max(0, (this.bl || 0) - dt);
    for (const b of this.L) {
      if (b.f) { const f = b.f; f.t += dt / f.d; const k = Math.min(1, f.t); b.x = f.x0 + (f.x - f.x0) * k; b.y = f.y0 + (f.y - f.y0) * k - Math.sin(k * 3.14) * 34; if (Math.random() < dt * .5) fx('feather', this.gx(b.x), this.gy(b.y), 1, { vy: 12, sway: 14, life: 2 }); if (k >= 1) { b.f = null; b.t = 0; if (b.sp === 'r1' || b.sp === 'r2') b.d = b.next === 'mirror' ? 1 : -1; if (b.sp === 'eat') b.d = 1; } continue; }
      if (b.sp === 'sw') { b.x = 176 + this.sw; b.y = 134 - Math.abs(this.sw) * .1; }
      if (b.act === 'sing') { b.tune = (b.tune || 0) - dt; if (b.tune < 0) { b.tune = rnd(.16, .34); Snd.tone([1047, 1175, 1319, 1568, 1760][ri(0, 4)] * b.tone, .12, 'sine', .035, 0, 1400 * b.tone); b.op = T + .14; if (Math.random() < .4) fx(pick(['note', 'note2']), this.gx(b.x + b.d * 14), this.gy(b.y - 26), 1, { vy: -14, life: 1.2 }); } }
      if (b.act === 'bath' && Math.random() < dt * 6) fx('drop', this.gx(b.x), this.gy(b.y - 12), 1, { vx: 50, vy: -30, g: 120, life: .6 }); if (b.act === 'sleep' && Math.random() < dt * .6) fx('z', this.gx(b.x + 10), this.gy(b.y - 30), 1, { vy: -8, vx: 4, life: 1.6 }); if (b.act === 'bell' && this.bl <= 0) { this.bl = rnd(.7, 1.2); Snd.tone(1568, .3, 'sine', .05); Snd.tone(2093, .3, 'sine', .03, .06); } if ((b.act === 'cuddle' || b.act === 'mirror') && Math.random() < dt * .7) fx('mini', this.gx(b.x), this.gy(b.y - 32), 1);
      if ((b.t -= dt) < 0) this.think(b);
    }
    if (this.sp && this.sp.a.act !== 'talk') this.sp = null;
  }
  draw(c) {
    c.drawImage(this.bg(), 0, 0); const w = Math.round(this.sw || 0), bl = this.bl > .3 ? Math.round(Math.sin(T * 26) * 4) : 0; c.fillStyle = INK; for (let i = 0; i < 130; i += 2) { const k = i / 130; c.fillRect(Math.round(156 + w * k), i, 2, 2); c.fillRect(Math.round(195 + w * k), i, 2, 2); } c.fillRect(150 + w, 129, 54, 8); c.fillStyle = '#ff9ec7'; c.fillRect(151 + w, 130, 52, 5);
    c.fillStyle = INK; c.fillRect(270, 0, 2, 62); pix(c, 271 + bl, 74, 10, 10); c.fillRect(260 + bl, 80, 23, 5); c.fillStyle = '#ffd23f'; pix(c, 271 + bl, 74, 8, 8); c.fillRect(262 + bl, 81, 19, 3); c.fillStyle = INK; pix(c, 271 - bl, 87, 3); this.drawFood(c);
    this.L.slice().sort((a, b) => a.y - b.y).forEach(b => { const p = b.f ? 'fly' : b.act === 'sing' ? 'sing' : b.act === 'sleep' ? 'sleep' : b.act === 'eat' ? (Math.floor(T * 4 + b.i) % 2 ? 'eat' : 'stand') : b.act === 'preen' ? (Math.floor(T * 2.4 + b.i) % 3 ? 'stand' : 'eat') : ['cuddle', 'swing', 'dance'].includes(b.act) ? 'happy' : b.act === 'talk' ? 'sing' : 'stand', f = b.f ? Math.floor(T * 11) % 2 : b.act === 'sing' ? (b.op > T ? 1 : 0) : Math.floor(T * 6 + b.i) % 2, s = birdSpr(this.l.k, b, p, f); let y = b.y; if (b.act === 'dance' || b.act === 'bath') y -= Math.floor(Math.abs(Math.sin(T * 6 + b.i)) * 6); if (b.hop > T) y -= 7; const d = b.act === 'dance' ? (Math.sin(T * 3 + b.i) > 0 ? 1 : -1) : b.act === 'preen' ? -b.d : b.d; c.save(); c.translate(Math.round(b.x), Math.round(y)); c.scale(d, 1); c.drawImage(s, -18, -32); c.restore(); this.mark(c, b); });
  }
  poke(b) { b.hop = T + .25; Snd.tone(1400 * b.tone, .1, 'sine', .1, 0, 2100); fx('mini', this.gx(b.x), this.gy(b.y - 34), 2); }
  people() { return this.L.map(b => [b.i, b.n, birdSpr(this.l.k, b), b.tr]); }
}
/* ---- мышиный домик: пол, лесенка, верхняя полка ---- */
const MPT = [[54, 236], [104, 236], [156, 236], [208, 236], [258, 236], [300, 236], [208, 116], [146, 116], [262, 116], [318, 116]], MLN = [[1], [0, 2], [1, 3], [2, 4, 6], [3, 5], [4], [3, 7, 8], [6], [6, 9], [8]];
const MTXT = { sit: ['сидит и шевелит усами', 'слушает тишину'], wheel: ['бежит марафон', 'крутит колесо. Электричество для города'], wash: ['умывается', 'причёсывает усы'], sleep: ['спит в домике', 'храпит на всю нору'], eat: ['хрустит угощением', 'набивает щёки'], read: ['лежит на подушке с книжкой', 'отдыхает от отдыха'], drum: ['играет на барабане', 'репетирует соло'], look: ['смотрит в телескоп', 'ищет сырную луну'], run: ['бежит по делам', 'носится просто так'], chase: ['играет в догонялки', 'водит!'], talk: ['пищит что-то важное', 'рассказывает анекдот'], sad: ['показывает пустой живот', 'ждёт сыра'] };
const MSAY = ['Пи!', 'Кто съел мой сыр? А, я', 'Я не бегаю, я тренируюсь', 'Кот? Какой кот?', 'Пи-пи, приём', 'Сыр бывает и на луне'];
class MouseSim extends CritSim {
  born(b) { const n = ri(1, 9), [x, y] = MPT[n]; return { ...b, x, y, at: n, act: 'sit', txt: MTXT.sit[0], t: rnd(.4, 2.4), d: 1, v: 62 + b.i * 9 }; }
  food0() { return rnd(120, 186); }
  route(a, to) { const from = new Array(10).fill(-1), q = [a.at]; from[a.at] = a.at; for (const n of q) { if (n === to) break; for (const m of MLN[n]) if (from[m] < 0) { from[m] = n; q.push(m); } } const L = []; for (let n = to; n !== a.at; n = from[n]) L.unshift(MPT[n]); a.at = to; return L; }
  bg() {
    const l = this.l, key = l.k + l.fr; if (this.bk === key) return this.bc; this.bk = key; const o = this.bc = newCanvas(AGW, AGH), c = o.getContext('2d'); c.imageSmoothingEnabled = false; for (let y = 0; y < AGH; y += 16) for (let x = 0; x < AGW; x += 16) { c.fillStyle = (x + y) / 16 % 2 ? '#fff0d8' : '#ffe8c4'; c.fillRect(x, y, 16, 16); } c.fillStyle = '#ffd8a0'; for (let y = 8; y < 230; y += 32) for (let x = 8 + y % 64 / 4; x < AGW; x += 32) pix(c, x, y, 2.6);
    c.fillStyle = INK; c.fillRect(0, 232, AGW, 24); c.fillStyle = '#f0cc94'; c.fillRect(0, 234, AGW, 22); for (let i = 0; i < 130; i++) { c.fillStyle = ['#fff0c8', '#d8a868', '#f8dcac'][i % 3]; c.fillRect(tHash(i, 4) % AGW, 236 + tHash(i, 5) % 18, 5, 2); }
    c.fillStyle = INK; c.fillRect(112, 115, 240, 11); c.fillStyle = '#c98a52'; c.fillRect(113, 117, 239, 7); c.fillStyle = '#e8b078'; c.fillRect(113, 117, 239, 2); c.fillStyle = INK; [196, 218].forEach(x => c.fillRect(x, 108, 5, 126)); c.fillStyle = '#e8b078'; [197, 219].forEach(x => c.fillRect(x, 109, 3, 124)); for (let y = 128; y < 230; y += 13) { c.fillStyle = INK; c.fillRect(200, y - 1, 19, 5); c.fillStyle = '#ffd8a0'; c.fillRect(200, y, 19, 3); }
    /* сырный домик */
    c.drawImage(make(92, 92, g => { g.p(q => q.poly([[0, 42], [62, 2], [90, 34], [90, 92], [0, 92]], '#ffd23f'), { sh: .1 }); g.p(q => q.poly([[-1, 40], [62, -2], [66, 5], [2, 47]], '#ff8f6b')); [[20, 62, 6], [44, 34, 5], [72, 46, 7], [14, 84, 5], [80, 76, 5]].forEach(([x, y, r]) => { g.e(x, y, r, r, '#e8a820'); g.e(x + 1, y + 1, r - 1.6, r - 1.6, '#f4bc30'); }); g.p(q => q.rr(36, 60, 26, 32, '#6a4030', 10), { sh: 0 }); g.p(q => q.e(26, 40 + 14, 0, 0, '#fff')); }), 256, 142);
    c.drawImage(make(58, 20, g => { g.p(q => q.rr(0, 8, 58, 12, '#ff9ec7', 4)); g.p(q => q.rr(2, 2, 18, 12, '#fff6fb', 4)); }), 117, 97); c.drawImage(make(30, 26, g => { g.p(q => q.rr(0, 8, 30, 18, '#ff6f86', 2)); g.p(q => q.e(15, 8, 15, 5, '#fff8ec')); for (let i = 0; i < 4; i++) g.l(2 + i * 7, 13, 6 + i * 7, 24, '#ffd23f'); }), 270, 90);
    c.drawImage(make(40, 40, g => { g.p(q => { q.l(20, 24, 10, 40, WD, 2); q.l(20, 24, 30, 40, WD, 2); }); g.p(q => q.poly([[4, 24], [30, 4], [36, 11], [10, 31]], '#6f8cf0')); g.p(q => q.poly([[29, 2], [38, 12], [34, 15], [26, 5]], '#ffd23f')); }), 308, 76); c.drawImage(make(56, 44, g => { g.p(q => q.rr(0, 0, 56, 44, '#fff', 3)); g.r(4, 4, 48, 36, '#5a5ab0'); g.p(q => q.e(30, 20, 12, 12, '#ffe05c')); g.e(26, 17, 2.4, 2.4, '#e8b020'); g.e(34, 24, 3, 3, '#e8b020'); g.r(9, 9, 2, 2, '#fff').r(46, 30, 2, 2, '#fff').r(14, 32, 2, 2, '#fff'); }), 278, 16);
    c.drawImage(make(44, 30, g => { g.p(q => q.r(0, 0, 44, 30, WL)); g.r(3, 3, 38, 24, '#ffe4f0'); g.p(q => q.poly([[8, 22], [32, 10], [36, 22]], '#ffd23f')); }), 128, 34); return o;
  }
  set(b, act, t) { b.act = act; b.txt = pick(MTXT[act]); b.t = t; }
  send(b, to, next, x) { b.path = this.route(b, to); if (x !== undefined) b.path.push([x, MPT[to][1]]); b.next = next; b.act = 'run'; b.txt = pick(MTXT.run); }
  think(b) {
    if (b.next) { const n = b.next; b.next = null; this.set(b, n, n === 'sleep' ? rnd(7, 13) : rnd(3, 7)); if (n === 'talk') { this.sp = { a: b, t: pick(MSAY) }; b.t = 2.6; } return; }
    const c = this.cr.find(c => c.land); if (c) { if (Math.abs(b.x - c.x) < 24 && b.y > 200) { this.set(b, 'eat', rnd(.5, .8)); b.d = c.x > b.x ? 1 : -1; return this.bite(c, b); } return this.send(b, 2, 'eat', c.x + (b.i % 2 ? 19 : -19)); } if (this.sad() && Math.random() < .7) return this.set(b, 'sad', rnd(2, 5));
    const busy = k => this.L.some(z => z !== b && (z.act === k || z.next === k)), o = [['wheel', 2.4, 0], ['wash', 1.4], ['sleep', tod() === 'night' ? .8 : 1.6, 5], ['read', 1.4, 7], ['drum', 1.4, 8], ['look', 1.3, 9], ['talk', 1], ['chase', this.L.length > 1 ? 1.6 : 0], ['sit', 1]].filter(q => q[2] === undefined || !busy(q[0])); let r = Math.random() * o.reduce((s, q) => s + q[1], 0); const [k, , at] = o.find(q => (r -= q[1]) < 0);
    if (k === 'chase') { const m = this.L.find(z => z !== b && !z.path && z.act !== 'sleep' && z.act !== 'eat'); if (m) { [[b, 0], [m, 1]].forEach(([z, i]) => { const w = []; let p = z.at; for (const n of [5, 1, 9, 2]) { const t = { at: p }; w.push(...this.route(t, n)); p = n; } z.at = p; z.path = w; z.next = i ? 'sit' : 'talk'; z.act = 'chase'; z.txt = MTXT.chase[i]; z.t = 0; }); return; } }
    this.send(b, at === undefined ? ri(1, 9) : at, k);
  }
  update(dt) {
    this.fall(dt, 238); const w = this.L.find(b => b.act === 'wheel'); this.wv = clamp((this.wv || 0) + (w ? 6 : -5) * dt, 0, 9); this.wa = (this.wa || 0) + this.wv * dt;
    for (const b of this.L) {
      if (b.path) { let st = b.v * (b.act === 'chase' ? 1.9 : 1) * dt; while (st > 0 && b.path.length) { const [x, y] = b.path[0], dx = x - b.x, dy = y - b.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > .5) b.d = Math.sign(dx); b.up = Math.abs(dy) > 2 && Math.abs(dx) < 2; if (d <= st) { b.x = x; b.y = y; st -= d; b.path.shift(); } else { b.x += dx / d * st; b.y += dy / d * st; st = 0; } } if (!b.path.length) { b.path = null; b.up = 0; b.t = 0; b.d = b.at === 5 || b.at === 8 || b.at === 9 ? 1 : b.d; } continue; }
      if (b.act === 'sleep' && Math.random() < dt * .7) fx('z', this.gx(306), this.gy(196), 1, { vy: -9, vx: 4, life: 1.8 }); if (b.act === 'drum') { b.bt = (b.bt || 0) - dt; if (b.bt < 0) { b.bt = pick([.18, .18, .36]); Snd.tone(150, .07, 'triangle', .12, 0, 90); b.op = T + .1; if (Math.random() < .3) fx('note', this.gx(b.x), this.gy(b.y - 32), 1, { vy: -14, life: 1 }); } } if (b.act === 'wash' && Math.random() < dt * 1.6) fx('bubs', this.gx(b.x), this.gy(b.y - 20), 1, { vy: -10 });
      if ((b.t -= dt) < 0) this.think(b);
    }
    if (this.sp && this.sp.a.act !== 'talk') this.sp = null;
  }
  draw(c) {
    c.drawImage(this.bg(), 0, 0); const wx = 54, wy = 190, R = 46; c.fillStyle = INK; pix(c, wx, wy, R + 2); c.fillStyle = '#ff8fb8'; pix(c, wx, wy, R); c.fillStyle = INK; pix(c, wx, wy, R - 5); c.fillStyle = '#ffe8c4'; pix(c, wx, wy, R - 7); for (let i = 0; i < 6; i++) { const a = (this.wa || 0) + i * 1.047; for (let r = 4; r < R - 6; r += 2) { c.fillStyle = i % 2 ? '#f4a8c4' : '#e0b088'; c.fillRect(Math.round(wx + Math.cos(a) * r) - 1, Math.round(wy + Math.sin(a) * r) - 1, 3, 3); } }
    c.fillStyle = INK; pix(c, wx, wy, 7); c.fillStyle = '#ffd23f'; pix(c, wx, wy, 5); this.drawFood(c);
    this.L.forEach(b => {
      if (b.act === 'sleep') { const s = mouseSpr(this.l.k, b, 'sleep'); c.save(); c.beginPath(); c.rect(292, 200, 28, 36); c.clip(); c.drawImage(s, 286, 206 + Math.floor(Math.sin(T * 2) + 1)); c.restore(); return; } let y = b.y, x = b.x; const run = b.path || b.act === 'wheel', p = run ? 'run' : ['wash', 'drum', 'talk', 'eat', 'sad', 'sit'].includes(b.act) ? 'sit' : b.act === 'read' ? 'sleep' : 'stand', f = Math.floor(T * (run ? 12 : b.act === 'sit' || b.act === 'sad' ? 1.6 : 7) + b.i) % 2; if (b.act === 'wheel') { y = wy + R - 8; b.d = 1; } if (b.act === 'read') y -= 12; if (b.act === 'drum' && b.op > T) y -= 2; if (b.hop > T) y -= 7;
      c.save(); c.translate(Math.round(x), Math.round(y)); if (b.up) { c.translate(0, -10); c.rotate(-Math.PI / 2); c.translate(0, 8); } c.scale(b.up ? 1 : b.d, 1); c.drawImage(mouseSpr(this.l.k, b, p, f), -19, -28); c.restore(); if (b.act === 'eat') { c.fillStyle = INK; pix(c, x + b.d, y - 9, 4.4); c.fillStyle = '#ffd23f'; pix(c, x + b.d, y - 9, 3.2); } this.mark(c, b);
    });
  }
  poke(b) { b.hop = T + .25; Snd.tone(1700 * b.tone, .07, 'square', .06, 0, 2300); fx('mini', this.gx(b.x), this.gy(b.y - 34), 2); }
  people() { return this.L.map(b => [b.i, b.n, mouseSpr(this.l.k, b, 'sit'), b.tr]); }
}

/* ---------- экран наблюдения ---------- */
let lens = null;
/* какой кусок картинки сейчас виден, в точках 192×168 */
const lensRect = () => { const k = lens ? Math.max(1, lens.k) : 1, w = W / k, h = H / k; return [lens ? clamp(lens.x - w / 2, 0, W - w) : 0, lens ? clamp(lens.y - h / 2, 0, H - h) : 0, w, h, k]; };
const SIMS = { ant: AntSim, bird: BirdSim, mouse: MouseSim }, WHOGEN = { ant: 'Муравьиная ферма', bird: 'Птичья клетка', mouse: 'Мышиный домик' };
class Watch {
  constructor(l, it) {
    this.hi = true; this.sh = 'watch'; this.l = l; this.it = it; this.pos = [P.x, P.y]; this.sim = new SIMS[l.t](l); this.z = 1; this.foc = [96, 84]; this.sel = null; this.t = 0; this.bar = []; this.buttons();
  }
  buttons() {
    const z = document.createElement('span'); z.textContent = this.z > 1 ? 'Дальше' : 'Ближе'; const L = Object.entries(SNACK[this.l.t]).map(([k, o]) => { const i = new Image(); i.src = src(o.cv()); i.alt = o.n; i.title = o.n; i.className = 'snk'; return [i, () => this.feed(k), false, 'white']; }); L.push([z, () => this.zoom(), false, 'mint']); if (innerWidth < 700) { const s = document.createElement('span'); s.textContent = 'Кто тут'; L.push([s, () => openSheet('watch'), false, 'pink']); } tools(L);
  }
  zoom() { this.z = this.z > 1 ? 1 : 2.2; if (this.z === 1) this.sel = null; Snd.play(this.z > 1 ? 'open' : 'close'); this.buttons(); renderSheet(); }
  feed(k) { Snd.init(); const r = this.sim.drop(k); if (r) { toast(r); return Snd.play('no'); } if (T - (this.fd || -99) > 20) { ev('zoo'); stat('happy', 4); grow(6); } this.fd = T; warned.delete(this.l.id); }
  pickOne(a) { this.sel = a; this.sim.poke(a); if (this.z === 1) { this.z = 2.2; this.buttons(); } renderSheet(); }
  update(dt) {
    this.t += dt; this.sim.update(dt); const l = this.l, s = this.sel, k = this.z; if (s) this.foc = [(GLX + s.x) / 2, (GLY + s.y - 12) / 2]; const f = k > 1 ? this.foc : [96, 84], q = Math.min(1, dt * 4.5); lens.k += (k - lens.k) * q; lens.x += (f[0] - lens.x) * q; lens.y += (f[1] - lens.y) * q;
    hud([l.n, `Сытость ${Math.round(l.food)}%`]); const w = s || this.sim.sp && this.sim.sp.a; if (w) { const t = s ? this.sim.text(s) : this.sim.sp.t, [x, y, , , K] = lensRect(), e = $('#say'); if (e.textContent !== t || e.hidden) say(t, 9); sayT = 1; sayAt = [((GLX + w.x) / 2 - x) * K, ((GLY + w.y - (l.t === 'ant' ? 26 : 38)) / 2 - y) * K]; } else if (sayT > 0 && !this.rs) hideSay();
    if (this.rs && (this.rs -= dt) <= 0) this.rs = 0; if ((this.sv = (this.sv || 0) + dt) > 5) { this.sv = 0; if (this.sim.br) l.eggs = this.sim.br.length; }
  }
  un(x, y) { const [a, b, , , k] = lensRect(); return [a + x / k, b + y / k]; }
  down(x, y) { this.p = { x, y, f: this.foc.slice(), mv: 0 }; }
  move(x, y) { const p = this.p; if (!p) return; p.mv = Math.max(p.mv, Math.hypot(x - p.x, y - p.y)); if (p.mv > 5 && this.z > 1) { this.sel = null; const [, , , , k] = lensRect(), w = W / k / 2, h = H / k / 2; this.foc = [clamp(p.f[0] - (x - p.x) / k, w, W - w), clamp(p.f[1] - (y - p.y) / k, h, H - h)]; lens.x = this.foc[0]; lens.y = this.foc[1]; } }
  up() {
    const p = this.p; this.p = null; if (!p || p.mv > 5) return; const [x, y] = this.un(p.x, p.y), X = x * 2 - GLX, Y = y * 2 - GLY; if (X < 0 || Y < 0 || X > AGW || Y > AGH) return; const a = this.sim.tap(X, Y);
    if (a && a.room) { this.sel = null; Snd.play('tap'); this.rs = 2.4; say(AROOM[a.room], 2.4); const r = this.sim.p.rooms[a.room], [lx, ly, , , k] = lensRect(); sayAt = [((GLX + r.x * AC) / 2 - lx) * k, ((GLY + r.y * AC - 18) / 2 - ly) * k]; return; } if (a) return this.pickOne(a); this.sel = null; Snd.tone(420, .05, 'triangle', .15); fx('bubs', X + GLX, Y + GLY, 2); renderSheet();
  }
  key(k) { const L = this.sim.people(); if (k === 'ok') return this.feed(Object.keys(SNACK[this.l.t])[0]); if (k !== 'left' && k !== 'right') return; const i = L.findIndex(q => this.sel && this.sim.find(q[0]) === this.sel), n = (i + (k === 'right' ? 1 : -1) + L.length) % L.length; this.pickOne(this.sim.find(L[n][0])); }
  leave() { this.sim.leave(); this.l.at = Date.now(); lens = null; sayAt = null; }
  quit() { const p = this.pos, it = this.it; endGame('home'); P.x = p[0]; P.y = p[1]; save(); if (S.pet.sleep) sleepNow(); lens = { x: it.x, y: it.y - 20, k: 3 }; const q = lens; tween(.45, f => { q.k = 3 - 2 * EASE(f); }).then(() => { if (lens === q) lens = null; }); }
  draw(c) {
    const R = S.rooms[S.room], g = outOf(S.room); c.drawImage(roomBg(R.wall, R.floor, g, g ? tod() : ''), 0, 0, W, 130, 0, 0, W * 2, 260); c.fillStyle = INK; c.fillRect(0, 298, W * 2, 38); c.fillStyle = WL; c.fillRect(0, 300, W * 2, 36); c.fillStyle = lt(WL, .4); c.fillRect(0, 300, W * 2, 3); c.fillStyle = 'rgba(43,29,82,.25)'; c.fillRect(8, 300, 372, 6);
    c.save(); c.beginPath(); c.rect(GLX, GLY, AGW, AGH); c.clip(); c.save(); c.translate(GLX, GLY); this.sim.draw(c); c.restore(); drawParts(c); c.globalAlpha = .16; c.fillStyle = '#ffffff'; for (let i = 0; i < AGH; i += 2) { c.fillRect(GLX + 300 - i, GLY + i, 16, 2); c.fillRect(GLX + 326 - i, GLY + i, 6, 2); } c.globalAlpha = 1; c.restore(); frameBox(c, 2, 16, 380, 284, 14, this.l.fr);
    if (S.pet.st && !S.pet.sleep) { const s = petSprite(S.pet.sp, { s: Math.floor(T * 1.7) % 2, k: 1, e: this.t < 1.2 || T - (this.fd || -9) < 2 ? 'star' : (T % 3.7) < .13 ? 'blink' : 'open', m: T - (this.fd || -9) < 2 ? 'open' : 'cat', a: 'up' }, S.pet.wear, S.pet.dye); c.drawImage(s, 40 - PCX * 1.6, 366 - PBY * 1.6 + Math.round(Math.sin(T * 1.7)) * 2, s.width * 1.6, s.height * 1.6); }
  }
}

/* ---------- соседи в комнате ---------- */
const warned = new Set(), hungryAt = 30, needy = l => (l.t === 'plant' ? l.w : l.food) < hungryAt;
const placedAt = id => { for (const r of ROOMS) { const it = S.rooms[r].items.find(i => i.id === id); if (it) return [r, it]; } return null; };
const _lv = {};
/* неподвижная часть домика для комнаты и карточек */
function liveBase(l) {
  const key = [l.t, l.k, l.fr, l.seed, l.t === 'ant' ? l.dug : 0].join(); const o = _lv[l.id]; if (o && o.key === key) return o.cv; let cv;
  if (l.t === 'ant') { cv = newCanvas(50, 46); const c = cv.getContext('2d'), K = AKIND[l.k], { N } = antPlan(l.seed), sx = 40 / 88, sy = 28 / 64; c.fillStyle = INK; c.fillRect(6, 38, 6, 8); c.fillRect(38, 38, 6, 8); c.fillRect(2, 37, 46, 5); c.fillStyle = WL; c.fillRect(3, 38, 44, 3); c.fillRect(7, 41, 4, 4); c.fillRect(39, 41, 4, 4); c.fillStyle = '#c4ecff'; c.fillRect(5, 5, 40, 28); c.fillStyle = K.soil[0]; c.fillRect(5, 12, 40, 21); c.fillStyle = K.soil[1]; c.fillRect(5, 23, 40, 10); c.fillStyle = K.grass; c.fillRect(5, 12, 40, 1); for (let i = 5; i < 45; i += 3) c.fillRect(i, 11, 1, 1); c.fillStyle = K.hole; for (let i = 0; i < Math.min(l.dug, N.length); i++) { const n = N[i]; c.fillRect(5 + Math.floor(n.x * sx) - (n.r ? 1 : 0), 5 + Math.floor(n.y * sy) - (n.r ? 1 : 0), n.r ? 3 : 1, n.r ? 3 : 2); } frameBox(c, 1, 1, 48, 36, 4, l.fr); }
  else if (l.t === 'bird') cv = make(34, 60, g => { const F = FRM[l.fr], c = F.c; g.p(q => { q.r(15, 40, 4, 18, dk(c, .1)); q.e(17, 58, 10, 2.6, dk(c, .1)); }); g.p(q => q.rr(1, 36, 32, 6, c, 1)); g.r(4, 38, 26, 1, F.mc); g.p(q => q.e(17, 2, 2.6, 2.6, F.mc)); for (let x = 2; x < 32; x++) { const y = 18 - Math.round(Math.sqrt(1 - ((x - 16.5) / 15) ** 2) * 13); g.r(x, y, 1, 1, INK).r(x, y + 1, 1, 1, c); if (x % 4 === 0) for (let j = y + 2; j < 36; j++) g.r(x, j, 1, 1, c); } g.r(1, 18, 1, 18, INK).r(2, 18, 1, 18, c).r(32, 18, 1, 18, INK).r(31, 18, 1, 18, c); g.r(8, 27, 17, 1, '#a8744c'); });
  else { cv = newCanvas(54, 40); const c = cv.getContext('2d'); c.fillStyle = '#fff0d8'; c.fillRect(5, 5, 44, 24); c.fillStyle = '#e0b070'; c.fillRect(5, 26, 44, 4); c.fillStyle = INK; pix(c, 14, 19, 8); c.fillStyle = '#ff8fb8'; pix(c, 14, 19, 7); c.fillStyle = '#ffe8c4'; pix(c, 14, 19, 5); c.fillStyle = INK; c.fillRect(34, 16, 14, 12); c.fillStyle = '#ffd23f'; c.fillRect(35, 17, 12, 11); c.fillStyle = '#ff8f6b'; c.fillRect(33, 14, 16, 3); c.fillStyle = '#6a4030'; pix(c, 41, 25, 3, 4); c.fillStyle = '#c98a52'; c.fillRect(25, 13, 24, 1); frameBox(c, 1, 1, 52, 33, 4, l.fr); c.fillStyle = INK; c.fillRect(4, 35, 6, 5); c.fillRect(44, 35, 6, 5); c.fillStyle = FRM[l.fr].c; c.fillRect(5, 35, 4, 4); c.fillRect(45, 35, 4, 4); }
  _lv[l.id] = { key, cv }; return cv;
}
const liveCv = l => l.t === 'plant' ? plantCv(l) : liveBase(l);
const LSZ = { ant: [48, 44], bird: [34, 60], mouse: [52, 38] };
function drawLive(c, l, x, y) {
  if (l.t === 'plant') { const s = plantCv(l, Math.floor(T * 1.6) % 2); return c.drawImage(s, x, y); } const s = liveBase(l), sad = l.food < 4;
  if (l.t === 'ant') { c.drawImage(s, x, y); const { N } = antPlan(l.seed), D = Math.min(l.dug, N.length), n = Math.min(9, l.num); c.fillStyle = dk(AKIND[l.k].c, .5); for (let i = 0; i < n; i++) { const e = (l.seed + i * 37) % D, L = []; for (let j = e; j >= 0 && j !== -1; j = N[j].p) L.push(j); const m = L.length, u = sad ? 0 : (T * (3 + i % 3) + i * 7) % (m * 2), k = Math.floor(u < m ? u : m * 2 - .01 - u), q = N[L[clamp(k, 0, m - 1)]]; c.fillRect(x + 5 + Math.floor(q.x * 40 / 88), y + 5 + Math.floor(q.y * 28 / 64), 2, 1); } }
  else if (l.t === 'bird') { for (let i = 0; i < Math.min(3, l.num); i++) { const [a, h, w] = crit(l, i).pal, p = (T * .16 + i * .37 + l.seed % 7 / 7) % 1, up = p < .5, bx = x + 9 + i * 7 + (up ? 0 : 2), by = y + (up ? 27 : 36) - (!sad && Math.sin(T * 5 + i * 2) > .7 ? 1 : 0); c.fillStyle = INK; pix(c, bx, by - 3, 4, 4); c.fillStyle = a; pix(c, bx, by - 3, 3, 3); c.fillStyle = h; pix(c, bx + 1, by - 5, 2.4, 2); c.fillStyle = w; c.fillRect(bx - 2, by - 3, 2, 2); c.fillStyle = INK; c.fillRect(bx + 1, by - 6, 1, 1); c.fillStyle = '#ff9a3d'; c.fillRect(bx + 3, by - 5, 2, 1); } c.drawImage(s, x, y); }
  else { c.drawImage(s, x, y); for (let i = 0; i < Math.min(3, l.num); i++) { const [a, e] = crit(l, i).pal, w = i === 0 && !sad, u = (T * .22 + i * .4) % 2, d = u < 1 ? 1 : -1, mx = w ? x + 14 : x + 22 + Math.round((u < 1 ? u : 2 - u) * 10) + (i > 1 ? 4 : 0), my = w ? y + 25 : i > 1 ? y + 13 : y + 29, b = Math.floor(T * 9 + i) % 2; c.fillStyle = INK; pix(c, mx, my - 2, 4, 3); c.fillStyle = a; pix(c, mx, my - 2, 3, 2); c.fillRect(mx + d * 2 - 1, my - 5, 2, 2); c.fillStyle = e; c.fillRect(mx - d * 5, my - 2 - b, 2, 1); c.fillStyle = INK; c.fillRect(mx + d * 2, my - 3, 1, 1); } }
}
const BANG = make(14, 18, g => { g.p(q => { q.rr(0, 0, 14, 13, '#ff4f6d', 4); q.poly([[5, 12], [9, 12], [7, 17]], '#ff4f6d'); }, { sh: .12 }); g.r(6, 2, 2, 6, '#ffffff').r(6, 9, 2, 2, '#ffffff'); }), DROPB = make(14, 18, g => { g.p(q => { q.rr(0, 0, 14, 13, '#ffffff', 4); q.poly([[5, 12], [9, 12], [7, 17]], '#ffffff'); }, { sh: .08 }); g.a(4, 2, ['..BB..', '..BB..', '.BBBB.', 'BbBBBB', 'BbBBBB', 'BBBBBB', '.BBBB.'], { B: '#4aa8f0', b: '#d4f0ff' }); });
/* восклицательный знак над голодными */
function liveMarks(c) { if (edit) return; S.rooms[S.room].items.forEach(i => { const o = FURN[i.id]; if (!o.live || !needy(o.live)) return; const s = o.live.t === 'plant' ? DROPB : BANG, y = Math.max(2, Math.round(itemRect(i).y - 19 + Math.sin(T * 4) * 2)); if (o.live.t !== 'plant' && Math.floor(T * 2.4) % 2) { c.globalAlpha = .3; c.fillStyle = '#ff9ab0'; pix(c, i.x, y + 8, 13); c.globalAlpha = 1; } c.drawImage(s, Math.round(i.x - 8), y); }); }

function regLive(l) { const [w, h] = l.t === 'plant' ? [30, 46] : LSZ[l.t]; FURN[l.id] = { n: l.n, c: l.t === 'plant' ? 'small' : 'floor', pr: 0, w, h, custom: 1, use: 'live', live: l }; }
/* время идёт и без нас: животные голодают, растения сохнут, муравьи копают */
function liveTick() {
  const now = Date.now(); for (const l of S.live) {
    const h = clamp((now - l.at) / 36e5, 0, 96); l.at = now; if (!placedAt(l.id)) continue; if (l.t === 'plant') l.w = Math.max(0, l.w - 7 * h); else { const act = Math.min(h, l.food / 8); l.food = Math.max(0, l.food - 8 * h); if (l.t === 'ant' && !(game instanceof Watch && game.l === l)) { const N = antPlan(l.seed).N; l.pg = (l.pg || 0) + act * 5; while (l.pg >= 1 && l.dug < N.length) { l.pg--; const n = N[l.dug++]; l.hill++; if (n.tr) { coins(ATREAS[n.tr][1]); toast(`Пока вас не было, муравьи откопали ${ATREAS[n.tr][0]}: +${ATREAS[n.tr][1]}`, src(TREAS[n.tr]())); } } l.pg = Math.min(l.pg, 1); l.gr = (l.gr || 0) + act * .7; while (l.gr >= 1 && l.num < AMAX) { l.gr--; l.num++; } l.gr = Math.min(l.gr, 1); } }
    if (needy(l)) { if (!warned.has(l.id)) { warned.add(l.id); if (scene === 'home') { Snd.play('call'); toast(l.t === 'plant' ? `${l.n}: пора полить` : `${l.n}: проголодались!`, src(l.t === 'plant' ? DROPB : BANG)); } } } else warned.delete(l.id);
  }
}
/* поставить покупку в гостиную на свободное место */
function autoPlace(id, rooms = ['living', 'bed', 'kitchen', 'garden']) {
  const o = FURN[id], ys = o.c === 'wall' ? [92, 104] : o.c === 'rug' ? [140, 156, 166] : o.c === 'floor' ? [126, 138, 152] : [140, 152, 162]; let best = null;
  rooms.forEach((r, n) => {
    const R = S.rooms[r]; if (R.items.length >= IMAX) return;
    for (const y of ys) for (let x = Math.ceil(o.w / 2) + 4; x < W - o.w / 2 - 3; x += 6) {
      let s = n * 60 + Math.abs(x - 96) * .02 + (o.c === 'floor' ? (y - 126) * .5 : 0);
      for (const i of R.items) { const q = FURN[i.id]; if (!q || (q.c === 'rug') !== (o.c === 'rug') || (q.c === 'wall' && !q.disco) !== (o.c === 'wall')) continue; const t = itBox(i), a = Math.min(x + o.w / 2, t.x + t.w / 2) - Math.max(x - o.w / 2, t.x - t.w / 2), b = Math.min(y, t.y + t.h / 2) - Math.max(y - o.h, t.y - t.h / 2); if (a > 0 && b > 0) s += a * b * (q.live || q.bouq ? .4 : .1); }
      if (!best || s < best[0]) best = [s, x, y, r];
    }
  });
  if (!best) { S.furn[id] = 1; return ''; } S.rooms[best[3]].items.push({ id, x: Math.round(best[1]), y: best[2], f: 0 }); return best[3];
}
function liveTouch(it, auto) {
  const l = FURN[it.id].live, p = S.pet; if (P.lock || bath || edit || iris) return; it.wob = T; if (l.t === 'plant') return waterPlant(it, auto); const walk = p.st > 0 && !p.sleep;
  const go = () => { lens = null; stopActs(); gameFrom = 'home'; closeSheet(true); hideSay(); parts = []; const pos = [P.x, P.y]; scene = 'game'; game = new Watch(l, it); game.id = 'watch'; game.pos = pos; lens = { x: 96, y: 84, k: 1.7 }; syncUI(); renderSheet(true); layout(); }, z = f => { lens = { x: it.x, y: it.y - FURN[it.id].h * .55, k: 1 + 3.2 * f * f }; };
  if (auto) return run(async a => { await a.go(clamp(it.x + (it.x > 96 ? -30 : 30), 20, 172), clamp(it.y + 6, 126, 162)); P.k = it.x > P.x ? 1 : -1; a.o({ e: 'wow', m: 'cat', k: P.k }); a.say(pick(['Они там живут!', 'Я слежу. Они тоже', 'Кто-то помахал мне лапкой', needy(l) ? 'Они голодные!' : 'Маленький мир!']), 2.4); await a.w(2.6); });
  Snd.play('tap'); if (!walk) { tween(.5, z).then(go); return; }
  run(async a => { await a.go(clamp(it.x + (it.x > 96 ? -24 : 24), 18, 174), clamp(it.y + 8, 128, 163), 88); a.o({ e: 'star', m: 'open', k: it.x > P.x ? 1 : -1 }); Snd.play('open'); await a.t(.6, z); }, { lock: true }).then(ok => { if (ok && scene === 'home') go(); else lens = null; });
}
