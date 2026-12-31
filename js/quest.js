'use strict';
/* ---------- пикси-квест: приключение с друзьями против взбесившихся вещей ---------- */
const CLS = {
  knight: { n: 'Рыцарь', sk: 'Подушкой по всем', d: 'Крепкий, бьёт сразу всех', hp: 46, atk: 9, wear: { back: 'cape' }, ic: 'star' },
  mage: { n: 'Маг конфетти', sk: 'Конфетти-шторм', d: 'Хрупкий, но колдует больно', hp: 34, atk: 8, wear: { hat: 'party' }, ic: 'spark' },
  cook: { n: 'Повар', sk: 'Борщ для всех', d: 'Лечит всю команду', hp: 40, atk: 7, wear: { hat: 'chef' }, ic: 'heart' },
  dj: { n: 'Диджей', sk: 'Бум-бокс', d: 'Враги танцуют и пропускают ход', hp: 38, atk: 8, wear: { eyes: 'cool3d' }, ic: 'note' }
};
const E = (s, n, hp, atk, say) => ({ s, n, hp, atk, say });
const WORLDS = [
  { n: 'Кухонные холмы', bg: 'meadow', d: 'Еда устала, что её едят', en: [E('f:burger', 'Бургер-хулиган', 20, 6, 'Я тебя сам съем!'), E('f:melon', 'Арбузный громила', 24, 7, 'Косточкой в глаз!'), E('f:chili', 'Перчик-зазнайка', 17, 8, 'Тебе слабо!'), E('f:onigiri', 'Рисовый ниндзя', 18, 7, 'Кия!')], boss: E('h:fridge', 'Холодильник Всея Кухни', 74, 11, 'НИКТО НЕ УЙДЁТ НЕЗАМОРОЖЕННЫМ!') },
  { n: 'Пляж потерянных носков', bg: 'beach', d: 'Тут всплывают все ваши носки', en: [E('h:duck', 'Утка-пиратка', 26, 9, 'Кря-ардаж!'), E('h:ball', 'Мяч-прилипала', 28, 9, 'Поиграй со мной ВСЕГДА'), E('h:cactus', 'Колючий турист', 30, 10, 'Обнимашки?'), E('f:icecream', 'Тающий призрак', 24, 11, 'Мне жаркоооо')], boss: E('h:washer', 'Пожиратель Носков', 104, 14, 'ОТДАЙ ЛЕВЫЙ! ТОЛЬКО ЛЕВЫЙ!') },
  { n: 'Лунная свалка', bg: 'space', d: 'Сюда улетает забытая техника', en: [E('h:lampS', 'Лампа-лунатик', 34, 12, 'Выключите меняяя'), E('h:letters', 'Злые кубики', 38, 12, 'А! Р! Ы!'), E('h:gnome', 'Гном Аркадий-2', 36, 13, 'Ты моргнул первым'), E('f:mystery', 'Нечто', 40, 13, 'буль')], boss: E('h:tv', 'Телевизор Ужаса', 140, 17, 'СЕЙЧАС БУДЕТ РЕКЛАМА! НАВСЕГДА!') }
];
const enemySprite = s => { const [a, b] = s.split(':'); return a === 'f' ? foodSprite(b) : furnSprite(b); };
const DIG = ['XXXX.XX.XX.XXXX', '.X.XX..X..X.XXX', 'XXX..XXXXX..XXX', 'XXX..XXXX..XXXX', 'X.XX.XXXX..X..X', 'XXXX..XXX..XXXX', 'XXXX..XXXX.XXXX', 'XXX..X..X.X..X.', 'XXXX.XXXXX.XXXX', 'XXXX.XXXX..XXXX'];
function num(c, n, x, y, col) { const s = String(n); [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]].forEach(([dx, dy], i) => { c.fillStyle = i < 4 ? INK : col; [...s].forEach((ch, j) => { const g = DIG[ch]; if (g) for (let k = 0; k < 15; k++) if (g[k] === 'X') c.fillRect(Math.round(x + (j - s.length / 2) * 8 + (k % 3) * 2 + dx), Math.round(y + Math.floor(k / 3) * 2 + dy), 2, 2); }); }); }

const Quest = {
  menu() { if (S.pet.st < 2) return toast('В поход берут с детского возраста. Подрастите немного'); if (S.pet.sleep) return toast('Герой спит'); Snd.play('magic'); openSheet('quest'); },
  start(w, cls) { if (S.pet.energy < 12) return toast('Герою нужно выспаться перед походом'); stopActs(); gameFrom = scene === 'town' ? 'town' : 'home'; closeSheet(true); scene = 'game'; Snd.setSong('game'); game = new QuestGame(w, cls); syncUI(); game.play().catch(e => { if (e !== 'gone') console.error(e); }); }
};
class QuestGame {
  constructor(w, cls) {
    this.w = w; this.W = WORLDS[w]; this.sx = 0; this.walk = false; this.en = []; this.nums = []; this.loot = 0; this.ring = null; this.warn = null; this.lines = [];
    const C = CLS[cls], mk = (n, sp, k, wear, dye, i) => ({ n, sp, cls: k, wear, dye, hp: CLS[k].hp + w * 8, max: CLS[k].hp + w * 8, atk: CLS[k].atk + w * 3, x: 60 - i * 22, y: 150 - (i % 2) * 10 + i * 2, ox: 0, oy: 0, e: null, cd: 0 });
    const pals = RES.slice().sort((a, b) => (S.fr[b.id] || 0) - (S.fr[a.id] || 0) + (Math.random() - .5) * 2).slice(0, 2);
    this.he = [mk(S.pet.name, S.pet.sp, cls, { ...S.pet.wear, ...C.wear }, S.pet.dye, 0), ...pals.map((r, i) => mk(r.n, r.sp, r.cls, { ...r.wear, ...CLS[r.cls].wear }, null, i + 1))];
    this.items = 2; this.hud();
  }
  hud(t) { hud([this.W.n, t || `Перекусов: ${this.items}`]); }
  tw(s, f) { return tween(s, f).then(() => { if (game !== this) throw 'gone'; }); }
  talk(u, t, s = 1.8) { sayAt = [u.x + (u.ox || 0), u.y - (u.s ? u.h + 6 : 52)]; say(t, s); return this.tw(s); }
  num(n, u, col) { this.nums.push({ n, x: u.x, y: u.y - (u.s ? u.h : 44), t: 0, col }); }
  choose(list) { return new Promise((res, rej) => { this.rej = rej; tools(list.map(([t, v, dis, cl]) => [t, () => { tools(null); this.rej = null; res(v); }, dis, cl])); }); }
  waitTap(sec) { this.tapped = null; let t0 = T; return this.tw(sec, () => this.tapped !== null).then(() => this.tapped === null ? null : this.tapped - t0); }
  down() { this.tapped = T; }
  move() {} up() {} key(k) { if (k === 'ok') { const b = $('#tools button'); if (b && !$('#tools').hidden) b.click(); else this.tapped = T; } }
  update(dt) { if (this.walk) this.sx += dt * 46; this.nums = this.nums.filter(n => (n.t += dt) < 1); if (S.rooms && this.W.bg === 'meadow' && Math.random() < dt) fx('leaf', rnd(0, W), 40, 1, { vy: 16, vx: 14, life: 4, sway: 14 }); }
  async play() {
    this.walk = true; await this.talk(this.he[0], pick(['Вперёд, герои!', 'За борщ!', 'Кто взял карту? Никто? Отлично!']), 1.6);
    const plan = ['fight', pick(['chest', 'doors']), 'fight', 'camp', 'boss'];
    for (let i = 0; i < plan.length; i++) {
      this.walk = true; this.hud(`Этап ${i + 1} из 5`); if (i) { if (Math.random() < .7) await this.talk(pick(this.he.filter(h => h.hp > 0)), pick(['Долго ещё?', 'Чур, сокровище моё', 'Я слышал урчание. Это был я', 'Мы тут уже проходили', 'У меня камушек в лапке', 'Споём?', 'Чувствую опасность. Или пирожки']), 1.8); await this.tw(1.1); }
      this.walk = false; const ok = await this[plan[i]](); if (ok === false) return this.lose();
    }
    this.win();
  }
  spawn(list) { this.en = list.map((e, i) => { const s = enemySprite(e.s), z = e.boss ? 1.5 : 1.7; return { ...e, s, z, h: s.height * z, max: e.hp, x: 146 + (i % 2) * 22 - (list.length > 2 ? 14 : 0) + (i === 2 ? -8 : 0), y: e.boss ? 154 : 128 + i * 15, ox: 90, oy: 0, st: 0 }; }); }
  async fight(boss) {
    const L = this.W.en; this.spawn(boss ? [{ ...this.W.boss, boss: 1 }] : Array.from({ length: this.w + ri(1, 2) > 2 ? 3 : 2 }, () => ({ ...pick(L) })));
    Snd.play(boss ? 'boom' : 'call'); if (boss) shake = .4; await this.tw(.6, f => this.en.forEach(e => { e.ox = 90 * (1 - EASE(f)); })); this.en.forEach(e => { e.ox = 0; }); const q = this.en[0]; toast(boss ? `Босс: ${q.n}!` : this.en.map(e => e.n).join(', ')); await this.talk(q, q.say, 1.9);
    let round = 0;
    while (true) {
      round++;
      for (const h of this.he) {
        if (h.hp <= 0) continue; const al = this.en.filter(e => e.hp > 0); if (!al.length) break; let cmd = 'hit', me = h === this.he[0]; if (h.cd > 0) h.cd--;
        if (me) { h.turn = 1; this.hud('Ваш ход'); cmd = await this.choose([['Удар', 'hit', 0, 'pink'], [CLS[h.cls].sk, 'skill', h.cd > 0], [`Перекус ${this.items}`, 'snack', !this.items, 'mint']]); h.turn = 0; }
        else { cmd = h.cd <= 0 && (h.cls !== 'cook' || this.he.some(q => q.hp > 0 && q.hp < q.max * .6)) && Math.random() < .6 ? 'skill' : 'hit'; }
        if (cmd === 'snack') { this.items--; const t = this.he.slice().sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; h.e = 'happy'; await this.talk(h, `${t === h ? 'Ням!' : 'Лови пирожок!'}`, .9); const n = 22 + this.w * 6; t.hp = Math.min(t.max, t.hp + n); this.num(n, t, '#7fe04e'); fx('heart', t.x, t.y - 30, 6); Snd.play('yum'); h.e = null; await this.tw(.5); }
        else if (cmd === 'skill') { h.cd = 3; await this.skill(h); } else await this.hit(h, pick(al), me);
      }
      if (!this.en.some(e => e.hp > 0)) break;
      this.hud('Нажмите на «!», чтобы увернуться');
      for (const e of this.en) {
        if (e.hp <= 0) continue; if (e.st > 0) { e.st--; e.dance = 1; Snd.play('ok'); fx('note', e.x, e.y - e.h, 3); await this.tw(.9); e.dance = 0; continue; }
        const al = this.he.filter(h => h.hp > 0); if (!al.length) return false; const t = pick(al); await this.tw(.35, f => { e.ox = 8 * f; });
        const big = e.boss && round % 3 === 0; if (big) await this.talk(e, 'СУПЕР-МЕГА-ВСЁ!', 1); this.warn = t; Snd.play('call'); const r = await this.waitTap(.75); this.warn = null; const ok = r !== null && r > .12; const x0 = e.x;
        await this.tw(.2, f => { e.ox = 8 - (x0 - t.x - 24) * f; e.oy = -Math.sin(f * 3.14) * 14; }); let d = Math.round((e.atk + ri(-2, 2)) * (big ? 1.5 : 1) * (ok ? .25 : 1)); d = Math.max(1, d); t.hp = Math.max(0, t.hp - d); this.num(d, t, ok ? '#8fd8ff' : '#ff6f86');
        if (ok) { Snd.play('hop'); t.e = 'smug'; fx('spark', t.x, t.y - 24, 5); this.tw(.3, f => { t.ox = -Math.sin(f * 3.14) * 14; }).catch(() => {}); } else { Snd.play('bonk'); shake = .15; t.e = 'dizzy'; fx('dizzy', t.x, t.y - 36, 2); } await this.tw(.3, f => { e.ox = -(x0 - t.x - 24) * (1 - f); }); e.ox = 0; if (t.hp > 0) t.e = null; else { t.e = 'dizzy'; await this.talk(t, 'Я полежу…', 1); }
      }
      if (!this.he.some(h => h.hp > 0)) return false;
    }
    this.he.forEach(h => { h.e = 'star'; if (h.hp <= 0) h.hp = Math.round(h.max * .3); }); Snd.play('win'); const n = (boss ? 40 : 12) + this.w * 8; this.loot += n; ev('battle'); fx('coin', 146, 130, 8, { vy: -60, g: 120, vx: 30 }); toast(`Победа! +${n} монет`); await this.tw(1.5); this.he.forEach(h => { h.e = null; }); this.en = []; return true;
  }
  boss() { return this.fight(true); }
  async dmg(e, d, crit) { e.hp = Math.max(0, e.hp - d); this.num(d, e, crit ? '#ffe05c' : '#ffffff'); e.hurt = .3; Snd.play(crit ? 'boom' : 'bonk'); if (crit) shake = .15; fx(crit ? 'star' : 'spark', e.x, e.y - e.h / 2, crit ? 7 : 3, { vx: 40 }); }
  async after() { for (const e of this.en) if (e.hp <= 0 && !e.dead) { e.dead = 1; fx('dust', e.x, e.y - 10, 10, { vx: 40, vy: -20, life: .7 }); Snd.play('poop'); } await this.tw(.35); }
  async hit(h, e, me) {
    const x0 = h.x, y0 = h.y; h.e = 'angry'; await this.tw(.3, f => { h.ox = (e.x - 30 - x0) * EASE(f); h.oy = (e.y - y0) * f - Math.sin(f * 3.14) * 10; }); let cr = !me && Math.random() < .25;
    if (me) { this.ring = { e, t: 0 }; this.hud('Жмите, когда кольцо сожмётся!'); this.tapped = null; await this.tw(.95, f => { this.ring.t = f; if (this.tapped !== null) return true; }); const f = this.ring.t; this.ring = null; cr = this.tapped !== null && f > .66 && f < .97; if (cr) { h.e = 'star'; toast('Точно в цель!'); } }
    await this.dmg(e, Math.round(h.atk * (cr ? 1.9 : 1) + ri(-1, 3)), cr); await this.tw(.3, f => { h.ox = (e.x - 30 - x0) * (1 - f); h.oy = (e.y - y0) * (1 - f); }); h.ox = h.oy = 0; h.e = null; await this.after();
  }
  async skill(h) {
    const al = this.en.filter(e => e.hp > 0); h.e = 'star'; h.a = 'up'; await this.talk(h, CLS[h.cls].sk + '!', 1); Snd.play('magic');
    if (h.cls === 'cook') { this.he.forEach(t => { if (t.hp <= 0) return; const n = 14 + this.w * 5; t.hp = Math.min(t.max, t.hp + n); this.num(n, t, '#7fe04e'); fx('heart', t.x, t.y - 30, 4); }); Snd.play('yum'); }
    else if (h.cls === 'dj') { for (let i = 0; i < 4; i++) { Snd.tone([262, 392, 330, 523][i], .16, 'square', .12); fx('note2', rnd(110, 180), rnd(90, 140), 2); await this.tw(.15); } al.forEach(e => { e.st = e.boss ? 1 : 2; }); toast('Враги не могут остановиться и танцуют'); }
    else if (h.cls === 'mage') { for (let i = 0; i < 16; i++) { fx(pick(['spark', 'star', 'mini', 'petal']), rnd(110, 184), 30, 1, { vy: 130, vx: 10, life: .9 }); if (i % 4 === 0) await this.tw(.1); } for (const e of al) await this.dmg(e, Math.round(h.atk * 1.35), true); }
    else { shake = .3; await this.tw(.35, f => { h.ox = 60 * f; h.oy = -Math.sin(f * 3.14) * 50; }); for (const e of al) await this.dmg(e, Math.round(h.atk * 1.1), true); fx('feather', 146, 110, 14, { w: 34, vy: -20, g: 30, vx: 30, life: 1.5 }); await this.tw(.25, f => { h.ox = 60 * (1 - f); }); h.ox = h.oy = 0; }
    h.e = null; h.a = null; await this.after();
  }
  async chest() { this.box = { x: 140, o: 0 }; await this.talk(this.he[0], 'Сундук! Или засада!', 1.3); const c = await this.choose([['Открыть', 1, 0, 'pink'], ['Постучать', 2, 0, 'mint']]); if (c === 2) { Snd.play('knock'); await this.tw(.7); sayAt = [140, 116]; say('Занято!', 1.3); await this.tw(1.4); } this.box.o = 1; Snd.play('open'); const n = 15 + ri(0, 15) + this.w * 6; this.loot += n; fx('coin', 140, 130, 10, { vy: -70, g: 120, vx: 30 }); if (Math.random() < .6) this.items++; this.he.forEach(h => { h.e = 'star'; }); toast(`В сундуке ${n} монет`); await this.tw(1.5); this.he.forEach(h => { h.e = null; }); this.box = null; }
  async doors() { this.dr = true; await this.talk(this.he[1], 'Три двери. Моя бабушка всегда шла в среднюю', 2); const c = await this.choose([['Розовая', 0, 0, 'pink'], ['Мятная', 1, 0, 'mint'], ['Жёлтая', 2]]), r = ri(0, 2); this.dr = false; if (r === c) { this.loot += 30; Snd.play('win'); fx('coin', 100, 100, 12, { w: 40 }); toast('За дверью был клад: 30 монет'); this.he.forEach(h => { h.e = 'star'; }); } else if (Math.random() < .5) { Snd.play('fart'); fx('stink', 60, 130, 14, { w: 40, vx: 20, vy: -10, life: 2 }); this.he.forEach(h => { h.e = 'spiral'; }); toast('За дверью пахло носками'); } else { this.items++; Snd.play('yum'); toast('За дверью был буфет: +1 перекус'); this.he.forEach(h => { h.e = 'happy'; }); } await this.tw(1.8); this.he.forEach(h => { h.e = null; }); }
  async camp() { this.fire = true; this.he.forEach(h => { h.sit = 1; }); Snd.setSong('night'); this.hud('Привал у костра'); const [a, b, c] = this.he; await this.talk(b, pick(['Однажды я съел свою шляпу…', 'Если смотреть на звёзды, шея затекает', 'А вдруг мы чья-то игра?']), 2.4); await this.talk(a, pick(['…и как она на вкус?', 'Тогда пусть меня чаще гладят', 'Передай сосиску']), 2); await this.talk(c, pick(['Дружба — это когда последний пельмень пополам', 'Хррр…', 'Я вас всех люблю. Кроме комаров']), 2.4); this.he.forEach(h => { h.hp = Math.min(h.max, Math.max(h.hp, 1) + Math.round(h.max * .55)); fx('heart', h.x, h.y - 30, 4); h.sit = 0; }); Snd.play('yum'); S.fr[this.pal(1)] = (S.fr[this.pal(1)] || 0) + 3; S.fr[this.pal(2)] = (S.fr[this.pal(2)] || 0) + 3; toast('Силы вернулись, дружба окрепла'); await this.tw(1); this.fire = false; Snd.setSong('game'); }
  pal(i) { const r = RES.find(r => r.n === this.he[i].n); return r ? r.id : RES[0].id; }
  leave() { if (this.rej) this.rej('gone'); tools(null); sayAt = null; }
  reward(k) { const n = Math.round(this.loot * k); coins(n); stat('energy', -14); stat('happy', 16); grow(35 * k + 5); return n; }
  lose() { const n = this.reward(.5); Snd.play('sad'); modal(`<h2>Отступаем красиво</h2><p>Команда устала, но донесла до дома ${n} монет. Подсказка: ловите «!», чтобы уворачиваться, и бейте, когда кольцо сожмётся.</p>`, [['Домой', () => endGame()]]); }
  win() {
    const first = S.world <= this.w; if (first) { S.world = this.w + 1; ev('boss'); } const n = this.reward(1), a = giveSticker('s_hero', !S.stk.s_hero ? 0 : 1), b = giveSticker(null, 1), un = Object.keys(REC).filter(r => !S.rec.includes(r)), r = un.length ? pick(un) : null; if (r) S.rec.push(r); save(); Snd.play('evo');
    modal(`<h2>${esc(this.W.boss.n)} повержен!</h2><div class="big"><div style="display:flex;gap:12px"><img src="${src(stickerSprite(b[0]))}" style="height:92px" alt="">${r ? `<img src="${src(foodSprite(r))}" style="height:84px" alt="">` : ''}</div></div><p>+${n} монет и наклейка «${STK[b[0]].n}».${r ? ` Найдена страница рецепта: ${FOOD[r].n}.` : ''}</p>${first && this.w < 2 ? `<p>Открыта новая земля: ${WORLDS[this.w + 1].n}</p>` : first ? '<p>Все боссы побеждены. Бытовая техника вас боится.</p>' : ''}`, [['Ура, домой', () => endGame()]]);
  }
  draw(c) {
    const bg = roomBg(this.W.bg, '', true, this.fire ? 'night' : tod() === 'night' ? 'dusk' : tod()), o = Math.floor(this.sx) % (W * 2); [0, 1, 2].forEach(i => { const x = i * W - o; if (x > W || x < -W) return; if (i % 2) { c.save(); c.translate(x + W, 0); c.scale(-1, 1); c.drawImage(bg, 0, 0); c.restore(); } else c.drawImage(bg, x, 0); }); if (this.W.bg !== 'beach') c.drawImage(bg, 0, 0, W, 64, 0, 0, W, 64);
    if (this.dr) ['#ff7eb0', '#7fe0c0', '#ffe05c'].forEach((k, i) => { const x = 76 + i * 34; c.fillStyle = INK; c.fillRect(x, 78, 28, 46); c.fillStyle = k; c.fillRect(x + 2, 80, 24, 44); c.fillStyle = '#fff'; c.fillRect(x + 20, 102, 3, 3); });
    if (this.box) { shadow(c, this.box.x, 146, 16); c.drawImage(BOX, this.box.x - 14, 121 - (this.box.o ? 3 : Math.floor(T * 5) % 2)); }
    if (this.fire) { const f = Math.floor(T * 7) % 3; dot(c, 104, 146, 24 + f, '#ff9a3d', null); c.globalAlpha = 1; c.fillStyle = '#8a5a3a'; c.fillRect(92, 146, 26, 5); c.fillStyle = '#ffe05c'; pix(c, 105, 140, 8, 9 + f); c.fillStyle = '#ffffff'; pix(c, 105, 143, 4, 5); }
    const z = [];
    this.he.forEach((h, i) => z.push([h.y, () => { const x = Math.round(h.x + h.ox), y = Math.round(h.y + h.oy), ko = h.hp <= 0; shadow(c, x, h.y, 12); const s = petSprite(h.sp, { e: h.e || (ko ? 'dizzy' : (T + i) % 3 < .12 ? 'blink' : undefined), m: h.e === 'star' ? 'big' : undefined, a: h.a || (h.turn ? 'up' : undefined), l: h.sit ? 3 : this.walk ? 1 + Math.floor(T * 7 + i) % 2 : 0, s: Math.floor(T * 1.8 + i) % 2, k: 1 }, h.wear, h.dye); c.save(); c.translate(x, y - (this.walk ? Math.abs(Math.round(Math.sin(T * 9 + i) * 2)) : 0)); if (ko) { c.translate(0, -6); c.rotate(-1.5); } c.drawImage(s, -PCX, -PBY); c.restore(); if (h.turn) c.drawImage(FX.star, x - 3, y - 62 + Math.floor(T * 4) % 2 * 2); if (this.en.length) this.hpbar(c, x, y + 3, h.hp / h.max, '#7fe04e'); if (this.warn === h) { const p = Math.floor(T * 12) % 2; dot(c, x, y - 54, 8 + p, '#ff4f6d'); c.fillStyle = '#fff'; c.fillRect(x - 1, y - 59, 3, 6); c.fillRect(x - 1, y - 51, 3, 2); } }]));
    this.en.forEach((e, i) => { if (e.dead) return; z.push([e.y, () => { const x = Math.round(e.x + e.ox), j = e.dance ? Math.sin(T * 14) * 5 : 0, hop = Math.abs(Math.sin(T * (e.dance ? 9 : 3) + i)) * (e.dance ? 8 : 3), w = e.s.width * e.z, y = Math.round(e.y + e.oy - hop); shadow(c, x, e.y, w * .42); if (e.hurt > 0) e.hurt -= 1 / 60; c.save(); c.translate(x + j, y); c.rotate(e.dance ? Math.sin(T * 9) * .2 : Math.sin(T * 2.4 + i) * .05); c.drawImage(e.hurt > 0 && Math.floor(T * 20) % 2 ? solid(e.s, '#ffffff') : e.s, -w / 2, -e.h, w, e.h); const ey = -e.h * .56, d = e.boss ? 9 : 6, r = e.boss ? 5 : 3.4; [-1, 1].forEach(s => { c.fillStyle = INK; pix(c, s * d, ey, r + 1.2); c.fillStyle = '#ffffff'; pix(c, s * d, ey, r); c.fillStyle = e.dance ? '#ff4f86' : INK; c.fillRect(Math.round(s * d - 2), Math.round(ey - 1), 2, 3); if (!e.dance) { c.fillStyle = INK; for (let q = 0; q < 6; q++) c.fillRect(Math.round(s * (d - 4 + q)), Math.round(ey - r - 3 + (5 - q) * .6), 2, 2); } }); c.fillStyle = INK; c.fillRect(-4, Math.round(ey + r + 3), 9, 3); c.fillStyle = '#fff'; c.fillRect(-3, Math.round(ey + r + 3), 2, 2); c.fillRect(2, Math.round(ey + r + 3), 2, 2); c.restore(); this.hpbar(c, x, e.y + 3, e.hp / e.max, '#ff6f86', e.boss ? 50 : 26); }]); });
    z.sort((a, b) => a[0] - b[0]).forEach(q => q[1]());
    if (this.ring) { const { e, t } = this.ring, r = 34 * (1 - t) + 7, y = e.y - e.h / 2; c.fillStyle = t > .66 && t < .97 ? '#7fe04e' : '#ffffff'; for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283; c.fillRect(Math.round(e.x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), 3, 3); } c.fillStyle = '#ffe05c'; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; c.fillRect(Math.round(e.x + Math.cos(a) * 13), Math.round(y + Math.sin(a) * 13), 2, 2); } }
    drawParts(c); this.nums.forEach(n => num(c, n.n, n.x, n.y - Math.sin(Math.min(1, n.t * 2) * 1.57) * 16, n.col));
  }
  hpbar(c, x, y, f, col, w = 26) { c.fillStyle = INK; c.fillRect(x - w / 2 - 1, y, w + 2, 5); c.fillStyle = '#fff'; c.fillRect(x - w / 2, y + 1, w, 3); c.fillStyle = col; c.fillRect(x - w / 2, y + 1, Math.round(w * Math.max(0, f)), 3); }
}
