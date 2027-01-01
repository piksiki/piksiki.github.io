'use strict';
/* Питомцы: описание видов + рисование в любой позе, с одеждой и окрасом */
const PW = 108, PH = 108, PCX = 54, PBY = 100; // холст питомца, центр и линия ног

const EYES = {
  big: ['.XXX.', 'XWWXX', 'XWWXX', 'XXXXX', 'XCCWX', '.XXX.'],
  mid: ['.XX.', 'XWXX', 'XWXX', 'XCCX', '.XX.'],
  blink: ['.....', '.....', '.....', 'XXXXX', '.....'],
  happy: ['.....', '..X..', '.XXX.', 'XX.XX', 'X...X'],
  sleep: ['.....', '.....', 'X...X', 'XX.XX', '.XXX.'],
  sad: ['...XX', '.XXX.', 'XWWXX', 'XXXXX', 'XbbWX', '.XXX.'],
  angry: ['XX...', '.XXX.', 'XXWXX', 'XWWXX', 'XXXXX', '.XXX.'],
  dizzy: ['X...X', '.X.X.', '..X..', '.X.X.', 'X...X'],
  star: ['..Y..', '..Y..', 'YYWYY', '.YYY.', '.Y.Y.'],
  heart: ['.R.R.', 'RWRRR', 'RRRRR', '.RRR.', '..R..'],
  wow: ['.XXX.', 'XWWWX', 'XWXWX', 'XWWWX', 'XWWWX', '.XXX.'],
  smug: ['.....', 'XXXXX', 'XXWXX', 'XXXXX', '.XXX.'],
  spiral: ['.XXX.', 'X...X', 'X.X.X', 'X.XX.', 'X....', '.XXX.']
};
const MOUTHS = {
  cat: ['X..X..X', '.XX.XX.'], smile: ['X...X', '.XXX.'],
  open: ['XXXXX', 'XRRRX', 'XrrrX', '.XXX.'], big: ['XXXXXXX', 'XRRRRRX', 'XRrrrRX', '.XrrrX.', '..XXX..'],
  sad: ['.XXX.', 'X...X'], o: ['.XX.', 'XRRX', 'XRRX', '.XX.'], chew: ['XXXX', '....'], chew2: ['.XX.', 'X..X', '.XX.'],
  teeth: ['XXXXXXX', 'XWXWXWX', 'XWXWXWX', 'XXXXXXX'], tongue: ['X...X', '.XXX.', '.RrX.', '..X..'],
  flat: ['XXXX'], wavy: ['X.X.X.', '.X.X.X'], kiss: ['.X', 'X.', '.X']
};

/* Виды. stage: 0 яйцо, 1 малыш, 2 ребёнок, 3 подросток, 4 взрослый */
const ears = {
  cat: (h = 9, w = 5, col) => (q, A, C) => [-1, 1].forEach(s => {
    const x = A.cx + s * (A.hw - w), y = A.hy - A.hh * .45;
    q.poly([[x - w, y], [x + s * (w * .5) - .5, A.top - h + 3 + (s > 0 ? A.wig : 0)], [x + w, y]], col || C.main);
    q.poly([[x - w + 2.5, y], [x + s * (w * .5) - .5, A.top - h + 7 + (s > 0 ? A.wig : 0)], [x + w - 2.5, y]], C.in);
  }),
  bear: (r = 5) => (q, A, C) => [-1, 1].forEach(s => {
    const x = A.cx + s * (A.hw - 3), y = A.top + 2 + (s > 0 ? A.wig : 0);
    q.e(x, y, r, r, C.main); q.e(x, y, r - 2, r - 2, C.in);
  }),
  bunny: (h = 9, w = 3.4) => (q, A, C) => [-1, 1].forEach(s => {
    const x = A.cx + s * A.hw * .45, y = A.top - h + 5 + (s > 0 ? A.wig : 0);
    q.e(x, y, w, h, C.main); q.e(x, y + 1, w - 1.7, h - 3, C.in);
  })
};
const SPEC = {
  bulk: { n: 'Бульк', st: 1, head: [10, 9], main: '#7fd4ff', acc: '#3fa9f0', eye: '#2f7be0', m: 'smile', leg: 2,
    d: 'Капелька, которая ещё не решила, кем стать.',
    ears: (q, A, C) => { q.e(A.cx, A.top + 1, 5, 4, C.main); q.e(A.cx + 1, A.top - 2, 2.6, 3, C.main); q.r(A.cx + 2 + A.wig, A.top - 6, 2, 3, C.main); } },
  pufik: { n: 'Пуфик', st: 1, head: [10, 9], main: '#ffa9cd', acc: '#ff6fa8', eye: '#c0327a', m: 'cat', leg: 2,
    d: 'Клубок сладкой ваты. Чихает искрами.',
    ears: (q, A, C) => { [[-8, 3], [-4, 0], [0, -1], [4, 0], [8, 3]].forEach(([x, y]) => q.e(A.cx + x, A.top + y + (x > 0 ? A.wig : 0), 3.2, 3.2, C.main)); } },

  myakish: { n: 'Мякиш', st: 2, head: [13, 11], body: [7, 5], main: '#ffd08a', acc: '#e89a4a', eye: '#a0522d', m: 'cat',
    d: 'Тёплая булочка с ушками. Пахнет корицей.', how: 'Хороший уход в детстве: не больше одной ошибки',
    ears: ears.bear(4.6), mark: (g, A, C) => { g.e(A.cx + A.lk, A.hy + 7, 7, 5.5, C.light); g.r(A.cx - 3, A.top + 2, 2, 3, C.acc); g.r(A.cx + 1, A.top + 2, 2, 3, C.acc); },
    tail: (q, A, C) => q.e(A.cx + 8, A.by - 7, 3, 3, C.main) },
  kolyuch: { n: 'Колючка', st: 2, head: [13, 11], body: [7, 5], main: '#c9a6ff', acc: '#7e57d6', eye: '#5a2fb0', m: 'smile',
    d: 'Снаружи иголки, внутри желе.', how: 'Две ошибки ухода или больше в детстве',
    behind: (q, A, C) => { for (let i = 0; i < 9; i++) { const t = Math.PI + Math.PI * i / 8, x = Math.cos(t), y = Math.sin(t), L = i % 2 ? 1.62 : 1.4; q.poly([[A.cx + x * A.hw - y * 4, A.hy + y * A.hh + x * 4], [A.cx + x * A.hw * L, A.hy + y * A.hh * L + A.wig], [A.cx + x * A.hw + y * 4, A.hy + y * A.hh - x * 4]], C.acc); } },
    mark: (g, A, C) => g.e(A.cx + A.lk, A.hy + 4, 9, 8, C.light) },

  kotosha: { n: 'Котоша', st: 3, head: [15, 12], body: [8, 6], main: '#fff0dc', acc: '#ff8f6b', eye: '#2f8f7a', m: 'cat',
    d: 'Рыжая чёлка, белые носочки, важные дела.', how: 'Мякиш или Колючка, у которых мало ошибок и мало игр',
    ears: ears.cat(11, 6, '#ff8f6b'), mark: (g, A, C) => { g.r(A.cx - 20, A.top - 4, 40, 9, '#ff8f6b'); g.poly([[A.cx - 5 + A.lk, A.top + 4], [A.cx + 5 + A.lk, A.top + 4], [A.cx + A.lk, A.top + 9]], '#ff8f6b'); },
    tail: (q, A, C) => { q.l(A.cx + 7, A.by - 6, A.cx + 13, A.by - 9, '#ff8f6b', 3); q.l(A.cx + 13, A.by - 9, A.cx + 13, A.by - 14 + A.wig, '#ff8f6b', 3); } },
  zhuzha: { n: 'Жужа', st: 3, head: [15, 12], body: [8, 6], main: '#ffc63d', acc: '#6b3d1e', eye: '#7a4a1a', m: 'smile',
    d: 'Не умеет сидеть на месте ни секунды.', how: 'Сыграть с ребёнком в 2 мини-игры или больше',
    ears: (q, A, C) => [-1, 1].forEach(s => { q.l(A.cx + s * 5, A.top + 1, A.cx + s * 9, A.top - 7, C.acc, 2); q.e(A.cx + s * 9 + 1, A.top - 8 + (s > 0 ? A.wig : 0), 3, 3, '#ff7eb0'); }),
    behind: (q, A) => [-1, 1].forEach(s => { q.e(A.cx + s * 14, A.by - 11 + A.wig, 6, 5, '#d8f4ff'); }),
    bmark: (g, A, C) => { g.r(A.cx - 12, A.by - 9, 24, 2, C.acc); g.r(A.cx - 12, A.by - 5, 24, 2, C.acc); } },
  luzhik: { n: 'Лужик', st: 3, head: [16, 12], body: [8, 5], main: '#7fe0b8', acc: '#2ea382', eye: '#167a63', m: 'open',
    d: 'Прыгает по лужам и собирает улиток.', how: 'Две ошибки ухода или больше и мало игр',
    ears: (q, A, C) => { q.l(A.cx, A.top + 1, A.cx, A.top - 4, '#3f9a4a', 2); q.e(A.cx - 4, A.top - 6 + A.wig, 4.4, 2.8, '#6fd35e'); q.e(A.cx + 5, A.top - 6, 4.4, 2.8, '#6fd35e'); },
    mark: (g, A, C) => { g.e(A.cx + A.lk, A.hy + 9, 10, 6, C.light); } },

  zvezdokot: { n: 'Звездокот', st: 4, head: [17, 13], body: [9, 7], main: '#fff0a8', acc: '#ffb52e', eye: '#2f62e8', m: 'cat',
    d: 'Загадывает желания сам себе. Сбываются.', how: 'Котоша с идеальным уходом: 0–1 ошибка',
    ears: ears.cat(12, 7), mark: (g, A, C) => { g.a(Math.round(A.cx) - 4 + A.lk, A.top + 1, ['...YY...', '...YY...', 'YYYYYYYY', '.YYYYYY.', '..YYYY..', '.YY..YY.'], { Y: C.acc }); g.e(A.cx - 17, A.hy + 2, 3, 2, C.acc); g.e(A.cx + 17, A.hy + 2, 3, 2, C.acc); },
    tail: (q, A, C) => { q.l(A.cx + 8, A.by - 6, A.cx + 15, A.by - 9, C.main, 3); q.a(A.cx + 13, A.by - 20 + A.wig, ['...YY...', '..YYYY..', 'YYYYYYYY', '.YYYYYY.', '.YYYYYY.', '.YY..YY.'], { Y: C.acc }); } },
  zefirka: { n: 'Зефирка', st: 4, head: [16, 13], body: [9, 6], main: '#fff4f7', acc: '#ff9cc2', eye: '#e0487f', m: 'smile',
    d: 'Тает от комплиментов, иногда буквально.', how: 'Котоша, у которого 2 ошибки или больше',
    ears: (q, A, C) => [-1, 1].forEach(s => { const y = A.hy + 1 + (s > 0 ? A.wig : 0); q.e(A.cx + s * (A.hw - 2), A.top + 5, 6, 5, C.main); q.e(A.cx + s * (A.hw + 3), y, 4.5, 9, C.main); q.e(A.cx + s * (A.hw + 3), y + 5, 3, 4, C.acc); }),
    mark: (g, A, C) => { g.e(A.cx, A.top + 1, 7, 3, C.acc); }, tail: (q, A, C) => q.e(A.cx + 10, A.by - 7, 4, 4, C.acc) },
  drakosha: { n: 'Дракоша', st: 4, head: [16, 13], body: [10, 7], main: '#6fd8d0', acc: '#ff8a5c', eye: '#d4502a', m: 'open',
    d: 'Огонь есть, спички детям не даёт.', how: 'Жужа, которая сыграла ещё в 3 мини-игры',
    ears: (q, A, C) => { [-1, 1].forEach(s => { q.poly([[A.cx + s * 7 - 3, A.top + 4], [A.cx + s * 12, A.top - 7], [A.cx + s * 7 + 4, A.top + 4]], '#fff0c2'); q.poly([[A.cx + s * 14, A.hy - 3], [A.cx + s * 23, A.hy - 6 + A.wig], [A.cx + s * 21, A.hy], [A.cx + s * 24, A.hy + 4], [A.cx + s * 14, A.hy + 4]], C.acc); }); q.poly([[A.cx - 4, A.top + 2], [A.cx, A.top - 6], [A.cx + 4, A.top + 2]], C.acc); },
    behind: (q, A, C) => [-1, 1].forEach(s => q.poly([[A.cx + s * 7, A.by - 10], [A.cx + s * 21, A.by - 19 + A.wig], [A.cx + s * 19, A.by - 12], [A.cx + s * 21, A.by - 7], [A.cx + s * 8, A.by - 6]], C.acc)),
    mark: (g, A, C) => g.e(A.cx + A.lk, A.hy + 9, 11, 6, C.light), bmark: (g, A, C) => g.e(A.cx, A.by - 7, 6, 6, '#fff0c2'),
    tail: (q, A, C) => { q.l(A.cx + 8, A.by - 5, A.cx + 17, A.by - 4, C.main, 3); q.poly([[A.cx + 15, A.by - 4], [A.cx + 20, A.by - 10 + A.wig], [A.cx + 21, A.by - 1]], C.acc); } },
  medunya: { n: 'Медуня', st: 4, head: [17, 13], body: [10, 7], main: '#c98a4b', acc: '#ffc52e', eye: '#5a3010', m: 'cat',
    d: 'Мёд на голове держится сам. Не спрашивайте.', how: 'Жужа, которая мало играла подростком',
    ears: ears.bear(5.5), mark: (g, A, C) => { const y = A.top - 1; g.r(A.cx - 18, y - 3, 36, 7, C.acc); [[-11, 4], [-5, 7], [1, 3], [6, 6], [12, 3]].forEach(([x, h]) => g.e(A.cx + x, y + 3 + h / 2, 3, h / 2 + 2, C.acc)); g.r(A.cx - 9, y + 2, 4, 1, '#fff6c8'); g.e(A.cx + A.lk, A.hy + 8, 7, 5, C.light); },
    bmark: (g, A, C) => g.e(A.cx, A.by - 7, 6, 5, C.light), tail: (q, A, C) => q.e(A.cx + 10, A.by - 7, 3.5, 3.5, C.main) },
  kvakich: { n: 'Квакич', st: 4, head: [18, 12], body: [10, 6], main: '#8ee04e', acc: '#4aa82c', eye: '#2c7d1e', m: 'smile',
    d: 'Принц в отставке. Корону сдал в химчистку.', how: 'Лужик, который ест мало сладкого', wide: 1, eyeUp: 6,
    ears: (q, A, C) => [-1, 1].forEach(s => q.e(A.cx + s * 9, A.top + 3 + (s > 0 ? A.wig : 0), 6.5, 6.5, C.main)),
    mark: (g, A, C) => { g.e(A.cx + A.lk, A.hy + 9, 13, 6, C.light); g.e(A.cx - 13, A.hy - 3, 2, 1.5, C.acc); g.e(A.cx + 14, A.hy - 4, 1.5, 1.5, C.acc); }, bmark: (g, A, C) => g.e(A.cx, A.by - 6, 7, 5, C.light) },
  gribusha: { n: 'Грибуша', st: 4, head: [13, 10], body: [8, 6], main: '#ffeccc', acc: '#f0483e', eye: '#8c2a1c', m: 'smile', topUp: 10,
    d: 'После дождя подрастает на полпикселя.', how: 'Лужик, который съел 4 сладости или больше',
    over: (g, A, C) => { g.p(q => { q.e(A.cx, A.top + 1, 21, 12, C.acc); q.clip = false; for (let y = A.top + 4; y < A.top + 16; y++) for (let x = -24; x < 24; x++) { const i = (Math.floor(y) + q.oy) * q.w + A.cx + x + q.ox; q.d[i] = null; } q.on(k => { k.e(A.cx - 11, A.top - 1, 4, 3.5, '#fff'); k.e(A.cx + 2, A.top - 6, 5, 3.5, '#fff'); k.e(A.cx + 13, A.top + 1, 3.5, 3, '#fff'); k.e(A.cx - 3, A.top + 2.5, 2, 1.5, '#fff'); }); }); } },
  edinorog: { n: 'Радужка', st: 4, head: [16, 13], body: [9, 7], main: '#fbf6ff', acc: '#c79bff', eye: '#8a3fe0', m: 'cat',
    d: 'Сияет так, что соседи просят шторы.', how: 'Секрет: подросток-модник в 3 вещах, из них 1 макияж',
    ears: (q, A, C) => { [-1, 1].forEach(s => q.poly([[A.cx + s * 11 - 4, A.top + 5], [A.cx + s * 14, A.top - 6 + (s > 0 ? A.wig : 0)], [A.cx + s * 11 + 4, A.top + 6]], C.main)); },
    behind: (q, A) => { ['#ff7eb0', '#ffc94d', '#8ee07a', '#6cc4ff', '#b18cff'].forEach((c, i) => q.e(A.cx - 15 - (i % 2) * 2, A.top + 5 + i * 5 + (i > 2 ? A.wig : 0), 5.5, 4.5, c)); },
    over: (g, A) => { g.p(q => { q.poly([[A.cx - 3, A.top + 3], [A.cx + .5, A.top - 11], [A.cx + 4, A.top + 3]], '#ffd84d'); q.on(k => { k.l(A.cx - 3, A.top, A.cx + 3, A.top - 2, '#ff9a5c'); k.l(A.cx - 2, A.top - 5, A.cx + 2, A.top - 6, '#ff9a5c'); }); }); g.p(q => { q.e(A.cx - 7, A.top + 3, 5, 3.5, '#ff7eb0'); q.e(A.cx + 7, A.top + 3, 4.5, 3, '#6cc4ff'); }); },
    tail: (q, A) => { ['#ff7eb0', '#ffc94d', '#6cc4ff'].forEach((c, i) => q.e(A.cx + 11 + i * 2, A.by - 9 + i * 3 + A.wig, 4, 3, c)); } },
  prizrak: { n: 'Бука', st: 4, head: [16, 15], main: '#e9e4ff', acc: '#a99ae8', eye: '#5a45b8', m: 'o', leg: 4, float: 1, noleg: 1,
    d: 'Пугает из шкафа, потом извиняется.', how: 'Секрет: 6 ошибок ухода за всю жизнь',
    ears: (q, A, C) => { q.r(A.cx - A.hw + 1, A.hy, A.hw * 2 - 2, 14, C.main); for (let i = 0; i < 4; i++) q.e(A.cx - 11 + i * 7.5, A.hy + 14 + ((i + A.wig) % 2) * 1.5, 4, 4, C.main); },
    mark: (g, A, C) => g.r(A.cx - 20, A.hy + 13, 40, 6, C.acc) },
  kosmik: { n: 'Космик', st: 4, head: [19, 12], body: [8, 7], main: '#a6f0c0', acc: '#ff6fd0', eye: '#d63aa8', m: 'smile',
    d: 'Прилетел по объявлению «сдам уголок».', how: 'Секрет: подростка должно похитить НЛО',
    ears: (q, A, C) => [-1, 1].forEach(s => { q.l(A.cx + s * 7, A.top + 2, A.cx + s * 12, A.top - 9 + (s > 0 ? A.wig : 0), C.main, 2); q.e(A.cx + s * 12 + 1, A.top - 10 + (s > 0 ? A.wig : 0), 3.5, 3.5, C.acc); }),
    mark: (g, A, C) => { g.e(A.cx + A.lk, A.top + 4, 2.5, 2.5, C.acc); g.e(A.cx + 13, A.hy - 5, 2, 1.5, '#6fd0a0'); g.e(A.cx - 14, A.hy - 4, 1.5, 1.5, '#6fd0a0'); }, bmark: (g, A) => { g.r(A.cx - 12, A.by - 9, 24, 10, '#7a6cf0'); g.r(A.cx - 1, A.by - 12, 3, 12, '#ffe05c'); } },
  /* ---- новая ветка форм ---- */
  iskra: { n: 'Искорка', st: 1, head: [10, 9], main: '#ffe27a', acc: '#ffab2e', eye: '#d4641a', m: 'open', leg: 2,
    d: 'Упала с неба и сразу попросила добавки.',
    ears: (q, A, C) => { q.poly([[A.cx - 5, A.top + 4], [A.cx + 1, A.top - 7 + A.wig], [A.cx + 6, A.top + 4]], C.main); [-1, 1].forEach(s => q.poly([[A.cx + s * 7, A.hy - 5], [A.cx + s * 16, A.hy - 4 + (s > 0 ? A.wig : 0)], [A.cx + s * 8, A.hy + 5]], C.main)); },
    mark: (g, A, C) => g.e(A.cx + 1, A.top + 1, 3, 2.4, C.acc) },
  barash: { n: 'Барашик', st: 2, head: [12, 10], body: [8, 6], main: '#f1e6ff', acc: '#b48cf0', eye: '#7a4ad0', m: 'smile',
    d: 'Считает людей, чтобы уснуть.', how: 'Малыш, который съел 3 сладости или больше',
    ears: (q, A, C) => { [[-12, 5], [-9, 0], [-4, -3], [2, -4], [8, -1], [12, 4]].forEach(([x, y], i) => q.e(A.cx + x, A.top + y + (i % 2 ? A.wig : 0), 4.6, 4.4, C.main)); [-1, 1].forEach(s => q.e(A.cx + s * 15, A.hy + 1 + (s > 0 ? A.wig : 0), 4.4, 2.6, C.acc)); },
    mark: (g, A) => g.e(A.cx + A.lk, A.hy + 3, 10, 8, '#fffaf4'), bmark: (g, A, C) => [[-5, -7], [0, -9], [5, -7], [-3, -4], [4, -4]].forEach(([x, y]) => g.e(A.cx + x, A.by + y, 2.4, 2, '#ffffff')), foot: '#b48cf0' },
  plyuh: { n: 'Плюх', st: 2, head: [13, 11], body: [8, 6], main: '#6f8ee8', acc: '#ff9a3d', eye: '#2a48a8', m: 'smile',
    d: 'Ныряет в ванну, в лужу и в тарелку с супом.', how: 'Малыш, которого купали 2 раза или больше',
    ears: (q, A, C) => { q.l(A.cx, A.top + 1, A.cx - 3, A.top - 4 + A.wig, C.main, 2); q.l(A.cx + 1, A.top + 1, A.cx + 4, A.top - 4, C.main, 2); },
    mark: (g, A) => { g.e(A.cx - 5 + A.lk, A.hy + 1, 7, 7.5, '#ffffff'); g.e(A.cx + 6 + A.lk, A.hy + 1, 7, 7.5, '#ffffff'); g.e(A.cx + A.lk, A.hy + 5, 8, 6, '#ffffff'); }, bmark: (g, A) => g.e(A.cx, A.by - 6, 5.6, 6, '#ffffff'), foot: '#ff9a3d',
    over: (g, A) => g.p(q => q.e(A.cx + A.lk + .5, A.mo - 1.5, 2.8, 1.6, '#ff9a3d'), { sh: 0 }) },

  ryzhik: { n: 'Рыжик', st: 3, head: [15, 12], body: [8, 6], main: '#ff9a4a', acc: '#d4601e', eye: '#3a7a4a', m: 'cat',
    d: 'Знает все тропинки и где зарыта сосиска.', how: 'Ребёнок, который выходил в город 4 раза или больше',
    ears: ears.cat(13, 6), mark: (g, A) => { [-1, 1].forEach(s => g.e(A.cx + s * 9 + A.lk, A.hy + 8, 8, 6, '#fff4e2')); g.e(A.cx + A.lk, A.hy + 10, 6, 4, '#fff4e2'); }, bmark: (g, A) => g.e(A.cx, A.by - 7, 4.4, 6, '#fff4e2'), foot: '#8a4a2a',
    tail: (q, A, C) => { q.e(A.cx + 14, A.by - 9 + A.wig, 6, 7, C.main); q.e(A.cx + 17, A.by - 15 + A.wig, 4, 4, '#fff4e2'); } },
  bambusha: { n: 'Бамбуша', st: 3, head: [15, 12], body: [9, 7], main: '#ffffff', acc: '#6a6398', eye: '#3a2f6a', m: 'smile',
    d: 'Помогает готовить, то есть всё пробует.', how: 'Ребёнок, который приготовил с вами 2 блюда',
    ears: (q, A, C) => [-1, 1].forEach(s => { q.e(A.cx + s * (A.hw - 4), A.top + 1 + (s > 0 ? A.wig : 0), 5, 5, C.acc); }),
    mark: (g, A) => [-1, 1].forEach(s => g.e(A.cx + s * A.ed + A.lk + s, A.ey + 3, 5, 5.4, '#b9b2e0')), arm: '#6a6398', foot: '#6a6398', bmark: (g, A) => g.r(A.cx - 12, A.by - 16, 24, 6, '#6a6398') },

  sovunya: { n: 'Совуня', st: 4, head: [17, 13], body: [10, 7], main: '#b88a68', acc: '#f6dcb6', eye: '#c06a10', m: 'smile',
    d: 'Ночью читает, днём делает вид, что не спит.', how: 'Котоша, которого погладили 60 раз',
    ears: (q, A, C) => [-1, 1].forEach(s => q.poly([[A.cx + s * 6, A.top + 3], [A.cx + s * 16, A.top - 7 + (s > 0 ? A.wig : 0)], [A.cx + s * 15, A.top + 9]], C.main)),
    behind: (q, A) => [-1, 1].forEach(s => q.e(A.cx + s * 11, A.by - 9 + A.wig, 5, 8, '#94694a')), foot: '#ffb52e',
    mark: (g, A, C) => { [-1, 1].forEach(s => g.e(A.cx + s * A.ed + A.lk, A.ey + 3, 7.6, 7.6, C.acc)); g.poly([[A.cx - 4 + A.lk, A.top], [A.cx + 5 + A.lk, A.top], [A.cx + A.lk, A.top + 8]], C.acc); },
    bmark: (g, A, C) => { g.e(A.cx, A.by - 7, 7, 7, C.acc); [[-3, -9], [2, -9], [0, -6], [-4, -5], [4, -5]].forEach(([x, y]) => g.r(A.cx + x, A.by + y, 2, 1, '#b88a68')); },
    over: (g, A) => g.p(q => q.poly([[A.cx - 2 + A.lk, A.mo - 4], [A.cx + 3 + A.lk, A.mo - 4], [A.cx + .5 + A.lk, A.mo]], '#ffb52e'), { sh: 0 }) },
  aksolik: { n: 'Аксолик', st: 4, head: [18, 12], body: [9, 6], main: '#ffc0d6', acc: '#f0528c', eye: '#a02860', m: 'smile', wide: 1,
    d: 'Улыбается, даже когда думает о налогах.', how: 'Лужик, которого искупали 3 раза',
    behind: (q, A, C) => [-1, 1].forEach(s => [[-9, -10], [-2, -13], [5, -11]].forEach(([y, l], i) => { const x1 = A.cx + s * (16 - l * .8), y1 = A.hy + y - 3 + i * 2 + (i % 2 ? A.wig : 0); q.l(A.cx + s * 14, A.hy + y * .6, x1, y1, C.acc, 3); q.e(x1, y1, 3, 3, C.acc); })),
    mark: (g, A, C) => { g.e(A.cx + A.lk, A.hy + 10, 12, 5, C.light); g.r(A.cx - 5, A.top + 2, 2, 1, C.acc); g.r(A.cx + 4, A.top + 3, 2, 1, C.acc); }, tail: (q, A, C) => { q.l(A.cx + 7, A.by - 5, A.cx + 17, A.by - 8 + A.wig, C.main, 4); q.e(A.cx + 17, A.by - 9 + A.wig, 3, 5, C.acc); } },
  porhunya: { n: 'Порхунья', st: 4, head: [15, 13], body: [8, 6], main: '#efe4ff', acc: '#9a7cf0', eye: '#5a35c0', m: 'cat',
    d: 'Летит на свет холодильника.', how: 'Жужа, с которой 5 раз играли игрушками',
    behind: (q, A, C) => [-1, 1].forEach(s => { q.e(A.cx + s * 19, A.by - 19 + A.wig, 11, 10, C.acc); q.e(A.cx + s * 16, A.by - 7, 8, 6, '#ff9ed0'); q.on(z => { z.e(A.cx + s * 22, A.by - 21 + A.wig, 5, 5, '#ffe98a'); z.e(A.cx + s * 22, A.by - 21 + A.wig, 2, 2, C.acc); }); }),
    ears: (q, A, C) => [-1, 1].forEach(s => { q.l(A.cx + s * 4, A.top + 1, A.cx + s * 12, A.top - 8 + (s > 0 ? A.wig : 0), C.acc, 2); [3, 6, 9].forEach(i => q.r(A.cx + s * (4 + i * .8) - (s < 0 ? 2 : 0), A.top - i, 4, 1, C.acc)); }),
    mark: (g, A) => { g.e(A.cx, A.top + 1, 6, 3, '#ffffff'); }, bmark: (g, A) => [-5, 0, 5].forEach(x => g.e(A.cx + x, A.by - 13, 4, 4, '#ffffff')) },
  ognehvost: { n: 'Огнехвост', st: 4, head: [16, 13], body: [9, 7], main: '#ff7a45', acc: '#ffd23f', eye: '#b02a10', m: 'open',
    d: 'Девять хвостов, и каждый хочет быть первым.', how: 'Рыжик, который зачистил 4 комнаты в пикси-квесте',
    behind: (q, A, C) => [-1, 1].forEach(s => [[14, 6], [20, 13], [23, 22], [18, 30]].forEach(([x, y], i) => { q.e(A.cx + s * x, A.by - y + (i % 2 ? A.wig : 0), 6, 5, C.main); q.e(A.cx + s * (x + 3), A.by - y - 3 + (i % 2 ? A.wig : 0), 3.4, 3.6, C.acc); })),
    ears: ears.cat(14, 7), mark: (g, A, C) => { g.a(Math.round(A.cx) - 3 + A.lk, A.top + 1, ['...Y..', '..YY..', '.YYYY.', '.YYYY.', 'YYYYYY', '.YYYY.'], { Y: C.acc }); [-1, 1].forEach(s => g.e(A.cx + s * 10 + A.lk, A.hy + 9, 8, 5, '#fff0d8')); }, bmark: (g, A) => g.e(A.cx, A.by - 7, 5, 6, '#fff0d8') },
  lunolis: { n: 'Лунолис', st: 4, head: [16, 13], body: [9, 7], main: '#6a70d0', acc: '#ffe98a', eye: '#3a3a9a', m: 'cat',
    d: 'Сторожит луну, чтобы никто не откусил.', how: 'Рыжик, который редко ходил в походы',
    ears: ears.cat(14, 7), mark: (g, A, C) => { g.e(A.cx + A.lk, A.top + 5, 4, 4, C.acc); g.e(A.cx + 2 + A.lk, A.top + 4, 3.4, 3.4, C.main); [-1, 1].forEach(s => g.e(A.cx + s * 10 + A.lk, A.hy + 9, 8, 5, '#d8dcff')); }, bmark: (g, A) => g.e(A.cx, A.by - 7, 5, 6, '#d8dcff'),
    tail: (q, A, C) => { q.e(A.cx + 15, A.by - 9 + A.wig, 7, 8, C.main); q.e(A.cx + 19, A.by - 16 + A.wig, 4.4, 4.4, C.acc); q.r(A.cx + 13, A.by - 10, 1, 1, '#ffffff'); q.r(A.cx + 17, A.by - 7, 1, 1, '#ffffff'); } },
  dimsam: { n: 'Димсам', st: 4, head: [18, 13], body: [11, 6], main: '#fff3de', acc: '#e0a468', eye: '#a0522d', m: 'open', wide: 1,
    d: 'Всегда тёплый. Подаётся с объятиями.', how: 'Бамбуша, который приготовил ещё 3 блюда',
    ears: (q, A, C) => { q.e(A.cx, A.top, 7, 5, C.main); q.e(A.cx + 1, A.top - 4 + A.wig, 4, 3, C.main); q.e(A.cx - 2, A.top - 5, 2.4, 2.4, C.main); },
    mark: (g, A, C) => { [-11, -6, 0, 6, 11].forEach(x => g.l(A.cx + x * .5, A.top - 2, A.cx + x, A.top + 5, C.acc)); }, arm: '#fff3de',
    bmark: (g, A) => { g.r(A.cx - 14, A.by - 16, 28, 16, '#d99a5c'); g.r(A.cx - 14, A.by - 10, 28, 1, '#a86a3a'); g.r(A.cx - 14, A.by - 6, 28, 1, '#a86a3a'); [-8, -3, 3, 8].forEach(x => g.r(A.cx + x, A.by - 15, 1, 15, '#c0824a')); }, foot: '#c0824a' },
  oblakun: { n: 'Облакун', st: 4, head: [17, 13], body: [9, 6], main: '#e6f4ff', acc: '#8fc4f4', eye: '#3a7ac8', m: 'smile', float: 1,
    d: 'Если грустит, идёт тёплый дождик из какао.', how: 'Бамбуша, который почти не готовил',
    ears: (q, A, C) => { [[-13, 3], [-8, -2], [-1, -4], [7, -3], [13, 2]].forEach(([x, y], i) => q.e(A.cx + x, A.top + y + (i % 2 ? A.wig : 0), 6, 5.4, C.main)); [-1, 1].forEach(s => { q.e(A.cx + s * 17, A.hy + 2, 6, 5.4, C.main); q.e(A.cx + s * 13, A.hy + 8, 5, 5, C.main); }); },
    mark: (g, A, C) => { g.e(A.cx + A.lk, A.hy + 11, 14, 4, C.acc); g.e(A.cx + A.lk, A.hy + 8, 13, 4, C.main); }, tail: (q, A, C) => q.e(A.cx + 11, A.by - 6, 4.4, 3.6, C.main) },

  arbuzavr: { n: 'Арбузавр', st: 4, head: [16, 13], body: [11, 7], main: '#66cc6e', acc: '#2f8f48', eye: '#b0203c', m: 'teeth',
    d: 'Самый свирепый из фруктов. Травояд.', how: 'Секрет: подросток, который съел 8 полезных вкусняшек',
    ears: (q, A) => [[-8, 1], [0, -2], [8, 1]].forEach(([x, y], i) => q.poly([[A.cx + x - 4, A.top + y + 5], [A.cx + x, A.top + y - 5 + (i === 1 ? A.wig : 0)], [A.cx + x + 4, A.top + y + 5]], '#ff6f80')),
    mark: (g, A, C) => { [-13, -6, 1, 8, 15].forEach(x => { g.l(A.cx + x, A.top, A.cx + x + (x < 0 ? -3 : 3), A.top + 7, C.acc, 2); }); g.e(A.cx + A.lk, A.hy + 9, 11, 6, C.light); },
    bmark: (g, A) => { g.e(A.cx, A.by - 7, 7, 7, '#ff6f80'); [[-3, -9], [2, -8], [-1, -5], [4, -5]].forEach(([x, y]) => g.r(A.cx + x, A.by + y, 1, 2, INK)); },
    tail: (q, A, C) => { q.l(A.cx + 9, A.by - 6, A.cx + 19, A.by - 3, C.main, 4); q.poly([[A.cx + 14, A.by - 5], [A.cx + 17, A.by - 11 + A.wig], [A.cx + 20, A.by - 4]], '#ff6f80'); } },
  bipbop: { n: 'Бип-Боп', st: 4, head: [15, 12], body: [9, 7], main: '#bccaf0', acc: '#ff7eb0', eye: '#2a6ae0', m: 'flat', noCheek: 0,
    d: 'Собран по инструкции. Осталось семь лишних винтиков.', how: 'Секрет: подросток, который собрал мебель в мастерской',
    ears: (q, A, C) => { q.rr(A.cx - A.hw, A.top, A.hw * 2, A.hh * 2, C.main, 4); q.r(A.cx - 1, A.top - 6, 2, 7, '#8a93c0'); q.e(A.cx + .5, A.top - 8, 3, 3, A.wig ? '#ffe05c' : C.acc); [-1, 1].forEach(s => q.rr(A.cx + s * (A.hw + 1) - 2, A.hy - 4, 4, 9, C.acc, 1)); },
    mark: (g, A) => { g.rr(A.cx - 13 + A.lk, A.top + 3, 27, 18, '#e8f2ff', 3); }, arm: '#8a93c0', foot: '#8a93c0', bmark: (g, A) => { g.r(A.cx - 6, A.by - 13, 13, 9, '#8a93c0'); g.r(A.cx - 4, A.by - 11, 2, 2, '#ff5a6e'); g.r(A.cx, A.by - 11, 2, 2, '#ffe05c'); g.r(A.cx + 4, A.by - 11, 2, 2, '#6fdc5c'); g.r(A.cx - 4, A.by - 7, 10, 1, '#c4ecff'); } },
  tortusha: { n: 'Тортуша', st: 4, head: [14, 11], body: [12, 8], main: '#a8ecc4', acc: '#ff8fb8', eye: '#1f8a62', m: 'cat',
    d: 'Носит праздник на спине. Не спешит: торт вкуснее завтра.', how: 'Секрет: подросток, который дважды сам украсил блюдо',
    behind: (q, A) => { q.rr(A.cx - 21, A.by - 20, 42, 17, '#f4c98a', 4); q.on(z => { z.r(A.cx - 22, A.by - 20, 44, 5, '#ffffff'); [-18, -9, 0, 9, 17].forEach((x, i) => z.r(A.cx + x, A.by - 15, 4, 2 + i % 2 * 2, '#ffffff')); z.r(A.cx - 22, A.by - 9, 44, 2, '#ff8fb8'); }); [-17, 17].forEach(x => q.e(A.cx + x, A.by - 22 + A.wig, 3, 3, '#f0285e')); },
    mark: (g, A, C) => { g.e(A.cx + A.lk, A.hy + 8, 9, 5, C.light); }, bmark: (g, A) => { g.e(A.cx, A.by - 8, 9, 8, '#fff4dc'); g.r(A.cx - 9, A.by - 8, 18, 1, '#f0c890'); },
    over: (g, A) => { g.p(q => { q.e(A.cx, A.top + 1, 8, 3.4, '#ffffff'); q.e(A.cx, A.top - 2, 5, 3, '#ffffff'); }, { sh: .12 }); g.p(q => q.e(A.cx + .5, A.top - 6 + A.wig, 2.8, 2.8, '#f0285e')); } },
  meduzik: { n: 'Медузик', st: 4, head: [18, 13], main: '#b8a4ff', acc: '#ff9ee0', eye: '#4a30b0', m: 'smile', leg: 8, float: 1, noleg: 1,
    d: 'Плавает в воздухе: ему забыли сказать, что так нельзя.', how: 'Секрет: подросток, который загадал 3 желания у фонтана',
    behind: (q, A, C) => [-12, -6, 0, 6, 12].forEach((x, i) => { const w = (i + A.wig) % 2 ? 2 : -2; q.l(A.cx + x, A.hy + 8, A.cx + x + w, A.hy + 17, i % 2 ? C.acc : C.main, 3); q.l(A.cx + x + w, A.hy + 17, A.cx + x, A.hy + 21, i % 2 ? C.acc : C.main, 3); }),
    mark: (g, A, C) => { [[-10, 3], [0, 1], [10, 4], [-4, 5]].forEach(([x, y]) => g.e(A.cx + x, A.top + y, 2.4, 2, C.light)); g.r(A.cx - 20, A.hy + 10, 40, 4, C.acc); } }
};
const TREE = { baby: ['bulk', 'pufik', 'iskra'], child: ['myakish', 'kolyuch', 'barash', 'plyuh'], teen: ['kotosha', 'zhuzha', 'luzhik', 'ryzhik', 'bambusha'], kotosha: ['zvezdokot', 'zefirka', 'sovunya'], zhuzha: ['drakosha', 'medunya', 'porhunya'], luzhik: ['kvakich', 'gribusha', 'aksolik'], ryzhik: ['ognehvost', 'lunolis'], bambusha: ['dimsam', 'oblakun'], secret: ['edinorog', 'prizrak', 'kosmik', 'arbuzavr', 'bipbop', 'tortusha', 'meduzik'] };
const STAGE = ['Яйцо', 'Малыш', 'Ребёнок', 'Подросток', 'Взрослый'];

const DYES = {
  mint: ['Мятный', '#93f0cf', '#35b894'], rose: ['Розовый', '#ff9ec7', '#ff4f8f'], sky: ['Небесный', '#8fd0ff', '#3d8df0'],
  lemon: ['Лимонный', '#fff07a', '#f2b80c'], lilac: ['Сиреневый', '#cdaaff', '#8650e0'], peach: ['Персик', '#ffc09c', '#ff7a4a'],
  coal: ['Угольный', '#6b6390', '#3c3560'], snow: ['Снежный', '#f7fbff', '#a9c9ee'], choco: ['Шоколад', '#b07a52', '#6e4022'],
  rainbow: ['Радужный', null, null]
};
function petColors(s, dye, p) {
  let main = s.main, acc = s.acc;
  if (dye === 'rainbow') {
    const cs = ['#ff9ec7', '#ffc09c', '#fff07a', '#a8f0a0', '#8fd0ff', '#cdaaff'], i = (p.rb | 0) % 6;
    main = cs[i]; acc = dk(cs[(i + 3) % 6], .3);
  } else if (DYES[dye]) { main = DYES[dye][1]; acc = DYES[dye][2]; }
  return { main, acc, light: lt(main, .6), in: mix(main, '#ff8fb4', .55) };
}

/* ---------- одежда ---------- */
/* A: cx, top (макушка), ey (глаза), neck, by, hw, lk */
const WEAR = {
  bow: { n: 'Бант', c: 'hat', pr: 60, d: (q, A) => q.p(k => { k.poly([[A.cx, A.top + 1], [A.cx - 9, A.top - 5], [A.cx - 9, A.top + 6]], '#ff5c93'); k.poly([[A.cx, A.top + 1], [A.cx + 10, A.top - 5], [A.cx + 10, A.top + 6]], '#ff5c93'); k.e(A.cx + .5, A.top + .5, 3, 3, '#ff8fb8'); }) },
  party: { n: 'Колпак', c: 'hat', pr: 70, d: (q, A) => q.p(k => { k.poly([[A.cx - 7, A.top + 4], [A.cx + .5, A.top - 13], [A.cx + 8, A.top + 4]], '#6cc4ff'); k.on(z => { z.l(A.cx - 8, A.top + 1, A.cx + 8, A.top - 3, '#ffe05c', 2); z.l(A.cx - 5, A.top - 5, A.cx + 5, A.top - 8, '#ff7eb0', 2); }); k.e(A.cx + .5, A.top - 14, 3, 3, '#ffe05c'); }) },
  cap: { n: 'Кепка', c: 'hat', pr: 80, d: (q, A) => q.p(k => { k.e(A.cx, A.top + 1, 11, 8, '#ff5a4f'); k.on(z => z.r(A.cx - 3, A.top - 9, 7, 12, '#fff')); for (let x = -14; x < 14; x++) for (let y = 4; y < 12; y++) k.d[(Math.floor(A.top) + y + k.oy) * k.w + A.cx + x + k.ox] = null; k.rr(A.cx - 2 + A.lk, A.top + 3, 17, 3, '#c73538'); }) },
  crown: { n: 'Корона', c: 'hat', pr: 260, d: (q, A) => q.p(k => { k.poly([[A.cx - 9, A.top + 4], [A.cx - 10, A.top - 7], [A.cx - 5, A.top - 2], [A.cx, A.top - 10], [A.cx + 5, A.top - 2], [A.cx + 10, A.top - 7], [A.cx + 9, A.top + 4]], '#ffd23f'); k.on(z => { z.e(A.cx, A.top - 1, 2, 2, '#ff4f6d'); z.r(A.cx - 7, A.top, 2, 2, '#4fb4ff'); z.r(A.cx + 5, A.top, 2, 2, '#59d67a'); }); }) },
  tophat: { n: 'Цилиндр', c: 'hat', pr: 140, d: (q, A) => q.p(k => { k.rr(A.cx - 7, A.top - 13, 15, 16, '#4b4470'); k.r(A.cx - 7, A.top - 1, 15, 3, '#ff5c93'); k.rr(A.cx - 12, A.top + 2, 25, 3, '#4b4470'); }) },
  wreath: { n: 'Венок', c: 'hat', pr: 110, d: (q, A) => { [-11, -6, 0, 6, 11].forEach((x, i) => q.p(k => { const y = A.top + 1 + Math.abs(x) * .45, c = ['#ff9ec7', '#fff', '#ffd23f', '#fff', '#b18cff'][i]; k.e(A.cx + x + .5, y, 3.6, 3.6, c); k.r(A.cx + x, y - 1, 2, 2, i === 2 ? '#ff8a3d' : '#ffb52e'); }, { sh: 0 })); } },
  strawberry: { n: 'Клубничка', c: 'hat', pr: 130, d: (q, A) => { q.p(k => { k.e(A.cx, A.top, 12, 8, '#ff4f6d'); for (let x = -14; x < 14; x++) for (let y = 5; y < 12; y++) k.d[(Math.floor(A.top) + y + k.oy) * k.w + A.cx + x + k.ox] = null; k.on(z => [[-8, 1], [-3, -3], [4, -2], [8, 2], [0, 2]].forEach(([a, b]) => z.r(A.cx + a, A.top + b, 1, 2, '#ffe9a0'))); }); q.p(k => { k.poly([[A.cx - 8, A.top - 5], [A.cx, A.top - 9], [A.cx + 8, A.top - 5], [A.cx + 3, A.top - 3], [A.cx, A.top - 1], [A.cx - 3, A.top - 3]], '#58c94f'); k.r(A.cx, A.top - 12, 2, 4, '#58c94f'); }); } },
  halo: { n: 'Нимб', c: 'hat', pr: 160, d: (q, A) => q.p(k => { k.e(A.cx, A.top - 8, 10, 3.6, '#ffe87a'); k.e(A.cx, A.top - 8, 6.5, 1.6, '#ffffff'); for (let i = 0; i < k.d.length; i++) if (k.d[i] === '#ffffff') k.d[i] = null; }, { sh: 0, o: '#e8a92a' }) },
  chef: { n: 'Колпак шефа', c: 'hat', pr: 90, d: (q, A) => q.p(k => { k.e(A.cx - 6, A.top - 8, 6, 6, '#fff'); k.e(A.cx + 7, A.top - 8, 6, 6, '#fff'); k.e(A.cx, A.top - 11, 7, 7, '#fff'); k.r(A.cx - 8, A.top - 6, 17, 10, '#fff'); k.on(z => z.r(A.cx - 8, A.top + 1, 17, 1, '#c9d6f2')); }, { sh: .12 }) },
  beret: { n: 'Берет', c: 'hat', pr: 90, d: (q, A) => q.p(k => { k.e(A.cx - 2, A.top, 13, 5, '#e0487f'); k.r(A.cx - 2, A.top - 7, 2, 3, '#e0487f'); }) },
  santa: { n: 'Шапка Деда Мороза', c: 'hat', pr: 120, d: (q, A) => { q.p(k => k.poly([[A.cx - 10, A.top + 2], [A.cx - 2, A.top - 11], [A.cx + 9, A.top - 9], [A.cx + 15, A.top - 1], [A.cx + 9, A.top - 3], [A.cx + 11, A.top + 2]], '#f2414e')); q.p(k => k.e(A.cx + 15, A.top + 1, 3.5, 3.5, '#fff')); q.p(k => k.rr(A.cx - 12, A.top + 1, 25, 5, '#fff', 2), { sh: .12 }); } },
  froggy: { n: 'Лягушапка', c: 'hat', pr: 150, d: (q, A) => q.p(k => { k.e(A.cx, A.top + 1, 13, 7, '#7fd94a'); [-1, 1].forEach(s => k.e(A.cx + s * 7, A.top - 6, 4.6, 4.6, '#7fd94a')); for (let x = -16; x < 16; x++) for (let y = 5; y < 12; y++) k.d[(Math.floor(A.top) + y + k.oy) * k.w + A.cx + x + k.ox] = null; k.on(z => { [-1, 1].forEach(s => { z.e(A.cx + s * 7, A.top - 6, 3, 3, '#fff'); z.r(A.cx + s * 7 - 1, A.top - 7, 2, 3, INK); }); z.r(A.cx - 4, A.top + 1, 9, 1, '#2c7d1e'); }); }) },
  propeller: { n: 'Пропеллер', c: 'hat', pr: 170, d: (q, A) => { q.p(k => { k.e(A.cx, A.top + 2, 11, 7, '#ffd23f'); k.on(z => { z.r(A.cx - 11, A.top - 6, 7, 14, '#ff5a4f'); z.r(A.cx + 4, A.top - 6, 8, 14, '#4fa8ff'); }); for (let x = -14; x < 14; x++) for (let y = 5; y < 12; y++) k.d[(Math.floor(A.top) + y + k.oy) * k.w + A.cx + x + k.ox] = null; }); q.p(k => { k.r(A.cx, A.top - 10, 2, 5, '#8a8aa8'); if (A.wig) k.rr(A.cx - 9, A.top - 12, 20, 3, '#ff5c93', 1); else k.rr(A.cx - 3, A.top - 12, 8, 3, '#ff5c93', 1); }); } },
  chick: { n: 'Цыплёнок', c: 'hat', pr: 200, d: (q, A) => { q.p(k => { k.e(A.cx, A.top - 4, 7, 6, '#ffe05c'); k.e(A.cx, A.top - 10, 5, 4.5, '#ffe05c'); }); q.r(A.cx - 3, A.top - 11 - (A.wig ? 0 : 0), 1, 2, INK).r(A.cx + 2, A.top - 11, 1, 2, INK).r(A.cx - 1, A.top - 9, 2, 1, '#ff8a3d'); } },

  round: { n: 'Очки умника', c: 'eyes', pr: 60, d: (q, A) => glasses(q, A, (k, x) => { k.e(x, A.ey + 3, 5, 5, '#4b4470'); k.e(x, A.ey + 3, 3.7, 3.7, '#010101'); }) },
  sun: { n: 'Тёмные очки', c: 'eyes', pr: 90, d: (q, A) => q.p(k => { [-1, 1].forEach(s => k.rr(A.cx + A.lk + s * A.ed - 5, A.ey, 10, 7, '#3c3560', 1)); k.r(A.cx + A.lk - A.ed, A.ey, A.ed * 2, 2, '#3c3560'); k.on(z => [-1, 1].forEach(s => { z.l(A.cx + A.lk + s * A.ed - 3, A.ey + 4, A.cx + A.lk + s * A.ed, A.ey + 1, '#b7a8ff', 1); })); }, { sh: 0 }) },
  hearts: { n: 'Очки-сердечки', c: 'eyes', pr: 110, d: (q, A) => q.p(k => { [-1, 1].forEach(s => k.a(Math.round(A.cx + A.lk + s * A.ed) - 4, A.ey - 1, ['.RR..RR.', 'RwRRRRRR', 'RwRRRRRR', 'RRRRRRRR', '.RRRRRR.', '..RRRR..', '...RR...'], { R: '#ff4f86', w: '#ffc4d8' })); k.r(A.cx + A.lk - 3, A.ey + 1, 6, 1, '#ff4f86'); }, { sh: 0 }) },
  stars: { n: 'Очки-звёзды', c: 'eyes', pr: 120, d: (q, A) => q.p(k => { [-1, 1].forEach(s => k.a(Math.round(A.cx + A.lk + s * A.ed) - 4, A.ey - 2, ['...YY...', '..YYYY..', 'YYYwYYYY', 'YYwYYYYY', '.YYYYYY.', '.YYYYYY.', 'YYY..YYY'], { Y: '#ffc52e', w: '#fff6c8' })); k.r(A.cx + A.lk - 3, A.ey + 1, 6, 1, '#ffc52e'); }, { sh: 0 }) },
  cool3d: { n: '3D-очки', c: 'eyes', pr: 80, d: (q, A) => q.p(k => { k.r(A.cx + A.lk - A.ed - 6, A.ey - 1, A.ed * 2 + 12, 9, '#fff'); k.r(A.cx + A.lk - A.ed - 4, A.ey + 1, 8, 5, '#ff4f5e'); k.r(A.cx + A.lk + A.ed - 4, A.ey + 1, 8, 5, '#3fb8ff'); }, { sh: 0 }) },
  monocle: { n: 'Монокль', c: 'eyes', pr: 130, d: (q, A) => { q.p(k => { const x = A.cx + A.lk + A.ed; k.e(x, A.ey + 3, 5.5, 5.5, '#ffc52e'); k.e(x, A.ey + 3, 4, 4, '#010101'); k.d.forEach((c, i) => { if (c === '#010101') k.d[i] = null; }); }, { sh: 0, o: 0 }); q.l(A.cx + A.lk + A.ed + 5, A.ey + 5, A.cx + A.hw - 1, A.ey + 13, '#ffc52e'); } },

  scarf: { n: 'Шарфик', c: 'neck', pr: 70, d: (q, A) => q.p(k => { k.rr(A.cx - 11, A.neck - 2, 22, 5, '#ff5a4f', 2); k.r(A.cx + 4, A.neck + 1, 5, 9, '#ff5a4f'); k.on(z => { [-8, -2, 9].forEach(x => z.r(A.cx + x, A.neck - 2, 2, 5, '#fff')); z.r(A.cx + 4, A.neck + 6, 5, 2, '#fff'); }); }) },
  bowtie: { n: 'Бабочка', c: 'neck', pr: 50, d: (q, A) => q.p(k => { k.poly([[A.cx, A.neck + 1.5], [A.cx - 7, A.neck - 3], [A.cx - 7, A.neck + 5]], '#4f6bed'); k.poly([[A.cx + 1, A.neck + 1.5], [A.cx + 8, A.neck - 3], [A.cx + 8, A.neck + 5]], '#4f6bed'); k.r(A.cx - 1, A.neck - 1, 3, 4, '#8fa2ff'); }) },
  bell: { n: 'Колокольчик', c: 'neck', pr: 60, d: (q, A) => { q.p(k => k.rr(A.cx - 9, A.neck - 1, 19, 3, '#ff5c93', 1), { sh: 0 }); q.p(k => { k.e(A.cx + .5, A.neck + 4, 3.8, 3.8, '#ffd23f'); }); q.r(A.cx, A.neck + 4, 1, 3, INK); } },
  pearls: { n: 'Жемчуг', c: 'neck', pr: 180, d: (q, A) => q.p(k => { [-9, -6, -3, 0, 3, 6, 9].forEach(x => k.e(A.cx + x + .5, A.neck + 3 - Math.abs(x) * .4, 2, 2, '#fff6fb')); }, { sh: .2 }) },
  bib: { n: 'Слюнявчик', c: 'neck', pr: 40, d: (q, A) => q.p(k => { k.e(A.cx, A.neck + 3, 8, 6, '#fff'); k.a(A.cx - 3, A.neck + 2, ['.R.R.', 'RRRRR', '.RRR.', '..R..'], { R: '#ff6fa8' }); }, { sh: .12 }) },

  angel: { n: 'Крылья ангела', c: 'back', pr: 220, d: (q, A) => q.p(k => [-1, 1].forEach(s => { [[13, 15, 6, 4], [18, 18, 5, 4], [19, 13, 5, 3.4], [16, 9, 4, 3]].forEach(([x, y, a, b]) => k.e(A.cx + s * x, A.by - y + A.wig, a, b, '#fff')); }), { sh: .16 }) },
  butterfly: { n: 'Крылья бабочки', c: 'back', pr: 240, d: (q, A) => q.p(k => [-1, 1].forEach(s => { k.e(A.cx + s * 17, A.by - 18 + A.wig, 9, 8, '#b18cff'); k.e(A.cx + s * 15, A.by - 7, 7, 6, '#ff8fc4'); k.on(z => { z.e(A.cx + s * 19, A.by - 19 + A.wig, 4, 4, '#ffe05c'); z.e(A.cx + s * 17, A.by - 6, 2.5, 2.5, '#fff'); }); })) },
  bat: { n: 'Крылья мышки', c: 'back', pr: 190, d: (q, A) => q.p(k => [-1, 1].forEach(s => k.poly([[A.cx + s * 6, A.by - 12], [A.cx + s * 16, A.by - 24 + A.wig], [A.cx + s * 27, A.by - 17], [A.cx + s * 25, A.by - 9], [A.cx + s * 20, A.by - 12], [A.cx + s * 17, A.by - 6], [A.cx + s * 12, A.by - 10], [A.cx + s * 7, A.by - 5]], '#6a4fb0'))) },
  cape: { n: 'Плащ героя', c: 'back', pr: 160, d: (q, A) => q.p(k => k.poly([[A.cx - 8, A.neck - 2], [A.cx + 8, A.neck - 2], [A.cx + 19 + A.wig, A.by - 1], [A.cx + 8, A.by - 3], [A.cx, A.by], [A.cx - 8, A.by - 3], [A.cx - 19 - A.wig, A.by - 1]], '#f2414e')) },
  backpack: { n: 'Рюкзак', c: 'back', pr: 100, d: (q, A) => q.p(k => { k.rr(A.cx - 15, A.by - 17, 30, 15, '#59c98a', 3); k.r(A.cx - 15, A.by - 11, 30, 2, '#ffd23f'); }) },
  balloon: { n: 'Шарик', c: 'back', pr: 90, d: (q, A) => { const x = A.cx + 24, y = A.top + 2 + A.wig; q.l(x, y + 8, A.cx + 10, A.by - 8, '#8a7ac0'); q.p(k => { k.e(x, y, 7, 8, '#ff5c93'); k.r(x - 1, y + 8, 2, 2, '#ff5c93'); }); q.r(x - 4, y - 4, 2, 3, '#ffd6e6'); } },

  blush: { n: 'Румяна-сердечки', c: 'make', pr: 50, d: (q, A) => [-1, 1].forEach(s => q.a(Math.round(A.cx + A.lk + s * (A.ed + 5)) - 2, A.ey + 6, ['.R.R.', 'RRRRR', '.RRR.', '..R..'], { R: '#ff5c93' })) },
  lashes: { n: 'Реснички', c: 'make', pr: 50, d: (q, A) => [-1, 1].forEach(s => { const x = Math.round(A.cx + A.lk + s * A.ed) + (s > 0 ? 2 : -3); q.l(x, A.ey, x + s * 2, A.ey - 2, INK); q.l(x, A.ey + 2, x + s * 3, A.ey + 1, INK); q.s(x - s * 2, A.ey - 1, INK); q.s(x - s * 2, A.ey - 2, INK); }) },
  freckles: { n: 'Веснушки', c: 'make', pr: 40, d: (q, A) => [-1, 1].forEach(s => { const x = Math.round(A.cx + A.lk + s * (A.ed + 4)); [[-2, 7], [0, 6], [1, 8], [-1, 9]].forEach(([a, b]) => q.s(x + a, A.ey + b, '#c9713a')); }) },
  shadow: { n: 'Тени', c: 'make', pr: 70, d: (q, A) => [-1, 1].forEach(s => { const x = Math.round(A.cx + A.lk + s * A.ed) - 3; q.r(x + 1, A.ey - 2, 5, 1, '#8f6bff'); q.r(x, A.ey - 1, 7, 1, '#ff8fd0'); }) },
  stickers: { n: 'Звёздочки', c: 'make', pr: 60, d: (q, A) => { [-1, 1].forEach(s => { const x = Math.round(A.cx + A.lk + s * (A.ed + 5)); q.a(x - 1, A.ey + 6, ['.Y.', 'YYY', '.Y.'], { Y: '#ffb52e' }); }); q.a(A.cx + A.lk - 1, A.ey - 4, ['.B.', 'BBB', '.B.'], { B: '#5cb8ff' }); } },
  lips: { n: 'Помада', c: 'make', pr: 60, top: 1, d: (q, A) => q.a(Math.round(A.cx + A.lk) - 3, A.mo, ['.RR.RR.', 'RrRRRRR', '.RRRRR.', '..RRR..'], { R: '#f0285e', r: '#ffb0cb' }) },
  stache: { n: 'Усы барона', c: 'make', pr: 90, top: 1, d: (q, A) => q.a(Math.round(A.cx + A.lk) - 7, A.mo - 2, ['X....XX.XX....X', 'XX.XXXXXXXXX.XX', '.XXXXXX.XXXXXX.', '..XXX.....XXX..'], { X: '#5a3420' }) },
  clown: { n: 'Нос клоуна', c: 'make', pr: 70, top: 1, d: (q, A) => q.p(k => { k.e(A.cx + A.lk + .5, A.mo - 2, 3.4, 3.4, '#ff3b4a'); k.on(z => z.r(A.cx + A.lk - 1, A.mo - 4, 1, 1, '#ffd0d6')); }) }
};
function glasses(q, A, lens) {
  q.p(k => {
    [-1, 1].forEach(s => lens(k, A.cx + A.lk + s * A.ed));
    k.r(A.cx + A.lk - 2, A.ey + 2, 4, 1, '#4b4470');
    k.d.forEach((c, i) => { if (c === '#010101') k.d[i] = null; });
  }, { sh: 0, o: 0 });
}
const tidyPos = d => { const o = {}; if (isObj(d)) for (const k in d) { const q = d[k]; if (!Object.prototype.hasOwnProperty.call(WEAR, k) || !isObj(q)) continue; const r = {}, x = Math.round(num0(q.x, 0, -40, 40)), y = Math.round(num0(q.y, 0, -46, 50)), s = Math.round(num0(q.s, 100, 40, 220) / 5) * 5, a = Math.round(num0(q.r, 0, -180, 180)); if (x) r.x = x; if (y) r.y = y; if (s !== 100) r.s = s; if (a) r.r = a; if (q.f) r.f = 1; if (Object.keys(r).length) o[k] = r; } return o; };
const WCAT = { hat: 'Шапки', eyes: 'Очки', neck: 'На шею', back: 'На спину', make: 'Макияж', dye: 'Окрас' };

/* ---------- сборка кадра ---------- */
/* p: e глаза, m рот, a лапки, l ноги, s приседание, k взгляд (-1..1), w шевеление */
/* вещь, которую подогнали в примерочной: рисуем отдельно, крутим и кладём на место. wb: рамки вещей для примерочной */
function wearAt(g, id, A, q, p, wb) {
  if (!q && !wb) return WEAR[id].d(g, A); const t = new G(PW, PH); WEAR[id].d(t, A); let x0 = PW, y0 = PH, x1 = -1, y1 = -1; for (let i = 0; i < t.d.length; i++) if (t.d[i]) { const x = i % PW, y = Math.floor(i / PW); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (x1 < 0) return;
  const w = x1 - x0 + 1, h = y1 - y0 + 1, m = p.b ? -1 : 1, X = (x0 + x1 + 1) / 2 + (q ? (q.x || 0) * m : 0), Y = (y0 + y1 + 1) / 2 + (q ? q.y || 0 : 0), k = (q && q.s || 100) / 100, r = (q && q.r || 0) * m; if (wb) { const a = r * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); wb[id] = [X, Y, (c * w + s * h) * k, (s * w + c * h) * k]; }
  if (!q) return WEAR[id].d(g, A); const cv = newCanvas(w, h); cv.getContext('2d').drawImage(t.cv(), -x0, -y0); const f = k === 1 && !r && !q.f ? cv : fitCv(cv, r, k, WEAR[id].c === 'make', q.f), d = cvD(f).data, a = Math.round(X - f.width / 2), b = Math.round(Y - f.height / 2), H2 = v => v.toString(16).padStart(2, '0');
  for (let j = 0; j < f.height; j++) for (let i = 0; i < f.width; i++) { const z = (j * f.width + i) * 4; if (d[z + 3] > 127) g.s(a + i, b + j, '#' + H2(d[z]) + H2(d[z + 1]) + H2(d[z + 2])); }
}
function drawPet(id, p = {}, wear = {}, dye) {
  const s = SPEC[id], g = new G(PW, PH), C = petColors(s, dye, p);
  const cx = PCX, by = PBY, leg = s.leg || 3, sq = p.s | 0;
  const [hw, hh] = s.head, [bw, bh] = s.body || [0, 0];
  const hy = s.body ? by - leg - bh * 2 + 4 - hh + 1 + sq : by - leg - hh + 1 + sq;
  const small = s.st === 1, lk = Math.round((p.k || 0) * 2), wig = p.w ? 1 : 0;
  const A = { cx, by, hw, hh, hy, top: hy - hh, neck: hy + hh - 1, lk, wig, ed: Math.round(hw * (s.wide ? .5 : .46)) };
  A.ey = Math.round(hy - (small ? 2 : 3)) + 1 - (s.eyeUp || 0);
  A.mo = Math.round(hy - (small ? 2 : 3)) + (small ? 6 : 7);
  const WP = wear.pos || {}, wb = p.fit ? {} : null, out = () => { const o = g.cv(); if (wb) o.wb = wb; return o; }, W = c => WEAR[wear[c]] && { d: (q, B) => wearAt(q, wear[c], B, WP[wear[c]], p, wb) };
  const hatTop = { ...A, top: A.top - (s.topUp || 0) + (s.topUp ? 0 : 1) };

  /* p.b: вид со спины, хвост и рюкзак оказываются спереди */
  const rear = () => { if (s.behind) g.p(q => s.behind(q, A, C)); if (s.tail) g.p(q => s.tail(q, A, C)); if (W('back')) W('back').d(g, A); };
  if (!p.b) { if (W('back')) W('back').d(g, A); if (s.behind) g.p(q => s.behind(q, A, C)); if (s.tail) g.p(q => s.tail(q, A, C)); }
  /* ноги */
  if (!s.noleg) {
    const fx = s.body ? Math.max(4, bw * .55) : hw * .45, fc = s.foot || C.main;
    [-1, 1].forEach(d => {
      let x = cx + d * fx, y = by - 1, rx = small ? 3 : 4, ry = small ? 2 : 2.8;
      if (p.l === 1 && d < 0) y -= 3; if (p.l === 2 && d > 0) y -= 3;
      if (p.l === 3) { x = cx + d * (fx + 4); rx = 3.6; ry = 3.4; }
      if (p.l !== 3) g.p(q => q.e(x, y, rx, ry, fc));
      else A['f' + d] = [x, y, rx, ry, fc];
    });
  }
  const armC = s.arm || C.main;
  const arm = (d, mode) => {
    const base = s.body ? bw : hw - 1, ay = s.body ? by - leg - bh - 1 + sq : hy + 4;
    let x = cx + d * (base + 1), y = ay, rx = 2.8, ry = 4;
    if (mode === 'up') { x = cx + d * (base + (s.body ? 5 : 3)); y = s.body ? ay - 5 : ay - 8; rx = 3; ry = 4.4; }
    if (mode === 'out') { x = cx + d * (base + 4); y = ay - 1; rx = 4; ry = 2.7; }
    if (mode === 'hold') { x = cx + d * 5; y = ay + (s.body ? 0 : 2); rx = 3.4; ry = 3; }
    if (mode === 'face') { x = cx + d * (A.ed); y = A.ey + 3; rx = 4.6; ry = 4; }
    g.p(q => q.e(x, y, rx, ry, armC));
  };
  const am = d => p.a === 'wave' ? (d > 0 ? 'up' : 'down') : p.a === 'left' ? (d < 0 ? 'out' : 'down') : p.a === 'right' ? (d > 0 ? 'out' : 'down') : p.a || 'down';
  const front = m => m === 'hold' || m === 'face';
  [-1, 1].forEach(d => !front(am(d)) && !small && arm(d, am(d)));
  if (small && p.a === 'up') [-1, 1].forEach(d => arm(d, 'up'));
  /* тело */
  if (s.body) {
    g.p(q => {
      q.e(cx, by - leg - bh + 2 + sq * .5, bw, bh, C.main);
      if (!p.b) q.on(k => s.bmark ? s.bmark(k, A, C) : k.e(cx, by - leg - bh + 4, bw - 4, bh - 2, C.light));
    });
  }
  if (p.l === 3) [-1, 1].forEach(d => A['f' + d] && g.p(q => q.e(...A['f' + d])));
  if (W('neck') && s.body) W('neck').d(g, A);
  /* голова */
  g.p(q => {
    if (s.ears) s.ears(q, A, C);
    q.e(cx, hy, hw, hh, C.main);
    if (s.mark && !p.b) q.on(k => s.mark(k, A, C));
    q.on(k => { k.r(cx - hw + 4, A.top + 4, 2, 2, lt(C.main, .85)); });
  });
  if (W('neck') && !s.body) W('neck').d(g, { ...A, neck: A.neck - 3 });
  if (p.b) { if (W('hat')) W('hat').d(g, hatTop); rear(); return out(); }
  /* лицо */
  const kind = p.e || 'open', pal = { X: INK, W: '#ffffff', C: s.eye, b: '#8fd0ff', R: '#ff4f86', Y: '#ffc52e' };
  [-1, 1].forEach(d => {
    let k = kind;
    if (kind === 'wink') k = d < 0 ? 'open' : 'happy';
    let rows = k === 'open' ? (small ? EYES.mid : EYES.big) : EYES[k] || EYES.big;
    if (d > 0 && (k === 'sad' || k === 'angry')) rows = rows.map(r => [...r].reverse().join(''));
    if (d > 0 && k === 'sad') { /* брови уже отражены */ }
    const w = rows[0].length;
    g.a(Math.round(cx + lk + d * A.ed - w / 2), A.ey - (rows.length > 5 && small ? 1 : 0), rows, pal);
  });
  if (!s.noCheek) [-1, 1].forEach(d => g.r(Math.round(cx + lk + d * (A.ed + (small ? 4 : 5))) - 1, A.ey + (small ? 5 : 6) + (s.eyeUp ? 4 : 0), 3, 2, p.red ? '#ff5a6e' : '#ff9fb8'));
  const mk = Array.isArray(wear.make) ? wear.make : [];
  mk.forEach(m => WEAR[m] && !WEAR[m].top && wearAt(g, m, A, WP[m], p, wb));
  const mr = MOUTHS[p.m || s.m] || MOUTHS.smile;
  if (!(mk.includes('lips') && ['cat', 'smile', undefined].includes(p.m || s.m)))
    g.a(Math.round(cx + lk + .5 - mr[0].length / 2), A.mo, mr, { X: INK, R: '#e8476a', r: '#ff9fb0', W: '#ffffff' });
  mk.forEach(m => WEAR[m] && WEAR[m].top && (m !== 'lips' || ['cat', 'smile', undefined].includes(p.m || s.m)) && wearAt(g, m, A, WP[m], p, wb));
  if (s.over) s.over(g, A, C);
  if (W('eyes')) W('eyes').d(g, A);
  if (W('hat')) W('hat').d(g, hatTop);
  [-1, 1].forEach(d => front(am(d)) && arm(d, am(d)));
  return out();
}
const _pets = new Map();
function petSprite(id, p, wear, dye) {
  const k = [id, p.e, p.m, p.a, p.l, p.s, p.k, p.w, p.b, p.red, p.fit, dye === 'rainbow' ? p.rb : dye, wear && [wear.hat, wear.eyes, wear.neck, wear.back, wear.make, wear.pos ? JSON.stringify(wear.pos) : '']].join('|');
  let c = _pets.get(k);
  if (!c) {
    if (_pets.size > 600) _pets.clear();
    _pets.set(k, c = drawPet(id, p, wear || {}, dye));
  }
  return c;
}

/* яйцо: crack 0..3 */
const EGGC = [['#fff6e0', '#ff8fb8'], ['#e6f7ff', '#5cb8ff'], ['#f3ffe0', '#7fd35e'], ['#f6ecff', '#a97bff'], ['#fff3c4', '#ff9a3d']];
const _egg = {};
function eggSprite(v, crack) {
  const k = v + '_' + crack;
  return _egg[k] || (_egg[k] = make(26, 32, g => {
    const [a, b] = EGGC[v % EGGC.length];
    g.p(q => {
      q.e(13, 18, 12, 13, a); q.e(13, 13, 9, 12, a);
      q.on(z => {
        if (v % 3 === 0) [[6, 10], [16, 6], [20, 17], [10, 20], [4, 22], [18, 27]].forEach(([x, y]) => z.e(x, y, 3, 3, b));
        else if (v % 3 === 1) { for (let x = 0; x < 26; x++) { z.r(x, 12 + (x % 6 < 3 ? x % 3 : 3 - x % 3), 1, 3, b); z.r(x, 22 + (x % 6 < 3 ? x % 3 : 3 - x % 3), 1, 3, lt(b, .4)); } }
        else { [[8, 9], [17, 15], [8, 23]].forEach(([x, y]) => z.a(x - 3, y - 3, ['.R.R.', 'RRRRR', 'RRRRR', '.RRR.', '..R..'], { R: b })); }
        z.r(7, 6, 2, 4, '#ffffff');
      });
    });
    const cr = [[13, 4], [11, 7], [14, 10], [10, 13], [14, 16], [9, 18], [16, 20]];
    for (let i = 0; i < crack * 2; i++) g.l(cr[i][0], cr[i][1], cr[i + 1][0], cr[i + 1][1], INK);
  }));
}
/* иконка вещи для магазина */
function wearIcon(id) {
  const g = new G(PW, PH), A = { cx: PCX, by: PBY - 8, hw: 15, hh: 12, hy: 40, top: 30, neck: 52, lk: 0, wig: 0, ed: 7, ey: 38, mo: 48 };
  WEAR[id].d(g, A);
  return trim(g.cv());
}
function dyeIcon(id) {
  return make(16, 20, g => {
    g.p(q => { q.rr(3, 6, 10, 14, '#ffffff', 2); q.r(5, 2, 6, 4, '#b7a8ff'); });
    if (id === 'rainbow') ['#ff7eb0', '#ffc94d', '#8ee07a', '#6cc4ff', '#b18cff'].forEach((c, i) => g.r(4, 9 + i * 2, 8, 2, c));
    else { g.r(4, 9, 8, 10, DYES[id][1]); g.r(4, 15, 8, 4, DYES[id][2]); }
  });
}
