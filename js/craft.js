'use strict';
/* ---------- мастерская: мебель из деталей ---------- */
const PART = {
  plank: { n: 'Доска', w: 34, h: 5, d: (q, x, y, c) => q.rr(x, y, 34, 5, c) },
  board: { n: 'Щит', w: 26, h: 20, d: (q, x, y, c) => q.rr(x, y, 26, 20, c, 1) },
  leg: { n: 'Ножка', w: 4, h: 16, d: (q, x, y, c) => q.r(x, y, 4, 16, c) },
  curl: { n: 'Лапка', w: 7, h: 9, d: (q, x, y, c) => { q.r(x + 2, y, 4, 6, c); q.e(x + 3.5, y + 6.5, 3.5, 2.6, c); } },
  back: { n: 'Спинка-облако', w: 30, h: 20, d: (q, x, y, c) => { q.e(x + 7, y + 8, 7, 7, c); q.e(x + 15, y + 6, 8, 6, c); q.e(x + 23, y + 8, 7, 7, c); q.r(x + 1, y + 8, 28, 12, c); } },
  ears: { n: 'Спинка с ушами', w: 28, h: 24, d: (q, x, y, c) => { q.poly([[x, y + 10], [x + 4, y], [x + 11, y + 7]], c); q.poly([[x + 28, y + 10], [x + 24, y], [x + 17, y + 7]], c); q.rr(x, y + 6, 28, 18, c, 3); } },
  cush: { n: 'Подушка', w: 28, h: 8, d: (q, x, y, c) => { q.rr(x, y, 28, 8, c, 3); q.on(z => z.r(x + 13, y + 3, 2, 2, dk(c, .3))); } },
  arm: { n: 'Подлокотник', w: 8, h: 16, d: (q, x, y, c) => q.rr(x, y, 8, 16, c, 3) },
  box: { n: 'Ящичек', w: 20, h: 12, d: (q, x, y, c) => { q.r(x, y, 20, 12, c); q.on(z => { z.r(x + 2, y + 2, 16, 8, lt(c, .25)); z.r(x + 8, y + 5, 4, 2, '#ffe05c'); }); } },
  ball: { n: 'Шар', w: 12, h: 12, d: (q, x, y, c) => q.e(x + 6, y + 6, 6, 6, c) },
  drum: { n: 'Тумба', w: 24, h: 18, d: (q, x, y, c) => { q.rr(x, y + 2, 24, 16, c, 2); q.on(z => z.e(x + 12, y + 3, 12, 3, lt(c, .5))); } },
  heart: { n: 'Сердце', w: 13, h: 12, d: (q, x, y, c) => q.a(x, y, ['..RRR...RRR..', '.RRRRR.RRRRR.', 'RRRRRRRRRRRRR', 'RRRRRRRRRRRRR', 'RRRRRRRRRRRRR', '.RRRRRRRRRRR.', '..RRRRRRRRR..', '...RRRRRRR...', '....RRRRR....', '.....RRR.....', '......R......'], { R: c }) },
  star: { n: 'Звезда', w: 14, h: 12, d: (q, x, y, c) => q.a(x, y, ['......RR......', '......RR......', '.....RRRR.....', 'RRRRRRRRRRRRRR', '.RRRRRRRRRRRR.', '..RRRRRRRRRR..', '...RRRRRRRR...', '...RRRRRRRR...', '..RRRR..RRRR..', '..RR......RR..'], { R: c }) },
  bow: { n: 'Бантик', w: 16, h: 10, d: (q, x, y, c) => { q.poly([[x + 8, y + 5], [x, y], [x, y + 10]], c); q.poly([[x + 8, y + 5], [x + 16, y], [x + 16, y + 10]], c); q.e(x + 8, y + 5, 2.6, 2.6, lt(c, .4)); } },
  eyes: { n: 'Глазки', w: 14, h: 7, sh: 0, d: (q, x, y) => { q.e(x + 3.5, y + 3.5, 3.5, 3.5, '#fff'); q.e(x + 10.5, y + 3.5, 3.5, 3.5, '#fff'); q.r(x + 3, y + 3, 2, 3, INK); q.r(x + 10, y + 3, 2, 3, INK); } },
  smile: { n: 'Улыбка', w: 8, h: 3, sh: 0, o: 0, d: (q, x, y) => q.a(x, y, ['X......X', '.X....X.', '..XXXX..'], { X: INK }) },
  lamp: { n: 'Абажур', w: 22, h: 14, glow: 1, d: (q, x, y, c) => { q.poly([[x + 5, y], [x + 17, y], [x + 22, y + 14], [x, y + 14]], c); q.on(z => z.r(x, y + 11, 22, 2, '#fff')); } },
  bulb: { n: 'Лампочка', w: 10, h: 12, glow: 1, d: (q, x, y, c) => { q.e(x + 5, y + 5, 5, 5, lt(c, .5)); q.r(x + 3, y + 9, 4, 3, '#8a8aa8'); } },
  spring: { n: 'Пружинка', w: 10, h: 12, d: (q, x, y, c) => { for (let i = 0; i < 4; i++) q.r(x + (i % 2) * 2, y + i * 3, 8, 2, c); } },
  wheel: { n: 'Колесо', w: 11, h: 11, d: (q, x, y, c) => { q.e(x + 5.5, y + 5.5, 5.5, 5.5, '#4b4470'); q.e(x + 5.5, y + 5.5, 2.6, 2.6, c); } },
  flower: { n: 'Цветок', w: 11, h: 11, d: (q, x, y, c) => { [[5.5, 2.5], [2.5, 5], [8.5, 5], [3.5, 8.5], [7.5, 8.5]].forEach(([a, b]) => q.e(x + a, y + b, 2.8, 2.8, c)); q.e(x + 5.5, y + 5.5, 2, 2, '#ffd23f'); } },
  horn: { n: 'Рожок', w: 8, h: 14, d: (q, x, y, c) => { q.poly([[x, y + 14], [x + 4, y], [x + 8, y + 14]], c); q.on(z => { z.l(x, y + 10, x + 8, y + 8, lt(c, .6)); z.l(x, y + 5, x + 8, y + 3, lt(c, .6)); }); } },
  /* основа */
  seat: { n: 'Сиденье', g: 'base', w: 30, h: 6, d: (q, x, y, c) => { q.rr(x, y, 30, 6, c, 2); q.on(z => z.r(x + 2, y + 1, 26, 1, lt(c, .5))); } },
  round: { n: 'Круглый стол', g: 'base', w: 32, h: 9, d: (q, x, y, c) => { q.e(x + 16, y + 4.5, 16, 4.5, c); q.on(z => z.e(x + 15, y + 3.5, 11, 2.2, lt(c, .4))); } },
  cube: { n: 'Кубик', g: 'base', w: 14, h: 14, d: (q, x, y, c) => { q.r(x, y, 14, 14, c); q.on(z => z.rr(x + 3, y + 3, 8, 8, lt(c, .35), 1)); } },
  log: { n: 'Брёвнышко', g: 'base', w: 28, h: 9, d: (q, x, y, c) => { q.rr(x, y, 28, 9, c, 3); q.on(z => { z.e(x + 24, y + 4.5, 4, 4.5, lt(c, .55)); z.e(x + 24, y + 4.5, 2, 2.2, c); [4, 10, 16].forEach(a => z.r(x + a, y + 3 + a % 3, 5, 1, dk(c, .3))); }); } },
  slope: { n: 'Горка', g: 'base', w: 26, h: 16, d: (q, x, y, c) => q.poly([[x, y + 16], [x + 26, y + 16], [x + 26, y]], c) },
  arch: { n: 'Арка', g: 'base', w: 30, h: 24, d: (q, x, y, c) => { q.e(x + 15, y + 12, 15, 12, c); q.r(x, y + 12, 30, 12, c); q.e(x + 15, y + 14, 9, 8, null); q.r(x + 6, y + 14, 18, 10, null); } },
  post: { n: 'Столбик', g: 'base', w: 8, h: 26, d: (q, x, y, c) => { q.r(x + 2, y + 6, 4, 20, c); q.e(x + 4, y + 4, 4, 4, lt(c, .3)); q.r(x, y + 24, 8, 2, c); } },
  xleg: { n: 'Ножки крестом', g: 'base', w: 24, h: 16, d: (q, x, y, c) => { q.poly([[x, y], [x + 4, y], [x + 24, y + 16], [x + 20, y + 16]], c); q.poly([[x + 20, y], [x + 24, y], [x + 4, y + 16], [x, y + 16]], c); } },
  plat: { n: 'Подиум', g: 'base', w: 40, h: 7, d: (q, x, y, c) => { q.rr(x, y + 2, 40, 5, c, 1); q.r(x + 2, y, 36, 3, lt(c, .3)); } },
  disc: { n: 'Круг', g: 'base', w: 22, h: 22, d: (q, x, y, c) => q.e(x + 11, y + 11, 11, 11, c) },
  tri: { n: 'Треугольник', g: 'base', w: 22, h: 18, d: (q, x, y, c) => q.poly([[x + 11, y], [x + 22, y + 18], [x, y + 18]], c) },
  ring: { n: 'Кольцо', g: 'base', w: 18, h: 18, d: (q, x, y, c) => { q.e(x + 9, y + 9, 9, 9, c); q.e(x + 9, y + 9, 5, 5, null); } },
  /* спинки */
  shell: { n: 'Ракушка', g: 'back', w: 32, h: 22, d: (q, x, y, c) => { q.e(x + 16, y + 16, 16, 16, c); q.r(x - 1, y + 22, 34, 12, null); q.on(z => [3, 9.5, 16, 22.5, 29].forEach(a => z.l(x + a, y + 4, x + 16, y + 22, dk(c, .22)))); } },
  crownb: { n: 'Спинка-корона', g: 'back', w: 30, h: 22, d: (q, x, y, c) => { q.poly([[x, y + 22], [x, y + 4], [x + 8, y + 10], [x + 15, y], [x + 22, y + 10], [x + 30, y + 4], [x + 30, y + 22]], c); q.on(z => { z.e(x + 15, y + 14, 2.4, 2.4, '#ff6f9c'); z.e(x + 7, y + 16, 1.6, 1.6, '#8fd8ff'); z.e(x + 23, y + 16, 1.6, 1.6, '#8fd8ff'); }); } },
  heartb: { n: 'Спинка-сердце', g: 'back', w: 30, h: 26, d: (q, x, y, c) => { q.e(x + 8, y + 8, 8, 8, c); q.e(x + 22, y + 8, 8, 8, c); q.poly([[x + .5, y + 11], [x + 29.5, y + 11], [x + 15, y + 26]], c); q.r(x + 7, y + 6, 16, 6, c); } },
  rail: { n: 'Решётка', g: 'back', w: 30, h: 18, d: (q, x, y, c) => { q.r(x, y, 30, 4, c); q.r(x, y + 15, 30, 3, c); for (let i = 0; i < 5; i++) q.r(x + 1 + i * 6.3, y, 3, 18, c); } },
  bun: { n: 'Спинка-булочка', g: 'back', w: 32, h: 18, d: (q, x, y, c) => { q.rr(x, y, 32, 18, c, 6); q.on(z => { [8, 16, 24].forEach(a => z.r(x + a, y + 3, 1, 12, dk(c, .2))); }); } },
  /* мягкое */
  pouf: { n: 'Пуф', g: 'soft', w: 24, h: 16, d: (q, x, y, c) => { q.rr(x, y + 2, 24, 14, c, 4); q.on(z => { z.e(x + 12, y + 4, 12, 4, lt(c, .35)); z.r(x + 11, y + 3, 2, 2, dk(c, .3)); z.r(x + 6, y + 9, 1, 6, dk(c, .2)); z.r(x + 17, y + 9, 1, 6, dk(c, .2)); }); } },
  plaid: { n: 'Плед', g: 'soft', w: 26, h: 15, d: (q, x, y, c) => { q.r(x, y, 26, 12, c); for (let i = 0; i < 7; i++) q.r(x + i * 4, y + 12, 2, 3, c); q.on(z => { for (let i = 3; i < 26; i += 6) z.r(x + i, y, 2, 12, lt(c, .5)); [3, 8].forEach(a => z.r(x, y + a, 26, 1, dk(c, .2))); }); } },
  bolst: { n: 'Валик', g: 'soft', w: 22, h: 9, d: (q, x, y, c) => { q.rr(x, y, 22, 9, c, 3); q.on(z => { z.r(x + 3, y, 2, 9, lt(c, .5)); z.r(x + 17, y, 2, 9, lt(c, .5)); }); } },
  tail: { n: 'Хвостик', g: 'soft', w: 16, h: 14, d: (q, x, y, c) => { q.l(x, y + 11, x + 8, y + 10, c, 3); q.l(x + 8, y + 10, x + 11, y + 4, c, 3); q.e(x + 12, y + 3.5, 3.6, 3.5, lt(c, .4)); } },
  paws: { n: 'Лапки', g: 'soft', w: 24, h: 7, d: (q, x, y, c) => { [0, 15].forEach(a => { q.rr(x + a, y, 9, 7, c, 2); q.on(z => { z.r(x + a + 3, y + 4, 1, 3, dk(c, .35)); z.r(x + a + 6, y + 4, 1, 3, dk(c, .35)); }); }); } },
  /* хранение */
  shelfp: { n: 'Полочка с книгами', g: 'store', w: 32, h: 15, d: (q, x, y, c) => { [['#ff7e9a', 3, 9], ['#ffe05c', 7, 11], ['#8fd8ff', 11, 8], ['#a4e88a', 15, 10], ['#cdb4f4', 22, 9]].forEach(([k, a, h]) => q.r(x + a, y + 12 - h, 4, h, k)); q.r(x, y + 12, 32, 3, c); } },
  door: { n: 'Дверца', g: 'store', w: 17, h: 24, d: (q, x, y, c) => { q.rr(x, y, 17, 24, c, 1); q.on(z => { z.r(x + 3, y + 3, 11, 8, lt(c, .35)); z.r(x + 3, y + 13, 11, 8, lt(c, .35)); z.e(x + 14, y + 12, 1.4, 1.4, '#ffe05c'); }); } },
  basket: { n: 'Корзинка', g: 'store', w: 20, h: 13, d: (q, x, y, c) => { q.poly([[x, y + 2], [x + 20, y + 2], [x + 17, y + 13], [x + 3, y + 13]], c); q.r(x - 0, y, 20, 3, lt(c, .3)); q.on(z => { for (let j = 4; j < 13; j += 3) for (let i = j % 2; i < 20; i += 4) z.r(x + i, y + j, 2, 1, dk(c, .3)); }); } },
  tank: { n: 'Аквариум', g: 'store', w: 26, h: 18, d: (q, x, y, c) => { q.rr(x, y, 26, 18, '#bff0ff', 1); q.on(z => { z.r(x, y + 4, 26, 14, '#6cc8f4'); z.r(x, y + 15, 26, 3, '#ffe0a0'); z.r(x + 4, y + 8, 1, 7, '#4fb45c'); z.r(x + 6, y + 10, 1, 5, '#4fb45c'); z.e(x + 15, y + 9, 3.4, 2.4, c); z.poly([[x + 18, y + 9], [x + 21, y + 6], [x + 21, y + 12]], c); z.r(x + 13, y + 8, 1, 1, INK); z.r(x + 9, y + 6, 1, 1, '#fff'); }); } },
  jar: { n: 'Баночка', g: 'store', w: 11, h: 13, d: (q, x, y, c) => { q.rr(x, y + 3, 11, 10, '#e4f8ff', 2); q.on(z => { z.r(x, y + 7, 11, 6, c); z.r(x + 2, y + 5, 1, 6, '#fff'); }); q.r(x + 1, y, 9, 3, lt(c, .3)); } },
  /* свет */
  lantern: { n: 'Фонарик', g: 'light', w: 13, h: 17, glow: 1, d: (q, x, y, c) => { q.r(x + 4, y, 5, 3, '#8a7ac0'); q.e(x + 6.5, y + 9, 6.5, 6, c); q.r(x + 4, y + 14, 5, 3, '#8a7ac0'); q.on(z => { z.r(x + 3, y + 4, 1, 10, lt(c, .6)); z.r(x + 6, y + 3, 1, 12, lt(c, .6)); z.r(x + 9, y + 4, 1, 10, lt(c, .6)); }); } },
  garl: { n: 'Гирлянда', g: 'light', w: 40, h: 11, glow: 1, d: (q, x, y, c) => { for (let i = 0; i < 40; i++) q.s(x + i, y + Math.round(Math.sin(i / 39 * 3.14) * 5), '#5a4a88'); [0, 1, 2, 3, 4].forEach(i => q.e(x + 4 + i * 8, y + 3 + Math.sin((4 + i * 8) / 39 * 3.14) * 5, 2.4, 2.8, i % 2 ? lt(c, .6) : c)); } },
  moon: { n: 'Луна', g: 'light', w: 15, h: 16, glow: 1, d: (q, x, y, c) => { q.e(x + 7.5, y + 8, 7.5, 8, c); q.e(x + 12, y + 6, 6, 6.5, null); } },
  candle: { n: 'Свечка', g: 'light', w: 6, h: 14, glow: 1, d: (q, x, y, c) => { q.e(x + 3, y + 2.6, 1.8, 2.8, '#ffc43a'); q.r(x + 1, y + 5, 4, 9, c); q.on(z => z.r(x + 1, y + 7, 2, 2, lt(c, .6))); } },
  /* мордашки */
  cute: { n: 'Милая мордочка', g: 'face', w: 18, h: 9, sh: 0, o: 0, d: (q, x, y) => { q.r(x + 3, y, 2, 4, INK); q.r(x + 13, y, 2, 4, INK); q.s(x + 3, y, '#fff'); q.s(x + 13, y, '#fff'); q.a(x + 6, y + 4, ['X.X.X.', '.X.X..'], { X: INK }); q.r(x, y + 5, 3, 2, '#ff9ab4'); q.r(x + 15, y + 5, 3, 2, '#ff9ab4'); } },
  doze: { n: 'Сонные глазки', g: 'face', w: 16, h: 3, sh: 0, o: 0, d: (q, x, y) => q.a(x, y, ['X..X........X..X', '.XX..........XX.'], { X: INK }) },
  wink: { n: 'Подмигивает', g: 'face', w: 16, h: 7, sh: 0, d: (q, x, y) => { q.e(x + 3.5, y + 3.5, 3.5, 3.5, '#fff'); q.r(x + 3, y + 3, 2, 3, INK); q.r(x + 10, y + 3, 5, 1, INK); } },
  cyc: { n: 'Большой глаз', g: 'face', w: 13, h: 13, sh: 0, d: (q, x, y, c) => { q.e(x + 6.5, y + 6.5, 6.5, 6.5, '#fff'); q.e(x + 6.5, y + 7, 3.6, 3.8, c); q.e(x + 6.5, y + 7, 1.9, 2.1, INK); q.r(x + 4, y + 4, 2, 2, '#fff'); } },
  tooth: { n: 'Зубастая улыбка', g: 'face', w: 16, h: 7, sh: 0, d: (q, x, y) => { q.rr(x, y, 16, 7, '#8a2f58', 2); q.r(x + 2, y, 3, 3, '#fff'); q.r(x + 7, y, 3, 3, '#fff'); q.r(x + 11, y, 3, 3, '#fff'); q.e(x + 8, y + 6.5, 4, 2, '#ff7e9a'); } },
  nose: { n: 'Носик', g: 'face', w: 7, h: 5, d: (q, x, y, c) => q.poly([[x, y], [x + 7, y], [x + 3.5, y + 5]], c) },
  stache: { n: 'Усы', g: 'face', w: 20, h: 7, d: (q, x, y, c) => { q.e(x + 6, y + 4, 4.5, 2.6, c); q.e(x + 14, y + 4, 4.5, 2.6, c); q.poly([[x, y], [x + 4, y + 2], [x + 3, y + 6]], c); q.poly([[x + 20, y], [x + 16, y + 2], [x + 17, y + 6]], c); } },
  blush: { n: 'Щёчки', g: 'face', w: 20, h: 4, sh: 0, o: 0, d: (q, x, y, c) => { q.rr(x, y, 5, 4, c, 1); q.rr(x + 15, y, 5, 4, c, 1); } },
  /* украшения */
  mush: { n: 'Грибок', g: 'deco', w: 16, h: 16, d: (q, x, y, c) => { q.r(x + 5, y + 8, 6, 8, '#fff4dc'); q.e(x + 8, y + 7, 8, 7, c); q.r(x, y + 10, 5, 6, null); q.r(x + 11, y + 10, 5, 6, null); q.on(z => { z.e(x + 5, y + 4, 2, 1.8, '#fff'); z.e(x + 11, y + 6, 1.8, 1.6, '#fff'); }); } },
  leafy: { n: 'Листик', g: 'deco', w: 14, h: 10, d: (q, x, y, c) => { q.poly([[x, y + 9], [x + 2, y + 3], [x + 8, y], [x + 14, y], [x + 12, y + 6], [x + 6, y + 10]], c); q.on(z => z.l(x + 2, y + 8, x + 11, y + 2, dk(c, .3))); } },
  puff: { n: 'Облачко', g: 'deco', w: 22, h: 12, d: (q, x, y, c) => { q.e(x + 5, y + 8, 5, 4, c); q.e(x + 11, y + 5.5, 6, 5.5, c); q.e(x + 17, y + 8, 5, 4, c); } },
  flags: { n: 'Флажки', g: 'deco', w: 40, h: 11, d: (q, x, y, c) => { q.r(x, y, 40, 1, '#5a4a88'); for (let i = 0; i < 5; i++) q.poly([[x + i * 8, y + 1], [x + 8 + i * 8, y + 1], [x + 4 + i * 8, y + 11]], i % 2 ? lt(c, .6) : c); } },
  drip: { n: 'Глазурь', g: 'deco', w: 32, h: 10, d: (q, x, y, c) => { q.r(x, y, 32, 4, c); [[0, 9], [5, 6], [10, 10], [16, 7], [21, 9], [27, 6]].forEach(([a, h]) => { q.r(x + a, y, 4, h - 1, c); q.r(x + a + 1, y, 2, h, c); }); } },
  gem: { n: 'Кристалл', g: 'deco', w: 13, h: 12, d: (q, x, y, c) => { q.poly([[x + 3, y], [x + 10, y], [x + 13, y + 4], [x + 6.5, y + 12], [x, y + 4]], c); q.on(z => { z.poly([[x + 3, y], [x + 6, y + 4], [x, y + 4]], lt(c, .6)); z.r(x + 5, y + 1, 3, 1, '#fff'); }); } },
  tune: { n: 'Нотка', g: 'deco', w: 12, h: 14, d: (q, x, y, c) => { q.r(x + 4, y, 8, 3, c); q.r(x + 4, y, 2, 11, c); q.r(x + 10, y, 2, 9, c); q.e(x + 3, y + 11.5, 2.8, 2.4, c); q.e(x + 9, y + 9.5, 2.8, 2.4, c); } },
  tiara: { n: 'Корона', g: 'deco', w: 18, h: 12, d: (q, x, y, c) => { q.poly([[x, y + 12], [x, y + 2], [x + 5, y + 6], [x + 9, y], [x + 13, y + 6], [x + 18, y + 2], [x + 18, y + 12]], c); q.on(z => { z.r(x + 8, y + 8, 2, 2, '#ff4f86'); z.r(x + 3, y + 9, 2, 1, '#8fd8ff'); z.r(x + 13, y + 9, 2, 1, '#8fd8ff'); }); } },
  wing: { n: 'Крылышко', g: 'deco', w: 16, h: 14, d: (q, x, y, c) => { q.e(x + 10, y + 5, 6, 5, c); q.e(x + 6, y + 8, 5, 4, c); q.e(x + 3, y + 11, 3, 2.6, c); } },
  web: { n: 'Паутинка', g: 'deco', w: 16, h: 16, sh: 0, o: 0, d: (q, x, y, c) => { [[16, 0], [14, 9], [9, 14], [0, 16]].forEach(([a, b]) => q.l(x, y, x + a, y + b, c)); [6, 11].forEach(r => { q.l(x + r, y, x + r * .8, y + r * .55, c); q.l(x + r * .8, y + r * .55, x + r * .55, y + r * .8, c); q.l(x + r * .55, y + r * .8, x, y + r, c); }); } },
  /* техника */
  screen: { n: 'Экран', g: 'tech', w: 28, h: 20, d: (q, x, y, c) => { q.rr(x, y, 28, 20, c, 2); q.on(z => { z.rr(x + 3, y + 3, 22, 14, '#3a3470', 1); z.r(x + 5, y + 5, 7, 1, '#8fffb0'); z.r(x + 5, y + 8, 12, 1, '#8fffb0'); z.r(x + 5, y + 11, 9, 1, '#8fffb0'); z.r(x + 21, y + 4, 2, 4, '#7a74b8'); }); } },
  btns: { n: 'Кнопочки', g: 'tech', w: 20, h: 7, d: (q, x, y, c) => { q.rr(x, y, 20, 7, c, 1); q.on(z => ['#ff5c70', '#ffe05c', '#7fe04e', '#6cc4ff'].forEach((k, i) => z.r(x + 2 + i * 4.5, y + 2, 3, 3, k))); } },
  speak: { n: 'Колонка', g: 'tech', w: 16, h: 24, d: (q, x, y, c) => { q.rr(x, y, 16, 24, c, 1); q.on(z => { z.e(x + 8, y + 6, 3.6, 3.6, '#3a3470'); z.e(x + 8, y + 6, 1.4, 1.4, '#a8a4d8'); z.e(x + 8, y + 16, 5.6, 5.6, '#3a3470'); z.e(x + 8, y + 16, 2.4, 2.4, '#a8a4d8'); }); } },
  dial: { n: 'Циферблат', g: 'tech', w: 15, h: 15, d: (q, x, y, c) => { q.e(x + 7.5, y + 7.5, 7.5, 7.5, c); q.on(z => { z.e(x + 7.5, y + 7.5, 5.4, 5.4, '#fff'); z.r(x + 7, y + 4, 1, 4, INK); z.r(x + 7, y + 7, 4, 1, '#ff4f86'); }); } },
  pipe: { n: 'Труба', g: 'tech', w: 12, h: 22, d: (q, x, y, c) => { q.r(x + 2, y + 4, 8, 18, c); q.rr(x, y, 12, 5, lt(c, .2), 1); } },
  gear: { n: 'Шестерёнка', g: 'tech', w: 16, h: 16, d: (q, x, y, c) => { for (let i = 0; i < 8; i++) { const a = i * .7854; q.e(x + 8 + Math.cos(a) * 6.4, y + 8 + Math.sin(a) * 6.4, 1.8, 1.8, c); } q.e(x + 8, y + 8, 6, 6, c); q.e(x + 8, y + 8, 2.4, 2.4, null); } },
  aerial: { n: 'Антенна', g: 'tech', w: 18, h: 14, d: (q, x, y, c) => { q.l(x + 2, y + 2, x + 8, y + 12, '#a8b0d0', 2); q.l(x + 15, y + 2, x + 9, y + 12, '#a8b0d0', 2); q.e(x + 2.5, y + 2, 2.4, 2.4, c); q.e(x + 15.5, y + 2, 2.4, 2.4, c); } },
  prop: { n: 'Пропеллер', g: 'tech', w: 26, h: 10, d: (q, x, y, c) => { q.e(x + 6, y + 3, 6, 3, c); q.e(x + 20, y + 3, 6, 3, c); q.r(x + 12, y + 2, 2, 8, '#a8b0d0'); q.e(x + 13, y + 3, 2.2, 2.2, '#ffe05c'); } }
};
/* старые детали по полочкам */
Object.entries({ base: 'plank board leg curl ball drum', back: 'back ears', soft: 'cush arm', store: 'box', light: 'lamp bulb', face: 'eyes smile horn', deco: 'heart star bow flower', tech: 'spring wheel' }).forEach(([g, l]) => l.split(' ').forEach(k => { PART[k].g = g; }));
const PARTG = { base: 'Основа', back: 'Спинки', soft: 'Мягкое', store: 'Хранение', light: 'Свет', face: 'Мордашки', deco: 'Украшения', tech: 'Техника' }, PMAX = 40, CRMAX = 40, PSZ = [40, 250];
/* узоры на деталях */
const PPAT = { dot: ['Горошек', (i, j) => (i + (Math.floor(j / 5) % 2) * 3) % 6 < 2 && j % 5 < 2], str: ['Полоска', i => i % 5 < 2], row: ['Поперёк', (i, j) => j % 5 < 2], chk: ['Шахматка', (i, j) => (Math.floor(i / 3) + Math.floor(j / 3)) % 2], diag: ['Леденец', (i, j) => (i + j) % 7 < 3], hrt: ['Сердечки', (i, j) => { const a = (i + (Math.floor(j / 7) % 2) * 4) % 8, b = j % 7; return ['.X.X.', 'XXXXX', '.XXX.', '..X..'][b] && ['.X.X.', 'XXXXX', '.XXX.', '..X..'][b][a] === 'X'; }], star: ['Звёздочки', (i, j) => { const a = (i + (Math.floor(j / 7) % 2) * 4) % 8, b = j % 7; return (a === 2 && b < 5) || (b === 2 && a < 5); }] };
const PLANS = {
  'Стул': [['leg', 18, 48, 'choco'], ['leg', 40, 48, 'choco'], ['ears', 17, 20, 'pink'], ['cush', 17, 42, 'yellow']],
  'Столик': [['leg', 16, 48, 'choco'], ['leg', 44, 48, 'choco'], ['plank', 15, 43, 'orange'], ['flower', 26, 32, 'violet']],
  'Лампа': [['drum', 20, 46, 'mint'], ['leg', 30, 30, 'choco'], ['lamp', 21, 18, 'yellow']],
  'Монстрик-кресло': [['curl', 17, 55, 'violet'], ['curl', 39, 55, 'violet'], ['back', 17, 24, 'violet'], ['cush', 18, 46, 'pink'], ['arm', 10, 42, 'violet'], ['arm', 46, 42, 'violet'], ['eyes', 25, 30, 'white'], ['smile', 28, 39, 'white'], ['horn', 20, 14, 'yellow'], ['horn', 36, 14, 'yellow']],
  'Комод на колёсах': [['wheel', 17, 53, 'red'], ['wheel', 37, 53, 'red'], ['box', 22, 42, 'blue'], ['box', 22, 30, 'mint'], ['heart', 26, 18, 'red']],
  'Трон': [['plat', 12, 57, 'red'], ['leg', 17, 46, 'yellow', { s: 80 }], ['leg', 43, 46, 'yellow', { s: 80 }], ['crownb', 17, 18, 'yellow', { s: 120 }], ['cush', 18, 42, 'red', { p: 'hrt' }], ['arm', 10, 36, 'red'], ['arm', 46, 36, 'red'], ['gem', 26, 26, 'pink', { s: 80 }]],
  'Робот-радио': [['wheel', 16, 54, 'pink'], ['wheel', 37, 54, 'pink'], ['board', 19, 36, 'blue', { s: 115 }], ['speak', 15, 34, 'mint', { s: 75 }], ['speak', 33, 34, 'mint', { s: 75 }], ['screen', 18, 14, 'blue'], ['cute', 23, 20, 'white'], ['aerial', 23, 1, 'red'], ['btns', 22, 49, 'white', { s: 70 }]],
  'Диван-котик': [['curl', 12, 56, 'orange'], ['curl', 45, 56, 'orange'], ['ears', 18, 20, 'orange', { s: 165 }], ['cush', 11, 47, 'yellow', { s: 115 }], ['cush', 26, 47, 'yellow', { s: 115 }], ['arm', 4, 41, 'orange'], ['arm', 52, 41, 'orange'], ['cute', 23, 30, 'white', { s: 120 }], ['tail', 52, 26, 'orange']]
};
const USES = { sit: 'Сидеть', hug: 'Обнимать', dance: 'Танцевать рядом', tramp: 'Прыгать до потолка', swing: 'Качаться', pc: 'Играть в приставку', piano: 'Музицировать', read: 'Читать', mirror: 'Красоваться', tent: 'Прятаться внутри', none: 'Просто любоваться' };
/* деталь отдельно: k вид, c цвет, p узор, m размер, r поворот, f зеркально */
const _pcv = new Map();
const partCv = (k, c, p) => memo(_pcv, [k, c, p || ''].join(), () => { const P = PART[k], g = new G(P.w + 8, P.h + 8, 4, 4); g.p(q => { const col = PAINTS[c] || '#ffffff'; P.d(q, 0, 0, col); if (p) { const f = PPAT[p][1], b = lt(col, c === 'white' ? 0 : .62), a = c === 'white' ? '#ffb3d1' : b; for (let j = 0; j < P.h; j++) for (let i = 0; i < P.w; i++) { const z = (j + 4) * q.w + i + 4; if (q.d[z] === col && f(i, j)) q.d[z] = a; } } }, { sh: P.sh, o: P.o }); return g.cv(); });
const partO = p => p[4] || {}, partSpr = ([k, , , c, o]) => { const s = partCv(k, c, o && o.p); return o && (o.s || o.r || o.f) ? fitCv(s, o.r || 0, (o.s || 100) / 100, PART[k].o === 0, o.f) : s; };
function drawParts2(list) { const o = newCanvas(66, 66), x = o.getContext('2d'); list.forEach(p => { const P = PART[p[0]]; if (!P) return; const s = partSpr(p); x.drawImage(s, Math.round(p[1] + P.w / 2 + 1 - s.width / 2), Math.round(p[2] + P.h / 2 + 1 - s.height / 2)); }); return o; }
/* ---- роспись: картинка поверх готовой вещи, чёрный контур она не закрывает ---- */
const CROV = {}, OVRE = /^data:image\/png;base64,[A-Za-z0-9+/=]+$/;
const painted = (cv, ov) => { const o = newCanvas(cv.width, cv.height), c = o.getContext('2d'); c.drawImage(cv, 0, 0); c.drawImage(masked(ov, inkless(cv)), 0, 0); return o; };
const ovSpr = (o, n) => { const b = furnSprite(o.base, n); return o.ovc ? painted(b, o.ovc) : b; };
function trimAs(cv, m) { const x = m.getContext('2d'), d = x.getImageData(0, 0, m.width, m.height).data; let a = m.width, b = m.height, e = -1, f = -1; for (let j = 0; j < m.height; j++) for (let i = 0; i < m.width; i++) if (d[(j * m.width + i) * 4 + 3]) { a = Math.min(a, i); e = Math.max(e, i); b = Math.min(b, j); f = Math.max(f, j); } if (e < 0) return cv; const o = newCanvas(e - a + 1, f - b + 1); o.getContext('2d').drawImage(cv, -a, -b); return o; }
function regCraft(cr, ov) {
  if (ov) CROV[cr.id] = ov; else if (!cr.ov) delete CROV[cr.id]; else if (!CROV[cr.id] || CROV[cr.id].d !== cr.ov) { const i = new Image(), d = cr.ov; delete CROV[cr.id]; i.onload = () => { if (cr.ov !== d || !FURN[cr.id]) return; const o = newCanvas(i.width, i.height); o.getContext('2d').drawImage(i, 0, 0); o.d = d; regCraft(cr, o); if (S && S.pet) renderSheet(); }; i.src = d; }
  const O = CROV[cr.id] || null, use = USES[cr.use] && cr.use !== 'none' ? cr.use : cr.phr.length ? 'look' : undefined; for (const k in _furn) if (k.startsWith(cr.id)) delete _furn[k];
  if (cr.base) { const b = FURN[cr.base]; FURN[cr.id] = { ...b, n: cr.n, pr: 0, yd: undefined, nb: undefined, custom: 1, base: cr.base, ovc: O, phr: cr.phr, use: b.use || (cr.phr.length ? 'look' : undefined), craft: cr }; return; }
  const all = drawParts2(cr.parts), cv = trimAs(O ? painted(all, O) : all, all), gl = cr.parts.find(p => PART[p[0]] && PART[p[0]].glow);
  FURN[cr.id] = { n: cr.n, c: 'floor', pr: 0, w: cv.width - 2, h: cv.height - 2, cv, custom: 1, use, phr: cr.phr, craft: cr, glow: gl ? [Math.round(cv.width / 2), 8, 34] : undefined };
}
/* из сохранения: только известные детали и разумные числа */
function tidyPart(p) { const own = (m, k) => Object.prototype.hasOwnProperty.call(m, k); if (!Array.isArray(p) || !own(PART, p[0])) return null; const q = isObj(p[4]) ? p[4] : {}, o = {}, s = Math.round(num0(q.s, 100, ...PSZ) / 5) * 5, r = Math.round(num0(q.r, 0, -180, 180)); if (s !== 100) o.s = s; if (r) o.r = r; if (q.f) o.f = 1; if (own(PPAT, q.p)) o.p = q.p; return [p[0], num0(p[1], 0, -32, 64) | 0, num0(p[2], 0, -32, 64) | 0, own(PAINTS, p[3]) ? p[3] : 'pink', ...(Object.keys(o).length ? [o] : [])]; }
const tidyPhr = l => (Array.isArray(l) ? l : []).slice(0, 3).map(t => String(t).replace(/\s+/g, ' ').trim().slice(0, 60)).filter(Boolean);
function tidyCrafts(l) { const seen = new Set(), own = (m, k) => Object.prototype.hasOwnProperty.call(m, k); return (Array.isArray(l) ? l : []).slice(0, CRMAX).filter(c => isObj(c) && /^x\d{1,3}$/.test(c.id) && !seen.has(c.id) && seen.add(c.id)).map(c => { const base = typeof c.base === 'string' && own(FURN, c.base) && !FURN[c.base].custom ? c.base : '', parts = base ? [] : (Array.isArray(c.parts) ? c.parts : []).slice(0, PMAX).map(tidyPart).filter(Boolean); return { id: c.id, n: String(c.n || 'Моя мебель').slice(0, 24), use: own(USES, c.use) ? c.use : 'none', parts, phr: tidyPhr(c.phr), ...(base ? { base } : {}), ...(typeof c.ov === 'string' && c.ov.length < 40000 && OVRE.test(c.ov) ? { ov: c.ov } : {}) }; }).filter(c => c.base || c.parts.length); }

const Craft = {
  open(id) { if (S.pet.st === 0) return toast('Мастер ещё в яйце'); if (P.lock) return; stopActs(); P.busy = false; if (scene !== 'game') gameFrom = scene === 'town' ? 'town' : 'home'; scene = 'game'; game = new Bench(id && S.crafts.find(c => c.id === id && !c.base)); syncUI(); openSheet('craft', 'parts'); say(id ? 'Переделываем!' : 'Тащи детали на чертёж!', 2.6); },
  price: parts => 30 + parts.length * 6,
  newId() { let n = 1; while (S.crafts.some(c => c.id === 'x' + n)) n++; return 'x' + n; },
  /* расписать вещь: from — id со склада или it — вещь, которая стоит в комнате */
  brush(id, it) {
    const o = FURN[id]; if (!o) return; const own = o.craft, cost = 30; if (!own && S.crafts.length >= CRMAX) return toast(`Своих вещей уже ${CRMAX}. Разберите какую-нибудь`); if (S.coins < cost) return toast(`На краски нужно ${cost} монет`);
    const base = own && !own.base ? drawParts2(own.parts) : furnSprite(own ? own.base : id, 0); let ov = null; if (own && CROV[id]) ov = CROV[id];
    Studio.open('skin', null, null, { base, ov, n: o.n, done: (cv, n) => {
      const clean = !cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data.some((v, i) => i % 4 === 3 && v), url = clean ? '' : cv.toDataURL('image/png'); if (url.length >= 40000) return toast('Роспись слишком пёстрая, упростите её немного'); coins(-cost); let cr = own;
      if (!cr) { cr = { id: this.newId(), n, use: 'none', parts: [], phr: [], base: id }; S.crafts.push(cr); if (it) { it.id = cr.id; delete it.c; } else { if (!--S.furn[id]) delete S.furn[id]; S.furn[cr.id] = 1; } }
      cr.n = n; if (url) cr.ov = url; else delete cr.ov; const k = newCanvas(cv.width, cv.height); k.getContext('2d').drawImage(cv, 0, 0); k.d = cr.ov; if (url) regCraft(cr, k); else { delete CROV[cr.id]; regCraft(cr); } ev('draw'); ev('paint'); grow(6); save(); Snd.play('win'); if (it) { it.wob = T; const r = itemRect(it); fx('spark', r.x + r.w / 2, r.y + r.h / 2, 12, { w: r.w / 2, h: r.h / 2 }); } renderSheet(); toast(`«${n}»: расписано!`, src(furnSprite(cr.id)));
    } });
  },
  /* разобрать свою вещь: убираем отовсюду */
  drop(cr) { const n = ROOMS.reduce((q, r) => q + S.rooms[r].items.filter(i => i.id === cr.id).length, 0); modal(`<h2>Разобрать «${esc(cr.n)}»?</h2><p>${cr.base ? 'Краска сойдёт, обычная вещь вернётся на склад.' : 'Вещь исчезнет насовсем.'}${n ? ' Сейчас она стоит дома.' : ''}</p>`, [['Оставить', () => {}, 'mint'], ['Разобрать', () => { ROOMS.forEach(r => { S.rooms[r].items = S.rooms[r].items.filter(i => i.id !== cr.id); }); delete S.furn[cr.id]; delete S.skin[cr.id]; if (cr.base) S.furn[cr.base] = (S.furn[cr.base] || 0) + 1; S.crafts = S.crafts.filter(c => c !== cr); delete FURN[cr.id]; delete CROV[cr.id]; save(); renderSheet(); }, 'white']]); }
};
/* чертёж на экране: одна точка вещи занимает две точки экрана */
const BX = 32, BY = 16;
class Bench {
  constructor(cr) { this.cr = cr || null; this.parts = (cr ? cr.parts : PLANS['Стул']).map(p => JSON.parse(JSON.stringify(p))); this.sel = null; this.col = 'pink'; this.n = cr ? cr.n : 'Моя мебель'; this.use = cr ? cr.use : 'sit'; this.phr = cr ? cr.phr.slice() : []; this.ov = cr && CROV[cr.id] || null; this.hit = 0; this.undo = []; this.info(); }
  get cost() { return Math.round(Craft.price(this.parts) * (this.cr ? .5 : 1)); }
  info() { hud([this.cr ? 'Переделка' : 'Мастерская', `Деталей ${this.parts.length} из ${PMAX}`, `${this.cost} монет`]); }
  snap() { this.undo.push(JSON.stringify(this.parts)); if (this.undo.length > 40) this.undo.shift(); }
  back() { const u = this.undo.pop(); if (!u) return; this.parts = JSON.parse(u); this.sel = null; Snd.play('tap'); this.info(); }
  add(k) { if (this.parts.length >= PMAX) return toast(`Больше ${PMAX} деталей не влезет`); this.snap(); const p = PART[k], n = [k, Math.round(32 - p.w / 2), Math.round(30 - p.h / 2), this.col]; this.parts.push(n); this.sel = n; this.fall = { p: n, t: 0 }; Snd.play('hop'); this.info(); }
  opt(k, v, q) { const p = this.sel; if (!p) return; if (!q) this.snap(); const o = { ...partO(p) }; if (v === undefined || v === '' || v === 0 || k === 's' && v === 100) delete o[k]; else o[k] = v; if (Object.keys(o).length) p[4] = o; else p.length = 4; }
  twin() { const p = this.sel; if (!p) return; if (this.parts.length >= PMAX) return toast(`Больше ${PMAX} деталей не влезет`); this.snap(); const n = JSON.parse(JSON.stringify(p)), P = PART[p[0]], cx = p[1] + P.w / 2; n[1] = Math.round((Math.abs(cx - 32) > 5 ? 64 - cx : cx + 8) - P.w / 2); if (Math.abs(cx - 32) > 5) { const o = { ...partO(n) }; if (o.f) delete o.f; else o.f = 1; if (o.r) o.r = -o.r; if (Object.keys(o).length) n[4] = o; else n.length = 4; } this.parts.splice(this.parts.indexOf(p) + 1, 0, n); this.sel = n; Snd.play('place'); this.info(); }
  order(d) { const i = this.parts.indexOf(this.sel), j = i + d; if (i < 0 || j < 0 || j >= this.parts.length) return; this.snap(); this.parts.splice(j, 0, this.parts.splice(i, 1)[0]); Snd.play('tap'); }
  del(p = this.sel) { if (!p) return; this.snap(); this.parts = this.parts.filter(q => q !== p); if (this.sel === p) this.sel = null; Snd.play('close'); this.info(); }
  paint(c) { this.col = c; if (this.sel) { this.snap(); this.sel[3] = c; Snd.play('rub'); const b = this.box(this.sel); fx('bubs', b.x, b.y, 5); } }
  update(dt) { this.hit = Math.max(0, this.hit - dt * 4); if (this.fall) { this.fall.t += dt * 3; if (this.fall.t >= 1) { this.fall = null; this.hit = 1; Snd.play('place'); shake = .05; } } if (this.make) { this.make.t += dt; if (Math.random() < .6) fx('dust', rnd(50, 142), rnd(50, 140), 1, { vy: -20, vx: 40, life: .5 }); if (Math.floor(this.make.t * 6) !== this.make.k) { this.make.k = Math.floor(this.make.t * 6); Snd.play('bonk'); shake = .08; } } }
  /* рамка детали на экране */
  box(p) { const P = PART[p[0]], o = partO(p), a = (o.r || 0) * Math.PI / 180, k = (o.s || 100) / 50, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); return { x: BX + (p[1] + P.w / 2) * 2, y: BY + (p[2] + P.h / 2) * 2, w: (c * P.w + s * P.h) * k, h: (s * P.w + c * P.h) * k }; }
  grips() { return this.sel && !this.fall && !this.make ? Grip.pts(this.box(this.sel), true) : null; }
  under(x, y) { return this.parts.slice().reverse().filter(p => { const b = this.box(p); return Math.abs(x - b.x) <= b.w / 2 + 2 && Math.abs(y - b.y) <= b.h / 2 + 2; }); }
  down(x, y, id, type) {
    if (this.make) return; const g = this.grips(); if (g) { const i = Grip.hit(g, x, y, type); if (i >= 0) { const o = partO(this.sel); this.snap(); Grip.start(g, i, x, y, o.s || 100, o.r || 0); return; } }
    const L = this.under(x, y), old = L.includes(this.sel), p = old ? this.sel : L[0]; this.sel = p || null; if (p) { this.hl = T; this.dr = { x, y, a: p[1], b: p[2], next: old ? L[(L.indexOf(p) + 1) % L.length] : null }; Snd.play('tap'); } renderSheet();
  }
  move(x, y) {
    if (Grip.g && this.sel) { let [s, r] = Grip.pull(x, y); s = Math.round(clamp(s, ...PSZ) / 5) * 5; this.opt('r', r, 1); this.opt('s', s, 1); slSet('s', s); slSet('r', r); return; }
    const D = this.dr; if (!D || !this.sel) { const g = this.grips(); view.style.cursor = g && Grip.cur(g, x, y) || (this.under(x, y).length ? 'grab' : 'default'); return; }
    if (!D.on) { if (Math.hypot(x - D.x, y - D.y) < 2) return; D.on = 1; this.snap(); } const P = PART[this.sel[0]]; this.sel[1] = clamp(Math.round(D.a + (x - D.x) / 2), Math.ceil(-P.w / 2), Math.floor(64 - P.w / 2)); this.sel[2] = clamp(Math.round(D.b + (y - D.y) / 2), Math.ceil(-P.h / 2), Math.floor(64 - P.h / 2));
  }
  up() { if (Grip.g) { Grip.g = null; Snd.play('place'); return renderSheet(); } const D = this.dr; if (!D) return; this.dr = null; if (D.on) { this.hit = 1; Snd.play('place'); renderSheet(); } else if (D.next && D.next !== this.sel) { this.sel = D.next; this.hl = T; renderSheet(); } }
  key(k) { if (!this.sel) return; const d = { left: [-1, 0], right: [1, 0], upk: [0, -1], downk: [0, 1] }[k], P = PART[this.sel[0]]; if (d) { this.sel[1] = clamp(this.sel[1] + d[0], Math.ceil(-P.w / 2), Math.floor(64 - P.w / 2)); this.sel[2] = clamp(this.sel[2] + d[1], Math.ceil(-P.h / 2), Math.floor(64 - P.h / 2)); } }
  leave() { Grip.g = null; }
  /* роспись поверх собранного */
  skin() { if (this.parts.length < 1) return toast('Сначала положите детали'); this.sel = null; Studio.open('skin', null, null, { base: drawParts2(this.parts), ov: this.ov, n: this.n, done: (cv, n) => { const k = newCanvas(66, 66); k.getContext('2d').drawImage(cv, 0, 0); this.ov = k.getContext('2d').getImageData(0, 0, 66, 66).data.some((v, i) => i % 4 === 3 && v) ? k : null; this.n = n; Snd.play('win'); ev('draw'); this.hit = 1; renderSheet(); } }); }
  async finish() {
    if (this.make) return; const cost = this.cost; if (this.parts.length < 2) return toast('Нужно хотя бы две детали'); if (S.coins < cost) return toast(`На детали нужно ${cost} монет`); if (!this.cr && S.crafts.length >= CRMAX) return toast(`Своих вещей уже ${CRMAX}. Разберите какую-нибудь во вкладке «Мои вещи»`);
    const ov = this.ov ? this.ov.toDataURL('image/png') : ''; if (ov.length >= 40000) return toast('Роспись слишком пёстрая, упростите её немного'); coins(-cost); this.make = { t: 0, k: -1 }; this.sel = null; await tween(1.8); if (game !== this) return;
    const old = this.cr, cr = old || { id: Craft.newId() }; Object.assign(cr, { n: this.n.trim().slice(0, 24) || 'Моя мебель', use: this.use, phr: tidyPhr(this.phr), parts: this.parts.map(p => JSON.parse(JSON.stringify(p))) }); if (ov) cr.ov = ov; else delete cr.ov; if (!old) { S.crafts.push(cr); S.furn[cr.id] = (S.furn[cr.id] || 0) + 1; } if (ov) { const k = newCanvas(66, 66); k.getContext('2d').drawImage(this.ov, 0, 0); k.d = ov; regCraft(cr, k); } else { delete CROV[cr.id]; regCraft(cr); }
    flash = .6; Snd.play('win'); fx('star', 96, 80, 16, { vx: 70, vy: -50, g: 60, w: 30 }); if (!old) { ev('craft'); grow(15); if (Math.random() < .5) giveSticker(); } save(); this.make = null;
    modal(`<h2>Готово!</h2><div class="big"><img src="${src(furnSprite(cr.id))}" style="max-height:130px;height:${FURN[cr.id].h * 2.4}px" alt=""></div><p>«${esc(cr.n)}» ${old ? 'теперь выглядит по-новому везде, где стоит.' : 'уже на складе. Поставьте в любую комнату.'}</p>`, [[old ? 'Домой, смотреть' : 'Поставить дома', () => { const rm = old && ROOMS.find(r => S.rooms[r].items.some(i => i.id === cr.id)) || 'living'; endGame('home'); goHome(rm); if (!old || S.furn[cr.id]) openSheet('edit', 'floor'); }], ['Собрать ещё', () => { game = new Bench(); game.id = 'craft'; renderSheet(true); }, 'mint']]);
  }
  pic() { const k = JSON.stringify(this.parts) + (this.fall ? this.parts.indexOf(this.fall.p) : ''); if (this.pk !== k || this.po !== this.ov) { this.pk = k; this.po = this.ov; const b = drawParts2(this.fall ? this.parts.filter(p => p !== this.fall.p) : this.parts); this.pc = this.ov ? painted(b, this.ov) : b; } return this.pc; }
  draw(c) {
    c.fillStyle = '#c98a52'; c.fillRect(0, 0, W, H); c.fillStyle = '#d99a60'; for (let y = 0; y < H; y += 14) c.fillRect(0, y, W, 12); c.fillStyle = INK; c.fillRect(28, 12, 136, 136); c.fillStyle = '#4f86e0'; c.fillRect(30, 14, 132, 132); c.fillStyle = '#6a9cf0'; for (let i = 0; i <= 16; i++) { c.fillRect(32 + i * 8, 14, 1, 132); c.fillRect(30, 16 + i * 8, 132, 1); } c.fillStyle = '#c4dcff'; c.fillRect(36, 144, 120, 1);
    c.drawImage(sign('work'), 5, 18, 20, 20); c.drawImage(ROLL('#ffe05c'), 8, 48); c.save(); c.translate(14, 118); c.rotate(-.4); c.drawImage(KNIFE, -8, -23); c.restore();
    c.drawImage(this.pic(), 30, 14 + Math.round(this.hit * -2), 132, 132);
    if (this.fall) { const p = this.fall.p, s = drawParts2([p]); c.drawImage(s, 30, 14 - Math.round((1 - this.fall.t ** 2) * 70), 132, 132); }
    /* выбранная деталь на миг видна поверх остальных */
    if (this.sel && this.hl && T - this.hl < .9 && Math.floor((T - this.hl) * 9) % 3 < 2) c.drawImage(drawParts2([this.sel]), 30, 14, 132, 132);
    c.save(); c.translate(178, 166); c.drawImage(petSprite(S.pet.sp, { e: this.make ? 'happy' : this.dr || Grip.g ? 'star' : 'open', m: this.make ? 'big' : 'cat', a: this.make ? (Math.floor(T * 12) % 2 ? 'up' : 'out') : 'down', s: Math.floor(T * 2) % 2, k: -1 }, { ...S.pet.wear, hat: S.pet.wear.hat || 'cap' }, S.pet.dye), -PCX, -PBY); c.restore();
    const g = this.grips(); if (g) Grip.draw(c, g);
    if (this.make) { c.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) pix(c, 96 + Math.cos(i * .7 + T * 9) * 34, 84 + Math.sin(i * .7 + T * 9) * 30, 18 + Math.sin(T * 20 + i) * 4); }
    drawParts(c);
  }
}
let _pc = {};
function drawPartsCached(list) { const k = JSON.stringify(list); if (!_pc[k]) { if (Object.keys(_pc).length > 80) _pc = {}; _pc[k] = drawParts2(list); } return _pc[k]; }
