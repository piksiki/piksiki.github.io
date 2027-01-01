'use strict';
/* ---------- наклейки ---------- */
const STK = {};
const stk = (id, n, pg, fn, r = 1) => { STK[id] = { n, pg, fn, r }; };
Object.keys(SPEC).forEach((k, i) => stk('p_' + k, SPEC[k].n, 'Пиксики', () => trim(petSprite(k, [{ e: 'happy', m: 'open', a: 'up' }, { e: 'wink', m: 'tongue', a: 'wave' }, { e: 'heart', m: 'cat', a: 'hold' }, { e: 'star', m: 'big', a: 'out' }][i % 4], {})), TREE.secret.includes(k) ? 3 : SPEC[k].st === 4 ? 2 : 1));
['pelmeni', 'borsch', 'omelet', 'donut', 'cake', 'cotton', 'bubbletea', 'giant', 'mystery', 'onigiri', 'marsh', 'marmelad', 'lolli', 'macaron', 'croissant', 'ginger', 'smore', 'eskimo', 'sandwich', 'cocoa', 'starcandy'].forEach(k => stk('f_' + k, FOOD[k].n, 'Вкусности', () => foodSprite(k), k === 'mystery' ? 3 : 1));
['cactus', 'teddy', 'duck', 'gnome', 'tv', 'lampS', 'xmas', 'tent', 'aquarium', 'toilet'].forEach(k => stk('h_' + k, FURN[k].n, 'Дом', () => furnSprite(k), k === 'toilet' || k === 'gnome' ? 3 : 1));
[['ufo', 'Похищение', 'zhuzha', { e: 'wow', m: 'big', a: 'up' }, {}, 3], ['king', 'Король дивана', 'medunya', { e: 'smug', m: 'cat', l: 3 }, { hat: 'crown', back: 'cape' }, 2], ['spy', 'Агент 00Пиксель', 'kotosha', { e: 'open', m: 'flat' }, { eyes: 'sun', neck: 'bowtie', hat: 'tophat' }, 2], ['santa', 'Новогодний', 'zefirka', { e: 'happy', m: 'open', a: 'up' }, { hat: 'santa', neck: 'scarf' }, 2], ['clown', 'Главный клоун', 'kvakich', { e: 'wink', m: 'big', a: 'out' }, { make: ['clown'], hat: 'party' }, 1], ['baron', 'Барон Усач', 'prizrak', { e: 'smug' }, { make: ['stache'], eyes: 'monocle', hat: 'tophat' }, 3], ['love', 'Любовь-морковь', 'myakish', { e: 'heart', m: 'open', a: 'hold' }, { hat: 'bow' }, 1], ['cry', 'Кто съел пончик', 'luzhik', { e: 'sad', m: 'sad' }, {}, 1], ['cook', 'Шеф', 'gribusha', { e: 'happy', m: 'cat', a: 'wave' }, { neck: 'bib' }, 1], ['hero', 'Герой квеста', 'drakosha', { e: 'star', m: 'big', a: 'up' }, { back: 'cape' }, 2]].forEach(([id, n, sp, p, w, r]) => stk('s_' + id, n, 'Сценки', () => trim(petSprite(sp, p, w)), r));
const _stk = {};
function stickerSprite(id) {
  if (_stk[id]) return _stk[id];
  const s = STK[id].fn(), o = newCanvas(s.width + 8, s.height + 8), x = o.getContext('2d');
  const put = (c, r) => { const k = solid(s, c); for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (a * a + b * b <= r * r + 1) x.drawImage(k, 4 + a, 4 + b); };
  put('#c9bfe8', 3); put('#ffffff', 2); x.drawImage(s, 4, 4); return _stk[id] = o;
}
function rollSticker() {
  const ids = Object.keys(STK), w = ids.map(i => (STK[i].r === 3 ? 1 : STK[i].r === 2 ? 3 : 6) * (S.stk[i] ? .5 : 1.4)); let r = Math.random() * w.reduce((a, b) => a + b, 0);
  return ids[w.findIndex(v => (r -= v) <= 0)] || ids[0];
}
function giveSticker(id, quiet) {
  id = id || rollSticker(); const nw = !S.stk[id]; S.stk[id] = (S.stk[id] || 0) + 1;
  if (nw) ev('stick');
  if (!quiet) toast(nw ? `Новая наклейка: «${STK[id].n}»` : `Наклейка «${STK[id].n}» ещё раз`, src(stickerSprite(id)));
  return [id, nw];
}

/* ---------- магазины ---------- */
const ROLL = c => make(12, 32, g => { g.p(q => q.rr(1, 2, 10, 29, c, 2)); g.p(q => q.e(6, 3, 5, 2.6, '#fff8ec')); g.r(5, 2, 2, 2, INK); });
const TRUCK = [0, 1].map(f => make(104, 64, g => {
  g.p(q => q.rr(0, 0, 70, 50, '#fff8ec', 2)); g.r(3, 4, 64, 34, '#ff9ec7'); g.r(3, 38, 64, 3, '#ffd23f'); g.a(26, 12, ['..RRR...RRR..', '.RRRRR.RRRRR.', 'RRRRRRRRRRRRR', 'RRRRRRRRRRRRR', '.RRRRRRRRRRR.', '..RRRRRRRRR..', '...RRRRRRR...', '.....RRR.....', '......R......'], { R: '#ffffff' });
  g.p(q => { q.poly([[72, 14], [90, 14], [101, 32], [103, 34], [103, 50], [72, 50]], '#ff5c93'); }); g.p(q => q.poly([[78, 18], [89, 18], [96, 31], [78, 31]], '#c4f0ff')); g.r(100, 40, 3, 4, '#ffe05c'); g.r(2, 50, 101, 3, INK);
  [20, 84].forEach(x => { g.p(q => q.e(x, 53, 9, 9, '#4b4470')); g.e(x, 53, 4, 4, '#d8d4f0'); f ? g.r(x - 3, 52, 6, 1, INK) : g.r(x, 50, 1, 6, INK); });
}));
const TRUCKBACK = make(70, 50, g => { g.p(q => q.rr(0, 0, 70, 50, '#fff8ec', 2)); g.r(4, 5, 62, 42, '#5a4a80'); g.r(4, 41, 62, 6, '#7a6aa0'); });
const PLATF = make(140, 16, g => { g.p(q => q.rr(0, 0, 140, 8, '#ffd23f', 2)); for (let i = 0; i < 12; i++) g.poly([[4 + i * 12, 1], [9 + i * 12, 1], [5 + i * 12, 7], [i * 12, 7]], '#4b4470'); g.p(q => q.r(16, 8, 8, 6, '#8a8aa8')); g.p(q => q.r(116, 8, 8, 6, '#8a8aa8')); [12, 26, 112, 126].forEach(x => g.p(q => q.e(x + 1, 13, 2.6, 2.6, '#4b4470'))); });
const _mbg = {};
function shopInterior(k) {
  if (k !== 'furn') return shopBg(k); const key = k + tod(); if (_mbg[key]) return _mbg[key];
  const s = SHOPS[k], o = newCanvas(W, H), x = o.getContext('2d'), q = new G(W, H); x.drawImage(roomBg('mintdot', 'wood'), 0, 0); wallWindow(x, 80, 40);
  for (let i = 0; i < 24; i++) { const c = s.aw[i % 2]; q.r(i * 8, 0, 8, 7, c); q.e(i * 8 + 4, 7, 4, 3.4, dk(c, .06)); }
  q.p(z => z.r(4, 48, 42, 3, WL)); q.p(z => z.r(4, 72, 42, 3, WL)); [8, 40].forEach(a => { q.r(a, 51, 2, 4, WD); q.r(a, 75, 2, 4, WD); }); rugEl(q, 62, 146, 58, 14, ['#ff9e7a', '#fff4e2', '#ffcf8a']);
  q.p(z => z.r(74, 82, 46, 32, '#6fb8e8')); for (let i = 0; i < 6; i++) q.r(77 + i * 7, 88, 4, 23, '#94d0f4'); q.p(z => z.r(71, 78, 52, 6, '#fff8ec'));
  q.p(z => z.r(132, 26, 60, 88, '#8a8aa8')); for (let y = 30; y < 112; y += 7) q.r(134, y, 58, 1, '#6a6590'); q.r(150, 100, 26, 4, '#ffd23f');
  x.drawImage(q.cv(), 0, 0); let a = 8; ['cactus', 'duck'].forEach(i => { const sp = furnSprite(i); x.drawImage(sp, a, 49 - sp.height); a += 20; }); a = 8; ['flowers', 'gnome'].forEach(i => { const sp = furnSprite(i); x.drawImage(sp, a, 73 - sp.height); a += 20; }); const pl = furnSprite('plant1'); x.drawImage(pl, 2, 122 - pl.height); x.drawImage(KITTY, 94, 66); x.drawImage(signCv('furn'), 14, 4);
  return _mbg[key] = o;
}
const Shop = {
  k: null, cart: [], fly: [], lock: false, bump: 0, door: 0,
  enter(k) { this.k = k; this.lock = false; if (k === 'market') return Market.enter(); this.cart = []; this.fly = []; this.lock = false; this.door = 0; this.truck = null; this.curt = 0; P.x = k === 'furn' ? 20 : 96; P.y = k === 'boutique' || k === 'salon' ? 156 : 158; if (k === 'arcade') P.x = 30; if (['zoo', 'flora', 'yard'].includes(k)) P.x = 44; sayAt = this.keeper(true); P.k = 0; },
  leave() { if (this.k === 'market') Market.leave(); this.k = null; this.cart = []; this.fly = []; },
  keeper(top) { return top ? [96, 54] : [96, this.k === 'furn' ? 96 : 112]; },
  sprite(e) { if (e.t === 'furn') return furnSprite(e.id); return _roll[e.t + e.id] || (_roll[e.t + e.id] = ROLL(e.t === 'floor' ? '#d99a5c' : pick(['#ff9ec7', '#8fd8ff', '#cdb4f4', '#a8ecd0']))); },
  sum() { return this.cart.reduce((a, e) => a + e.pr, 0); },
  /* положить товар: еда летит в корзину, мебель падает на платформу */
  add(id, t, pr) {
    if (this.lock) return;
    if (this.cart.length >= 8) { say('Платформа треснет! Сначала оформим это', 2.4); return Snd.play('no'); }
    if (this.sum() + pr > S.coins) { say('На это монет не хватит, пушистик', 2.4); return Snd.play('no'); }
    const e = { id, t, pr, land: 0 }; this.cart.push(e); const n = this.cart.length - 1;
    { Object.assign(e, { x: 46 + (n % 4) * 30 + (n > 3 ? 13 : 0), y: -20, vy: 0, by: 146 + (n > 3 ? 5 : 0) }); if (P.x > 30) P.x = 20; Snd.play('fall'); }
    renderSheet();
  },
  drop(e) { if (this.lock) return; this.cart = this.cart.filter(x => x !== e); fx('dust', e.x, (e.y || 130) - 8, 6, { vx: 26, vy: -14, life: .5 }); Snd.play('close'); renderSheet(); },
  update(dt) {
    if (this.k === 'market') return Market.update(dt);
    this.bump = Math.max(0, this.bump - dt * 4);
    for (const e of this.cart) {
      if (this.k === 'furn' && !e.land) { e.vy += 620 * dt; e.y += e.vy * dt; if (e.y >= e.by) { e.y = e.by; if (e.vy > 120) { e.vy *= -.28; shake = .12; Snd.play('bonk'); fx('dust', e.x, e.by, 7, { vx: 50, vy: -8, life: .5, w: 14 }); this.bump = 1; this.cheer(); } else { e.land = 1; e.vy = 0; } } }
    }
  },
  cheer() { if (!P.lock && !this.lock && tweens.filter(t => t.my === tok).length < 1) run(async a => { a.o({ e: pick(['star', 'heart', 'happy']), m: 'big', a: 'up' }); await a.hop(1, 7); if (Math.random() < .35) { const o = sayAt; sayAt = null; a.say(pick(['Беру!', 'И это!', 'Моё!', 'Дайте два!']), 1); await a.w(.9); sayAt = o; } }).then(() => { if (scene === 'shop') P.busy = true; }); },
  tap(x, y) {
    if (this.k === 'market') return Market.down(x, y);
    if (this.lock) return;
    if (this.k === 'furn') { const e = this.cart.slice().reverse().find(e => { const s = this.sprite(e); return Math.abs(x - e.x) < s.width / 2 && y < e.y && y > e.y - s.height; }); if (e) return this.drop(e); }
    const [kx, ky] = this.keeper(); if (Math.abs(x - kx) < 20 && y < ky - 8 && y > ky - 60) { say(pick(SHOPS[this.k].hi), 3); Snd.play('pet'); return; }
    if (Math.abs(x - P.x) < 20 && y > P.y - 48) { Snd.play('pet'); this.cheer(); }
  },
  async pay() {
    if (this.lock || !this.cart.length) return;
    this.lock = true; const list = this.cart.slice(), total = this.sum(); renderSheet(); stopActs(); P.busy = true;
    await this.payFurn(list, total);
    list.forEach(e => { if (e.t === 'furn') { S.furn[e.id] = (S.furn[e.id] || 0) + 1; ev('furn'); figGot(e.id); } else { S.own[e.t].push(e.id); ev('furn'); } });
    if (list.length > 2 && Math.random() < .5) giveSticker();
    this.cart = []; this.lock = false; save(); refresh(); if (scene === 'shop') renderSheet();
  },
  async payFurn(list, total) {
    coins(-total); Snd.play('buy'); say('Грузовик, сюда! Бип-бип-бип!', 2);
    await tween(.8, f => { this.door = f; if (Math.floor(f * 8) % 2) Snd.tone(300, .03, 'square', .05); });
    this.truck = { x: 300, load: 0, f: 0 }; for (let i = 0; i < 3; i++) Snd.tone(880, .2, 'square', .1, i * .4);
    await tween(1.4, f => { this.truck.x = 300 - 156 * EASE(f); this.truck.f = Math.floor(T * 10) % 2; }); shake = .1; Snd.play('land');
    P.o = { e: 'star', m: 'open', a: 'wave', k: 1 };
    for (const e of list.slice().sort((a, b) => b.x - a.x)) { const x0 = e.x, y0 = e.y; Snd.play('hop'); await tween(.42, f => { e.x = x0 + (172 - x0) * f; e.y = y0 + (138 - y0) * f - Math.sin(f * 3.14) * 56; e.r = f * 6.28; e.k = 1 - f * .55; }); e.gone = 1; this.truck.load++; this.truck.b = 1; Snd.play('bonk'); fx('dust', 172, 134, 4, { vx: 30, vy: -10, life: .4 }); await tween(.12); }
    this.truck.shut = 1; Snd.play('close'); say('Поехало домой! Не потеряйте болтики', 2.4); await tween(.7);
    Snd.tone(330, .3, 'sawtooth', .16); Snd.tone(392, .3, 'sawtooth', .16);
    await tween(1.6, f => { this.truck.x = 144 + 190 * f * f; this.truck.f = Math.floor(T * 14) % 2; if (Math.random() < .5) fx('smoke', this.truck.x - 4, 156, 1, { vx: -16, vy: -12, life: .7 }); });
    this.truck = null; toast(`Доставлено на склад дома: ${list.length} шт.`, uiIcon('home')); await tween(.6, f => { this.door = 1 - f; }); P.o = {};
  },
  curtain(fn) { this.curt = .01; Snd.play('rub'); tween(.24, f => { this.curt = f; }).then(() => { fn(); return tween(.3, f => { this.curt = 1 - f; }); }).then(() => { this.curt = 0; Snd.play('magic'); fx('spark', P.x, P.y - 24, 10, { w: 24 }); if (!P.lock) run(async a => { a.o({ e: 'star', m: 'big', a: 'out' }); await a.spin(.5); a.o({ e: 'wink', m: 'tongue', a: 'wave' }); await a.w(.7); }).then(() => { if (scene === 'shop') P.busy = true; }); }); },
  draw(c) {
    if (this.k === 'market') return Market.draw(c);
    const s = SHOPS[this.k]; if (!s) return; c.drawImage(shopInterior(this.k), 0, 0);
    const talk = sayT > 0 && sayAt, [kx, ky] = this.keeper(), kp = petSprite(s.who, { s: Math.floor(T * 1.6) % 2, m: talk && Math.floor(T * 8) % 2 ? 'open' : undefined, a: talk ? 'wave' : undefined, e: (T % 3.1) < .12 ? 'blink' : undefined }, s.wear);
    c.save(); c.beginPath(); c.rect(0, 0, W, this.k === 'furn' ? 77 : 94); c.clip(); c.drawImage(kp, kx - PCX, ky - PBY); c.restore();
    if (this.k === 'furn') {
      if (this.door > 0) { const h = Math.round(86 * this.door); c.save(); c.beginPath(); c.rect(133, 113 - 86, 59, 86); c.clip(); c.drawImage(skySprite(tod(), isWinter()), 100, 26, 92, 87, 133, 27, 92, 87); const g = shopInterior('furn'); c.drawImage(g, 133, 27, 59, 87 - h, 133, 27, 59, 87 - h); c.restore(); }
      const by = Math.round(148 + this.bump * 2); c.drawImage(PLATF, 22, by);
      const t = this.truck; if (t) { const j = Math.round(Math.sin(T * 40) * .7); if (!t.shut) { c.drawImage(TRUCKBACK, Math.round(t.x), 98 + j); } }
      this.cart.filter(e => !e.gone).sort((a, b) => a.y - b.y || a.x - b.x).forEach(e => { const sp = this.sprite(e); c.save(); c.translate(Math.round(e.x), Math.round(Math.min(e.y, e.by || 200) + this.bump * 2)); if (e.r) { c.translate(0, -sp.height / 2); c.rotate(e.r); c.scale(e.k, e.k); c.translate(0, sp.height / 2); } c.drawImage(sp, -Math.round(sp.width / 2), -sp.height + 2); c.restore(); });
      if (t) { const j = Math.round(Math.sin(T * 40) * .7); if (t.shut) c.drawImage(TRUCK[t.f], Math.round(t.x), 98 + j); else { const q = TRUCK[t.f]; c.drawImage(q, 71, 0, 35, 66, Math.round(t.x) + 71, 98 + j, 35, 66); c.drawImage(q, 0, 46, 72, 20, Math.round(t.x), 144 + j, 72, 20); } }
      drawPetAt(c);
    } else {
      if (this.k !== 'arcade') { c.fillStyle = '#fff8ec'; c.globalAlpha = .5; c.beginPath(); c.ellipse(P.x, P.y, 30, 7, 0, 0, 7); c.fill(); c.globalAlpha = 1; }
      if (['zoo', 'flora', 'yard'].includes(this.k)) shopPreview(c, this.k); drawPetAt(c);
      if (this.curt > 0) { const w = Math.round(34 * this.curt); [[-1, P.x - 34], [1, P.x + 34 - w]].forEach(([d, x]) => { c.fillStyle = '#d42868'; c.fillRect(Math.round(x), 96, w, 66); c.fillStyle = '#ff7eb0'; for (let i = 0; i < w; i += 6) c.fillRect(Math.round(x) + i, 96, 3, 66); }); c.fillStyle = '#ffd23f'; c.fillRect(P.x - 36, 93, 72, 4); }
    }
    [30, 96, 162].forEach(x => lampGlow(c, x, 34, 34, .06)); lights(c, 9, 0, W, 5); if (Math.random() < .006) fx('z', this.k === 'furn' ? 98 : 107, this.k === 'furn' ? 62 : 78, 1, { vy: -10, vx: 3, life: 1.6 });
    props.forEach(p => p.draw(c)); drawParts(c);
  }
};
const _roll = {};
