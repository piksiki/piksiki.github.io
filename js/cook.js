'use strict';
/* ---------- рецепты: шаги — маленькие игры руками ---------- */
const REC = {
  omelet: { ing: { egg: 2, milkb: 1 }, st: [['crack', 'egg'], ['stir', '#ffe07a'], ['fry', 'omelet']], note: 'Секрет сердечка: думать о ком-то хорошем, пока жаришь.' },
  blini: { ing: { flour: 1, egg: 1, milkb: 1 }, st: [['crack', 'egg'], ['pour', '#fff6e0'], ['stir', '#ffe9b8'], ['fry', 'blini']], note: 'Первый блин комом. Первый блин съедает повар.' },
  pelmeni: { ing: { flour: 1, meat: 1 }, st: [['chop', 'meat'], ['knead', '#fff0d0'], ['roll', '#fff0d0'], ['boil', 'pelmeni']], note: 'Лепить всей семьёй. Один пельмень на удачу!' },
  salad: { ing: { cabbage: 1, tomato: 1 }, st: [['chop', 'cabbage'], ['chop', 'tomato'], ['season', 'salad']], note: 'Хрустеть громко. Соседи завидуют.' },
  borsch: { ing: { beet: 1, cabbage: 1, potato: 1, meat: 1 }, st: [['chop', 'beet'], ['chop', 'potato'], ['boil', 'borsch'], ['season', 'borsch']], note: 'Завтра будет ещё вкуснее. Если доживёт.' },
  pizza: { ing: { flour: 1, tomato: 1, cheese: 1 }, st: [['knead', '#ffe9c0'], ['roll', '#ffe9c0'], ['free', 'pizza'], ['bake', 'pizza']], note: 'Ананасы только по взаимной любви.' },
  burger: { ing: { flour: 1, meat: 1, cheese: 1, cabbage: 1 }, st: [['chop', 'cabbage'], ['fry', 'burger'], ['stack', 'burger']], note: 'Открывать рот в три приёма.' },
  onigiri: { ing: { rice: 1, sugar: 1 }, st: [['boil', 'onigiri'], ['knead', '#ffffff'], ['season', 'onigiri']], note: 'Уголков три, обнимашек сколько угодно.' },
  cupcake: { ing: { flour: 1, egg: 1, sugar: 1, berry: 1 }, st: [['crack', 'egg'], ['stir', '#ffd9e6'], ['bake', 'cupcake'], ['deco', 'cupcake', 'berry']], note: 'Ложку облизывает тот, кто мыл миску.' },
  cake: { ing: { flour: 2, egg: 2, milkb: 1, berry: 1 }, st: [['crack', 'egg'], ['stir', '#fff0c0'], ['bake', 'cake'], ['free', 'cake']], note: 'Повод не нужен. Торт и есть повод.' },
  ramen: { ing: { flour: 1, egg: 1, meat: 1 }, st: [['knead', '#ffeab0'], ['chop', 'meat'], ['boil', 'ramen'], ['season', 'ramen']], note: 'Прихлёбывать со звуком. Так вежливо.' },
  donut: { ing: { flour: 1, sugar: 1, egg: 1 }, st: [['knead', '#ffe2b0'], ['fry', 'donut'], ['free', 'donut']], note: 'Дырку тоже можно есть, она бесплатная.' },
  sandwich: { ing: { bread: 1 }, st: [['free', 'sandwich']], note: 'Правил нет. Чем выше башня, тем шире рот.' },
  syrniki: { ing: { tvorog: 1, egg: 1, flour: 1 }, st: [['crack', 'egg'], ['knead', '#fff6dc'], ['fry', 'syrniki']], note: 'Запах будит весь дом лучше будильника.' },
  pasta: { ing: { spag: 1, tomato: 1, cheese: 1 }, st: [['boil', 'pasta'], ['chop', 'tomato'], ['season', 'pasta']], note: 'Одну макаронину бросить в стену. На удачу.' },
  cocoa: { ing: { milkb: 1, chocs: 1, mmarsh: 1 }, st: [['pour', '#b8805a'], ['stir', '#a8704a'], ['season', 'cocoa']], note: 'Маршмеллоу класть, пока кружка не скажет «хватит».' },
  smore: { ing: { mmarsh: 1, crumb: 1, chocs: 1 }, st: [['bake', 'marsh'], ['pour', '#6e4022'], ['season', 'smore']], note: 'Вкуснее всего у костра и под страшные истории.' },
  waffle: { ing: { flour: 1, egg: 1, milkb: 1, cherry: 1 }, st: [['crack', 'egg'], ['stir', '#ffe7b0'], ['bake', 'waffle'], ['deco', 'waffle', 'cherry']], note: 'Клеточки придуманы, чтобы сироп не убежал.' },
  cheesesoup: { ing: { cheese: 1, potato: 1, mushroom: 1 }, st: [['chop', 'potato'], ['chop', 'mushroom'], ['boil', 'cheesesoup'], ['season', 'cheesesoup']], note: 'Дуть три раза, есть пять тарелок.' }
};
const STEP = { crack: ['Разбей яйца', 'Нажимайте на яйцо, когда шарик в розовом сердечке'], stir: ['Мешай!', 'Крутите ложкой по кругу'], fry: ['Жарь!', 'Нажмите, когда стрелка в зелёной зоне'], pour: ['Наливай', 'Держите, пока не дойдёт до линии, и отпустите'], chop: ['Режь', 'Нажимайте, когда нож над пунктиром'], knead: ['Меси тесто', 'Нажимайте по тесту быстро-быстро'], roll: ['Раскатывай', 'Водите скалкой влево и вправо'], boil: ['Всё в кастрюлю', 'Перетащите продукты в кастрюлю'], season: ['Посыпь', 'Трясите солонку вверх и вниз'], deco: ['Укрась', 'Положите кусочки на кружочки'], bake: ['Выпекай', 'Откройте печь, когда станет золотистым'], stack: ['Собери башню', 'Нажмите, когда слой ровно над булкой'], free: ['Укрась как хочешь', 'Выбирайте украшения и ставьте куда угодно'] };
const RAWC = { meat: '#f0606e', cabbage: '#a8e07a', tomato: '#f2483c', beet: '#b8286a', potato: '#ffe2a0' };
const canCook = id => Object.entries(REC[id].ing).every(([k, n]) => (S.ing[k] || 0) >= n);
const big = (c, s, x, y, k = 3, sq = 1) => { const w = s.width * k * (2 - sq), h = s.height * k * sq; c.drawImage(s, Math.round(x - w / 2), Math.round(y - h / 2 + (s.height * k - h) / 2), Math.round(w), Math.round(h)); };
const dot = (c, x, y, r, f, o = INK) => { if (o) { c.fillStyle = o; pix(c, x, y, r + 1.6); } c.fillStyle = f; pix(c, x, y, r); };
/* ступенчатый круг */
const pix = (c, x, y, r, ry = r) => { for (let j = -Math.ceil(ry); j <= ry; j++) { const w = Math.sqrt(Math.max(0, 1 - (j / ry) ** 2)) * r; if (w >= .5) c.fillRect(Math.round(x - w), Math.round(y + j), Math.round(w * 2), 1); } };
const KNIFE = make(16, 46, g => { g.p(q => q.poly([[2, 14], [14, 14], [14, 44], [8, 46], [2, 34]], '#e4e8f8')); g.p(q => q.rr(4, 0, 7, 16, '#8a5a3a', 2)); });
const SPOON = make(12, 54, g => { g.p(q => { q.r(4, 0, 4, 40, '#d99a5c'); q.e(6, 45, 6, 8, '#d99a5c'); }); });
const PIN = make(92, 16, g => { g.p(q => { q.r(0, 5, 92, 6, '#c0503c'); }); g.p(q => q.rr(12, 0, 68, 16, '#f0bd88', 3)); });
const SALT = make(18, 28, g => { g.p(q => q.rr(1, 0, 16, 20, '#c4ecff', 2)); g.p(q => q.rr(1, 18, 16, 9, '#b8b4d8', 2)); [5, 9, 13].forEach(x => g.r(x, 24, 1, 1, INK)); g.a(6, 6, HRT, { R: '#ff7eb0' }); });

const Cook = {
  open(id) {
    if (S.pet.st === 0) return toast('Сначала пусть вылупится повар'); if (S.pet.sleep) return toast('Повар спит');
    if (!canCook(id)) return toast('Не хватает продуктов. Загляните в «Вкусняшку»');
    for (const [k, n] of Object.entries(REC[id].ing)) { S.ing[k] -= n; if (!S.ing[k]) delete S.ing[k]; }
    stopActs(); closeSheet(true); gameFrom = 'home'; scene = 'game'; Snd.setSong('game'); game = new CookGame(id); syncUI();
  }
};
class CookGame {
  constructor(id) { this.id = id; this.n = 0; this.sc = []; this.mx = 96; this.my = 120; this.face = 'open'; this.start(); }
  get title() { return FOOD[this.id].n; }
  start() {
    const [k, a, b] = REC[this.id].st[this.n]; this.k = k; this.a = a; this.b = b; this.t = 0; this.lim = { stir: 11, roll: 10, season: 9, knead: 9, boil: 14, deco: 14, bake: 13 }[k] || 16; this.v = 0; this.p = 0; this.hits = []; this.q = 0; this.anim = 0; this.ready = 1.5; this.done = 0; this.dn = false; this.msg = STEP[k][0];
    const h = STEP[k][1]; hud([this.title + ': шаг ' + (this.n + 1) + ' из ' + REC[this.id].st.length, STEP[k][0]]); setTimeout(() => game === this && say(h, 3), 50); sayAt = [120, 60]; this.face = 'open';
    if (k === 'free') { this.ready = 0; return Deco.start(this, a); }
    if (k === 'boil') { const ks = [...Object.keys(REC[this.id].ing), 'sugar'].slice(0, 4); this.it = ks.map((i, n) => ({ i, x: 24 + n * 48, y: 146, hx: 24 + n * 48 })); }
    if (k === 'deco') { this.spots = [[-20, -4], [18, -8], [0, 8], [-8, -16], [14, 12]].map(([x, y]) => ({ x: 88 + x, y: 118 + y })); this.put = []; }
    if (k === 'stack') { this.lay = []; this.v = 0; }
    if (k === 'chop') this.cuts = [-24, -12, 0, 12, 24].map(x => ({ x, ok: 0 }));
    if (k === 'crack') this.eggs = REC[this.id].ing.egg || 1;
  }
  end(score) {
    if (this.done) return; this.done = 1.7; score = clamp(score, 0, 1); this.sc.push(score); this.dn = false;
    const w = score > .82 ? ['Идеально!', 'star', 'win'] : score > .5 ? ['Вкусно выйдет!', 'happy', 'yum'] : ['Ну… с душой!', 'dizzy', 'yuck']; this.msg = w[0]; this.face = w[1]; if (this.k === 'bake' && this.dish) { this.dish.baked = 1; _dish.delete(this.dish); } Snd.play(w[2]); fx(score > .5 ? 'star' : 'smoke', 96, 116, score > .82 ? 14 : 6, { w: 40, h: 14, vx: 40, vy: -40, g: 60 });
  }
  update(dt) {
    if (this.fin) { this.ft += dt; if (Math.random() < dt * 8 && this.stars > 1) fx('spark', rnd(50, 142), rnd(70, 130), 1); return; }
    if (this.k === 'free') Deco.update(dt);
    if (this.done) { this.done -= dt; if (this.done <= 0) { this.n++; if (this.n >= REC[this.id].st.length) this.finish(); else this.start(); } return; }
    if (this.ready > 0) { this.ready -= dt; return; }
    this.t += dt; this.anim = Math.max(0, this.anim - dt * 5); const k = this.k;
    if (k === 'chop') { this.p += dt * 1.5; this.nx = Math.sin(this.p) * 34; }
    if (k === 'crack') { this.p += dt * 3; }
    if (k === 'fry') { this.p += dt * (1.9 + this.hits.length * .5); if (Math.random() < dt * 8) fx('dust', rnd(70, 120), 110, 1, { vy: -20, vx: 6, life: .7 }); }
    if (k === 'pour') { if (this.dn) { this.v += dt * .34; if (Math.random() < .3) Snd.tone(300 + this.v * 500, .05, 'sine', .05); if (this.v > 1.12) this.end(.3); } }
    if (k === 'knead') { this.v = Math.max(0, this.v - dt * .04); }
    if (k === 'bake') { this.v += dt * .12; if (this.v > 1.15) { this.end(.15); fx('smoke', 96, 100, 14, { w: 24 }); } }
    if (k === 'stack') { this.p += dt * (1.8 + this.lay.length * .25); }
    if (this.t > this.lim && k !== 'free') this.end(['stir', 'roll', 'season', 'knead'].includes(k) ? this.v * .8 : k === 'boil' ? this.it.filter(i => i.in).length / this.it.length * .7 : k === 'deco' ? this.put.length / 5 * .6 : this.hits.length ? this.hits.reduce((a, b) => a + b, 0) / 5 : .1);
  }
  down(x, y) {
    if (this.k === 'free' && !this.fin && !this.done) { this.mx = x; this.my = y; return Deco.down(x, y); }
    this.mx = x; this.my = y; this.dn = !this.fin && !this.done; if (!this.dn || this.ready > 0) return; const k = this.k;
    if (k === 'chop') { this.anim = 1; const c = this.cuts.filter(c => !c.ok).sort((a, b) => Math.abs(a.x - this.nx) - Math.abs(b.x - this.nx))[0]; Snd.play('place'); if (c) { const d = Math.abs(c.x - this.nx), s = d < 3 ? 1 : d < 6 ? .7 : .25; c.ok = 1; this.hits.push(s); this.kx = this.nx; fx('tiny', 96 + this.nx, 112, 5, { vy: -30, g: 120, vx: 40, life: .5 }); this.face = s === 1 ? 'star' : 'open'; if (this.hits.length === 5) this.end(this.hits.reduce((a, b) => a + b, 0) / 5); } }
    if (k === 'crack') { const d = Math.abs(Math.sin(this.p)); const s = d < .22 ? 1 : d < .5 ? .7 : .3; this.hits.push(s); this.anim = 1; Snd.play('knock'); fx('tiny', 96, 104, 6, { vy: -30, g: 120, vx: 40, life: .5 }); if (this.hits.length >= this.eggs * 2) this.end(this.hits.reduce((a, b) => a + b, 0) / this.hits.length); }
    if (k === 'fry') { const v = Math.sin(this.p), s = Math.abs(v) < .25 ? 1 : Math.abs(v) < .55 ? .6 : .15; this.hits.push(s); this.anim = 1; Snd.play(s > .5 ? 'hop' : 'no'); fx(s > .5 ? 'spark' : 'smoke', 96, 100, 6); if (this.hits.length === 3) this.end(this.hits.reduce((a, b) => a + b, 0) / 3); }
    if (k === 'knead') { if (Math.hypot(x - 96, y - 120) < 50) { this.anim = 1; this.v += .055; Snd.tone(180 + this.v * 200, .06, 'sine', .15); if (this.v >= 1) this.end(1.25 - this.t / this.lim * .7); } }
    if (k === 'bake') { const d = Math.abs(this.v - .8); this.end(d < .08 ? 1 : d < .18 ? .75 : d < .35 ? .45 : .2); }
    if (k === 'stack') { const o = Math.sin(this.p) * 44, s = Math.abs(o) < 5 ? 1 : Math.abs(o) < 12 ? .65 : .25; this.lay.push(o); this.hits.push(s); this.anim = 1; Snd.play('land'); if (this.lay.length === 5) this.end(this.hits.reduce((a, b) => a + b, 0) / 5); }
    if (k === 'boil') this.drag = this.it.filter(i => !i.in).find(i => Math.hypot(i.x - x, i.y - y) < 20);
    if (k === 'deco' && this.put.length < 5) { const s = this.spots.filter(s => !s.ok).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0]; const d = Math.hypot(s.x - x, s.y - y); if (d < 26) { s.ok = 1; this.put.push([x, y]); this.hits.push(d < 5 ? 1 : d < 10 ? .75 : .4); Snd.play('place'); fx('spark', x, y, 3); if (this.put.length === 5) this.end(this.hits.reduce((a, b) => a + b, 0) / 5); } }
    this.lx = x; this.ly = y; this.la = Math.atan2(y - 118, x - 96);
  }
  move(x, y) {
    this.mx = x; this.my = y; if (this.k === 'free' && !this.fin && !this.done) return Deco.move(x, y); if (this.fin || this.done || this.ready > 0) return; const k = this.k;
    if (k === 'stir' && this.dn) { const a = Math.atan2(y - 118, x - 96); let d = a - this.la; if (d > 3.1416) d -= 6.283; if (d < -3.1416) d += 6.283; this.la = a; this.p += d; this.v += Math.min(.6, Math.abs(d)) / 6.283 / 7; if (Math.random() < .12) Snd.play('rub'); if (this.v >= 1) this.end(1.3 - this.t / this.lim * .7); }
    if (k === 'roll' && this.dn) { const d = Math.abs(x - this.lx); this.v += d / 620; if (d > 4 && Math.random() < .2) Snd.play('rub'); if (this.v >= 1) this.end(1.3 - this.t / this.lim * .7); }
    if (k === 'season' && this.dn) { const d = Math.abs(y - this.ly); this.v += d / 520; if (d > 3) { fx('tiny', x + rnd(-6, 6), y + 14, 1, { vy: 60, g: 100, vx: 8, life: .7 }); if (Math.random() < .2) Snd.play('rub'); } if (this.v >= 1) this.end(1.25 - this.t / this.lim * .6); }
    if (this.drag) { this.drag.x = x; this.drag.y = y; }
    this.lx = x; this.ly = y;
  }
  up() {
    this.dn = false; if (this.k === 'free') return Deco.up(); if (this.fin || this.done) return;
    if (this.k === 'pour' && this.v > .1) { const d = Math.abs(this.v - .8); this.end(d < .04 ? 1 : d < .1 ? .8 : d < .2 ? .5 : .2); }
    if (this.drag) { const i = this.drag; this.drag = null; if (Math.abs(i.x - 96) < 40 && i.y > 60 && i.y < 122) { i.in = 1; Snd.play('splash'); fx('drop', 96, 92, 9, { vy: -60, g: 160, vx: 40 }); if (this.it.every(q => q.in)) this.end(1.3 - this.t / this.lim * .6); } else { i.x = i.hx; i.y = 146; Snd.play('no'); } }
  }
  key(k) { if (this.k === 'free') return; if (k === 'ok') { this.down(this.k === 'knead' || this.k === 'deco' ? 96 + ri(-20, 20) : this.mx, 118); this.up(); } }
  finish() {
    this.fin = true; this.ft = 0; if (this.dish) { S.dishes.unshift(this.dish); S.dishes.length = Math.min(12, S.dishes.length); } const m = this.sc.reduce((a, b) => a + b, 0) / this.sc.length, id = this.id; this.stars = m > .8 ? 3 : m > .52 ? 2 : 1;
    sayAt = null; hideSay(); hud(null); $('#exit').hidden = true; S.food[id] = (S.food[id] || 0) + 1 + (this.stars === 3 ? 1 : 0); const best = this.stars > (S.stars[id] || 0); if (best) S.stars[id] = this.stars; ev('cook'); grow(20); stat('happy', 6 + this.stars * 3); coins(this.stars * 12); if (best || this.stars === 3) giveSticker(); Snd.play(this.stars > 1 ? 'evo' : 'yuck'); save();
    setTimeout(() => { if (game !== this) return; modal(`<h2>${['', 'Съедобно!', 'Вкуснятина!', 'Шедевр!'][this.stars]}</h2><div class="big"><img src="${src(this.dish ? dishPic(this.dish) : foodSprite(id))}" style="height:${this.dish ? 150 : 96}px;max-width:100%;object-fit:contain" alt=""></div><p>${this.dish ? `«${esc(this.dish.n)}»` : esc(FOOD[id].n)}: ${'★'.repeat(this.stars)}${'☆'.repeat(3 - this.stars)}</p><p>${this.stars === 3 ? 'Хватило даже на две порции.' : this.stars === 2 ? 'Мама бы гордилась.' : 'Немного угля полезно. Наверное.'} В кладовке прибавилось. +${this.stars * 12} монет</p>`, [['Съесть сразу', () => { const d = this.dish; endGame(); if (d) eatPic = dishMini(d); feed(id); }], ['К рецептам', () => { endGame(); openSheet('book'); }, 'mint']]); }, 1700);
  }
  chef(c) { const m = { star: ['star', 'big', 'up'], happy: ['happy', 'open', 'up'], dizzy: ['dizzy', 'wavy', 'face'], open: ['open', 'cat', 'down'] }[this.face]; const s = petSprite(S.pet.sp, { e: m[0], m: m[1], a: m[2], s: Math.floor(T * 2) % 2 }, { ...S.pet.wear, hat: 'chef', neck: 'bib' }, S.pet.dye); c.save(); c.beginPath(); c.rect(0, 0, W, 82); c.clip(); c.drawImage(s, 30 - PCX, 96 - PBY); c.restore(); }
  draw(c) {
    c.drawImage(roomBg('berry', 'wood'), 0, 0); c.drawImage(furnSprite('window1'), 74, 20); c.fillStyle = '#8fd8ff'; c.fillRect(84, 27, 14, 12); c.fillRect(100, 27, 14, 12); c.fillRect(84, 41, 14, 12); c.fillRect(100, 41, 14, 12); c.drawImage(furnSprite('window1'), 74, 20); c.drawImage(furnSprite('shelf'), 138, 34);
    this.chef(c); c.fillStyle = INK; c.fillRect(0, 81, W, 1); c.fillStyle = '#f7d3a0'; c.fillRect(0, 82, W, 90); c.fillStyle = '#fff2d8'; c.fillRect(0, 82, W, 2); c.fillStyle = '#eec088'; for (let y = 98; y < H; y += 18) c.fillRect(0, y, W, 1);
    if (this.fin) return this.drawFin(c);
    const k = this.k, sq = 1 - this.anim * .18; if (k === 'free') { Deco.draw(c); drawParts(c); if (this.done) this.banner(c); return; }
    if (k === 'chop') {
      c.fillStyle = INK; c.fillRect(38, 92, 116, 58); c.fillStyle = '#d99a5c'; c.fillRect(39, 93, 114, 56); c.fillStyle = '#e8b47c'; c.fillRect(39, 93, 114, 4); const done = this.cuts.filter(q => q.ok).map(q => q.x), sp = ingSprite(this.a); let last = -31; const all = [...done.sort((a, b) => a - b), 31];
      all.forEach((x, i) => { const sw = (x - last) / 62 * sp.width, sx = (last + 31) / 62 * sp.width; c.drawImage(sp, sx, 0, sw, sp.height, Math.round(96 + last + (i - all.length / 2) * 2.4), 92, Math.round(x - last), 58); last = x; });
      c.fillStyle = '#ffffff'; this.cuts.filter(q => !q.ok).forEach(q => { for (let y = 96; y < 148; y += 6) c.fillRect(96 + q.x - 1, y, 2, 3); }); const kx = 96 + (this.nx || 0); c.drawImage(KNIFE, Math.round(kx - 9), Math.round(68 + this.anim * 38));
    } else if (k === 'crack') {
      dot(c, 96, 132, 40, '#8fd8ff'); c.fillStyle = '#d8f4ff'; pix(c, 96, 124, 36, 18); const n = Math.floor(this.hits.length / 2); c.fillStyle = '#fff6d8'; if (n) pix(c, 96, 128, 28, 12); for (let i = 0; i < n; i++) dot(c, 86 + i * 20, 126, 7, '#ffc52e', '#e89a1e'); const cr = this.hits.length % 2; if (n < this.eggs) big(c, eggSprite(3, cr ? 2 : 0), 96, 92 + this.anim * 8, 1.3, sq); this.meter(c, Math.sin(this.p), .22, '#ff7eb0');
    } else if (k === 'stir') {
      dot(c, 96, 122, 44, '#ff9ec7'); c.fillStyle = '#ffd0e4'; pix(c, 96, 119, 40, 34); c.fillStyle = this.a; pix(c, 96, 121, 36, 29); c.fillStyle = dk(this.a, .14); for (let i = 0; i < 40; i++) { const a = this.p + i * .3, r = i * .75; c.fillRect(Math.round(96 + Math.cos(a) * r), Math.round(121 + Math.sin(a) * r * .8), 3, 2); } if (this.v < .5) { c.fillStyle = '#ffffff'; [[1, 20], [3, 14], [5, 24]].forEach(([a, r]) => pix(c, 96 + Math.cos(this.p + a) * r, 121 + Math.sin(this.p + a) * r * .8, 4 * (1 - this.v * 2), 3 * (1 - this.v * 2))); }
      const a = this.dn ? this.la : this.p, sx = 96 + Math.cos(a) * 20, sy = 118 + Math.sin(a) * 15; c.save(); c.translate(sx, sy); c.rotate(.3); c.drawImage(SPOON, -6, -50); c.restore(); this.bar(c);
    } else if (k === 'fry') {
      c.fillStyle = INK; c.fillRect(134, 116, 58, 13); c.fillStyle = '#6a5a94'; c.fillRect(134, 118, 58, 9); dot(c, 96, 122, 42, '#4b4470'); c.fillStyle = '#6a6590'; pix(c, 96, 120, 37, 33); big(c, foodSprite(this.a), 96, 118 - Math.sin(this.anim * 3.14) * 34, 2.6, 1); this.meter(c, Math.sin(this.p), .25, '#7fe04e');
    } else if (k === 'pour') {
      c.fillStyle = INK; c.fillRect(64, 92, 64, 68); c.fillStyle = '#e4f8ff'; c.fillRect(66, 92, 60, 66); const h = Math.min(64, this.v * 58); c.fillStyle = this.a === '#ffffff' ? '#fff4dc' : this.a; c.fillRect(66, 158 - h, 60, h); c.fillStyle = '#ff4f86'; for (let x = 60; x < 134; x += 6) c.fillRect(x, 158 - 47, 4, 2); if (this.dn && !this.done) { c.fillStyle = this.a === '#ffffff' ? '#fff4dc' : this.a; c.fillRect(94, 84, 5, 74 - h); } c.save(); c.translate(104, 76); c.rotate(this.dn ? -1.9 : -.6); c.drawImage(ingSprite('milkb'), -14, -14, 34, 34); c.restore();
    } else if (k === 'knead') {
      c.fillStyle = '#fffaf0'; pix(c, 96, 134, 62, 22); const r = 34 + this.anim * 7; dot(c, 96, 122, 1, this.a, null); c.fillStyle = INK; pix(c, 96, 124, r + 1.5, 31 - this.anim * 10); c.fillStyle = this.a; pix(c, 96, 124, r, 29.5 - this.anim * 10); c.fillStyle = lt(this.a, .7); pix(c, 84, 112 + this.anim * 5, 9, 5); c.fillStyle = INK; if (this.anim > .2) { [84, 104].forEach(x => { c.fillRect(x, 122, 5, 1); }); c.fillRect(92, 129, 8, 2); } else { [84, 104].forEach(x => c.fillRect(x, 118, 4, 5)); c.fillRect(93, 127, 6, 1); } c.fillStyle = '#ffb0cb'; c.fillRect(77, 125, 5, 3); c.fillRect(110, 125, 5, 3); this.bar(c);
    } else if (k === 'roll') {
      c.fillStyle = '#fffaf0'; pix(c, 96, 124, 78, 34); const w = 24 + this.v * 42, h = 26 + this.v * 4; c.fillStyle = INK; pix(c, 96, 124, w + 1.6, h + 1.6); c.fillStyle = this.a; pix(c, 96, 124, w, h); c.fillStyle = lt(this.a, .6); pix(c, 90, 116, w * .5, h * .3); c.save(); c.translate(clamp(this.mx, 40, 152), 124); c.rotate(1.57); c.drawImage(PIN, -47, -9); c.restore(); this.bar(c);
    } else if (k === 'boil') {
      c.fillStyle = Math.floor(T * 8) % 2 ? '#ff9a3d' : '#ffc94d'; for (let i = 0; i < 7; i++) c.fillRect(66 + i * 9, 122 + (i + Math.floor(T * 8)) % 2 * 2, 5, 6); c.fillStyle = INK; c.fillRect(54, 86, 84, 37); c.fillRect(46, 94, 100, 8); c.fillStyle = '#ff8fa8'; c.fillRect(56, 88, 80, 33); c.fillRect(48, 96, 8, 4); c.fillRect(136, 96, 8, 4); c.fillStyle = '#ffc0cc'; c.fillRect(58, 92, 4, 24); c.fillStyle = INK; pix(c, 96, 87, 42, 9); const wc = this.id === 'borsch' ? '#d9264a' : '#8fd8ff'; c.fillStyle = wc; pix(c, 96, 87, 39, 7); if (Math.random() < .3) fx('bubs', rnd(70, 122), 84, 1, { vy: -12, life: .7 }); this.it.filter(i => i.in).forEach((i, n) => c.drawImage(ingSprite(i.i), 62 + n * 18, 72 + Math.round(Math.sin(T * 4 + n) * 2), 19, 14)); this.it.filter(i => !i.in).forEach(i => { if (!this.drag || this.drag !== i) shadow(c, i.x, i.y + 14, 14); big(c, ingSprite(i.i), i.x, i.y + (i === this.drag ? -4 : Math.sin(T * 3 + i.hx) * 1.5), 1.6); });
    } else if (k === 'season') {
      dot(c, 96, 132, 38, '#ffffff', INK); c.fillStyle = '#d8ecff'; pix(c, 96, 134, 32, 26); big(c, foodSprite(this.a), 96, 128, 2.4); c.fillStyle = '#ffffff'; for (let i = 0; i < this.v * 40; i++) c.fillRect(76 + (i * 29) % 40, 112 + (i * 17) % 30, 2, 1); c.save(); c.translate(clamp(this.mx, 50, 142), clamp(this.my - 8, 70, 116)); c.rotate(.2 + Math.sin(T * 6) * .05); c.drawImage(SALT, -10, -14, 24, 36); c.restore(); this.bar(c);
    } else if (k === 'deco') {
      dot(c, 88, 126, 46, '#ffffff', INK); big(c, foodSprite(this.a), 88, 120, 4); this.spots.forEach(s => { if (s.ok) return; c.fillStyle = Math.floor(T * 4) % 2 ? '#ff4f86' : '#ffffff'; for (let i = 0; i < 8; i++) c.fillRect(Math.round(s.x + Math.cos(i * .785) * 6), Math.round(s.y + Math.sin(i * .785) * 6), 2, 2); }); const d = ingSprite(this.b); this.put.forEach(([x, y]) => c.drawImage(d, Math.round(x - 7), Math.round(y - 7), 14, 14)); c.fillStyle = INK; c.fillRect(152, 104, 34, 44); c.fillStyle = '#ffe3ef'; c.fillRect(154, 106, 30, 40); for (let i = 0; i < 5 - this.put.length; i++) c.drawImage(d, 157 + i % 2 * 12, 108 + Math.floor(i / 2) * 12, 13, 13); if (this.put.length < 5) c.drawImage(d, Math.round(this.mx - 8), Math.round(this.my - 9), 16, 16);
    } else if (k === 'bake') {
      c.fillStyle = INK; c.fillRect(42, 88, 108, 76); c.fillStyle = '#fff8ec'; c.fillRect(44, 90, 104, 72); [56, 72, 120, 136].forEach(x => dot(c, x, 97, 3, '#ff7eb0')); c.fillStyle = INK; c.fillRect(54, 106, 84, 50); c.fillStyle = mix('#5a2a40', '#ff9a3d', .5 + Math.sin(T * 5) * .12); c.fillRect(56, 108, 80, 46); const f = foodSprite(this.a), p = this.v; if (this.dish) { const s = dishPic(this.dish); c.drawImage(s, 58, 109, 76, 44); if (p > .7) { c.globalAlpha = Math.min(.5, (p - .7) * 1.6); c.drawImage(solid(s, '#8a3a10'), 58, 109, 76, 44); c.globalAlpha = 1; } } else big(c, p < .35 ? solid(f, '#fff0d0') : f, 96, 134, 1.4 + Math.min(p, .9) * .8); if (p > .95) { c.globalAlpha = Math.min(.8, (p - .95) * 4); big(c, solid(f, '#3a2030'), 96, 134, 2.1); c.globalAlpha = 1; } c.fillStyle = INK; c.fillRect(160, 92, 18, 66); const col = p < .72 ? '#8fd8ff' : p < .88 ? '#7fe04e' : '#f2414e', h = Math.min(62, p / 1.1 * 62); c.fillStyle = '#fff'; c.fillRect(162, 94, 14, 62); c.fillStyle = col; c.fillRect(162, 156 - h, 14, h); c.fillStyle = INK; c.fillRect(158, 156 - 45, 22, 1); c.fillRect(158, 156 - 50, 22, 1);
    } else if (k === 'stack') {
      dot(c, 96, 156, 1, '#fff', null); c.fillStyle = INK; pix(c, 96, 158, 50, 8); c.fillStyle = '#ffffff'; pix(c, 96, 157, 48, 6); const L = [['#8a4b2a', 56, 8], ['#ffd23f', 60, 5], ['#f2483c', 48, 6], ['#8ee04e', 62, 6], ['#f0b05c', 58, 14]]; const b = (x, y, i, w) => { const [cc, ww, h] = L[i]; c.fillStyle = INK; c.fillRect(Math.round(x - ww / 2) - 1, y - h - 1, ww + 2, h + 2); c.fillStyle = cc; c.fillRect(Math.round(x - ww / 2), y - h, ww, h); c.fillStyle = lt(cc, .4); c.fillRect(Math.round(x - ww / 2), y - h, ww, 2); if (i === 4) { c.fillStyle = '#fff6d8'; [-16, -4, 8, 18].forEach(q => c.fillRect(Math.round(x + q), y - h + 4, 3, 2)); } }; c.fillStyle = INK; c.fillRect(65, 143, 62, 13); c.fillStyle = '#e8a04e'; c.fillRect(66, 144, 60, 11); let y = 143; this.lay.forEach((o, i) => { b(96 + o * .5, y, i); y -= L[i][2] + 1; }); if (this.lay.length < 5) b(96 + Math.sin(this.p) * 44, y - 18, this.lay.length); c.fillStyle = '#ff4f86'; for (let q = 88; q < 156; q += 8) { c.fillRect(58, q, 1, 4); c.fillRect(134, q, 1, 4); }
    }
    drawParts(c); if (this.ready > 0 || this.done) this.banner(c);
  }
  meter(c, v, g, col) { const x = 46, y = 152; c.fillStyle = INK; c.fillRect(x - 2, y - 2, 104, 14); c.fillStyle = '#ffffff'; c.fillRect(x, y, 100, 10); c.fillStyle = '#ffe98a'; c.fillRect(x + 50 - g * 110, y, g * 220, 10); c.fillStyle = col; c.fillRect(x + 50 - g * 50, y, g * 100, 10); c.fillStyle = INK; c.fillRect(Math.round(x + 49 + v * 48), y - 6, 3, 18); }
  bar(c) { const x = 46, y = 157; c.fillStyle = INK; c.fillRect(x - 2, y - 2, 104, 9); c.fillStyle = '#ffffff'; c.fillRect(x, y, 100, 5); c.fillStyle = '#ff7eb0'; c.fillRect(x, y, Math.min(100, this.v * 100), 5); }
  banner(c) { const s = foodSprite(this.id); if (this.done) { c.drawImage(FX.star, 20, 90); } c.drawImage(s, 164, 60); const el = $('#ban'); if (el.textContent !== this.msg) el.textContent = this.msg; el.hidden = false; banT = .15; }
  drawFin(c) { const f = Math.min(1, this.ft * 2); c.fillStyle = '#ffe98a'; for (let i = 0; i < 12; i++) { const t = T * .7 + i * .5236; c.beginPath(); c.moveTo(96, 122); c.lineTo(96 + Math.cos(t) * 140, 122 + Math.sin(t) * 140); c.lineTo(96 + Math.cos(t + .24) * 140, 122 + Math.sin(t + .24) * 140); c.fill(); } this.face = this.stars > 1 ? 'star' : 'dizzy'; this.chef(c); dot(c, 96, 128, 40 * f, '#ffffff', INK); if (f === 1) { if (this.dish) { const s = dishPic(this.dish), z = Math.min(76 / s.width, 66 / s.height); c.drawImage(s, Math.round(96 - s.width * z / 2), Math.round(124 - s.height * z / 2 - Math.abs(Math.sin(T * 4)) * 5), Math.round(s.width * z), Math.round(s.height * z)); } else big(c, foodSprite(this.id), 96, 122 - Math.abs(Math.sin(T * 4)) * 5, 2.7); for (let i = 0; i < this.stars; i++) if (this.ft > .7 + i * .25) c.drawImage(FX.star, 74 + i * 18, 76, 14, 14); } drawParts(c); }
}
let banT = 0;
/* уменьшенная копия своего блюда, чтобы питомец ел именно её */
let eatPic = null;
function dishMini(d) { const s = dishPic(d), z = Math.min(34 / s.width, 30 / s.height), o = newCanvas(Math.round(s.width * z), Math.round(s.height * z)), x = o.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, o.width, o.height); return o; }
