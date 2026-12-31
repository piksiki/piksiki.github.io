'use strict';
/* Город и интерьеры магазинов */
const TW = 1110;
const SHOPS = {
  market: { n: 'Вкусняшка', what: 'Продукты', x: 128, w: 84, col: '#ffe08a', roof: '#ff6f86', aw: ['#ff6f86', '#fff'], who: 'medunya', wear: { hat: 'chef' }, boss: 'Боря', hi: ['Всё свежее, сам кусал!', 'Мёд не продаю. Он на голове.', 'Чек нужен? Я его съел.'] },
  furn: { n: 'Уголок', what: 'Мебель и декор', x: 232, w: 92, col: '#a8e4d0', roof: '#4a9ad8', aw: ['#4a9ad8', '#fff'], who: 'kvakich', wear: { eyes: 'round', neck: 'bowtie' }, boss: 'Мастер Квак', hi: ['Диван проверен прыжками.', 'Сборка входит. Лишние болты тоже.', 'Кактуса зовут Геннадий.'] },
  boutique: { n: 'Бантик', what: 'Одежда', x: 344, w: 84, col: '#ffc4e0', roof: '#b18cff', aw: ['#b18cff', '#ffe9f4'], who: 'zefirka', wear: { hat: 'beret', neck: 'pearls' }, boss: 'Мадам Зефир', hi: ['Это прямо ваш размер. Любой.', 'Шляпа делает героя. И две шляпы.', 'Примерка бесплатно, визг тоже.'] },
  salon: { n: 'Блеск', what: 'Макияж и окрас', x: 446, w: 84, col: '#d8ccff', roof: '#ff8fc4', aw: ['#ff8fc4', '#fff'], who: 'edinorog', wear: { make: ['lashes', 'shadow'] }, boss: 'Люкс', hi: ['Щёчки буду делать, ой буду!', 'Радугу смывать не советую.', 'Усы сейчас в моде. У всех.'] },
  arcade: { n: 'Пиксель', what: 'Мини-игры', x: 548, w: 92, col: '#6f5ad0', roof: '#ffc52e', aw: ['#ffc52e', '#ff5c93'], who: 'kosmik', wear: { eyes: 'cool3d' }, boss: 'Диджей Бип', hi: ['Бип! Рекорд сам себя не побьёт.', 'Монеты капают за каждую игру.', 'На моей планете это спорт.'] },
  work: { n: 'Мастерская', what: 'Собери мебель сам', x: 658, w: 92, col: '#ffd0a0', roof: '#59b88a', aw: ['#59b88a', '#fff'], who: 'gribusha', wear: { eyes: 'round' }, boss: 'Болтик', hi: ['Чертёж не нужен, нужна фантазия!'] }
};
const SIGN = {
  home: g => { g.p(q => { q.poly([[8, 0], [17, 8], [0, 8]], '#ff6f86'); q.r(3, 8, 11, 8, '#fff8ec'); }); g.r(7, 11, 3, 5, '#8a5a3a'); },
  market: g => { FOOD.carrot.d(g); }, furn: g => { g.p(q => q.rr(3, 2, 12, 8, '#ff8f6b', 2)); g.p(q => { q.rr(0, 7, 5, 7, '#ff8f6b'); q.rr(13, 7, 5, 7, '#ff8f6b'); q.r(3, 10, 12, 4, '#ff8f6b'); }); },
  boutique: g => { g.p(q => { q.poly([[9, 8], [0, 2], [0, 14]], '#ff5c93'); q.poly([[9, 8], [18, 2], [18, 14]], '#ff5c93'); q.e(9, 8, 3, 3, '#ff8fb8'); }); },
  salon: g => { g.p(q => { q.rr(5, 7, 7, 10, '#6a4fb0'); q.poly([[6, 7], [6, 2], [11, 0], [11, 7]], '#f0285e'); }); },
  work: g => { g.l(4, 16, 12, 6, '#c98a52', 3); g.p(q => q.rr(6, 1, 12, 6, '#8a8aa8', 1)); g.l(4, 16, 11, 7, '#c98a52', 2); },
  arcade: g => { g.p(q => { q.rr(0, 4, 18, 10, '#4b4470', 3); }); g.r(3, 8, 5, 1, '#fff').r(5, 6, 1, 5, '#fff').r(11, 9, 2, 2, '#ff5c93').r(14, 7, 2, 2, '#7fe04e'); }
};
const signSprite = {}; const sign = k => signSprite[k] || (signSprite[k] = make(18, 18, SIGN[k]));
const _town = {};
function townBg(tod) {
  if (_town[tod]) return _town[tod];
  const c = newCanvas(TW, H), x = c.getContext('2d'), n = tod === 'night', winter = isWinter();
  const sky = skySprite(tod, winter);
  for (let i = 0; i < TW; i += W) x.drawImage(sky, i, 0);
  const q = new G(TW, H), T = k => n ? mix(k, '#2a2570', .42) : tod === 'dusk' ? mix(k, '#ff9a7a', .12) : k;
  /* дальние дома */
  for (let i = 0; i < 22; i++) { const bx = i * 52 + (i * 17) % 13, h = 40 + (i * 29) % 34, cc = T(['#b8c8f4', '#f4c4dc', '#c4e8e0', '#ffe0b8'][i % 4]); q.r(bx, 118 - h, 46, h, cc); for (let a = 0; a < 4; a++) for (let b = 0; b < h / 12 - 1; b++) q.r(bx + 6 + a * 10, 124 - h + b * 12, 5, 6, n && (a + b + i) % 3 ? '#ffe98a' : lt(cc, .4)); }
  q.r(0, 112, TW, 14, T('#ffd9c0')); q.r(0, 126, TW, 1, T('#e0a890'));
  for (let i = 0; i < TW; i += 14) q.r(i, 112, 1, 14, T('#f0c0a4'));
  q.r(0, 127, TW, H, T('#ffc9b0')); for (let r = 0; r < 5; r++) for (let i = (r % 2) * 9; i < TW; i += 18) q.r(i, 130 + r * 8, 16, 7, T(r % 2 ? '#ffd2bc' : '#ffcfb6'));
  if (winter) for (let i = 0; i < TW; i += 23) q.e(i, 128 + (i * 7) % 5, 14, 3, T('#ffffff'));
  /* наш дом */
  q.p(z => { z.r(18, 62, 74, 52, T('#fff4e0')); }); q.p(z => { z.poly([[8, 66], [55, 28], [102, 66]], T('#ff8fb4')); z.on(k => { for (let y = 34; y < 66; y += 6) k.r(0, y, 110, 1, T('#ff6f9c')); }); }); q.p(z => z.r(78, 34, 10, 18, T('#e08a72')));
  q.p(z => z.rr(46, 86, 18, 28, T('#8a5a3a'), 4)); q.r(59, 100, 2, 2, '#ffe05c'); [26, 72].forEach(a => { q.p(z => z.r(a, 80, 14, 14, n ? '#ffe98a' : '#aee8ff'), { o: T('#c47a5a') }); q.r(a + 6, 80, 1, 14, T('#fff')); }); q.p(z => z.e(55, 54, 6, 6, n ? '#ffe98a' : '#aee8ff'));
  for (const k in SHOPS) {
    const s = SHOPS[k], X = s.x, w = s.w, top = 38;
    q.p(z => z.r(X, top, w, 76, T(s.col))); q.p(z => z.rr(X - 4, top - 6, w + 8, 10, T(s.roof), 2));
    q.p(z => z.rr(X + w / 2 - 15, top - 22, 30, 26, T('#fff8ec'), 3));
    [X + 8, X + w - 22].forEach(a => { q.p(z => z.r(a, top + 14, 14, 12, n ? '#ffe98a' : '#c4f0ff')); q.r(a + 6, top + 14, 1, 12, INK); });
    /* витрина и дверь */
    q.p(z => z.r(X + 6, 84, w - 38, 26, n ? '#fff1a8' : '#d8f6ff')); q.l(X + 10, 104, X + 24, 88, '#ffffff', 2);
    q.p(z => z.rr(X + w - 26, 82, 20, 32, T(s.roof), 3)); q.r(X + w - 22, 87, 12, 10, n ? '#ffe98a' : '#d8f6ff'); q.r(X + w - 11, 100, 2, 3, '#ffe05c');
    q.p(z => { for (let i = 0; i * 8 < w + 6; i++) { const cc = T(s.aw[i % 2]); z.r(X - 3 + i * 8, 70, 8, 9, cc); z.e(X + 1 + i * 8, 79, 4, 3.4, cc); } });
  }
  /* парк */
  q.r(764, 112, 346, 15, T('#8fdc6f')); q.e(930, 112, 170, 8, T('#8fdc6f'));
  c.getContext('2d').drawImage(q.cv(), 0, 0);
  const put = (id, a, b) => { const s = furnSprite(id); x.drawImage(s, Math.round(a - s.width / 2), b - s.height); };
  put(winter ? 'xmas' : 'tree', 796, 122); put('sakura', 958, 122); put('bench', 834, 124); put('flowerbed', 1000, 128); put(winter ? 'snowman' : 'tree', 1095, 122);
  put('lampF', 112, 126); put('lampF', 334, 126); put('lampF', 538, 126); put('mailbox', 12, 126);
  for (const k in SHOPS) {
    const s = SHOPS[k]; x.drawImage(sign(k), Math.round(s.x + s.w / 2 - 10), 19);
    const show = k === 'market' ? ['burger', 'cake', 'strawb'].map(foodSprite) : k === 'furn' ? ['cactus', 'teddy', 'duck'].map(i => furnSprite(i)) : k === 'boutique' ? ['crown', 'cap', 'scarf'].map(wearIcon) : k === 'salon' ? ['rose', 'mint', 'rainbow'].map(dyeIcon) : k === 'work' ? ['ball', 'gnome', 'lampS'].map(i => furnSprite(i)) : [];
    let a = s.x + 9; show.forEach(i => { if (a + i.width < s.x + s.w - 32) x.drawImage(i, a, 110 - i.height); a += i.width - 1; });
    if (k === 'arcade') { const i = furnSprite('arcadem', 1); x.drawImage(i, 4, 6, 24, 22, s.x + 16, 88, 24, 22); }
  }
  return _town[tod] = c;
}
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
/* фонтан — отдельный анимированный спрайт */
const _fnt = {};
function fountain(f) {
  return _fnt[f] || (_fnt[f] = make(60, 48, g => {
    g.p(q => q.r(26, 18, 8, 20, '#d8d4f0')); g.p(q => q.e(30, 38, 30, 9, '#c4c0e4')); g.p(q => q.e(30, 36, 25, 6, '#6cc8f8'), { sh: 0 });
    g.p(q => q.e(30, 19, 13, 4, '#c4c0e4')); g.e(30, 18, 10, 2, '#8fd8ff');
    [-1, 1].forEach(s => { for (let i = 0; i < 12; i++) if ((i + f) % 3) { g.r(30 + s * (i * .9), 4 + i * i * .13, 2, 2, '#d8f6ff'); g.r(30 + s * (10 + i * .8), 20 + i * i * .12, 2, 2, '#d8f6ff'); } });
    g.r(29, 2 + f % 2, 3, 14, '#d8f6ff');
  }));
}
const _shop = {};
/* уют: у каждого магазина своя ткань, ковёр, полки, растения и спящий кот на прилавке */
const COZY = { boutique: { wall: 'hearts', floor: 'darkwood', rug: ['#cdb4f4', '#fff0fa', '#b48cf0'], wood: ['#e8b48c', '#c98a62'] }, salon: { wall: 'lilac', floor: 'checkpink', rug: ['#ff9ec7', '#fff6fa', '#ff6fa8'], wood: ['#ffffff', '#ffd0e2'] }, arcade: { wall: 'stars', floor: 'carpet', rug: ['#ffc52e', '#6f5ad0', '#ff5c93'], wood: ['#7a68d8', '#4a3f96'] }, furn: { wall: 'mintdot', floor: 'wood' } };
const rugEl = (q, x, y, rx, ry, c) => { q.p(z => z.e(x, y, rx, ry, c[0]), { sh: .1 }); q.e(x, y, rx - 3, ry - 2, c[1]); q.e(x, y, rx - 6, ry - 3.4, c[2]); q.e(x, y, rx - 9, ry - 5, c[1]); };
const KITTY = make(26, 14, g => { g.p(q => { q.e(14, 9, 11, 5, '#ffb86a'); q.poly([[1, 5], [3, 0], [7, 4]], '#ffb86a'); q.poly([[8, 4], [11, 0], [13, 5]], '#ffb86a'); q.e(7, 7, 6, 5, '#ffb86a'); q.on(z => { z.r(16, 4, 2, 4, '#e88a3a'); z.r(20, 5, 2, 4, '#e88a3a'); z.e(7, 9, 4, 2.4, '#fff4e2'); }); }); g.r(4, 7, 2, 1, INK).r(9, 7, 2, 1, INK).r(7, 8, 1, 1, '#ff6f96'); });
function wallWindow(x, wx, wy) { const w = furnSprite('window1'); x.drawImage(skySprite(tod(), isWinter()), 120, 0, 60, 50, wx + 4, wy + 3, w.width - 8, w.height - 8); x.drawImage(w, wx, wy); }
function shopBg(k) {
  const key = k + tod(); if (_shop[key]) return _shop[key];
  const s = SHOPS[k], z0 = COZY[k] || COZY.boutique, q = new G(W, H), o = newCanvas(W, H), x = o.getContext('2d'); x.drawImage(roomBg(z0.wall, z0.floor), 0, 0);
  if (k !== 'arcade') { [[10, 26], [150, 26]].forEach(([a, b]) => wallWindow(x, a, b)); }
  for (let i = 0; i < 24; i++) { const c = s.aw[i % 2]; q.r(i * 8, 0, 8, 7, c); q.e(i * 8 + 4, 7, 4, 3.4, dk(c, .06)); }
  const [w1, w2] = z0.wood; [[4, 58], [130, 58]].forEach(([a, w]) => { q.p(z => z.rr(a, 72, w, 38, w1, 1)); q.r(a + 3, 75, w - 6, 15, dk(w2, .12)); q.r(a + 3, 93, w - 6, 14, dk(w2, .12)); });
  q.p(z => z.r(66, 24, 60, 4, w1));
  rugEl(q, 96, 152, 66, 15, z0.rug); q.p(z => z.r(64, 98, 64, 26, s.roof)); for (let i = 0; i < 8; i++) q.r(67 + i * 8, 104, 4, 17, lt(s.roof, .3)); q.p(z => z.rr(60, 93, 72, 7, '#fff8ec')); q.on(z => { for (let i = 0; i < 7; i++) z.a(65 + i * 9, 95, ['R.R', 'RRR', '.R.'], { R: lt(s.roof, .35) }); });
  x.drawImage(q.cv(), 0, 0);
  const pool = k === 'furn' ? ['cactus', 'flowers', 'teddy', 'lampS', 'duck', 'ball', 'cakeS', 'gnome'].map(i => furnSprite(i)) : k === 'boutique' ? Object.keys(WEAR).filter(i => WEAR[i].c === 'hat').map(wearIcon) : k === 'salon' ? Object.keys(DYES).map(dyeIcon) : ['ball', 'duck', 'teddy', 'letters', 'cakeS', 'gnome'].map(i => furnSprite(i));
  let i = 0; [[8, 91, 50], [8, 108, 50], [134, 91, 50], [134, 108, 50], [68, 25, 56]].forEach(([a, y, w]) => { let p = a; for (let n = 0; n < 9; n++) { const sp = pool[(i * 5 + 1) % pool.length]; i++; const h = Math.min(k === 'arcade' ? 14 : 16, sp.height), ww = Math.round(sp.width * h / sp.height); if (p + ww > a + w) break; x.drawImage(sp, p, y - h, ww, h); p += ww + 3; } });
  const pl = furnSprite('plant1'); x.drawImage(pl, 0, 142 - pl.height); x.save(); x.translate(W, 0); x.scale(-1, 1); x.drawImage(pl, 0, 142 - pl.height); x.restore(); x.drawImage(KITTY, 103, 81);
  return _shop[key] = o;
}
const isWinter = () => [11, 0, 1].includes(new Date().getMonth());
