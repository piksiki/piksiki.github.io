'use strict';
/* Город и интерьеры магазинов */
const SHOPS = {
  market: { n: 'Вкусняшка', what: 'Продукты', col: '#ffe08a', roof: '#ff6f86', aw: ['#ff6f86', '#fff'], who: 'medunya', wear: { hat: 'chef' }, boss: 'Боря', hi: ['Всё свежее, сам кусал!', 'Мёд не продаю. Он на голове.', 'Чек нужен? Я его съел.'] },
  furn: { n: 'Уголок', what: 'Мебель и декор', col: '#a8e4d0', roof: '#4a9ad8', aw: ['#4a9ad8', '#fff'], who: 'kvakich', wear: { eyes: 'round', neck: 'bowtie' }, boss: 'Мастер Квак', hi: ['Диван проверен прыжками.', 'Сборка входит. Лишние болты тоже.', 'Кактуса зовут Геннадий.'] },
  boutique: { n: 'Бантик', what: 'Одежда', col: '#ffc4e0', roof: '#b18cff', aw: ['#b18cff', '#ffe9f4'], who: 'zefirka', wear: { hat: 'beret', neck: 'pearls' }, boss: 'Мадам Зефир', hi: ['Это прямо ваш размер. Любой.', 'Шляпа делает героя. И две шляпы.', 'Примерка бесплатно, визг тоже.'] },
  salon: { n: 'Блеск', what: 'Макияж и окрас', col: '#d8ccff', roof: '#ff8fc4', aw: ['#ff8fc4', '#fff'], who: 'edinorog', wear: { make: ['lashes', 'shadow'] }, boss: 'Люкс', hi: ['Щёчки буду делать, ой буду!', 'Радугу смывать не советую.', 'Усы сейчас в моде. У всех.'] },
  arcade: { n: 'Пиксель', what: 'Мини-игры', col: '#6f5ad0', roof: '#ffc52e', aw: ['#ffc52e', '#ff5c93'], who: 'kosmik', wear: { eyes: 'cool3d' }, boss: 'Диджей Бип', hi: ['Бип! Рекорд сам себя не побьёт.', 'Монеты капают за каждую игру.', 'На моей планете это спорт.'] },
  flora: { n: 'Лепесток', what: 'Букеты и растения', col: '#d8f4c8', roof: '#ff8fb4', aw: ['#ff8fb4', '#fff6ea'], who: 'zhuzha', wear: { hat: 'bow' }, boss: 'Жозефина', hi: ['Понюхайте! Нет, это нюхать нельзя.', 'Букет без повода самый важный.', 'Я жужжу от счастья, не бойтесь.'] },
  zoo: { n: 'Хвостик', what: 'Муравьи, птички, мышки', col: '#ffe4b8', roof: '#5cc0b0', aw: ['#5cc0b0', '#fff'], who: 'drakosha', wear: { eyes: 'round' }, boss: 'Дракон Тоша', hi: ['Тише, муравьи совещаются.', 'Птички болтают, мышки подслушивают.', 'Я тут самый крупный хвостик.'] },
  yard: { n: 'Лопух', what: 'Двор, семена, косилки', col: '#e4f0b4', roof: '#6cba5a', aw: ['#6cba5a', '#fff8dc'], who: 'bambusha', wear: { hat: 'wreath' }, boss: 'Дядя Бамбук', hi: ['Тяпку руками не хватать. Лапами можно.', 'Трава растёт тихо. Я слушал.', 'Гномов не кормить, они на работе.'] },
  work: { n: 'Мастерская', what: 'Собери мебель сам', col: '#ffd0a0', roof: '#59b88a', aw: ['#59b88a', '#fff'], who: 'gribusha', wear: { eyes: 'round' }, boss: 'Болтик', hi: ['Чертёж не нужен, нужна фантазия!'] }
};
const SIGN = {
  home: g => { g.p(q => { q.poly([[8, 0], [17, 8], [0, 8]], '#ff6f86'); q.r(3, 8, 11, 8, '#fff8ec'); }); g.r(7, 11, 3, 5, '#8a5a3a'); },
  market: g => { FOOD.carrot.d(g); }, furn: g => { g.p(q => q.rr(3, 2, 12, 8, '#ff8f6b', 2)); g.p(q => { q.rr(0, 7, 5, 7, '#ff8f6b'); q.rr(13, 7, 5, 7, '#ff8f6b'); q.r(3, 10, 12, 4, '#ff8f6b'); }); },
  boutique: g => { g.p(q => { q.poly([[9, 8], [0, 2], [0, 14]], '#ff5c93'); q.poly([[9, 8], [18, 2], [18, 14]], '#ff5c93'); q.e(9, 8, 3, 3, '#ff8fb8'); }); },
  salon: g => { g.p(q => { q.rr(5, 7, 7, 10, '#6a4fb0'); q.poly([[6, 7], [6, 2], [11, 0], [11, 7]], '#f0285e'); }); },
  flora: g => { g.l(9, 10, 9, 17, '#4fae5a', 2); g.p(q => { petals(q, 9, 7, 6, 4, 2.8, '#ff8fc0'); }); g.e(9, 7, 2.6, 2.6, '#ffd23f'); }, zoo: g => { g.p(q => { q.e(9, 12, 5, 4.4, '#ff9a5c'); [[3, 7], [7, 3], [12, 3], [16, 7]].forEach(([x, y]) => q.e(x, y, 2.4, 2.6, '#ff9a5c')); }); },
  yard: g => { g.p(q => { q.poly([[9, 1], [16, 7], [14, 14], [9, 17], [4, 14], [2, 7]], '#5cba5a'); }); g.l(9, 4, 9, 17, '#c4f0a8').l(9, 10, 5, 7, '#c4f0a8').l(9, 10, 13, 7, '#c4f0a8'); },
  work: g => { g.l(4, 16, 12, 6, '#c98a52', 3); g.p(q => q.rr(6, 1, 12, 6, '#8a8aa8', 1)); g.l(4, 16, 11, 7, '#c98a52', 2); },
  arcade: g => { g.p(q => { q.rr(0, 4, 18, 10, '#4b4470', 3); }); g.r(3, 8, 5, 1, '#fff').r(5, 6, 1, 5, '#fff').r(11, 9, 2, 2, '#ff5c93').r(14, 7, 2, 2, '#7fe04e'); }
};
const signSprite = {}; const sign = k => signSprite[k] || (signSprite[k] = make(18, 18, SIGN[k]));
/* портал приключений */
const _prt = {};
function portalSprite(f) {
  return _prt[f] || (_prt[f] = make(56, 72, g => {
    g.p(q => { q.rr(4, 8, 48, 64, '#a99ae0', 16); });
    g.p(q => { q.rr(12, 17, 32, 55, '#5a2fb0', 12); q.on(z => { ['#ff8fd0', '#ffd0f0', '#8fd8ff', '#b18cff'].forEach((c, i) => { const r = 24 - i * 6; for (let a = 0; a < 26; a++) { const t = a / 26 * 6.283 + f * .7 + i; if (a % 6 < 4) z.r(28 + Math.cos(t) * r * .55, 44 + Math.sin(t) * r, 3, 3, c); } }); }); }, { sh: 0 });
    g.p(q => q.a(20, -1, FXA.star.map(r => [...r].map(c => c + c).join('')).flatMap(r => [r, r]).slice(0, 14).map(r => r.replace(/X/g, 'Y')), { Y: '#ffd23f', y: '#fff1a8' }));
    [[8, 28], [46, 40], [9, 54], [45, 22]].forEach(([x, y]) => g.r(x, y, 3, 2, '#7f6fc4'));
  }));
}
const _shop = {};
/* уют: у каждого магазина своя ткань, ковёр, полки, растения и спящий кот на прилавке */
const COZY = { boutique: { wall: 'hearts', floor: 'darkwood', rug: ['#cdb4f4', '#fff0fa', '#b48cf0'], wood: ['#e8b48c', '#c98a62'] }, salon: { wall: 'lilac', floor: 'checkpink', rug: ['#ff9ec7', '#fff6fa', '#ff6fa8'], wood: ['#ffffff', '#ffd0e2'] }, arcade: { wall: 'stars', floor: 'carpet', rug: ['#ffc52e', '#6f5ad0', '#ff5c93'], wood: ['#7a68d8', '#4a3f96'] }, furn: { wall: 'mintdot', floor: 'wood' }, flora: { wall: 'mintdot', floor: 'wood', rug: ['#a8e4b0', '#fff8ec', '#ff9ec7'], wood: ['#ffffff', '#c4ecc0'] }, yard: { wall: 'mintdot', floor: 'wood', rug: ['#c8e89a', '#fff8ec', '#8fd06a'], wood: ['#d9a066', '#f0c890'] }, zoo: { wall: 'bluecloud', floor: 'wood', rug: ['#ffcf8a', '#fff6e4', '#ff9a5c'], wood: ['#e8b48c', '#a8744c'] } };
const rugEl = (q, x, y, rx, ry, c) => { q.p(z => z.e(x, y, rx, ry, c[0]), { sh: .1 }); q.e(x, y, rx - 3, ry - 2, c[1]); q.e(x, y, rx - 6, ry - 3.4, c[2]); q.e(x, y, rx - 9, ry - 5, c[1]); };
const KITTY = make(26, 14, g => { g.p(q => { q.e(14, 9, 11, 5, '#ffb86a'); q.poly([[1, 5], [3, 0], [7, 4]], '#ffb86a'); q.poly([[8, 4], [11, 0], [13, 5]], '#ffb86a'); q.e(7, 7, 6, 5, '#ffb86a'); q.on(z => { z.r(16, 4, 2, 4, '#e88a3a'); z.r(20, 5, 2, 4, '#e88a3a'); z.e(7, 9, 4, 2.4, '#fff4e2'); }); }); g.r(4, 7, 2, 1, INK).r(9, 7, 2, 1, INK).r(7, 8, 1, 1, '#ff6f96'); });
function wallWindow(x, wx, wy) { const w = furnSprite('window1'); x.drawImage(skySprite(tod(), isWinter()), 120, 0, 60, 50, wx + 4, wy + 3, w.width - 8, w.height - 8); x.drawImage(w, wx, wy); }
function shopBg(k) {
  const key = k + tod(); if (_shop[key]) return _shop[key];
  const s = SHOPS[k], z0 = COZY[k] || COZY.boutique, q = new G(W, H), o = newCanvas(W, H), x = o.getContext('2d'); x.drawImage(roomBg(z0.wall, z0.floor), 0, 0);
  if (k !== 'arcade') { [[10, 26], [150, 26]].forEach(([a, b]) => wallWindow(x, a, b)); }
  for (let i = 0; i < 24; i++) { const c = s.aw[i % 2]; q.r(i * 8, 0, 8, 7, c); q.e(i * 8 + 4, 7, 4, 3.4, dk(c, .06)); }
  const [w1, w2] = z0.wood; [[4, 58], [130, 58]].forEach(([a, w]) => { q.p(z => z.rr(a, 72, w, 38, w1, 1)); q.r(a + 3, 75, w - 6, 15, dk(w2, .12)); q.r(a + 3, 93, w - 6, 14, dk(w2, .12)); });
  rugEl(q, 96, 152, 66, 15, z0.rug); q.p(z => z.r(64, 98, 64, 26, s.roof)); for (let i = 0; i < 8; i++) q.r(67 + i * 8, 104, 4, 17, lt(s.roof, .3)); q.p(z => z.rr(60, 93, 72, 7, '#fff8ec')); q.on(z => { for (let i = 0; i < 7; i++) z.a(65 + i * 9, 95, ['R.R', 'RRR', '.R.'], { R: lt(s.roof, .35) }); });
  x.drawImage(q.cv(), 0, 0);
  const pool = k === 'yard' ? ['pumpk', 'mushl', 'frogs', 'flam', 'fishg', 'gnome'].map(i => furnSprite(i)).concat(['tulip', 'sun', 'daisy'].map(i => seedCv(i))) : k === 'flora' ? ['peony', 'sun', 'tulip', 'hyd', 'rose', 'daisy', 'corn', 'lily'].map(i => floSpr(i)) : k === 'zoo' ? [...Object.keys(BKIND).map(i => birdSpr(i, crit({ t: 'bird', k: i, seed: 7 }, 0))), ...Object.keys(MKIND).map(i => mouseSpr(i, crit({ t: 'mouse', k: i, seed: 7 }, 0), 'sit'))] : k === 'furn' ? ['cactus', 'flowers', 'teddy', 'lampS', 'duck', 'ball', 'cakeS', 'gnome'].map(i => furnSprite(i)) : k === 'boutique' ? Object.keys(WEAR).filter(i => WEAR[i].c === 'hat').map(wearIcon) : k === 'salon' ? Object.keys(DYES).map(dyeIcon) : ['ball', 'duck', 'teddy', 'letters', 'cakeS', 'gnome'].map(i => furnSprite(i));
  let i = 0; [[8, 91, 50], [8, 108, 50], [134, 91, 50], [134, 108, 50]].forEach(([a, y, w]) => { let p = a; for (let n = 0; n < 9; n++) { const sp = pool[(i * 5 + 1) % pool.length]; i++; const h = Math.min(k === 'arcade' ? 14 : 16, sp.height), ww = Math.round(sp.width * h / sp.height); if (p + ww > a + w) break; x.drawImage(sp, p, y - h, ww, h); p += ww + 3; } });
  const pl = furnSprite('plant1'); x.drawImage(pl, 0, 142 - pl.height); x.save(); x.translate(W, 0); x.scale(-1, 1); x.drawImage(pl, 0, 142 - pl.height); x.restore(); x.drawImage(KITTY, 103, 81); x.drawImage(signCv(k), 35, 9);
  return _shop[key] = o;
}
const isWinter = () => [11, 0, 1].includes(new Date().getMonth());
