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
  horn: { n: 'Рожок', w: 8, h: 14, d: (q, x, y, c) => { q.poly([[x, y + 14], [x + 4, y], [x + 8, y + 14]], c); q.on(z => { z.l(x, y + 10, x + 8, y + 8, lt(c, .6)); z.l(x, y + 5, x + 8, y + 3, lt(c, .6)); }); } }
};
const PLANS = {
  'Стул': [['leg', 18, 48, 'choco'], ['leg', 40, 48, 'choco'], ['ears', 17, 20, 'pink'], ['cush', 17, 42, 'yellow']],
  'Столик': [['leg', 16, 48, 'choco'], ['leg', 44, 48, 'choco'], ['plank', 15, 43, 'orange'], ['flower', 26, 32, 'violet']],
  'Лампа': [['drum', 20, 46, 'mint'], ['leg', 30, 30, 'choco'], ['lamp', 21, 18, 'yellow']],
  'Монстрик-кресло': [['curl', 17, 55, 'violet'], ['curl', 39, 55, 'violet'], ['back', 17, 24, 'violet'], ['cush', 18, 46, 'pink'], ['arm', 10, 42, 'violet'], ['arm', 46, 42, 'violet'], ['eyes', 25, 30, 'white'], ['smile', 28, 39, 'white'], ['horn', 20, 14, 'yellow'], ['horn', 36, 14, 'yellow']],
  'Комод на колёсах': [['wheel', 17, 53, 'red'], ['wheel', 37, 53, 'red'], ['box', 22, 42, 'blue'], ['box', 22, 30, 'mint'], ['heart', 26, 18, 'red']]
};
const USES = { sit: 'Сидеть', hug: 'Обнимать', dance: 'Танцевать рядом', tramp: 'Прыгать до потолка', pc: 'Играть в приставку', none: 'Просто любоваться' };
function drawParts2(list) { const g = new G(66, 66, 1, 1); list.forEach(([k, x, y, c]) => { const p = PART[k]; if (p) g.p(q => p.d(q, x, y, PAINTS[c] || '#ffffff'), { sh: p.sh, o: p.o }); }); return g.cv(); }
function regCraft(cr) {
  const cv = trim(drawParts2(cr.parts)), gl = cr.parts.find(p => PART[p[0]] && PART[p[0]].glow);
  FURN[cr.id] = { n: cr.n, c: 'floor', pr: 0, w: cv.width - 2, h: cv.height - 2, cv, custom: 1, use: USES[cr.use] && cr.use !== 'none' ? cr.use : undefined, glow: gl ? [Math.round(cv.width / 2), 8, 34] : undefined };
  delete _furn[cr.id + '0'];
}
const Craft = {
  open() { if (S.pet.st === 0) return toast('Мастер ещё в яйце'); if (P.lock) return; stopActs(); P.busy = false; gameFrom = scene === 'town' ? 'town' : 'home'; scene = 'game'; game = new Bench(); syncUI(); openSheet('craft'); say('Тащи детали на чертёж!', 2.6); }
};
class Bench {
  constructor() { this.parts = PLANS['Стул'].map(p => p.slice()); this.sel = null; this.col = 'pink'; this.n = 'Моя мебель'; this.use = 'sit'; this.hit = 0; this.undo = []; this.tab = 'parts'; hud(['Мастерская', 'Сборка: 40 монет']); }
  snap() { this.undo.push(JSON.stringify(this.parts)); if (this.undo.length > 30) this.undo.shift(); }
  add(k) { if (this.parts.length >= 24) return toast('Больше 24 деталей не влезет'); this.snap(); const p = PART[k], n = [k, Math.round(32 - p.w / 2), Math.round(30 - p.h / 2), this.col]; this.parts.push(n); this.sel = n; this.fall = { p: n, t: 0 }; Snd.play('hop'); }
  paint(c) { this.col = c; if (this.sel) { this.snap(); this.sel[3] = c; Snd.play('rub'); fx('bubs', 32 + this.sel[1] * 2, 20 + this.sel[2] * 2, 5); } }
  update(dt) { this.hit = Math.max(0, this.hit - dt * 4); if (this.fall) { this.fall.t += dt * 3; if (this.fall.t >= 1) { this.fall = null; this.hit = 1; Snd.play('place'); shake = .05; } } if (this.make) { this.make.t += dt; if (Math.random() < .6) fx('dust', rnd(50, 142), rnd(50, 140), 1, { vy: -20, vx: 40, life: .5 }); if (Math.floor(this.make.t * 6) !== this.make.k) { this.make.k = Math.floor(this.make.t * 6); Snd.play('bonk'); shake = .08; } } }
  down(x, y) { if (this.make) return; const ix = (x - 32) / 2, iy = (y - 16) / 2; const p = this.parts.slice().reverse().find(([k, a, b]) => ix >= a - 1 && ix <= a + PART[k].w + 1 && iy >= b - 1 && iy <= b + PART[k].h + 1); this.sel = p || null; if (p) { this.snap(); this.dr = [ix - p[1], iy - p[2]]; Snd.play('tap'); this.parts.push(...this.parts.splice(this.parts.indexOf(p), 0)); } renderSheet(); }
  move(x, y) { if (!this.dr || !this.sel) return; const k = PART[this.sel[0]]; this.sel[1] = clamp(Math.round((x - 32) / 2 - this.dr[0]), 0, 64 - k.w); this.sel[2] = clamp(Math.round((y - 16) / 2 - this.dr[1]), 0, 64 - k.h); }
  up() { if (this.dr) { this.dr = null; this.hit = 1; Snd.play('place'); } }
  key(k) { if (!this.sel) return; const d = { left: [-1, 0], right: [1, 0], upk: [0, -1], downk: [0, 1] }[k]; if (d) { this.sel[1] = clamp(this.sel[1] + d[0], 0, 64 - PART[this.sel[0]].w); this.sel[2] = clamp(this.sel[2] + d[1], 0, 64 - PART[this.sel[0]].h); } }
  async finish() {
    if (this.make) return; if (this.parts.length < 2) return toast('Нужно хотя бы две детали'); if (S.coins < 40) return toast('На гвоздики нужно 40 монет'); if (S.crafts.length >= 24) return toast('На складе места нет: 24 своих предмета уже есть');
    coins(-40); this.make = { t: 0, k: -1 }; this.sel = null; await tween(1.8); if (game !== this) return; let n = 1; while (S.crafts.some(c => c.id === 'x' + n)) n++; const cr = { id: 'x' + n, n: this.n.trim().slice(0, 24) || 'Моя мебель', use: this.use, parts: this.parts.map(p => p.slice()) };
    S.crafts.push(cr); regCraft(cr); S.furn[cr.id] = (S.furn[cr.id] || 0) + 1; flash = .6; Snd.play('win'); fx('star', 96, 80, 16, { vx: 70, vy: -50, g: 60, w: 30 }); ev('craft'); grow(15); if (Math.random() < .6) giveSticker(); save(); this.make = null;
    modal(`<h2>Готово!</h2><div class="big"><img src="${src(furnSprite(cr.id))}" style="max-height:130px;height:${FURN[cr.id].h * 2.4}px" alt=""></div><p>«${esc(cr.n)}» уже на складе. Поставьте в любую комнату.</p>`, [['Поставить дома', () => { endGame('home'); goHome('living'); openSheet('edit'); }], ['Собрать ещё', () => { hud(['Мастерская', 'Сборка: 40 монет']); }, 'mint']]);
  }
  draw(c) {
    c.fillStyle = '#c98a52'; c.fillRect(0, 0, W, H); c.fillStyle = '#d99a60'; for (let y = 0; y < H; y += 14) c.fillRect(0, y, W, 12); c.fillStyle = INK; c.fillRect(28, 12, 136, 136); c.fillStyle = '#4f86e0'; c.fillRect(30, 14, 132, 132); c.fillStyle = '#6a9cf0'; for (let i = 0; i <= 16; i++) { c.fillRect(32 + i * 8, 14, 1, 132); c.fillRect(30, 16 + i * 8, 132, 1); } c.fillStyle = '#c4dcff'; c.fillRect(36, 144, 120, 1);
    c.drawImage(sign('work'), 5, 18, 20, 20); c.drawImage(ROLL('#ffe05c'), 8, 48); c.save(); c.translate(14, 118); c.rotate(-.4); c.drawImage(KNIFE, -8, -23); c.restore();
    c.drawImage(drawPartsCached(this.parts, this.fall && this.fall.p), 30, 14 + Math.round(this.hit * -2), 132, 132);
    if (this.fall) { const p = this.fall.p, s = drawPartsCached([p]); c.drawImage(s, 30, 14 - Math.round((1 - this.fall.t ** 2) * 70), 132, 132); }
    if (this.sel && !this.fall) { const [k, x, y] = this.sel, p = PART[k]; c.fillStyle = Math.floor(T * 4) % 2 ? '#ffffff' : '#ffe05c'; const a = 31 + x * 2 - 2, b = 15 + y * 2 - 2, w = p.w * 2 + 6, h = p.h * 2 + 6; for (let i = 0; i < w; i += 4) { c.fillRect(a + i, b, 2, 1); c.fillRect(a + i, b + h, 2, 1); } for (let i = 0; i < h; i += 4) { c.fillRect(a, b + i, 1, 2); c.fillRect(a + w, b + i, 1, 2); } }
    c.save(); c.translate(178, 166); c.scale(1, 1); c.drawImage(petSprite(S.pet.sp, { e: this.make ? 'happy' : this.dr ? 'star' : 'open', m: this.make ? 'big' : 'cat', a: this.make ? (Math.floor(T * 12) % 2 ? 'up' : 'out') : 'down', s: Math.floor(T * 2) % 2, k: -1 }, { ...S.pet.wear, hat: S.pet.wear.hat || 'cap' }, S.pet.dye), -PCX, -PBY); c.restore();
    if (this.make) { c.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) pix(c, 96 + Math.cos(i * .7 + T * 9) * 34, 84 + Math.sin(i * .7 + T * 9) * 30, 18 + Math.sin(T * 20 + i) * 4); }
    drawParts(c);
  }
}
let _pc = {};
function drawPartsCached(list, skip) { const l = skip ? list.filter(p => p !== skip) : list, k = JSON.stringify(l); if (!_pc[k]) { if (Object.keys(_pc).length > 80) _pc = {}; _pc[k] = drawParts2(l); } return _pc[k]; }
