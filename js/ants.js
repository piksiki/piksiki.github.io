'use strict';
/* ---------- муравьиная ферма: у каждой колонии свой план ходов, и муравьи выкапывают его сами ---------- */
const zrng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* клетка 4 точки, стекло 88×64 клетки, земля начинается с 16-й */
const AC = 4, AGW = 352, AGH = 256, ASF = 16, ASY = ASF * AC - 2, AMAX = 36;
const AKIND = {
  garden: { n: 'Садовые', d: 'Работяги. Любят печенье', pr: 160, c: '#6a4a48', soil: ['#b57c52', '#a06a46', '#8a583c'], hole: '#f2cfa0', grass: '#7fcc74' },
  forest: { n: 'Рыжие', d: 'Быстрые и шумные', pr: 180, c: '#e0563a', soil: ['#8f8058', '#7c6d4a', '#685a40'], hole: '#f0e0b4', grass: '#5cb06a' },
  honey: { n: 'Медовые', d: 'Сладкоежки с золотым пузиком', pr: 220, c: '#f0a828', soil: ['#d99c4c', '#c4863c', '#ac7032'], hole: '#fff2c8', grass: '#c4d860' },
  cosmo: { n: 'Космические', d: 'Роют в голубом геле', pr: 260, c: '#5a68ea', soil: ['#5cc4e8', '#48aedc', '#3a94cc'], hole: '#d4f8ff', grass: '#b18cff' },
  zefir: { n: 'Зефирные', d: 'Мягкие и вежливые', pr: 240, c: '#ff78ae', soil: ['#ecb4dc', '#dc9ccc', '#c886bc'], hole: '#fff4fb', grass: '#a8ecd0' }
};
const AROOM = { store: 'Кладовая', queen: 'Тронный зал', nurse: 'Детская', bed: 'Спальня', disco: 'Танцпол', tv: 'Кинозал', mush: 'Грибная ферма', lib: 'Библиотека', bath: 'Купальня' };
const ATREAS = { coin: ['монетку', 25], gem: ['драгоценный камень', 60], sock: ['чей-то носок', 10], bone: ['косточку динозавра', 40], key: ['ключ неизвестно от чего', 30] };
const ANAME = ['Антон', 'Жорик', 'Мура', 'Степан', 'Усик', 'Кроха', 'Листик', 'Гриша', 'Пятка', 'Зина', 'Тимка', 'Бусина', 'Кузя', 'Рулет', 'Муся', 'Фома', 'Крошка', 'Сеня', 'Лапка', 'Борис', 'Тучка', 'Ириска', 'Шпала', 'Пуговка', 'Вася', 'Ниточка', 'Гоша-младший', 'Клёпа', 'Семечко', 'Рита', 'Топ', 'Хвоя', 'Мотя', 'Щепка', 'Лёва', 'Точка'];
const ATXT = {
  dig: ['роет новый ход', 'копает и напевает', 'ищет клад, но говорит, что работает'], dirt: ['несёт землю наверх', 'выносит землю. Уже сотую'], hill: ['достраивает холмик'],
  food: ['бежит за вкусным', 'учуял еду и забыл обо всём'], carry: ['тащит крошку в кладовую', 'несёт еду. Почти не откусил'], egg: ['несёт яйцо, не дышит', 'переносит малыша в детскую'], feed: ['кормит малышей кашей', 'рассказывает малышам сказку'],
  sleep: ['спит и видит сахар', 'прилёг на минуточку'], disco: ['танцует всеми шестью ногами', 'показывает своё лучшее движение'], tv: ['смотрит кино про слона', 'боится, но смотрит'], mush: ['поливает грибы', 'разговаривает с грибом'], lib: ['читает книгу вверх ногами', 'ищет себя в энциклопедии'], bath: ['моет усики', 'пускает пузыри'],
  guard: ['охраняет вход', 'не пропускает подозрительных жуков'], walk: ['гуляет без дела', 'делает вид, что занят'], talk: ['сплетничает', 'обсуждает королеву шёпотом'], wave: ['машет вам лапкой', 'смотрит прямо на вас'], sad: ['голодный. Работать не может', 'смотрит на пустую кладовую'], parade: ['идёт в параде', 'марширует не в ногу'], bow: ['принёс королеве подарок'], queen: ['правит. И немного дремлет', 'раздаёт указания']
};
const _aplan = {};
function antPlan(seed) {
  if (_aplan[seed]) return _aplan[seed];
  const R = zrng(seed), r = (a, b) => a + R() * (b - a), mixA = a => a.map(v => [R(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]), N = [], rooms = {}, ex = Math.round(r(28, 60)), ph = r(0, 6), am = r(1.4, 3), mid = r(42, 46), sh = [0];
  N.push({ x: ex, y: ASF - .5, p: -1, d: 0 });
  const add = (x, y, p, o) => { N.push({ x, y, p, d: N[p].d + 1, ...o }); return N.length - 1; };
  const down = y => { let l = sh[sh.length - 1]; while (N[l].y < y - 1) { const ny = N[l].y + 2.4, k = Math.min(1, (ny - ASF) / 9); l = add(ex + (mid - ex) * k + Math.sin(ny * .3 + ph) * am * k, ny, l); sh.push(l); } return sh.reduce((a, i) => Math.abs(N[i].y - y) < Math.abs(N[a].y - y) ? i : a, 0); };
  const tunnel = (f, tx, ty) => { const { x, y } = N[f], n = Math.max(1, Math.ceil(Math.hypot(tx - x, ty - y) / 2.8)), w = r(-2.2, 2.2); let l = f; for (let i = 1; i <= n; i++) { const k = i / n; l = add(x + (tx - x) * k, y + (ty - y) * k + Math.sin(k * 3.14) * w, l); } return l; };
  const S0 = {}; [[25, 0], [39, 1], [53, 2]].forEach(([y, j]) => [[31, 0], [56, 1], [12, 2], [75, 3]].forEach(([x, i]) => { S0[j + '' + i] = [x + r(-1.5, 1.5), y + r(-1.6, 1.6)]; })); const used = {};
  const room = (k, s) => { const [x, y] = S0[s], j = s[0], i = +s[1], side = i % 2 ? 1 : -1, inn = i > 1 && used[j + '' + (i - 2)]; let f = inn ? N.length && (side > 0 ? rooms[inn].hi : rooms[inn].lo) : down(y - 1); f = tunnel(f, x - side * 5, y + 1); const a = add(x - side * 3.4, y, f, { r: 1 }), b = add(x, y, a, { r: 1 }), c = add(x + side * 3.4, y, b, { r: 1 }); used[s] = k; rooms[k] = { c: b, lo: side > 0 ? a : c, hi: side > 0 ? c : a, done: c, x, y }; N[c].room = k; };
  const sd = R() < .5 ? 0 : 1, free = s => !used[s]; room('store', '0' + sd); room('queen', '2' + (1 - sd)); const start = N.length; const rest = mixA(Object.keys(S0)), near = rest.filter(s => +s[1] < 2), order = ['nurse', 'bed', ...mixA(['disco', 'tv', 'mush', 'lib', 'bath'])];
  const dead = tr => { for (let q = 0; q < 60; q++) { const x = r(5, 83), y = r(23, 60); if (Object.values(S0).some(([a, b]) => Math.abs(a - x) < 9 && Math.abs(b - y) < 6.4)) continue; const f = N.reduce((a, n, i) => i && !n.r && Math.hypot(n.x - x, n.y - y) < Math.hypot(N[a].x - x, N[a].y - y) ? i : a, 1); if (Math.hypot(N[f].x - x, N[f].y - y) > 22) continue; N[tunnel(f, x, y)].tr = tr; return; } }, T0 = mixA(Object.keys(ATREAS));
  order.forEach((k, i) => { room(k, (i < 2 ? near : rest).find(free) || rest.find(free)); if (i % 2 || i > 3) { const t = T0.pop(); if (t) dead(t); } });
  return _aplan[seed] = { N, rooms, start, ex };
}
/* ---- муравей 18×13, смотрит вправо ---- */
const AHAT = { dig: '#ffc52e', nurse: '#ffffff', guard: '#5a68c8', chef: '#ffffff', party: '#ff5c93' };
const _ant = {};
function antSpr(k, o = {}) {
  const key = [k, o.f, o.hat, o.z, o.q, o.e].join(); if (_ant[key]) return _ant[key]; const K = AKIND[k], c = K.c, q0 = o.q ? 5 : 0;
  return _ant[key] = make(22 + q0 * 2, 18, g => {
    const X = q0 * 2, L = dk(c, .5); [[X + 7, 0], [X + 10, 1], [X + 13, 0]].forEach(([x, p]) => { const s = o.z ? 0 : (o.f + p) % 2 ? 2 : -1; g.l(x, 14, x + s, 17, L); });
    g.p(z => { z.e(X + 4.5 - q0, 12, 4.5 + q0, 3.8 + q0 * .32, c); z.e(X + 10, 13, 2.8, 2.4, c); }); if (o.q || k === 'honey') g.r(X + 2 - q0, 10, 3 + q0, 1, lt(c, .7)); if (o.q) [0, 4, 8].forEach(i => g.r(X - 2 + i, 9, 1, 6, dk(c, .3)));
    g.p(z => { z.e(X + 15, 9.5, 4.6, 4.4, lt(c, .12)); }); const h = o.f ? 1 : 0; g.l(X + 14, 5, X + 12 + h, 1, INK).l(X + 17, 5, X + 19 + h, 2, INK); g.r(X + 12 + h, 0, 2, 2, lt(c, .4)).r(X + 19 + h, 1, 2, 2, lt(c, .4));
    if (o.z) g.r(X + 15, 10, 3, 1, INK); else { g.r(X + 15, 7, 3, 4, '#ffffff'); g.r(X + 16 + (o.e === 'l' ? -1 : 0), 8, 2, 3, INK); g.r(X + 12, 8, 1, 3, '#ffffff'); } g.r(X + 13, 12, 2, 1, '#ff9ec0'); if (o.e === 'sad') g.r(X + 16, 12, 2, 1, INK);
    if (o.hat === 'dig') { g.p(z => { z.e(X + 14.5, 5.4, 4, 3, AHAT.dig); z.r(X + 11, 6, 9, 1, AHAT.dig); }, { sh: .1 }); g.r(X + 17, 4, 2, 2, '#ffffff'); }
    if (o.hat === 'nurse') { g.p(z => z.rr(X + 11, 2, 8, 4, '#ffffff', 1), { sh: 0 }); g.r(X + 14, 3, 3, 1, '#ff4f6d').r(X + 15, 2, 1, 3, '#ff4f6d'); }
    if (o.hat === 'guard') { g.p(z => { z.rr(X + 11, 1, 8, 5, '#d8474f', 1); }); g.r(X + 11, 5, 8, 1, '#ffd23f'); }
    if (o.hat === 'chef') g.p(z => { z.e(X + 13, 3, 3, 2.6, '#fff'); z.e(X + 17, 3, 3, 2.6, '#fff'); z.r(X + 12, 4, 6, 2, '#fff'); }, { sh: .08 });
    if (o.hat === 'party') g.p(z => z.poly([[X + 15, -2], [X + 19, 6], [X + 11, 6]], '#ff5c93'));
    if (o.q) g.a(X + 11, 1, ['Y..Y..Y', 'YYYYYYY', 'YRYYYRY'], { Y: '#ffd23f', R: '#ff4f86' });
  });
}
const ABIT = { dirt: '#8a5a3a', food: '#ffd890', leaf: '#6cc95a', egg: '#fffaf0', gift: '#ff7eb0' };
/* мебель в комнатах, стоит на полу по центру */
const _rf = {}, roomFur = (k, f) => _rf[k + f] || (_rf[k + f] = make(56, 30, g => ({
  queen() { g.p(q => q.rr(14, 25, 32, 5, '#ff7eb0', 1)); g.p(q => { q.rr(20, 4, 18, 22, '#ffd23f', 4); q.e(20, 5, 3, 3, '#ffd23f'); q.e(37, 5, 3, 3, '#ffd23f'); }); g.p(q => q.rr(23, 9, 12, 14, '#e8487a', 2)); g.a(26, 3, ['R.R', 'RRR', '.R.'], { R: '#ff4f86' }); },
  store() { [4, 38].forEach(x => { g.p(q => { q.r(x, 6, 2, 24, WD); q.r(x + 12, 6, 2, 24, WD); q.r(x, 12, 14, 2, WD); q.r(x, 21, 14, 2, WD); }); g.p(q => q.rr(x + 3, 6, 6, 6, '#ff8f6b', 1)); g.p(q => q.rr(x + 5, 15, 6, 6, '#8ee07a', 1)); }); },
  nurse() { [3, 21, 39].forEach((x, i) => { g.p(q => { q.rr(x, 20, 14, 7, ['#ffc4dc', '#c4e8ff', '#fff0a8'][i], 2); }); g.r(x + 1, 28, 3, 1, INK).r(x + 10, 28, 3, 1, INK); }); g.l(28, 0, 28, 5, INK); g.p(q => { q.a(20, 5 + f, FXA.star.map(r => r.replace(/X/g, 'Y')), { Y: '#ffd23f', y: '#fff' }); }); g.p(q => q.e(35, 8 - f, 3, 3, '#8fd8ff')); },
  bed() { [3, 31].forEach((x, i) => { g.p(q => { q.r(x, 6, 2, 24, WD); q.r(x + 20, 6, 2, 24, WD); }); [13, 24].forEach((y, j) => { g.p(q => q.rr(x + 1, y, 20, 4, ['#8fc8ff', '#ff9ec7', '#b18cff', '#8ee0c0'][i * 2 + j], 1)); g.r(x + 3, y - 1, 5, 2, '#ffffff'); }); }); },
  disco() { g.r(27, 0, 1, 3, INK); g.p(q => { q.e(28, 7, 5, 5, '#d8e0ff'); q.on(z => { for (let i = 0; i < 6; i++) z.r(23 + (i * 5 + f * 2) % 11, 3 + i * 2, 2, 1, ['#ff7eb0', '#7fe0ff', '#fff'][i % 3]); }); }); [1, 43].forEach(x => { g.p(q => q.rr(x, 12, 12, 18, '#5a4f9a', 1)); g.e(x + 6, 17, 2.4 + f * .6, 2.4 + f * .6, '#ff8fd0'); g.e(x + 6, 25, 3.4 + f * .6, 3.4 + f * .6, '#ff8fd0'); }); },
  tv() { g.p(q => q.rr(14, 1, 28, 18, '#4b4470', 2)); g.r(16, 3, 24, 14, f ? '#8fe0ff' : '#ffd0e8'); g.e(28, 11, 5, 4, '#9a9ac0'); g.r(32 + f, 10, 5, 2, '#9a9ac0'); g.r(26, 9, 1, 1, INK); g.r(27, 20, 3, 3, INK); [6, 24, 42].forEach(x => g.p(q => q.rr(x, 25, 9, 5, '#ff6f86', 2))); },
  mush() { [[6, 16, '#ff6f6f'], [20, 10, '#ffb35c'], [34, 17, '#b18cff'], [47, 13, '#ff8fc4']].forEach(([x, y, c], i) => { g.p(q => q.r(x - 1, y + 3, 4, 27 - y, '#fff4e0')); g.p(q => { q.e(x + 1, y + 2 + (i + f) % 2 * .5, 7, 5, c); }); g.r(x - 3, y, 2, 2, '#fff').r(x + 2, y - 1, 2, 2, '#fff').r(x + 5, y + 1, 1, 2, '#fff'); }); },
  lib() { [2, 36].forEach(x => { g.p(q => q.rr(x, 2, 18, 28, WD, 1)); [5, 13, 21].forEach((y, j) => { g.r(x + 2, y, 14, 6, '#6a4030'); for (let i = 0; i < 6; i++) g.r(x + 2 + i * 2.4, y + (i + j) % 2, 2, 6 - (i + j) % 2, ['#ff7eb0', '#7fd0ff', '#ffd23f', '#8ee07a', '#fff', '#b18cff'][(i + j) % 6]); }); }); g.p(q => q.e(28, 27, 7, 3, '#8ee0c0')); },
  bath() { g.p(q => { q.rr(10, 16, 36, 13, '#ffffff', 5); }, { sh: .14 }); g.r(13, 17, 30, 3, '#8fd8ff'); [[16, 14], [24, 12], [32, 14], [39, 13]].forEach(([x, y], i) => g.p(q => q.e(x, y - (i + f) % 2, 4, 3.4, '#f0fbff'), { sh: .06 })); g.p(q => q.r(44, 4, 2, 13, '#c0c4dc')); g.p(q => q.r(38, 3, 8, 3, '#c0c4dc')); }
}[k]())));
const TREAS = { coin: () => FX.coin, gem: () => _tr('gem', 9, 8, g => g.p(q => q.poly([[2, 0], [7, 0], [9, 3], [4.5, 8], [0, 3]], '#5ce8ff'), { lt: .7 })), sock: () => _tr('sock', 9, 10, g => { g.p(q => { q.r(3, 0, 5, 7, '#ff8f6b'); q.rr(0, 5, 8, 5, '#ff8f6b', 1); }); g.r(3, 1, 5, 1, '#fff').r(3, 3, 5, 1, '#fff'); }), bone: () => _tr('bone', 12, 7, g => g.p(q => { q.r(2, 2, 8, 3, '#fff8e4'); [[2, 1.5], [2, 5], [10, 1.5], [10, 5]].forEach(([x, y]) => q.e(x, y, 2, 2, '#fff8e4')); })), key: () => _tr('key', 12, 7, g => { g.p(q => { q.e(3, 3.5, 3, 3, '#ffd23f'); q.r(5, 3, 7, 2, '#ffd23f'); q.r(9, 4, 2, 3, '#ffd23f'); }); g.r(2, 3, 2, 2, INK); }) };
const _trs = {}, _tr = (k, w, h, f) => _trs[k] || (_trs[k] = make(w, h, f));

/* ---- земля с выкопанными ходами ---- */
const nodeXY = n => [n.x * AC, (n.y + (n.r ? 2.9 : .9)) * AC];
function antSoil(l) {
  const K = AKIND[l.k], R = zrng(l.seed + 5), o = newCanvas(AGW, AGH), x = o.getContext('2d'), y0 = ASF * AC, a = R() * 6, b = R() * 6; const C = K.soil.map(rgb), im = x.createImageData(AGW, AGH);
  for (let y = y0; y < AGH; y++) for (let X = 0; X < AGW; X++) { const s = Math.sin(X * .022 + a) * 9 + Math.sin(X * .05 + b) * 4, h = y + s, z = h < 128 ? 0 : h < 190 ? 1 : 2, q = tHash(X >> 1, y >> 1) % 97, m = q < 5 ? 1.09 : q < 11 ? .92 : 1, p = (y * AGW + X) * 4; for (let i = 0; i < 3; i++) im.data[p + i] = Math.min(255, C[z][i] * m); im.data[p + 3] = 255; }
  x.putImageData(im, 0, 0);
  for (let i = 0; i < 46; i++) { const X = R() * AGW, Y = y0 + 14 + R() * (AGH - y0 - 20), r = 1.5 + R() * 4; x.fillStyle = dk(K.soil[2], .3); pix(x, X, Y + 1, r + 1, r * .8 + 1); x.fillStyle = [lt(K.soil[0], .35), '#c8c0d8', '#e8dcc8'][i % 3]; pix(x, X, Y, r, r * .8); }
  for (let i = 0; i < 9; i++) { let X = R() * AGW, Y = y0 + 4; x.fillStyle = lt(K.soil[0], .4); for (let j = 0; j < 14 + R() * 20; j++) { X += R() * 4 - 2; Y += 1.6; x.fillRect(Math.round(X), Math.round(Y), 2, 2); } }
  x.fillStyle = K.grass; x.fillRect(0, y0, AGW, 5); x.fillStyle = dk(K.grass, .2); for (let i = 0; i < AGW; i += 2) { const h = tHash(i, 3) % 5; x.fillRect(i, y0 + 5, 2, h); } x.fillStyle = K.grass; for (let i = 0; i < AGW; i += 4) { const h = 2 + tHash(i, 7) % 6; x.fillRect(i, y0 - h, 2, h); }
  return o;
}
function antCave(l, dug) {
  const K = AKIND[l.k], { N } = antPlan(l.seed), o = antSoil.c && antSoil.id === l.seed + l.k ? antSoil.c : (antSoil.id = l.seed + l.k, antSoil.c = antSoil(l)), cv = newCanvas(AGW, AGH), x = cv.getContext('2d'); x.drawImage(o, 0, 0);
  const each = (gr, dx, dy) => { for (let i = 0; i < Math.min(dug, N.length); i++) { const n = N[i], p = N[n.p]; if (p) { const m = Math.ceil(Math.hypot(n.x - p.x, n.y - p.y) / .9); for (let j = 0; j <= m; j++) pix(x, (p.x + (n.x - p.x) * j / m) * AC + dx, (p.y + (n.y - p.y) * j / m) * AC + dy, 8 + gr, 8 + gr); } if (n.r) pix(x, n.x * AC + dx, n.y * AC + dy, 20 + gr, 17 + gr); } };
  x.save(); x.beginPath(); x.rect(0, ASF * AC - 3, AGW, AGH); x.clip(); x.fillStyle = dk(K.soil[2], .5); each(3, 0, 0); x.fillStyle = mix(K.hole, K.soil[2], .45); each(0, 0, 0); x.fillStyle = K.hole; each(-1.6, 0, 1.6); x.restore(); return cv;
}

class AntSim {
  constructor(l) {
    this.l = l; this.p = antPlan(l.seed); this.N = this.p.N; this.cr = []; this.br = []; this.pr = 0; this.qt = rnd(5, 14); this.ev = rnd(25, 40); this.hop = {}; for (let i = 0; i < l.eggs; i++) this.br.push({ s: 'n', t: rnd(0, 25), i }); this.ants = []; for (let i = 0; i < l.num; i++) this.spawn(i);
    this.q = { x: this.at(this.p.rooms.queen.c)[0], n: 'Королева ' + ['Аделаида', 'Матильда', 'Феодора', 'Изольда', 'Клеопатра'][l.seed % 5], queen: 1 }; this.paint();
  }
  paint() { this.map = antCave(this.l, this.l.dug); }
  at(i) { return nodeXY(this.N[i]); }
  has(k) { return this.l.dug > this.p.rooms[k].done; }
  spawn(i, n) {
    const l = this.l, R = zrng(l.seed + i * 91), role = ['dig', 'food', 'dig', 'nurse', 'dig', 'guard', 'fun', 'food'][i % 8]; if (n === undefined) n = ri(0, l.dug - 1); const [x, y] = this.at(n);
    const a = { i, n: ANAME[(l.seed + i * 5) % ANAME.length], role, x, y, at: n, q: [], act: 'walk', txt: '', d: R() < .5 ? 1 : -1, rot: 0, ph: R() * 9, v: .85 + R() * .35 }; this.ants.push(a); return a;
  }
  /* дерево ходов: поднимаемся до общего узла и спускаемся */
  route(a, to, x) {
    const N = this.N, A = [], B = []; let i = a.at === 's' ? 0 : a.at, j = to === 's' ? 0 : to; const P0 = a.at === 's' ? [this.at(0)] : []; while (i !== j) { if (N[i].d >= N[j].d) { i = N[i].p; A.push(i); } else { B.unshift(j); j = N[j].p; } }
    const o = a.i % 3 - 1, L = P0.concat([...A, ...B].map(k => { const [X, Y] = this.at(k); return N[k].r ? [X, Y] : [X + o * 1.5, Y + o]; })); if (to === 's') { if (a.at !== 's') L.push(this.at(0)); L.push([x, ASY]); } else if (N[to].r) L.push([this.at(to)[0] + rnd(-9, 9), this.at(to)[1]]); a.at = to; return L;
  }
  go(to, x) { return { to, x }; }
  do(a, txt, steps) { a.act = txt; a.txt = pick(ATXT[txt] || ['']); a.q = steps; a.path = null; }
  room(k) { const r = this.p.rooms[k]; return pick([r.lo, r.c, r.hi]); }
  label(a, k) { return { f: () => { a.act = k; a.txt = pick(ATXT[k]); } }; }
  assign(a) {
    const l = this.l, go = this.go, crumb = this.cr.find(c => c.land && c.left > 0), hungry = l.food < 4 && !crumb; a.bit = null; a.hat = a.role === 'dig' || a.role === 'nurse' || a.role === 'guard' ? a.role : null;
    if (crumb && (a.role === 'food' || Math.random() < .7)) { crumb.left--; crumb.wait++; return this.do(a, 'food', [go('s', crumb.x + rnd(-9, 9)), { w: .5, a: 'bite' }, { f: () => { crumb.wait--; crumb.bits--; a.bit = 'food'; a.act = 'carry'; a.txt = pick(ATXT.carry); Snd.tone(rnd(700, 900), .03, 'square', .03); if (crumb.bits <= 0) this.cr = this.cr.filter(c => c !== crumb); } }, { d: () => this.room('store') }, { w: .4, a: 'bite' }, { f: () => { a.bit = null; l.food = Math.min(100, l.food + 3); this.fed(); } }]); }
    if (hungry && Math.random() < .8) return this.do(a, 'sad', [go(this.room('store')), { w: rnd(3, 6), a: 'sad' }]);
    if (a.role === 'dig' && l.dug < this.N.length && Math.random() < .84) return this.dig(a);
    if (a.role === 'nurse') { const e = this.br.find(b => b.s === 'q'), nr = this.has('nurse') ? 'nurse' : 'queen'; if (e && nr === 'nurse') { e.s = 'w'; return this.do(a, 'egg', [go(this.room('queen')), { w: .6 }, { f: () => { e.s = 'c'; a.bit = 'egg'; } }, { d: () => this.room('nurse') }, { w: .5 }, { f: () => { a.bit = null; e.s = 'n'; } }]); } if (Math.random() < .6) return this.do(a, 'feed', [go(this.room('store')), { w: .6, a: 'bite' }, { f: () => { a.bit = 'food'; } }, { d: () => this.room(nr) }, { w: rnd(2, 4), a: 'bite' }]); }
    if (a.role === 'guard' && Math.random() < .55) return this.do(a, 'guard', [go('s', this.p.ex * AC + (a.i % 2 ? 22 : -22)), { w: rnd(6, 12), a: 'guard' }]);
    const o = [['walk', 2], ['wave', 1.4], ['talk', 1.6], ['bow', .6], ...['bed', 'disco', 'tv', 'mush', 'lib', 'bath'].filter(k => this.has(k)).map(k => [k, 2])]; let r = Math.random() * o.reduce((s, q) => s + q[1], 0); const k = o.find(q => (r -= q[1]) < 0)[0];
    if (k === 'walk') return this.do(a, 'walk', Math.random() < .4 ? [go('s', rnd(20, AGW - 20)), { w: rnd(1, 3) }] : [go(ri(0, l.dug - 1)), { w: rnd(.5, 2) }]);
    if (k === 'wave') return this.do(a, 'wave', [go(this.room(pick(['store', 'queen']))), { w: 2.6, a: 'wave' }]);
    if (k === 'bow') return this.do(a, 'bow', [go('s', rnd(30, AGW - 30)), { w: .8, a: 'bite' }, { f: () => { a.bit = 'gift'; } }, { d: () => this.room('queen') }, { w: 1.6, a: 'wave' }, { f: () => { a.bit = null; fx('mini', this.gx(this.q.x), this.gy(this.at(this.p.rooms.queen.c)[1] - 24), 2); } }]);
    if (k === 'talk') { const b = this.ants.find(z => z !== a && z.at !== 's' && z.q[0] && z.q[0].w > 1.5 && z.act !== 'sleep'); if (b) return this.do(a, 'talk', [go(b.at), { w: rnd(2, 4), a: 'talk' }]); return this.do(a, 'walk', [go(ri(0, l.dug - 1))]); }
    const t = k === 'bed' ? 'sleep' : k; if (k === 'disco') a.hat = 'party'; if (k === 'mush') a.hat = 'chef'; return this.do(a, t, [go(this.room(k)), { w: rnd(5, 10), a: t }]);
  }
  dig(a) {
    const l = this.l; this.do(a, 'dig', [{ d: () => l.dug < this.N.length ? this.N[l.dug].p : 0 }, { w: 1.5, a: 'dig' }, { f: () => {
      const n = this.N[l.dug]; if (!n || n.p !== a.at) { a.q = []; return; } this.pr += n.r ? .5 : 1; const [X, Y] = [n.x * AC, n.y * AC]; fx('dust', this.gx(X), this.gy(Y), 4, { vx: 26, vy: -14, g: 60, life: .5 }); if (this.pr >= 1) { this.pr = 0; l.dug++; l.food = Math.max(0, l.food - .15); this.paint(); this.opened(n, X, Y); } a.bit = 'dirt'; a.act = 'dirt'; a.txt = pick(ATXT.dirt);
    } }, { d: () => 's', x: () => this.p.ex * AC + pick([-1, 1]) * rnd(12, 34) }, { w: .4 }, { f: () => { a.bit = null; l.hill = Math.min(300, l.hill + 1); } }]);
  }
  opened(n, X, Y) {
    if (n.tr) { const [t, c] = ATREAS[n.tr]; coins(c); Snd.play('magic'); fx('star', this.gx(X), this.gy(Y), 10, { vx: 40, vy: -20 }); toast(`Муравьи откопали ${t}! +${c}`, src(TREAS[n.tr]())); }
    if (n.room) { Snd.play('win'); fx('star', this.gx(X), this.gy(Y), 12, { vx: 50, vy: -20 }); toast(`Готова комната: ${AROOM[n.room].toLowerCase()}!`, src(antSpr(this.l.k, { f: 0, hat: 'dig' }))); renderSheet(); }
    if (this.l.dug >= this.N.length) { giveSticker(); toast('Колония выкопала всё, что задумала!'); }
  }
  gx(x) { return x + GLX; } gy(y) { return y + GLY; }
  fed() { if (T - (this.ft || 0) > .3) { this.ft = T; renderSheet(); } }
  drop(k) { if (this.l.food + this.cr.reduce((s, c) => s + c.bits * 3, 0) > 96) return 'Кладовая полная до потолка!'; this.cr.push({ k, x: rnd(40, AGW - 40), y: -10, v: 0, bits: 9, left: 9, wait: 0 }); Snd.play('fall'); for (const a of this.ants) if (a.role !== 'nurse' && !a.bit && a.q[0] && a.q[0].w > 1) { a.q = []; this.hop[a.i] = T; } }
  leave() { const l = this.l; l.food = Math.min(100, l.food + this.cr.reduce((s, c) => s + c.bits * 3, 0) + this.ants.filter(a => a.bit === 'food' && a.act === 'carry').length * 3); l.eggs = this.br.length; l.num = this.ants.length; }
  parade() { const A = this.ants.filter(a => !a.bit && a.q[0] && a.q[0].w).slice(0, 8), t0 = this; if (A.length < 5) return; const room = this.p.rooms.queen.c; let ready = 0; const far = pick(Object.keys(this.p.rooms).filter(k => k !== 'queen' && this.has(k))); toast('Парад! Все за флажком!', src(antSpr(this.l.k, { f: 0, q: 1 }))); A.forEach((a, i) => { a.hat = 'party'; this.do(a, 'parade', [this.go(room), { f: () => { ready++; } }, { u: () => ready >= A.length || !t0.ants, max: 12 }, { w: .1 + i * .42 }, { f: () => { a.flag = i === 0; if (!i) Snd.seq([523, 523, 659, 784, 659, 784], .12, 'square', .05); } }, this.go(this.p.rooms[far].c), this.go('s', this.p.ex * AC + 60 - i * 8), { w: 1.4, a: 'wave' }, { f: () => { a.flag = 0; } }]); }); }
  update(dt) {
    const l = this.l; if ((this.ev -= dt) < 0) { this.ev = rnd(60, 100); if (l.food > 20) this.parade(); }
    if ((this.qt -= dt) < 0) { this.qt = rnd(18, 32); if (l.food > 25 && this.br.length < 8 && this.ants.length + this.br.length < AMAX) { this.br.push({ s: this.has('nurse') ? 'q' : 'n', t: 0, i: this.br.length }); Snd.tone(900, .06, 'sine', .08, 0, 1300); } }
    for (const b of this.br) if (b.s === 'n' && l.food > 4) b.t += dt; const h = this.br.find(b => b.t > 32); if (h) { this.br.splice(this.br.indexOf(h), 1); const a = this.spawn(this.ants.length, this.has('nurse') ? this.p.rooms.nurse.c : this.p.rooms.queen.c); a.born = T; l.num = this.ants.length; l.food = Math.max(0, l.food - 1); Snd.play('pet'); fx('mini', this.gx(a.x), this.gy(a.y - 12), 4); toast(`Родился муравей по имени ${a.n}`, src(antSpr(l.k, { f: 0 }))); renderSheet(); }
    for (const c of this.cr) if (!c.land) { c.v += 420 * dt; c.y += c.v * dt; if (c.y > ASY + 2) { c.y = ASY + 2; c.land = 1; Snd.play('land'); fx('dust', this.gx(c.x), this.gy(c.y), 5, { vx: 30, vy: -8, life: .4 }); } }
    for (const a of this.ants) this.step(a, dt);
  }
  step(a, dt) {
    const s = a.q[0]; a.mv = false; if (!s) return this.assign(a);
    if (s.f) { a.q.shift(); return s.f(); } if (s.u) { s.t = (s.t || 0) + dt; if (s.u() || s.t > s.max) a.q.shift(); return; }
    if (s.w !== undefined) { a.do = s.a; a.rot = 0; s.w -= dt; if (s.a === 'dig' && Math.random() < dt * 5) { fx('dust', this.gx(a.x + a.d * 8), this.gy(a.y - 5), 1, { vx: 20, vy: -10, g: 50, life: .3 }); } if (s.a === 'sleep' && Math.random() < dt * .7) fx('z', this.gx(a.x + 6), this.gy(a.y - 18), 1, { vy: -8, vx: 3, life: 1.5, w: 1 }); if (s.a === 'disco' && Math.random() < dt * .5) fx(pick(['note', 'note2']), this.gx(a.x), this.gy(a.y - 20), 1, { vy: -12, life: 1.2, w: 1 }); if (s.a === 'bath' && Math.random() < dt) fx('bub', this.gx(a.x), this.gy(a.y - 18), 1, { vy: -10, life: 1.4 }); if (s.w <= 0) { a.do = null; a.q.shift(); } return; }
    if (!a.path) { const to = s.d ? s.d() : s.to; a.path = this.route(a, to, typeof s.x === 'function' ? s.x() : s.x); }
    let st = (this.l.food < 4 ? 20 : a.act === 'food' ? 62 : a.act === 'parade' ? 40 : 40 * a.v) * dt; a.mv = true; while (st > 0 && a.path.length) { const [x, y] = a.path[0], dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy); if (d > .4) { if (Math.abs(dx) > .3) a.d = Math.sign(dx); a.rot = Math.abs(dy) > Math.abs(dx) * 1.3 ? Math.sign(dy) : 0; } if (d <= st) { a.x = x; a.y = y; st -= d; a.path.shift(); } else { a.x += dx / d * st; a.y += dy / d * st; st = 0; } } if (!a.path.length) { a.path = null; a.q.shift(); }
  }
  drawAnt(c, a) {
    const z = a.do === 'sleep', f = a.mv ? Math.floor(T * 9 + a.ph) % 2 : ['bite', 'dig', 'talk', 'disco'].includes(a.do) ? Math.floor(T * 7 + a.ph) % 2 : Math.floor(T * 1.3 + a.ph) % 2, s = antSpr(this.l.k, { f, hat: a.hat, z, e: a.do === 'sad' ? 'sad' : a.do === 'wave' ? 'l' : 0 }); let x = Math.round(a.x), y = Math.round(a.y), k = a.born && T - a.born < 40 ? .7 : 1;
    if (a.do === 'disco') { y -= Math.floor(Math.abs(Math.sin(T * 7 + a.ph)) * 6); } if (a.do === 'wave' || T - (this.hop[a.i] || -9) < .4) y -= Math.floor(Math.abs(Math.sin(T * 9)) * 5); const d = a.do === 'disco' ? Math.sin(T * 5 + a.ph) > 0 ? 1 : -1 : a.d;
    c.save(); c.translate(x, y); if (a.rot) { c.translate(0, -4); c.rotate(a.rot * d * Math.PI / 2); c.translate(0, 4); } c.scale(d * k, k); c.drawImage(s, -12, -17);
    if (a.bit) { const b = a.bit === 'egg' ? [6, 7] : [6, 6]; c.fillStyle = INK; pix(c, 9, -20, b[0] / 2 + 1.5, b[1] / 2 + 1.5); c.fillStyle = ABIT[a.bit]; pix(c, 9, -20, b[0] / 2 + .5, b[1] / 2 + .5); } if (a.do === 'lib') { c.fillStyle = INK; c.fillRect(6, -9, 9, 7); c.fillStyle = '#ff8fb8'; c.fillRect(7, -8, 7, 5); } if (a.do === 'guard') { c.fillStyle = INK; c.fillRect(9, -24, 2, 22); c.fillStyle = '#c8d0e8'; pix(c, 10, -25, 2.4, 3); } if (a.flag) { c.fillStyle = INK; c.fillRect(8, -34, 2, 22); c.fillStyle = '#ff5c93'; c.fillRect(10, -34 + Math.floor(T * 6) % 2, 13, 8); } c.restore();
    if (a.do === 'talk') { c.fillStyle = INK; pix(c, x + 6, y - 26, 8, 6); c.fillStyle = '#fff'; pix(c, x + 6, y - 26, 7, 5); c.fillStyle = INK; for (let i = 0; i <= Math.floor(T * 3) % 3; i++) c.fillRect(x + 1 + i * 4, y - 27, 2, 2); }
  }
  draw(c) {
    const l = this.l, R = this.p.rooms, K = AKIND[l.k]; c.drawImage(skySprite(tod(), false), 8, 24, 176, 34, 0, 0, AGW, 68);
    /* холмик растёт от вынесенной земли */
    const hh = Math.min(30, 11 + l.hill * .14), ex = this.p.ex * AC; [[-1, 1], [1, .8]].forEach(([s, k]) => { c.fillStyle = dk(K.soil[0], .3); pix(c, ex + s * 22, ASY + 4, 21, hh * k + 2); c.fillStyle = K.soil[0]; pix(c, ex + s * 22, ASY + 5, 19, hh * k); c.fillStyle = lt(K.soil[0], .3); pix(c, ex + s * 20 - 4, ASY + 4 - hh * k * .4, 7, hh * k * .3); });
    [[24, 0], [70, 1], [286, 2], [326, 3], [150, 3], [230, 0]].forEach(([x, k]) => { if (Math.abs(x - ex) > 42) c.drawImage(TFLW[k][Math.floor(T * 1.4 + x) % 2], x, ASY - 10); });
    c.drawImage(this.map, 0, 0); const f = Math.floor(T * 2.5) % 2;
    for (const k in R) if (this.has(k)) { const [x, y] = this.at(R[k].c), s = roomFur(k, f); c.drawImage(s, Math.round(x - 29), Math.round(y - 29)); if (k === 'store') { const n = Math.ceil(l.food / 6); for (let i = 0; i < n; i++) { const row = i < 7 ? 0 : i < 12 ? 1 : i < 16 ? 2 : 3, ix = i - [0, 7, 12, 16][row]; c.fillStyle = INK; pix(c, x - 15 + row * 2.6 + ix * 5, y - 2 - row * 4, 3.4, 3.4); c.fillStyle = ['#ffd890', '#ff9ec0', '#a8e080', '#fff4d0'][(i * 3) % 4]; pix(c, x - 15 + row * 2.6 + ix * 5, y - 2 - row * 4, 2.4, 2.4); } } if (k === 'disco' && this.ants.some(a => a.do === 'disco')) { c.globalAlpha = .3; for (let i = 0; i < 4; i++) { c.fillStyle = ['#ff5cb0', '#ffe05c', '#6cc4ff', '#7fe04e'][(i + Math.floor(T * 4)) % 4]; pix(c, x + Math.sin(T * 2 + i * 1.7) * 26, y - 8, 7, 4); } c.globalAlpha = 1; } }
    this.N.forEach((n, i) => { if (!n.tr || i < l.dug) return; if (i > l.dug + 26) return; const s = TREAS[n.tr](); c.globalAlpha = .9; c.drawImage(s, Math.round(n.x * AC - s.width / 2), Math.round(n.y * AC - s.height / 2)); c.globalAlpha = 1; });
    const nr = this.has('nurse') ? 'nurse' : 'queen', [nx, ny] = this.at(R[nr].c); this.br.filter(b => b.s === 'n').forEach((b, i) => { const X = nx - 20 + i * 6, Y = ny - 9 - (b.t > 26 && Math.floor(T * 12) % 2); c.fillStyle = INK; pix(c, X, Y, 4, 5); c.fillStyle = '#fffaf0'; pix(c, X, Y, 3, 4); c.fillStyle = '#ffd0e0'; c.fillRect(X - 1, Y, 2, 1); });
    const Q = antSpr(l.k, { q: 1, f: Math.floor(T * 1.2) % 2, z: l.food < 4 ? 0 : (T % 23) > 17, e: l.food < 4 ? 'sad' : 0 }), qy = this.at(R.queen.c)[1]; c.drawImage(Q, Math.round(this.q.x - 17), Math.round(qy - 24)); this.q.y = qy - 6; this.br.filter(b => b.s === 'q' || b.s === 'w').forEach((b, i) => { c.fillStyle = INK; pix(c, this.q.x - 22 - i * 6, qy - 3, 4, 5); c.fillStyle = '#fffaf0'; pix(c, this.q.x - 22 - i * 6, qy - 3, 3, 4); });
    this.cr.forEach(k => { const s = SNACK.ant[k.k].cv(), z = .55 + k.bits / 9 * .45; c.drawImage(s, Math.round(k.x - s.width * z / 2), Math.round(k.y - s.height * z), Math.round(s.width * z), Math.round(s.height * z)); });
    this.ants.forEach(a => this.drawAnt(c, a));
  }
  tap(x, y) { let b = null, bd = 17; for (const a of [this.q, ...this.ants]) { const d = Math.hypot(a.x - x, a.y - 7 - y) - (a.queen ? 6 : 0); if (d < bd) { bd = d; b = a; } } if (b) return b; for (const k in this.p.rooms) if (this.has(k)) { const r = this.p.rooms[k]; if (Math.abs(r.x * AC - x) < 32 && Math.abs(r.y * AC - y) < 18) return { room: k }; } return null; }
  text(a) { return a.queen ? `${a.n} ${ATXT.queen[Math.floor(T / 6) % 2]}` : `${a.n} ${a.txt}`; }
  poke(a) { if (a.queen) { fx('heart', this.gx(a.x), this.gy(a.y - 20), 3); return; } this.hop[a.i] = T; }
  stats() { const l = this.l; return [['Муравьёв', this.ants.length], ['Яиц', this.br.length], ['Комнат', `${Object.keys(this.p.rooms).filter(k => this.has(k)).length} из ${Object.keys(AROOM).length}`], ['Выкопано', Math.round(l.dug / this.N.length * 100) + '%']]; }
  people() { return [this.q, ...this.ants].slice(0, 14).map(a => [a.queen ? 'q' : a.i, a.n, antSpr(this.l.k, { f: 0, q: a.queen ? 1 : 0, hat: a.queen ? 0 : a.role === 'food' || a.role === 'fun' ? 0 : a.role })]); }
  find(i) { return i === 'q' ? this.q : this.ants[+i]; }
}
