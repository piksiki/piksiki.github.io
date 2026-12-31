'use strict';
/* ---------- свободное украшение: торт, пицца, пончик и сэндвич ---------- */
/* крем и глазурь */
const CREAM = { white: ['Сливочный', '#fffaf0'], pink: ['Клубничный', '#ffb3d1'], mint: ['Мятный', '#b4f0d8'], sky: ['Небесный', '#a8dcff'], lilac: ['Лавандовый', '#d4bcff'], lemon: ['Лимонный', '#fff09a'], choco: ['Шоколадный', '#8a5638'], peach: ['Персиковый', '#ffc89c'] };
const SAUCE = { tomato: ['Томатный', '#e0452e'], cream: ['Сливочный', '#fff0cc'], pesto: ['Песто', '#8cc45a'], bbq: ['Барбекю', '#8a3a24'], choco: ['Шоколадный', '#6e4022'], berry: ['Ягодный', '#d8487a'] };
/* украшения: c — разделы, f — всегда под рукой, m — line рисует полоской, dust сыплется, up — стоит вертикально */
const DTOP = {};
const tp = (id, n, c, w, h, d, o = {}) => { DTOP[id] = { n, c, w, h, d, ...o }; };
const ring = (q, x, y, r, a, b) => { q.e(x, y, r, r, a); q.e(x, y, r - 1.6, r - 1.6, b); };
/* ягоды и фрукты */
tp('strawb', 'Клубника', 'fruit', 10, 11, g => { g.p(q => { q.poly([[0, 3], [10, 3], [9, 7], [5, 11], [1, 7]], '#ff3f5c'); q.rr(0, 2, 10, 4, '#ff3f5c', 1); }); g.r(3, 5, 1, 1, '#ffe9a0').r(6, 6, 1, 1, '#ffe9a0').r(4, 8, 1, 1, '#ffe9a0'); g.p(q => q.poly([[1, 3], [5, 0], [9, 3], [5, 4]], '#59c94f')); });
tp('cherry', 'Вишенка', 'fruit', 9, 12, g => { g.l(4, 6, 6, 0, '#4a8a3a'); g.p(q => q.e(4.5, 8, 4, 4, '#e0284e')); g.r(3, 6, 1, 2, '#ffc4d0'); }, { f: 1 });
tp('berry', 'Ягоды', 'fruit', 11, 8, g => { g.p(q => q.e(3, 4.5, 3, 3, '#5a4ad0')); g.p(q => q.e(8, 5, 3, 3, '#f0285e')); g.r(2, 3, 1, 1, '#c0b8ff').r(7, 3, 1, 1, '#ffc4d8'); }, { f: 1 });
tp('kiwi', 'Киви', 'fruit', 11, 10, g => { g.p(q => { q.e(5.5, 5, 5, 4.6, '#8ed84e'); }); g.e(5.5, 5, 1.6, 1.4, '#f4ffd8'); specks(g, [[3, 3], [7, 3], [3, 6], [7, 6], [2, 5], [9, 5]], INK); });
tp('banana', 'Банан', 'fruit', 9, 8, g => { g.p(q => q.e(4.5, 4, 4, 3.6, '#fff0b0')); specks(g, [[4, 3], [5, 4], [3, 4]], '#c9a04e'); });
tp('pineapple', 'Ананас', 'fruit fun', 11, 10, g => { g.p(q => { q.poly([[1, 9], [3, 1], [9, 1], [11, 9], [6, 7]], '#ffd23f'); }); g.l(4, 2, 4, 6, '#e8a02a').l(7, 2, 8, 6, '#e8a02a'); });
tp('peach', 'Персик', 'fruit', 12, 7, g => { g.p(q => { q.e(6, 6, 6, 6, '#ffa55c'); for (let i = 0; i < q.d.length; i++) if (Math.floor(i / q.w) > 6) q.d[i] = null; }); g.r(3, 3, 5, 1, '#ffd8a0'); });
tp('grapes', 'Виноград', 'fruit', 9, 10, g => [[2, 2], [6, 2], [4, 5]].forEach(([x, y]) => g.p(q => q.e(x + .5, y + 1, 2.4, 2.4, '#9a6cf0'))));
/* сладости */
tp('mmarsh', 'Маршмеллоу', 'sweet fun', 11, 9, g => [[0, 3, '#ffffff'], [5, 4, '#ffd0e2'], [3, 0, '#d8f0ff']].forEach(([x, y, c]) => g.p(q => q.rr(x, y, 5, 5, c, 1), { sh: .12 })), { f: 1 });
tp('gummy', 'Мармеладный мишка', 'sweet fun', 9, 11, (g, v) => g.p(q => { const c = ['#ff5c7a', '#6fdc5c', '#ffb52e', '#6cc4ff'][v % 4]; q.e(4.5, 8, 3.6, 3.4, c); q.e(4.5, 4, 3, 3, c); q.e(1.5, 1.5, 1.4, 1.4, c); q.e(7.5, 1.5, 1.4, 1.4, c); }).r(3, 3, 1, 1, INK).r(6, 3, 1, 1, INK), { v: 4 });
tp('crumb', 'Печенька', 'sweet', 13, 12, g => { g.p(q => q.e(6.5, 6, 6, 5.6, '#4a2a20')); g.r(2, 5, 9, 2, '#fff'); specks(g, [[4, 3], [8, 2], [5, 9], [9, 8]], '#8a5a48'); });
tp('choco', 'Кубик шоколада', 'sweet', 9, 8, g => { g.p(q => q.rr(0, 0, 9, 8, '#7a4526', 1)); g.r(2, 2, 5, 4, '#a0683c'); });
tp('macaron', 'Макарон', 'sweet', 13, 11, (g, v) => { const c = ['#ffb3d1', '#b8f0d0', '#d4bcff'][v % 3]; g.p(q => q.rr(0, 6, 13, 5, c, 2)); g.r(1, 5, 11, 2, '#fff'); g.p(q => q.rr(0, 0, 13, 6, c, 3)); }, { v: 3 });
tp('wafer', 'Вафельная трубочка', 'sweet', 5, 22, g => { g.p(q => q.rr(0, 0, 5, 22, '#e8b46c', 1)); for (let i = 0; i < 7; i++) g.l(0, 3 + i * 3, 4, 1 + i * 3, '#8a4f28'); }, { up: 1 });
tp('lolli', 'Леденец', 'sweet', 13, 24, g => { g.p(q => q.r(6, 11, 2, 13, '#fff')); g.p(q => q.e(6.5, 6.5, 6, 6, '#ff6fa8')); g.on(q => { q.e(6.5, 6.5, 4, 4, '#fff'); q.e(7, 7, 2.6, 2.6, '#ff6fa8'); }); }, { up: 1 });
tp('nuts', 'Орешки', 'sweet', 10, 8, g => { g.p(q => q.e(3, 4, 3, 3, '#c98a4b')); g.p(q => q.e(7.5, 5, 2.6, 2.4, '#e0b070')); });
tp('popcorn', 'Попкорн', 'sweet fun', 10, 9, g => g.p(q => { q.e(3, 5, 3, 3, '#fff3c4'); q.e(7, 5, 3, 3, '#fff3c4'); q.e(5, 3, 3, 3, '#fffdf0'); }));
/* праздник */
tp('candle', 'Свечка', 'party', 5, 22, (g, v) => { const c = ['#ff7eb0', '#6cc4ff', '#ffd23f', '#b18cff'][v % 4]; g.p(q => q.r(1, 8, 3, 14, c)); [11, 15, 19].forEach(y => g.r(1, y, 3, 1, '#fff')); g.r(2, 6, 1, 2, INK); }, { up: 1, v: 4 });
tp('sstar', 'Звезда', 'party', 11, 11, (g, v) => g.p(q => q.a(0, 0, ['.....Y.....', '....YYY....', '....YYY....', 'YYYYYYYYYYY', '.YYYYYYYYY.', '..YYYYYYY..', '..YYYYYYY..', '.YYYY.YYYY.', '.YY.....YY.'], { Y: ['#ffd23f', '#ff9ec7', '#8fd8ff'][v % 3] })), { v: 3 });
tp('flower', 'Цветок', 'party', 11, 11, (g, v) => { const c = ['#ff9ec7', '#ffffff', '#cdb4f4'][v % 3]; g.p(q => [[2.5, 5.5], [8.5, 5.5], [5.5, 2.5], [5.5, 8.5]].forEach(([x, y]) => q.e(x, y, 2.6, 2.6, c)), { sh: .1 }); g.e(5.5, 5.5, 1.8, 1.8, '#ffc52e'); }, { v: 3 });
tp('bear', 'Фигурка-мишка', 'party', 17, 20, g => { g.p(q => { q.e(3, 3, 2.6, 2.6, '#d99a5c'); q.e(14, 3, 2.6, 2.6, '#d99a5c'); q.e(8.5, 8, 7, 6, '#d99a5c'); q.e(8.5, 16, 5.4, 4, '#d99a5c'); }); g.e(8.5, 10, 3, 2, '#fff0d0'); g.r(5, 7, 1, 2, INK).r(11, 7, 1, 2, INK).r(8, 9, 2, 1, INK); g.r(6, 14, 6, 1, '#ff5c93'); }, { up: 1 });
tp('heart', 'Сердечко', 'party', 9, 8, (g, v) => g.p(q => q.a(0, 0, ['.RR...RR.', 'RRRR.RRRR', 'RRRRRRRRR', 'RRRRRRRRR', '.RRRRRRR.', '..RRRRR..', '...RRR...', '....R....'], { R: ['#ff4f86', '#ff9ec7', '#ffffff'][v % 3] })), { f: 1, v: 3 });
tp('sprink', 'Посыпка', 'party', 3, 2, (g, v) => g.r(0, 0, 3, 1, ['#ff4f86', '#ffc52e', '#4fb4ff', '#59d64e', '#a97bff', '#ffffff'][v % 6]), { f: 1, m: 'dust', v: 6 });
/* крем и соусы полоской */
[['cr_white', 'Белый крем', '#fffaf0', 'cream'], ['cr_pink', 'Розовый крем', '#ffa8cc', 'cream'], ['cr_choco', 'Шоколадный крем', '#8a5638', 'cream'], ['ketchup', 'Кетчуп', '#e8392f', 'line'], ['mayo', 'Майонез', '#fff4c4', 'line'], ['mustard', 'Горчица', '#ffc52e', 'line'], ['chocs', 'Шоколадный соус', '#6e4022', 'line sweetline'], ['honey', 'Мёд', '#ffb52e', 'line sweetline']].forEach(([id, n, col, c]) => tp(id, n, c, c === 'cream' ? 9 : 5, c === 'cream' ? 8 : 4, g => c === 'cream' ? g.p(q => { q.e(4.5, 5.4, 4.4, 2.6, col); q.e(4.5, 3, 2.8, 2, col); q.e(4.5, 1, 1.2, 1, col); }, { o: dk(col, .35) }) : g.p(q => q.e(2.5, 2, 2.4, 2, col), { o: dk(col, .3) }), { m: 'line', f: c === 'cream' || id === 'ketchup' }));
/* пицца: мясо и рыба */
tp('salami', 'Салями', 'meat', 13, 12, g => { g.p(q => q.e(6.5, 6, 6, 5.6, '#d8404a')); specks(g, [[4, 3], [8, 4], [3, 7], [7, 8], [9, 7]], '#ffc4c0', 2, 1); });
tp('ham', 'Ветчина', 'meat', 14, 9, g => { g.p(q => { q.e(5, 5, 5, 4, '#ff9aa8'); q.e(10, 4, 4, 4, '#ffb0ba'); }); g.r(3, 4, 4, 1, '#ffd6da'); });
tp('bacon', 'Бекон', 'meat', 17, 7, g => { g.p(q => { for (let x = 0; x < 17; x++) q.r(x, 1 + Math.round(Math.sin(x * .8)), 1, 5, '#c8404a'); }); g.on(q => { for (let x = 0; x < 17; x++) q.r(x, 3 + Math.round(Math.sin(x * .8)), 1, 1, '#ffd8c8'); }); });
tp('sausage', 'Сосиски кружочками', 'meat', 9, 8, g => { g.p(q => q.e(4.5, 4, 4, 3.6, '#e06a50')); g.r(3, 2, 3, 1, '#ffb8a0'); });
tp('chicken', 'Курочка', 'meat', 12, 9, g => { g.p(q => q.poly([[1, 3], [6, 0], [12, 3], [10, 9], [2, 8]], '#e8a85a')); g.r(4, 3, 4, 1, '#ffdca0'); });
tp('shrimp', 'Креветка', 'meat', 13, 11, g => { g.p(q => { q.poly([[1, 6], [3, 1], [9, 0], [13, 4], [12, 8], [9, 7], [9, 5], [6, 4], [5, 7], [7, 11], [3, 10]], '#ff9a7a'); }); g.l(4, 2, 6, 4, '#ffe0d0').l(9, 1, 9, 4, '#ffe0d0'); });
tp('salmon', 'Лосось', 'meat', 14, 9, g => { g.p(q => q.poly([[0, 2], [10, 0], [14, 5], [11, 9], [2, 8]], '#ff8a5c')); g.l(4, 1, 6, 8, '#ffd0b8').l(8, 1, 10, 8, '#ffd0b8'); });
tp('crab', 'Крабовая палочка', 'meat', 13, 6, g => { g.p(q => q.rr(0, 0, 13, 6, '#ffffff', 1), { sh: .1 }); g.r(1, 1, 11, 2, '#ff5a4f'); });
/* пицца: овощи */
tp('tomato', 'Помидор', 'veg', 13, 12, g => { g.p(q => q.e(6.5, 6, 6, 5.6, '#f2483c')); g.on(q => { q.e(4, 4, 1.8, 1.8, '#ff9a7a'); q.e(9, 4, 1.8, 1.8, '#ff9a7a'); q.e(6.5, 8.6, 1.8, 1.8, '#ff9a7a'); }); }, { f: 1 });
tp('mushroom', 'Грибочек', 'veg', 12, 11, g => { g.p(q => { q.r(4, 5, 4, 6, '#fff6e4'); q.e(6, 4, 6, 4, '#ecd8bc'); }); g.r(5, 6, 2, 4, '#e0c8a8'); });
tp('olive', 'Оливка', 'veg', 8, 7, g => { g.p(q => q.e(4, 3.5, 3.6, 3.2, '#4a4a3a')); g.e(4, 3.5, 1.3, 1.2, '#f0d8a0'); });
tp('pepper', 'Перец', 'veg', 12, 11, (g, v) => { const c = ['#ffb52e', '#f2483c', '#6fcf4e'][v % 3]; g.p(q => { [[3.5, 4], [8.5, 4], [6, 8]].forEach(([x, y]) => q.e(x, y, 3.4, 3.2, c)); }); g.p(q => q.e(6, 5.5, 2, 2, '#fff0c0'), { sh: 0, o: 0 }); }, { v: 3 });
tp('onion', 'Лук', 'veg', 12, 9, g => { g.p(q => { q.e(6, 4.5, 6, 4.2, '#c05aa8'); }); g.on(q => { q.e(6, 4.5, 4.4, 2.8, '#ffe8f8'); q.e(6, 4.5, 3, 1.8, '#d888c8'); q.e(6, 4.5, 1.6, 1, '#fff'); }); });
tp('cornc', 'Кукуруза', 'veg', 3, 3, g => g.r(0, 0, 3, 3, '#ffd23f').r(0, 2, 3, 1, '#e8a02a'), { m: 'dust' });
tp('basil', 'Базилик', 'veg', 11, 8, g => { g.p(q => { q.e(3.5, 4, 3.6, 2.6, '#4fb84a'); q.e(8, 4, 3, 2.4, '#6fd35e'); }); g.r(2, 4, 7, 1, '#b8f0a0'); }, { f: 1 });
tp('cucumber', 'Огурец', 'veg', 10, 9, g => { g.p(q => q.e(5, 4.5, 4.6, 4.2, '#4fa83c')); g.e(5, 4.5, 3.4, 3, '#d8f4b0'); specks(g, [[4, 3], [6, 5]], '#8ec85a'); });
tp('avocado', 'Авокадо', 'veg', 12, 8, g => { g.p(q => { q.e(6, 5, 6, 4, '#5a9a4a'); q.e(6, 6, 4.4, 2.6, '#e0f49a'); }); g.r(4, 6, 4, 1, '#c8e07a'); });
tp('pickle', 'Огурчик', 'veg fun', 10, 7, g => { g.p(q => q.rr(0, 0, 10, 6, '#7aa84a', 2)); specks(g, [[2, 2], [5, 3], [7, 1]], '#c8e88a'); });
tp('lettuce', 'Руккола', 'veg', 12, 8, g => { g.p(q => { q.e(3, 4, 3, 2.4, '#7fd94a'); q.e(8, 3, 3, 2.4, '#8ee04e'); q.e(6, 6, 3, 2, '#7fd94a'); }); });
/* сыр и прочее */
tp('cheese', 'Тёртый сыр', 'veg', 4, 2, (g, v) => g.r(0, 0, 4, 1, ['#ffe27a', '#fff0b0', '#ffd23f'][v % 3]).r(1, 1, 3, 1, '#ffd84d'), { f: 1, m: 'dust', v: 3 });
tp('mozza', 'Моцарелла', 'veg', 13, 10, g => { g.p(q => { q.e(6.5, 5, 6, 4.4, '#fffdf2'); }, { sh: .12 }); g.r(4, 3, 3, 1, '#ffffff'); });
tp('egg', 'Яйцо', 'meat', 15, 12, g => { g.p(q => { q.e(6, 6, 6, 5, '#ffffff'); q.e(10, 7, 4.6, 4, '#ffffff'); }, { sh: .1 }); g.p(q => q.e(7, 6, 2.8, 2.6, '#ffc52e'), { o: '#e89a1e' }); });
/* раздел «Озорное» можно класть куда угодно */
const TOPTAB = {
  cake: { base: 'Ярусы и крем', cream: 'Крем-узоры', fruit: 'Ягоды', sweet: 'Сладости', party: 'Праздник', odd: 'Озорное' },
  pizza: { base: 'Соус', veg: 'Сыр и овощи', meat: 'Мясо и рыба', line: 'Соус полоской', odd: 'Озорное' },
  donut: { base: 'Глазурь', cream: 'Крем-узоры', fruit: 'Ягоды', sweet: 'Сладости', party: 'Праздник', odd: 'Озорное' }
};
const topsOf = (k, t) => Object.keys(DTOP).filter(i => { const c = DTOP[i].c.split(' '); if (t === 'cream') return c.includes('cream') || c.includes('sweetline'); if (t === 'odd') return k === 'pizza' ? c.some(x => ['fruit', 'sweet', 'party', 'fun'].includes(x)) && !['cherry', 'berry'].includes(i) || i.startsWith('cr_') : c.some(x => ['meat', 'veg', 'fun'].includes(x) || c[0] === 'line'); return c.includes(t); });
const _top = {}; const topSprite = (id, v = 0) => { const o = DTOP[id], k = id + (o.v ? v % o.v : 0); return _top[k] || (_top[k] = make(o.w, o.h, g => o.d(g, v))); };

/* ---------- рисуем блюдо; d — обычные данные, их можно сохранить ---------- */
const TIER = [[58, 15, 27], [43, 11, 25], [28, 7.6, 23]], CAKEY = 150;
const cakeTops = n => { const out = []; let y = CAKEY; for (let i = 0; i < n; i++) { y -= TIER[i][2]; out.push(y); } return out; };
const newDish = k => k === 'cake' ? { k, tiers: 2, col: ['pink', 'white', 'mint'], drip: ['', '', ''], items: [] } : k === 'pizza' ? { k, sauce: 'tomato', items: [] } : k === 'donut' ? { k, col: ['pink'], items: [] } : { k: 'sandwich', bread: 'bread', lay: [] };
/* куда попала точка: номер яруса или -1 */
function dishHit(d, x, y) {
  if (d.k === 'pizza') return Math.hypot(x - 96, y - 124) < 38 ? 0 : -1; if (d.k === 'donut') { const r = Math.hypot(x - 96, y - 124); return r < 40 && r > 12 ? 0 : -1; }
  const t = cakeTops(d.tiers); for (let i = d.tiers - 1; i >= 0; i--) { const [rx, ry, h] = TIER[i], ty = t[i], dx = (x - 96) / rx; if (Math.abs(dx) >= 1) continue; const e = Math.sqrt(1 - dx * dx) * ry; if (y >= ty - e && y <= ty + h + e) return i; } return -1;
}
function drawDish(c, d, o = {}) {
  if (d.k === 'sandwich') return drawSand(c, d, o);
  if (d.k === 'cake') {
    const t = cakeTops(d.tiers); c.fillStyle = INK; pix(c, 96, CAKEY + 3, 70, 17); c.fillStyle = '#ffffff'; pix(c, 96, CAKEY + 2, 68.6, 15.6); c.fillStyle = '#d4e6fa'; pix(c, 96, CAKEY + 2, 62, 13.6); c.fillStyle = INK; c.fillRect(82, CAKEY + 17, 28, 3);
    for (let i = 0; i < d.tiers; i++) {
      const [rx, ry, h] = TIER[i], y = t[i], col = CREAM[d.col[i]][1], sh = dk(col, .16); c.fillStyle = INK; pix(c, 96, y + h, rx + 1.4, ry + 1.4); c.fillRect(96 - rx - 1, y, rx * 2 + 2, h); pix(c, 96, y, rx + 1.4, ry + 1.4); c.fillStyle = sh; pix(c, 96, y + h, rx, ry); c.fillStyle = col; c.fillRect(96 - rx, y, rx * 2, h);
      for (let x = -rx + 1; x < rx; x++) { const e = Math.sqrt(1 - (x / rx) ** 2) * ry; c.fillStyle = x > rx * .55 ? sh : col; c.fillRect(96 + x, y, 1, Math.round(h + e - 1)); } c.fillStyle = lt(col, .5); c.fillRect(Math.round(96 - rx * .82), y + 6, 2, h - 8);
      const top = d.drip[i] ? CREAM[d.drip[i]][1] : lt(col, .35); c.fillStyle = dk(top, .2); pix(c, 96, y + 1, rx, ry); c.fillStyle = top; pix(c, 96, y, rx, ry);
      if (d.drip[i]) for (let x = -rx + 2; x < rx - 1; x += 1) { const e = Math.sqrt(1 - (x / rx) ** 2) * ry, l = 3 + Math.round((Math.sin(x * .55 + i) + 1) * 3.4); c.fillStyle = top; c.fillRect(96 + x, Math.round(y + e) - 1, 1, l); c.fillStyle = dk(top, .2); c.fillRect(96 + x, Math.round(y + e) - 1 + l, 1, 1); }
      else { c.fillStyle = lt(col, .7); for (let a = 0; a < 26; a++) { const q = a / 26 * 6.283; c.fillRect(Math.round(96 + Math.cos(q) * (rx - 3)), Math.round(y + Math.sin(q) * (ry - 2)), 2, 1); } }
    }
  } else if (d.k === 'pizza') {
    c.fillStyle = INK; pix(c, 96, 126, 48, 42); c.fillStyle = '#c98a5c'; pix(c, 96, 126, 46.6, 40.6); c.fillStyle = INK; pix(c, 96, 124, 45, 41); c.fillStyle = d.baked ? '#dc9a4c' : '#f7dcaa'; pix(c, 96, 124, 43.6, 39.6); c.fillStyle = d.baked ? '#f0bd74' : '#fff0cf'; pix(c, 95, 122, 41, 37); const s = SAUCE[d.sauce][1]; c.fillStyle = dk(s, .2); pix(c, 96, 124, 38, 34); c.fillStyle = s; pix(c, 96, 125, 37, 33); c.fillStyle = lt(s, .25); for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 5 + i * 1.3; c.fillRect(Math.round(96 + Math.cos(a) * r), Math.round(125 + Math.sin(a) * r * .9), 3, 1); }
    if (d.baked) { c.fillStyle = '#b8702c'; for (let i = 0; i < 16; i++) { const a = i * .393; c.fillRect(Math.round(95 + Math.cos(a) * 41), Math.round(123 + Math.sin(a) * 37), 3, 2); } }
  } else {
    const col = CREAM[d.col[0]][1]; c.fillStyle = INK; pix(c, 96, 126, 45, 40); c.fillStyle = '#c9813f'; pix(c, 96, 126, 43.6, 38.6); c.fillStyle = '#f0b868'; pix(c, 96, 124, 43, 38); c.fillStyle = dk(col, .2); pix(c, 96, 124, 39.6, 34.6); c.fillStyle = col; pix(c, 96, 122.6, 39, 33.6); c.fillStyle = lt(col, .6); for (let i = 0; i < 9; i++) c.fillRect(66 + i * 2, Math.round(110 - Math.sin(i * .35) * 6), 2, 2); c.fillStyle = INK; pix(c, 96, 123, 12.4, 10.6); c.fillStyle = '#e0a054'; pix(c, 96, 123, 11, 9.2); c.fillStyle = '#ffffff'; pix(c, 96, 125, 9.4, 7);
  }
  d.items.map((it, i) => [it, i]).sort((a, b) => (DTOP[a[0][0]].m ? 0 : 1) - (DTOP[b[0][0]].m ? 0 : 1) || (DTOP[a[0][0]].m ? a[1] - b[1] : a[0][2] - b[0][2])).forEach(([[id, x, y, v]]) => { const s = topSprite(id, v), o = DTOP[id]; c.drawImage(s, Math.round(x - s.width / 2), Math.round(o.up ? y - s.height + 2 : y - s.height / 2)); if (id === 'candle') { const f = Math.floor(T * 7 + x) % 3, ty = Math.round(y - s.height + 6); c.fillStyle = '#ff9a3d'; pix(c, x, ty - f * .4, 2.2, 3.2 + f * .4); c.fillStyle = '#fff0a0'; pix(c, x, ty + .6, 1.1, 1.8); } });
  if (d.baked) { c.globalAlpha = .1; c.fillStyle = '#c0501c'; pix(c, 96, 124, 43, 39); c.globalAlpha = 1; }
}

/* ---------- сэндвич ---------- */
const BREAD = { bread: ['Тостовый хлеб', '#e8b46c', '#fff0d0', 7], bun: ['Булка с кунжутом', '#e8a04e', '#ffe2b0', 12], rye: ['Ржаной хлеб', '#8a5a3a', '#b88a60', 7], croissant: ['Круассан', '#e8a04e', '#ffe0a0', 11], waffle: ['Вафля', '#f0b05c', '#ffd890', 7], bagel: ['Бублик', '#d98a3d', '#ffe6bc', 9] };
/* начинки: [вид, высота, цвет, второй цвет, раздел] */
const LAY = {
  ham: ['fold', 6, '#ff9aa8', '#ffc4cc', 'meat'], salami: ['disc', 5, '#d8404a', '#ffb0b0', 'meat'], bacon: ['wave', 6, '#c8404a', '#ffd8c8', 'meat'], chicken: ['slab', 9, '#e8a85a', '#ffd89a', 'meat'], turkey: ['fold', 6, '#f4d0b0', '#fff0e0', 'meat'], patty: ['slab', 10, '#8a4b2a', '#b8703f', 'meat'], sausage: ['disc', 7, '#e06a50', '#ffb8a0', 'meat'], salmon: ['fold', 6, '#ff8a5c', '#ffd0b8', 'meat'], tuna: ['bits', 6, '#f0b8a4', '#d89a88', 'meat'], shrimp: ['disc', 8, '#ff9a7a', '#ffe0d0', 'meat'], crab: ['disc', 6, '#ffffff', '#ff5a4f', 'meat'],
  cheese: ['cheese', 4, '#ffd23f', '#ffe98a', 'milk'], mozza: ['disc', 7, '#fffdf2', '#ffffff', 'milk'], egg: ['egg', 7, '#ffffff', '#ffc52e', 'milk'], butter: ['sauce', 3, '#ffe98a', '#fff6c8', 'milk'], tvorog: ['bits', 6, '#fffdf4', '#e8ecff', 'milk'], smetana: ['sauce', 4, '#ffffff', '#ffffff', 'milk'],
  lettuce: ['leaf', 6, '#8ee04e', '#c8f49a', 'veg'], tomato: ['disc', 6, '#f2483c', '#ff9a7a', 'veg'], cucumber: ['disc', 5, '#4fa83c', '#d8f4b0', 'veg'], onion: ['disc', 4, '#c05aa8', '#ffe0f4', 'veg'], pepper: ['disc', 5, '#ffb52e', '#ffe08a', 'veg'], mushroom: ['disc', 6, '#ecd8bc', '#fff6e4', 'veg'], olive: ['disc', 4, '#4a4a3a', '#f0d8a0', 'veg'], cornc: ['bits', 4, '#ffd23f', '#e8a02a', 'veg'], avocado: ['slab', 6, '#8cc45a', '#e0f49a', 'veg'], basil: ['leaf', 5, '#4fb84a', '#8ee07a', 'veg'], pickle: ['disc', 5, '#7aa84a', '#c8e88a', 'veg'], cabbage: ['leaf', 6, '#c4f0a0', '#f0ffe0', 'veg'], beet: ['disc', 5, '#b8286a', '#e06aa0', 'veg'], carrot: ['bits', 5, '#ff8a2e', '#ffb06a', 'veg'], pineapple: ['disc', 6, '#ffc52e', '#fff0a0', 'veg'],
  ketchup: ['sauce', 3, '#e8392f', '#ff8a7a', 'sauce'], mayo: ['sauce', 3, '#fff4c4', '#ffffff', 'sauce'], mustard: ['sauce', 3, '#ffc52e', '#ffe98a', 'sauce'], pesto: ['sauce', 3, '#7ab84a', '#b8e08a', 'sauce'], honey: ['sauce', 3, '#ffb52e', '#ffe08a', 'sauce'], jam: ['sauce', 4, '#e0345c', '#ff8aa8', 'sauce'], peanut: ['sauce', 5, '#c98a4b', '#e8b87c', 'sauce'], chocs: ['sauce', 4, '#6e4022', '#a0683c', 'sauce'], cream: ['sauce', 7, '#ffffff', '#ffffff', 'sauce'],
  mmarsh: ['bits', 7, '#ffffff', '#ffc4de', 'odd'], gummy: ['bits', 7, '#ff5c7a', '#6fdc5c', 'odd'], crumb: ['disc', 7, '#4a2a20', '#ffffff', 'odd'], sprink: ['bits', 3, '#ff5c93', '#6cc4ff', 'odd'], banana: ['disc', 7, '#fff0b0', '#ffe05c', 'odd'], strawb: ['disc', 8, '#ff3f5c', '#ffa0b0', 'odd'], fries: ['bits', 7, '#ffd84d', '#e8a83a', 'odd'], popcorn: ['bits', 7, '#fff3c4', '#ffe08a', 'odd'], choco: ['slab', 5, '#7a4526', '#a0683c', 'odd'], flower: ['bits', 6, '#ff9ec7', '#ffe05c', 'odd']
};
const LAYTAB = { bread: 'Хлеб', meat: 'Мясо и рыба', milk: 'Сыр и яйца', veg: 'Овощи', sauce: 'Соусы', odd: 'Озорное' }, SANDFREE = ['bread', 'cheese', 'lettuce', 'tomato', 'ketchup', 'mayo'], SMAX = 16;
const _lay = {};
const layCv = id => _lay[id] || (_lay[id] = (() => {
  const [k, h, a, b] = LAY[id], w = 92; return make(w, h + 9, g => {
    if (k === 'slab') { g.p(q => q.rr(1, 0, w - 2, h, a, 3)); for (let i = 0; i < 14; i++) g.r(5 + i * 6, 2 + i * 3 % Math.max(1, h - 4), 2, 1, b); }
    else if (k === 'fold') g.p(q => { for (let x = 0; x < w; x++) q.r(x, Math.round(Math.sin(x * .28) * 1.2) + 1, 1, h - 1 + Math.round(Math.max(0, Math.sin(x * .17 + 1)) * 4), Math.floor(x / 5) % 3 ? a : b); });
    else if (k === 'wave') { [0, 3].forEach(y => g.p(q => { for (let x = 0; x < w; x++) q.r(x, y + Math.round(Math.sin(x * .32 + y) * 1.6) + 1, 1, 4, a); })); g.on(q => { for (let x = 0; x < w; x++) q.r(x, Math.round(Math.sin(x * .32 + 3) * 1.6) + 5, 1, 1, b); }); }
    else if (k === 'leaf') g.p(q => { for (let x = 0; x < w; x++) { const l = h - 1 + Math.round((Math.sin(x * .5) + Math.sin(x * .23)) * 2); q.r(x, 0, 1, Math.max(3, l), x % 7 < 2 ? b : a); } });
    else if (k === 'cheese') { g.p(q => { q.r(1, 0, w - 2, h, a); [[10, 9], [38, 8], [66, 9]].forEach(([x, l]) => q.poly([[x, h - 1], [x + 16, h - 1], [x + 8, h - 1 + l]], a)); }); g.r(3, 0, w - 8, 1, b); }
    else if (k === 'disc') [0, 1, 2, 3, 4].forEach(i => { const x = 1 + i * 18; g.p(q => q.rr(x, i % 2, 18, h, a, 2)); g.r(x + 4, i % 2 + Math.floor(h / 2) - 1, 10, Math.max(1, h - 4), b); });
    else if (k === 'egg') [0, 1, 2, 3].forEach(i => { const x = 2 + i * 23; g.p(q => q.rr(x, 0, 21, h, a, 3), { sh: .1 }); g.r(x + 6, 2, 9, h - 4, b); });
    else if (k === 'sauce') { g.p(q => { q.rr(2, 0, w - 4, h, a, 1); [8, 22, 31, 48, 62, 78].forEach((x, i) => q.rr(x, h - 1, 5, 3 + i * 7 % 5, a, 1)); }, { o: dk(a, .35) }); g.r(6, 1, 34, 1, b).r(48, 1, 20, 1, b); }
    else for (let i = 0; i < 16; i++) g.p(q => q.rr(1 + i * 5.7, (i * 5) % 3, 6, Math.max(3, h - 2), i % 2 ? a : b, 1), { sh: .12 });
  });
})());
function breadDraw(c, k, x, y, top) {
  const [, a, b, h] = BREAD[k], w = 96, X = Math.round(x - w / 2); c.fillStyle = INK; if (top) { if (k === 'bun' || k === 'croissant' || k === 'bagel') { const H = h + 8; for (let i = 0; i < H; i++) { const q = Math.sqrt(1 - ((H - i) / (H + .5)) ** 2), ww = Math.round(w * (.55 + .45 * q)); c.fillStyle = INK; c.fillRect(Math.round(x - ww / 2) - 1, y - H + i, ww + 2, 1); c.fillStyle = i < 3 ? lt(a, .35) : i > H - 4 ? b : a; c.fillRect(Math.round(x - ww / 2), y - H + i, ww, 1); } c.fillStyle = INK; c.fillRect(X + 24, y - H - 1, w - 48, 1); c.fillRect(X, y - 1, w, 1); c.fillStyle = k === 'bagel' ? INK : '#fff6d8'; if (k === 'croissant') { c.fillStyle = '#b8702c'; [-26, -9, 9, 26].forEach(q => { for (let i = 0; i < H - 4; i++) c.fillRect(Math.round(x + q + i * .25 * Math.sign(q)), y - H + 2 + i, 1, 1); }); } else for (let i = 0; i < 9; i++) c.fillRect(X + 16 + i * 8, y - H + 4 + i % 3 * 3, 3, 2); return H; } }
  c.fillRect(X - 1, y - h - 1, w + 2, h + 2); c.fillStyle = a; c.fillRect(X, y - h, w, h); c.fillStyle = b; c.fillRect(X + 2, y - h + 2, w - 4, h - 4); c.fillStyle = lt(a, .4); c.fillRect(X, y - h, w, 1); if (k === 'waffle') { c.fillStyle = '#c9813f'; for (let i = 0; i < 12; i++) c.fillRect(X + 3 + i * 8, y - h, 2, h); } else { c.fillStyle = dk(b, .12); for (let i = 0; i < 12; i++) c.fillRect(X + 5 + i * 7, y - h + 2 + i % 3, 2, 1); } return h;
}
const sandH = d => BREAD[d.bread][3] * 2 + 8 + d.lay.reduce((a, l) => a + LAY[l][1] - .5, 0);
function drawSand(c, d, o = {}) {
  const k = Math.min(1, 92 / sandH(d)); c.fillStyle = INK; pix(c, 96, 158, 66, 8); c.fillStyle = '#ffffff'; pix(c, 96, 157, 64.6, 6.6); c.fillStyle = '#cfe4fa'; pix(c, 96, 156.6, 56, 5); c.save(); c.translate(96, 157); c.scale(Math.max(.72, k), k); let y = 0; y -= breadDraw(c, d.bread, 0, y, 0);
  d.lay.forEach((l, i) => { const s = layCv(l), h = LAY[l][1], off = o.fall && i === d.lay.length - 1 ? o.fall : 0; c.drawImage(s, Math.round(-s.width / 2 + (i * 7 % 5 - 2)), Math.round(y - h - off)); y -= h - .5; });
  if (o.lid !== undefined && o.lid < 1 || o.top) breadDraw(c, d.bread, 0, Math.round(y + 1 - (o.lid || 0) * 110), 1); c.restore();
}
/* готовая картинка блюда */
const _dish = new WeakMap();
function dishPic(d) { let c = _dish.get(d); if (c) return c; const o = newCanvas(W, H), t = T; T = 0; drawDish(o.getContext('2d'), d, { top: 1 }); T = t; c = trim(o); _dish.set(d, c); return c; }
const ADJ = ['Весёлый', 'Космический', 'Пушистый', 'Королевский', 'Секретный', 'Хрустящий', 'Полуночный', 'Героический', 'Неприлично вкусный', 'Обнимательный'], NOUN = { cake: ['торт', 'праздник', 'сугроб', 'замок'], pizza: ['блин мечты', 'круг счастья', 'вулкан', 'полдник'], donut: ['бублик', 'спасательный круг', 'хула-хуп'], sandwich: ['небоскрёб', 'перекус', 'бутер', 'завтрак чемпиона'] };
const dishName = d => pick(ADJ) + ' ' + pick(NOUN[d.k]);
function tidyDish(d) {
  if (!isObj(d) || !NOUN[d.k]) return null; const has = m => k => typeof k === 'string' && Object.prototype.hasOwnProperty.call(m, k), o = newDish(d.k); o.n = String(d.n || '').slice(0, 40); if (d.baked) o.baked = 1;
  if (d.k === 'sandwich') { o.bread = has(BREAD)(d.bread) ? d.bread : 'bread'; o.lay = (Array.isArray(d.lay) ? d.lay : []).filter(has(LAY)).slice(0, SMAX); return o; }
  if (d.k === 'cake') o.tiers = num0(d.tiers, 2, 1, 3) | 0; if (d.k === 'pizza') o.sauce = has(SAUCE)(d.sauce) ? d.sauce : 'tomato'; else o.col = o.col.map((c, i) => Array.isArray(d.col) && has(CREAM)(d.col[i]) ? d.col[i] : c); if (d.k === 'cake') o.drip = o.drip.map((c, i) => Array.isArray(d.drip) && has(CREAM)(d.drip[i]) ? d.drip[i] : '');
  o.items = (Array.isArray(d.items) ? d.items : []).slice(0, 260).filter(a => Array.isArray(a) && has(DTOP)(a[0])).map(a => [a[0], num0(a[1], 96, 0, W) | 0, num0(a[2], 120, 0, H) | 0, num0(a[3], 0, 0, 99) | 0]); return o;
}

/* ---------- стол для украшения (шаг готовки) ---------- */
const stock = id => ING[id] ? S.ing : FOOD[id] ? S.food : null;
const Deco = {
  g: null, tool: null, erase: false, used: null, hist: [], drip: false,
  start(g, k) { this.g = g; this.d = g.dish = g.dish && g.dish.k === k ? g.dish : newDish(k); this.tool = k === 'pizza' ? 'cheese' : k === 'cake' ? 'cr_white' : 'sprink'; this.erase = false; this.used = new Set(); this.hist = []; this.v = 0; this.fall = 0; this.lid = undefined; this.ready = 0; tab.deco = null; openSheet('deco'); setTimeout(() => game === g && say(k === 'sandwich' ? 'Выбирайте начинки, они сами упадут на хлеб!' : 'Выберите украшение и нажимайте прямо сюда!', 4), 80); },
  free(id) { return this.d.k === 'sandwich' ? SANDFREE.includes(id) : id.startsWith('cr_') || DTOP[id] && DTOP[id].f; },
  has(id) { const s = stock(id); return this.free(id) || this.used.has(id) || !!(s && s[id]); },
  /* чего нет дома, привезёт курьер */
  need(id) { if (this.has(id)) return true; const p = goodOf(id).pr; if (S.coins < p) { toast('На это не хватает монет'); Snd.play('no'); return false; } coins(-p); const s = stock(id); s[id] = (s[id] || 0) + 1; Snd.play('buy'); toast(`Курьер уже тут: ${goodOf(id).n}`, src(goodSprite(id))); return true; },
  snap() { this.hist.push(JSON.stringify(this.d)); if (this.hist.length > 40) this.hist.shift(); },
  undo() { const h = this.hist.pop(); if (!h) return; const o = JSON.parse(h); for (const k in this.d) delete this.d[k]; Object.assign(this.d, o); Snd.play('close'); renderSheet(); },
  pick(id) { if (!this.need(id)) return; this.tool = id; this.erase = false; renderSheet(); },
  put(x, y) {
    const d = this.d, o = DTOP[this.tool]; if (dishHit(d, x, y) < 0) return; const small = d.items.filter(i => DTOP[i[0]].m === 'dust'); if (o.m === 'dust') { if (small.length > 165) d.items.splice(0, d.items.length, ...d.items.filter(i => !small.slice(0, 3).includes(i))); } else if (d.items.length - small.length >= 90) { if (!this.full) toast('Больше не поместится, уже и так красота'); this.full = 1; return; }
    if (o.m === 'dust') { for (let i = 0; i < 3; i++) { const a = x + rnd(-7, 7), b = y + rnd(-5, 5); if (dishHit(d, a, b) >= 0) d.items.push([this.tool, Math.round(a), Math.round(b), ri(0, 11)]); } } else d.items.push([this.tool, Math.round(x), Math.round(y), this.v++]);
    this.used.add(this.tool); this.g.anim = o.m ? .3 : 1; if (!o.m || Math.random() < .25) Snd.play(o.m === 'dust' ? 'rub' : 'place'); if (!o.m) fx('spark', x, y, 2, { vx: 20 });
  },
  down(x, y) {
    const d = this.d; if (this.ready || d.k === 'sandwich') return; const h = dishHit(d, x, y); if (h < 0) return; this.last = [x, y];
    if (this.erase) { const i = d.items.map((t, i) => [Math.hypot(t[1] - x, t[2] - (DTOP[t[0]].up ? 8 : 0) - y), i]).sort((a, b) => a[0] - b[0])[0]; if (i && i[0] < 14) { this.snap(); d.items.splice(i[1], 1); Snd.play('close'); renderSheet(); } return; }
    if (tab.deco === 'base') { this.tier = h; Snd.play('tap'); return renderSheet(); } this.snap(); this.paint = 1; this.put(x, y);
  },
  move(x, y) { if (!this.paint || this.ready) return; const m = DTOP[this.tool].m, gap = m === 'dust' ? 4 : m ? DTOP[this.tool].w - 3 : 13, [a, b] = this.last, l = Math.hypot(x - a, y - b); if (l < gap) return; const n = Math.floor(l / gap); for (let i = 1; i <= n; i++) this.put(a + (x - a) * i * gap / l, b + (y - b) * i * gap / l); this.last = [a + (x - a) * n * gap / l, b + (y - b) * n * gap / l]; },
  up() { if (this.paint) { this.paint = 0; renderSheet(); } },
  lay(id) { const d = this.d; if (this.ready || this.fall > 0) return; if (d.lay.length >= SMAX) return toast('Выше только облака! Накрывайте хлебом'); if (!this.need(id)) return; this.snap(); d.lay.push(id); this.used.add(id); this.fall = 120; Snd.play('fall'); renderSheet(); },
  bread(id) { if (!this.need(id)) return; this.snap(); this.d.bread = id; this.used.add(id); Snd.play('place'); renderSheet(); },
  count() { const d = this.d; return d.k === 'sandwich' ? d.lay.length : d.items.filter(i => DTOP[i[0]].m !== 'dust').length; },
  done() {
    const d = this.d, g = this.g; if (this.ready) return; if (!(d.k === 'sandwich' ? d.lay.length : d.items.length)) return toast(d.k === 'sandwich' ? 'Положите хоть одну начинку' : 'Добавьте хоть одно украшение'); this.ready = 1; for (const id of this.used) { if (this.free(id)) continue; const s = stock(id); if (s && s[id]) { s[id]--; if (!s[id]) delete s[id]; } }
    d.n = dishName(d); ev('deco'); closeSheet(true); const kinds = new Set(d.k === 'sandwich' ? d.lay : d.items.map(i => i[0])).size, n = d.k === 'sandwich' ? d.lay.length : d.items.length; const score = kinds > 2 && n > 3 ? 1 : n > 2 ? .8 : .6; if (d.k === 'sandwich') { this.lid = 1; tween(.5, f => { this.lid = 1 - f; }).then(() => { this.lid = 0; Snd.play('land'); shake = .12; fx('spark', 96, 90, 10, { w: 40 }); g.end(score); }); } else g.end(score);
  },
  update(dt) { if (this.fall > 0) { this.fall = Math.max(0, this.fall - dt * 420); if (!this.fall) { Snd.play('land'); this.g.anim = 1; fx('dust', 96, 157 - sandH(this.d) * Math.min(1, 92 / sandH(this.d)) + 10, 6, { w: 40, vx: 26, vy: -8, life: .5 }); } } },
  draw(c) {
    const d = this.d, g = this.g; drawDish(c, d, { fall: this.fall, lid: this.lid }); if (this.ready || d.k === 'sandwich') return; if (tab.deco === 'base') { if (d.k === 'cake') { const y = cakeTops(d.tiers)[Math.min(this.tier || 0, d.tiers - 1)]; c.save(); c.translate(96 - TIER[Math.min(this.tier || 0, d.tiers - 1)][0] - 18 + Math.floor(T * 4) % 3, y + 6); c.translate(15, 0); c.scale(-1, 1); c.drawImage(ARROW, 0, 0); c.restore(); } return; }
    if (g.mx > 0 && dishHit(d, g.mx, g.my) >= 0) { if (this.erase) { c.fillStyle = '#ff4f6d'; for (let i = 0; i < 8; i++) c.fillRect(Math.round(g.mx + Math.cos(i * .785) * 8), Math.round(g.my + Math.sin(i * .785) * 8), 2, 2); } else { const s = topSprite(this.tool, this.v), o = DTOP[this.tool]; c.globalAlpha = .65; c.drawImage(s, Math.round(g.mx - s.width / 2), Math.round(o.up ? g.my - s.height + 2 : g.my - s.height / 2)); c.globalAlpha = 1; } }
  }
};
