'use strict';
/* ---------- новые формы питомца и правила, кто в кого вырастает ---------- */
/* шапочка-купол: верхняя половина овала */
const domeQ = (q, cx, y, rx, ry, c) => { for (let i = 0; i <= ry; i++) { const w = Math.sqrt(Math.max(0, 1 - (i / ry) ** 2)) * rx; if (w >= 1) q.r(Math.round(cx - w), Math.round(y - i), Math.round(w * 2), 1, c); } };
Object.assign(SPEC, {
  semka: { n: 'Сёмка', st: 1, head: [10, 9], main: '#b4e68a', acc: '#4fae5a', eye: '#2c7d3e', m: 'smile', leg: 2,
    d: 'Семечко с характером. Поливать какао.',
    ears: (q, A) => { q.l(A.cx, A.top + 1, A.cx, A.top - 4, '#4fae5a', 2); q.e(A.cx - 4, A.top - 6 + A.wig, 4.4, 2.8, '#7cd86a'); q.e(A.cx + 5, A.top - 6, 4.4, 2.8, '#7cd86a'); },
    mark: (g, A, C) => g.e(A.cx, A.hy + 6, 6, 3, C.light) },
  snezhok: { n: 'Снежок', st: 1, head: [10, 9], main: '#f2f9ff', acc: '#8fc4f4', eye: '#3a7ac8', m: 'cat', leg: 2,
    d: 'Не тает, даже если обнять. Проверено.',
    ears: (q, A) => { [-1, 1].forEach(s => q.e(A.cx + s * 10, A.hy - 1 + (s > 0 ? A.wig : 0), 3.6, 4.4, '#ff8fb4')); for (let x = -8; x <= 8; x++) q.r(A.cx + x, A.top - 2 + Math.round(x * x / 22), 1, 2, '#ff8fb4'); } },
  pushok: { n: 'Пушок', st: 2, head: [13, 11], body: [8, 6], main: '#ffe45c', acc: '#ff9a3d', eye: '#8a5a10', m: 'smile',
    d: 'Пищит во сне и очень этим гордится.',
    ears: (q, A, C) => { q.e(A.cx - 2, A.top - 1, 2.4, 4, C.main); q.e(A.cx + 2, A.top - 2 + A.wig, 2.4, 4.4, C.main); }, foot: '#ff9a3d',
    behind: (q, A) => [-1, 1].forEach(s => q.e(A.cx + s * 11, A.by - 8 + A.wig, 5, 4, '#ffd02e')), tail: (q, A) => q.poly([[A.cx + 6, A.by - 8], [A.cx + 14, A.by - 13 + A.wig], [A.cx + 12, A.by - 5]], '#ffd02e'),
    bmark: (g, A, C) => g.e(A.cx, A.by - 6, 5, 5, C.light), over: (g, A) => g.p(q => q.poly([[A.cx - 3 + A.lk, A.mo - 3], [A.cx + 4 + A.lk, A.mo - 3], [A.cx + .5 + A.lk, A.mo + 1]], '#ff9a3d'), { sh: 0 }) },
  oreshek: { n: 'Орешек', st: 2, head: [13, 11], body: [7, 5], main: '#e8b878', acc: '#8a5a34', eye: '#5a3010', m: 'cat', topUp: 7,
    d: 'Твёрдый снаружи, мягкий к друзьям.',
    over: (g, A) => { g.p(q => { q.r(A.cx - 1, A.top - 9, 3, 6, '#6a4224'); domeQ(q, A.cx, A.top + 4, 15, 9, '#9a6a3c'); q.on(z => { for (let y = 0; y < 9; y += 3) for (let x = -14; x < 15; x += 5) z.r(A.cx + x + y % 2 * 2, A.top + 3 - y, 2, 1, '#6a4224'); }); }); g.p(q => q.e(A.cx + 6, A.top - 7 + A.wig, 4, 2.4, '#7cd86a')); } },

  zaylik: { n: 'Зайлик', st: 3, head: [15, 12], body: [8, 6], main: '#fff2f6', acc: '#ff8fb8', eye: '#c0327a', m: 'cat',
    d: 'Слышит, как открывают холодильник у соседей.',
    ears: ears.bunny(11, 4), mark: (g, A, C) => g.e(A.cx + A.lk, A.hy + 9, 8, 4, '#ffffff'), tail: (q, A) => q.e(A.cx + 9, A.by - 6, 4, 4, '#ffffff'), bmark: (g, A) => g.a(Math.round(A.cx) - 2, A.by - 9, ['.R.R.', 'RRRRR', '.RRR.', '..R..'], { R: '#ff8fb8' }) },
  morzhik: { n: 'Моржик', st: 3, head: [16, 12], body: [10, 6], main: '#9fb6e0', acc: '#5f78b0', eye: '#2a4488', m: 'flat', wide: 1,
    d: 'Моется с ледяной водой и поёт.',
    behind: (q, A) => [-1, 1].forEach(s => q.e(A.cx + s * 13, A.by - 7 + A.wig, 6, 3, '#7f98c8')), foot: '#7f98c8',
    mark: (g, A) => { [-1, 1].forEach(s => g.e(A.cx + s * 4 + A.lk, A.mo, 5.4, 4, '#e8f0ff')); g.r(A.cx - 1 + A.lk, A.mo - 4, 3, 2, '#3a4a80'); }, bmark: (g, A, C) => g.e(A.cx, A.by - 6, 7, 5, C.light),
    over: (g, A) => { [-4, 3].forEach(x => g.p(q => q.poly([[A.cx + x + A.lk, A.mo + 2], [A.cx + x + 3 + A.lk, A.mo + 2], [A.cx + x + 1.5 + A.lk, A.mo + 8]], '#ffffff'), { sh: 0 })); } },
  korzhik: { n: 'Коржик', st: 3, head: [15, 12], body: [10, 6], main: '#f2a654', acc: '#c9762c', eye: '#5a3010', m: 'tongue',
    d: 'Короткие лапы, длинные планы.',
    ears: ears.cat(11, 6), mark: (g, A) => { g.poly([[A.cx - 2 + A.lk, A.top], [A.cx + 3 + A.lk, A.top], [A.cx + 4 + A.lk, A.hy + 4], [A.cx - 3 + A.lk, A.hy + 4]], '#fff8ee'); g.e(A.cx + A.lk, A.hy + 8, 9, 6, '#fff8ee'); }, bmark: (g, A) => g.e(A.cx, A.by - 6, 6, 6, '#fff8ee'), foot: '#fff8ee',
    tail: (q, A, C) => { q.e(A.cx + 12, A.by - 8 + A.wig, 4.4, 4, C.main); q.e(A.cx + 14, A.by - 10 + A.wig, 2, 2, '#fff8ee'); } },

  morkosha: { n: 'Моркоша', st: 4, head: [16, 13], body: [9, 7], main: '#ff9d4d', acc: '#4fb04a', eye: '#a03a10', m: 'big',
    d: 'Полезный со всех сторон, даже в профиль.',
    ears: (q, A, C) => { ears.bunny(11, 4)(q, A, { main: C.main, in: '#ffd0a0' }); [[-4, 6], [0, 9], [4, 6]].forEach(([x, h], i) => q.e(A.cx + x, A.top - h / 2 + (i === 1 ? A.wig : 0), 2.4, h * .8, i % 2 ? '#7cd86a' : '#4fb04a')); },
    mark: (g, A) => { [[-13, -2, 5], [9, 3, 5], [-12, 6, 4], [-3, -9, 5]].forEach(([x, y, w]) => g.r(A.cx + x, A.hy + y, w, 1, '#d9702a')); }, tail: (q, A) => { q.e(A.cx + 11, A.by - 9 + A.wig, 3, 5, '#4fb04a'); q.e(A.cx + 14, A.by - 7, 4, 3, '#7cd86a'); } },
  mochik: { n: 'Мочик', st: 4, head: [18, 13], body: [11, 6], main: '#fffaf4', acc: '#ffb0c8', eye: '#b03a6a', m: 'cat', wide: 1,
    d: 'Тянется, липнет и никого не отпускает.',
    ears: (q, A, C) => { ears.bunny(8, 3.6)(q, A, C); [-1, 1].forEach(s => q.e(A.cx + s * 14, A.hy + 6, 7, 6, C.main)); }, mark: (g, A) => { [-9, 9].forEach(x => g.e(A.cx + x, A.top + 3, 4, 2, '#ffe0ea')); g.e(A.cx + A.lk, A.hy + 11, 14, 2, '#ffe8ee'); },
    bmark: (g, A) => { g.r(A.cx - 14, A.by - 9, 28, 6, '#5a8a5c'); g.r(A.cx - 14, A.by - 9, 28, 1, '#8ac07a'); } },
  kitosha: { n: 'Китоша', st: 4, head: [19, 13], body: [10, 6], main: '#5c9ef4', acc: '#a8e4ff', eye: '#1c4a9a', m: 'smile', wide: 1,
    d: 'Носит фонтан с собой. Зонтик тоже.',
    ears: (q, A, C) => { q.r(A.cx, A.top - 6, 2, 8, C.acc); q.e(A.cx - 4, A.top - 8 + A.wig, 4, 2.6, C.acc); q.e(A.cx + 6, A.top - 8, 4, 2.6, C.acc); [-1, 1].forEach(s => q.e(A.cx + s * 20, A.hy + 5 + (s > 0 ? A.wig : 0), 5, 3, '#3f7cd8')); },
    mark: (g, A) => { g.e(A.cx + A.lk, A.hy + 11, 15, 6, '#eaf6ff'); [-8, -4, 4, 8].forEach(x => g.r(A.cx + x + A.lk, A.hy + 9, 1, 5, '#b4d4f4')); }, bmark: (g, A) => g.e(A.cx, A.by - 6, 7, 5, '#eaf6ff'),
    tail: (q, A) => { q.l(A.cx + 9, A.by - 6, A.cx + 17, A.by - 10, '#5c9ef4', 4); q.e(A.cx + 15, A.by - 14 + A.wig, 3, 4, '#5c9ef4'); q.e(A.cx + 21, A.by - 12 + A.wig, 4, 3, '#5c9ef4'); } },
  osmik: { n: 'Осьмик', st: 4, head: [17, 14], main: '#ff8f86', acc: '#ffc8b8', eye: '#a02a3a', m: 'o', leg: 7, noleg: 1,
    d: 'Моет посуду, обнимает и солит суп одновременно.',
    behind: (q, A, C) => [-16, -9, -3, 3, 9, 16].forEach((x, i) => { const w = (i + A.wig) % 2 ? 1 : -1; q.l(A.cx + x * .8, A.hy + 8, A.cx + x, A.by - 3, C.main, 4); q.e(A.cx + x + w * 2, A.by - 2, 4, 2.6, C.main); }),
    mark: (g, A, C) => { [[-10, 3, 2.4], [-5, 1, 1.6], [9, 4, 2.6]].forEach(([x, y, r]) => g.e(A.cx + x, A.top + y, r, r * .8, C.acc)); g.e(A.cx + A.lk, A.hy + 11, 10, 3, C.light); },
    over: (g, A) => { g.p(q => { domeQ(q, A.cx, A.top + 2, 9, 7, '#ffffff'); q.r(A.cx - 10, A.top + 1, 20, 3, '#4f7ce0'); }, { sh: .1 }); } },
  vaflik: { n: 'Вафлик', st: 4, head: [16, 13], body: [10, 7], main: '#f4c474', acc: '#b87a30', eye: '#6a3a10', m: 'tongue',
    d: 'Хрустит, когда смеётся.',
    ears: (q, A) => [-1, 1].forEach(s => q.e(A.cx + s * (A.hw + 1), A.hy + 1 + (s > 0 ? A.wig : 0), 5, 9, '#c98a42')), mark: (g, A) => { for (let x = -16; x < 17; x += 6) g.r(A.cx + x, A.top, 1, 9, '#d99a48'); [2, 7].forEach(y => g.r(A.cx - 17, A.top + y, 34, 1, '#d99a48')); g.e(A.cx + A.lk, A.hy + 8, 9, 6, '#fff0d4'); },
    bmark: (g, A) => { [-8, -3, 2, 7].forEach(x => g.r(A.cx + x, A.by - 15, 1, 15, '#d99a48')); [-11, -6].forEach(y => g.r(A.cx - 11, A.by + y, 22, 1, '#d99a48')); }, tail: (q, A, C) => { q.l(A.cx + 9, A.by - 6, A.cx + 15, A.by - 12 + A.wig, C.main, 3); },
    over: (g, A) => { g.p(q => { q.rr(A.cx - 9, A.top - 2, 19, 5, '#a85a1e', 2); q.r(A.cx - 8, A.top + 2, 3, 4, '#a85a1e'); q.r(A.cx + 4, A.top + 2, 3, 6, '#a85a1e'); }); g.p(q => q.rr(A.cx - 4, A.top - 6, 9, 6, '#fff3a0', 1)); } },
  rykosha: { n: 'Рыкоша', st: 4, head: [15, 12], body: [10, 7], main: '#ffd27a', acc: '#e8763a', eye: '#8a3a10', m: 'teeth',
    d: 'Рычит шёпотом, чтобы никого не разбудить.',
    behind: (q, A, C) => { for (let i = 0; i < 12; i++) { const t = i / 12 * 6.283; q.e(A.cx + Math.cos(t) * 17, A.hy + Math.sin(t) * 14 + (i % 2 ? A.wig : 0), 6, 5.6, i % 2 ? C.acc : '#f49048'); } },
    ears: ears.bear(4.4), mark: (g, A) => g.e(A.cx + A.lk, A.hy + 8, 8, 5, '#fff4dc'), bmark: (g, A) => g.e(A.cx, A.by - 7, 6, 6, '#fff4dc'),
    tail: (q, A, C) => { q.l(A.cx + 9, A.by - 5, A.cx + 18, A.by - 8, C.main, 2); q.e(A.cx + 20, A.by - 10 + A.wig, 4, 4, C.acc); } },
  enotych: { n: 'Енотыч', st: 4, head: [17, 12], body: [10, 7], main: '#b4b2cc', acc: '#4b4a6e', eye: '#2a5a8a', m: 'cat',
    d: 'Всё, что блестит, уже помыто и спрятано.',
    ears: ears.cat(10, 6), mark: (g, A) => { [-1, 1].forEach(s => { g.e(A.cx + s * (A.ed + 1) + A.lk, A.ey + 3, 7.4, 5.4, '#5a587e'); g.e(A.cx + s * 9 + A.lk, A.top + 3, 5, 2, '#f0f0fa'); }); g.e(A.cx + A.lk, A.hy + 9, 7, 5, '#f0f0fa'); }, bmark: (g, A) => g.e(A.cx, A.by - 7, 6, 6, '#e4e4f2'), arm: '#4b4a6e', foot: '#4b4a6e',
    tail: (q, A, C) => [[10, 5], [14, 9], [17, 14], [18, 19]].forEach(([x, y], i) => q.e(A.cx + x, A.by - y + (i > 1 ? A.wig : 0), 5, 4, i % 2 ? '#4b4a6e' : C.main)) },
  kapibasha: { n: 'Капибаша', st: 4, head: [18, 12], body: [12, 7], main: '#c4946a', acc: '#8a6038', eye: '#4a2a14', m: 'flat', wide: 1, topUp: 9,
    d: 'Ничто не может его расстроить. Даже понедельник.',
    ears: (q, A) => [-1, 1].forEach(s => q.e(A.cx + s * 13, A.top + 2 + (s > 0 ? A.wig : 0), 3.4, 3.4, '#8a6038')), mark: (g, A) => { g.e(A.cx + A.lk, A.hy + 8, 10, 7, '#a87850'); g.r(A.cx - 3 + A.lk, A.mo - 4, 2, 1, INK); g.r(A.cx + 3 + A.lk, A.mo - 4, 2, 1, INK); }, foot: '#8a6038',
    over: (g, A) => { g.p(q => q.e(A.cx + .5, A.top - 4, 6, 5.4, '#ff9a2e')); g.p(q => q.e(A.cx + 4, A.top - 9 + A.wig, 3.4, 1.8, '#5cbf4a')); g.r(A.cx - 3, A.top - 6, 2, 1, '#ffd08a'); } },
  buketik: { n: 'Букетик', st: 4, head: [14, 12], body: [8, 6], main: '#fff0c8', acc: '#ff7eb0', eye: '#a03a6a', m: 'smile',
    d: 'Расцветает от комплиментов. Чихает пыльцой.',
    behind: (q, A) => { const P = ['#ff8fc0', '#ffb3d6']; for (let i = 0; i < 10; i++) { const t = i / 10 * 6.283 + .3; q.e(A.cx + Math.cos(t) * 17, A.hy + Math.sin(t) * 14 + (i % 2 ? A.wig : 0), 7, 6.4, P[i % 2]); } },
    ears: (q, A) => q.e(A.cx, A.hy, A.hw, A.hh, '#fff0c8'), bmark: (g, A) => { g.r(A.cx - 12, A.by - 14, 24, 15, '#8ad46a'); g.r(A.cx - 1, A.by - 13, 2, 12, '#4fae4a'); }, arm: '#8ad46a', foot: '#4fae4a', tail: (q, A) => { q.e(A.cx + 12, A.by - 6 + A.wig, 6, 3, '#4fae4a'); q.e(A.cx - 12, A.by - 6, 6, 3, '#4fae4a'); } },
  telik: { n: 'Телик', st: 4, head: [18, 13], body: [8, 6], main: '#8f7ff0', acc: '#ffe05c', eye: '#3a2a9a', m: 'smile', wide: 1,
    d: 'Показывает погоду, мультики и то, что у него на душе.',
    ears: (q, A, C) => { q.rr(A.cx - A.hw - 1, A.top, A.hw * 2 + 2, A.hh * 2, C.main, 3); [-1, 1].forEach(s => { q.l(A.cx + s * 2, A.top, A.cx + s * 10, A.top - 9 + (s > 0 ? A.wig : 0), '#5a4ab8', 2); q.e(A.cx + s * 10, A.top - 10 + (s > 0 ? A.wig : 0), 2.6, 2.6, C.acc); }); },
    mark: (g, A) => { g.rr(A.cx - 16, A.top + 3, 32, 20, '#d4f4ff', 3); for (let y = 5; y < 22; y += 3) g.r(A.cx - 15, A.top + y, 30, 1, '#c0e8fa'); }, bmark: (g, A) => { g.e(A.cx - 3, A.by - 8, 2, 2, '#ff6f9c'); g.e(A.cx + 4, A.by - 8, 2, 2, '#ffe05c'); } }
});
TREE.baby.push('semka', 'snezhok'); TREE.child.push('pushok', 'oreshek'); TREE.teen.push('zaylik', 'morzhik', 'korzhik');
TREE.ryzhik.push('enotych'); TREE.bambusha.push('kapibasha'); TREE.zaylik = ['morkosha', 'mochik']; TREE.morzhik = ['kitosha', 'osmik']; TREE.korzhik = ['rykosha', 'vaflik']; TREE.secret.push('buketik', 'telik');

/* ---- кто в кого ---- */
/* у каждой формы своя мерка: сколько раз за возраст надо сделать. Побеждает та, что выполнена с самым большим запасом */
const _a = k => p => (p.act && p.act[k]) || 0, EVR = {
  child: [['barash', p => p.sweets, 5, 'Малыш, который съел 5 сладостей'], ['plyuh', _a('bath'), 4, 'Малыш, которого искупали 4 раза'], ['pushok', _a('pet'), 60, 'Малыш, которого погладили 60 раз'], ['oreshek', _a('town'), 3, 'Малыш, который 3 раза выходил в город']],
  teen: [['bambusha', _a('cook'), 4, 'Ребёнок, который приготовил с вами 4 блюда'], ['ryzhik', _a('town'), 7, 'Ребёнок, который 7 раз выходил в город'], ['zhuzha', p => p.games, 5, 'Ребёнок, который сыграл в 5 мини-игр'], ['zaylik', _a('pet'), 150, 'Ребёнок, которого погладили 150 раз'], ['morzhik', _a('bath'), 6, 'Ребёнок, которого искупали 6 раз'], ['korzhik', _a('toy'), 9, 'Ребёнок, с которым 9 раз играли игрушками']],
  kotosha: [['sovunya', _a('pet'), 200, 'Котоша, которого погладили 200 раз']], zhuzha: [['drakosha', p => p.games, 8, 'Жужа, которая сыграла ещё в 8 мини-игр'], ['porhunya', _a('toy'), 12, 'Жужа, с которой 12 раз играли игрушками']],
  luzhik: [['aksolik', _a('bath'), 8, 'Лужик, которого искупали 8 раз'], ['gribusha', p => p.sweets, 10, 'Лужик, который съел 10 сладостей']], ryzhik: [['ognehvost', _a('battle'), 10, 'Рыжик, который зачистил 10 комнат в пикси-квесте'], ['enotych', _a('town'), 12, 'Рыжик, который ещё 12 раз выходил в город']],
  bambusha: [['dimsam', _a('cook'), 8, 'Бамбуша, который приготовил ещё 8 блюд'], ['kapibasha', _a('pet'), 200, 'Бамбуша, которого погладили 200 раз']], zaylik: [['morkosha', _a('fit'), 9, 'Зайлик, который съел 9 полезных вкусняшек']], morzhik: [['osmik', _a('cook'), 6, 'Моржик, который приготовил с вами 6 блюд']], korzhik: [['rykosha', p => p.games, 8, 'Коржик, который сыграл ещё в 8 мини-игр']],
  secret: [['kosmik', p => p.ufo * 2, 2, 'Секрет: подростка должно похитить НЛО'], ['bipbop', _a('craft'), 3, 'Секрет: подросток, который 3 раза собрал мебель в мастерской'], ['tortusha', _a('deco'), 4, 'Секрет: подросток, который 4 раза сам украсил блюдо'], ['meduzik', _a('wish'), 5, 'Секрет: подросток, который загадал 5 желаний у фонтана'], ['arbuzavr', _a('fit'), 16, 'Секрет: подросток, который съел 16 полезных вкусняшек'], ['buketik', _a('bouq'), 4, 'Секрет: подросток, который собрал с вами 4 букета'], ['telik', _a('tv'), 15, 'Секрет: подросток, который посмотрел 15 передач'], ['prizrak', p => p.tot, 10, 'Секрет: 10 ошибок ухода за всю жизнь']]
};
for (const k in EVR) for (const r of EVR[k]) SPEC[r[0]].how = r[3];
Object.entries({ myakish: 'Малыш, за которым хорошо ухаживали: не больше двух ошибок', kolyuch: 'Малыш, о котором забывали: 3 ошибки ухода или больше', kotosha: 'Ребёнок, который жил спокойно: мало ошибок и никаких рекордов', luzhik: 'Ребёнок, о котором забывали: 4 ошибки ухода или больше', zvezdokot: 'Котоша с хорошим уходом: не больше трёх ошибок', zefirka: 'Котоша, у которого 4 ошибки или больше', medunya: 'Жужа, которая подростком отдыхала от игр', kvakich: 'Лужик, который ел мало сладкого и редко купался', lunolis: 'Рыжик, который стал домоседом', oblakun: 'Бамбуша, который отдыхал от кухни', mochik: 'Зайлик, который ел всё подряд', kitosha: 'Моржик, который отдыхал от кухни', vaflik: 'Коржик, который подростком отдыхал от игр', edinorog: 'Секрет: подросток-модник в 3 вещах, из них 1 макияж' }).forEach(([k, v]) => { SPEC[k].how = v; });
const evBest = (L, p) => { let b = null; for (const [id, f, n] of L || []) { const r = f(p) / n; if (r >= 1 && (!b || r > b[1])) b = [id, r]; } return b && b[0]; };
function nextForm() {
  const p = S.pet, w = p.wear; if (p.st === 0) { const f = TREE.baby.filter(k => !S.seen[k]); return pick(f.length && Math.random() < .7 ? f : TREE.baby); }
  if (p.st === 1) return evBest(EVR.child, p) || (p.mist < 3 ? 'myakish' : 'kolyuch');
  if (p.st === 2) return evBest(EVR.teen, p) || (p.mist < 4 ? 'kotosha' : 'luzhik');
  const s = evBest(EVR.secret, p); if (s) return s; if (w.make.length && ['hat', 'eyes', 'neck', 'back'].filter(k => w[k]).length + w.make.length > 2) return 'edinorog';
  return evBest(EVR[p.sp], p) || { kotosha: p.mist < 4 ? 'zvezdokot' : 'zefirka', zhuzha: 'medunya', ryzhik: 'lunolis', bambusha: 'oblakun', zaylik: 'mochik', morzhik: 'kitosha', korzhik: 'vaflik' }[p.sp] || 'kvakich';
}
/* сколько ещё ждать, словами */
const evLeft = p => { const m = Math.ceil(Math.max(0, NEED[p.st] - p.gp) / 60); return m < 2 ? 'Вот-вот' : m < 60 ? `Меньше часа` : `Часа ${m > 90 ? 'два, не больше' : 'полтора, не больше'}`; };
/* на кого похоже прямо сейчас */
function evGuess() {
  const p = S.pet; if (!p.st || p.st > 3) return ''; const k = nextForm(), s = S.seen[k], im = trim(petSprite(k, { e: 'open' }, {})), L = [...(p.st === 1 ? EVR.child : p.st === 2 ? EVR.teen : EVR[p.sp] || [])].map(r => [r, Math.min(1, r[1](p) / r[2])]).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return `<h3>Пока всё идёт к этому</h3><div class="row"><span class="pic">${zimg(s ? im : solid(im, '#8a7cb8'), 56, 52)}</span><div class="t"><b>${s ? SPEC[k].n : '???'}</b><p>${SPEC[k].how}</p></div></div><h3>А можно иначе</h3>${L.map(([r, f]) => `<div class="row"><span class="pic">${zimg(S.seen[r[0]] ? trim(petSprite(r[0], { e: 'open' }, {})) : solid(trim(petSprite(r[0], { e: 'open' }, {})), '#8a7cb8'), 44, 40)}</span><div class="t"><b>${S.seen[r[0]] ? SPEC[r[0]].n : '???'}</b><p>${r[3]}</p><div class="bar"><b style="width:${f * 100}%"></b></div></div></div>`).join('')}`;
}
