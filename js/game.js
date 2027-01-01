'use strict';
/* ---------- состояние и сохранение ---------- */
const PKEY = 'pixies-profiles', SKEY = id => 'pixies-save-' + id;
const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, del(k) { try { localStorage.removeItem(k); } catch (e) { /* нет доступа */ } } };
const ROOMS = ['living', 'kitchen', 'bed', 'bath', 'garden', 'yard'];
/* под открытым небом: 1 палисадник, 2 задний двор */
const outOf = r => r === 'garden' ? 1 : r === 'yard' ? 2 : 0, isOut = r => outOf(r) > 0;
const RN = { living: 'Гостиная', kitchen: 'Кухня', bed: 'Спальня', bath: 'Ванная', garden: 'Палисадник', yard: 'Задний двор' };
const NEED = [14, 90, 280, 560];
/* сколько вещей помещается в комнату */
const IMAX = 60;
const NAMES = ['Пломбир', 'Плюшка', 'Кефир', 'Бублик', 'Зюзя', 'Тефтель', 'Мармелад', 'Пончик', 'Изюм', 'Кнопка', 'Фунтик', 'Пельмень', 'Ириска', 'Шуруп', 'Батон'];
/* эти страницы книги знают все */
const REC0 = ['omelet', 'blini', 'pelmeni', 'salad', 'sandwich', 'cake', 'pizza'];
const I = (id, x, y, f = 0) => ({ id, x, y, f });
function newPet(name, egg) {
  return { name, egg, sp: null, st: 0, gp: 0, mist: 0, tot: 0, games: 0, sweets: 0, ufo: 0, hunger: 60, happy: 70, clean: 90, energy: 90, sick: 0, sleep: 0, kg: 1, born: Date.now(), wear: { hat: null, eyes: null, neck: null, back: null, make: [] }, dye: null, love: null, act: {} };
}
function fresh() {
  return {
    v: 1, t: Date.now(), coins: 250, gen: 1, room: 'living', light: 1, sound: 2, pet: null,
    food: { onigiri: 3, pelmeni: 2, cupcake: 2, milk: 2, strawb: 1, soda: 1, mystery: 1 },
    furn: { ball: 1, cactus: 1 }, own: { wear: [], dye: [], wall: ['pinkstripe', 'bluecloud', 'tileyel', 'tileblue'], floor: ['wood', 'checkblue', 'mintf', 'carpet'], out: ['meadow', ...(isWinter() ? ['winter'] : [])] },
    toys: ['feather', 'bubbles', 'ball'],
    rooms: {
      living: { wall: 'pinkstripe', floor: 'wood', items: [I('rug1', 98, 152), I('window1', 90, 62), I('sofa1', 36, 128), I('tv', 160, 130), I('plant1', 82, 122), I('pic1', 34, 66)] },
      kitchen: { wall: 'tileyel', floor: 'mintf', items: [I('fridge', 22, 126), I('stove', 60, 122), I('sink', 104, 122), I('window2', 104, 66), I('shelf', 52, 60), I('picnic', 158, 142), I('flowers', 158, 121)] },
      bed: { wall: 'bluecloud', floor: 'carpet', items: [I('rug3', 118, 156), I('bed1', 38, 132), I('window1', 98, 62), I('wardrobe', 164, 124), I('lampS', 82, 124), I('poster', 26, 62)] },
      bath: { wall: 'tileblue', floor: 'checkblue', items: [I('tub', 40, 130), I('toilet', 96, 124), I('basin', 136, 124), I('washer', 172, 124), I('duck', 78, 146)] },
      garden: { wall: isWinter() ? 'winter' : 'meadow', floor: '', items: [I('tree', 32, 132), I('bench', 128, 130), I('mailbox', 176, 132)] },
      yard: { wall: 'meadow', floor: '', items: [I('g1', 42, 138), I('bbq', 158, 128), I('birdh', 30, 102), I('stones', 130, 158), I('frogs', 92, 126)] }
    },
    poops: [], seen: {}, gags: {}, bag: {}, dishes: [], run: null, ing: { flour: 2, egg: 3, milkb: 1, meat: 1, bread: 1, tomato: 1, cheese: 1, sprink: 1, cherry: 1, mmarsh: 1 }, rec: REC0.slice(), stars: {}, stk: {}, page: [], crafts: [], art: [], live: [], bouq: [], stems: {}, fig: {}, figs: [], yard: freshYard(), world: 0, fr: {}, ask: {}, chat: {}, guest: null, skin: {}, c: {}, ach: [], quests: [], gift: '', best: {}, album: []
  };
}
let S = null;
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
/* Профили: у каждого игрока свой питомец, дом и город. Всё лежит в браузере. */
let Prof = { cur: null, list: [] };
try { const p = JSON.parse(ls.get(PKEY)); if (p && Array.isArray(p.list)) Prof = { cur: p.cur, list: p.list.filter(i => /^\w{1,12}$/.test(i)) }; } catch (e) { /* профилей ещё нет */ }
const saveProf = () => ls.set(PKEY, JSON.stringify(Prof));
const num0 = (v, d, a = 0, b = 1e9) => Number.isFinite(+v) && v !== null && v !== '' ? clamp(+v, a, b) : d;
/* приводим сохранение (в том числе из чужого кода) к известным ключам и типам */
function tidy(d) {
  if (!isObj(d) || d.v !== 1 || !isObj(d.pet)) return null;
  const f = fresh(), o = f, cnt = (src, ok) => { const r = {}; if (isObj(src)) for (const k in src) if (ok(k)) { const n = Math.floor(num0(src[k], 0, 0, 1e7)); if (n > 0) r[k] = n; } return r; }, has = m => k => Object.prototype.hasOwnProperty.call(m, k), arr = (a, ok) => Array.isArray(a) ? [...new Set(a.filter(x => typeof x === 'string' && ok(x)))] : [];
  o.t = num0(d.t, Date.now(), 0, Date.now()); ['coins', 'gen', 'world'].forEach(k => { o[k] = Math.floor(num0(d[k], f[k], 0, 1e7)); }); o.world = Math.min(o.world, 99); o.gen = Math.max(1, o.gen); o.sound = num0(d.sound, 2, 0, 2) | 0; o.light = d.light ? 1 : 0; if (ROOMS.includes(d.room)) o.room = d.room;
  o.crafts = (Array.isArray(d.crafts) ? d.crafts : []).slice(0, 24).filter(c => isObj(c) && /^x\d{1,3}$/.test(c.id) && Array.isArray(c.parts)).map(c => ({ id: c.id, n: String(c.n).slice(0, 24), use: has(USES)(c.use) ? c.use : 'none', parts: c.parts.slice(0, 24).filter(p => Array.isArray(p) && has(PART)(p[0])).map(p => [p[0], num0(p[1], 0, 0, 64) | 0, num0(p[2], 0, 0, 64) | 0, has(PAINTS)(p[3]) ? p[3] : 'pink']) })).filter(c => c.parts.length);
  o.art = tidyArt(d.art); tidyLive(d, o, cnt, has, arr); o.yard = tidyYard(d.yard); regMine(o);
  o.food = cnt(d.food, has(FOOD)); o.furn = cnt(d.furn, has(FURN)); o.fig = cnt(d.fig, k => has(FURN)(k) && !!FURN[k].fig); o.figs = arr(d.figs, has(FIGSET)); o.ing = cnt(d.ing, has(ING)); o.stk = cnt(d.stk, has(STK)); o.stars = cnt(d.stars, has(REC)); for (const k in o.stars) o.stars[k] = Math.min(3, o.stars[k]); o.gags = cnt(d.gags, has(GAGN)); o.seen = cnt(d.seen, has(SPEC)); o.c = cnt(d.c, k => /^\w{1,12}$/.test(k)); o.best = cnt(d.best, k => /^\w{1,12}$/.test(k)); o.fr = cnt(d.fr, k => RES.some(r => r.id === k));
  o.rec = [...new Set([...REC0, ...arr(d.rec, has(REC))])]; o.bag = cnt(d.bag, k => has(FOOD)(k) || has(ING)(k)); for (const k in o.bag) o.bag[k] = Math.min(o.bag[k], 99); o.dishes = (Array.isArray(d.dishes) ? d.dishes : []).slice(0, 12).map(tidyDish).filter(Boolean); o.run = tidyRun(d.run); o.ach = arr(d.ach, x => ACH.some(a => a[2] === x)); o.toys = [...new Set([...f.toys, ...arr(d.toys, has(TOY))])]; const w = isObj(d.own) ? d.own : {}; o.own = { wear: arr(w.wear, has(WEAR)), dye: arr(w.dye, has(DYES)), wall: [...new Set([...f.own.wall, ...arr(w.wall, has(WALLS))])], floor: [...new Set([...f.own.floor, ...arr(w.floor, has(FLOORS))])], out: [...new Set([...f.own.out, ...arr(w.out, has(OUT))])] };
  o.quests = (Array.isArray(d.quests) ? d.quests : []).slice(0, 3).map(q => { const t = isObj(q) && QUESTS.find(x => x.k === q.k); return t && { k: t.k, n: t.n, base: num0(q.base, 0), said: q.said ? 1 : 0 }; }).filter(Boolean); o.gift = typeof d.gift === 'string' ? d.gift.slice(0, 10) : '';
  o.page = (Array.isArray(d.page) ? d.page : []).slice(0, 40).filter(p => isObj(p) && has(STK)(p.id)).map(p => ({ id: p.id, x: num0(p.x, 50, 0, 100), y: num0(p.y, 50, 0, 100) })); o.album = (Array.isArray(d.album) ? d.album : []).slice(0, 60).filter(a => isObj(a) && has(SPEC)(a.sp)).map(a => ({ sp: a.sp, name: String(a.name).slice(0, 14), gen: num0(a.gen, 1) | 0 }));
  if (isObj(d.ask)) for (const k in d.ask) if (resOf(k) && isObj(d.ask[k]) && has(FOOD)(d.ask[k].f)) o.ask[k] = { f: d.ask[k].f, r: 25 + FOOD[d.ask[k].f].pr * 2 };
  o.poops = (Array.isArray(d.poops) ? d.poops : []).slice(0, 5).filter(p => isObj(p) && ROOMS.includes(p.r)).map(p => ({ r: p.r, x: num0(p.x, 90, 10, 180) | 0, y: num0(p.y, 146, 120, 166) | 0 }));
  if (isObj(d.rooms)) for (const r of ROOMS) { const q = d.rooms[r]; if (!isObj(q) || !Array.isArray(q.items)) continue; o.rooms[r] = { wall: has(isOut(r) ? OUT : WALLS)(q.wall) ? q.wall : f.rooms[r].wall, floor: isOut(r) ? '' : has(FLOORS)(q.floor) ? q.floor : f.rooms[r].floor, items: q.items.slice(0, IMAX).filter(i => isObj(i) && has(FURN)(i.id)).map(i => ({ id: i.id, x: num0(i.x, 96, 0, 192) | 0, y: num0(i.y, 140, 0, 168) | 0, f: i.f ? 1 : 0, off: i.off ? 1 : 0, ...(has(PAINTS)(i.c) ? { c: i.c } : {}), ...itTidy(i, i) })) }; }
  const p = d.pet, n = newPet(String(p.name || 'Пиксик').slice(0, 14), num0(p.egg, 0, 0, 4) | 0); ['gp', 'mist', 'tot', 'games', 'sweets', 'ufo', 'born'].forEach(k => { n[k] = num0(p[k], n[k], 0, 1e14); }); ['hunger', 'happy', 'clean', 'energy'].forEach(k => { n[k] = num0(p[k], n[k], 0, 100); }); n.sick = num0(p.sick, 0, 0, 2) | 0; n.sleep = p.sleep ? 1 : 0; n.kg = num0(p.kg, 1, 1, 99);
  if (has(SPEC)(p.sp)) { n.sp = p.sp; n.st = SPEC[p.sp].st; } n.dye = has(DYES)(p.dye) ? p.dye : null; n.love = has(FOOD)(p.love) ? p.love : null; n.act = cnt(p.act, k => ACTS.includes(k)); if (isObj(p.wear)) { for (const k of ['hat', 'eyes', 'neck', 'back']) if (has(WEAR)(p.wear[k]) && WEAR[p.wear[k]].c === k) n.wear[k] = p.wear[k]; n.wear.make = arr(p.wear.make, k => has(WEAR)(k) && WEAR[k].c === 'make'); }
  if (isObj(d.skin)) for (const k in d.skin) if (has(FURN)(k) && Array.isArray(d.skin[k])) o.skin[k] = d.skin[k].filter(c => has(PAINTS)(c)).slice(0, 20);
  o.pet = n; return o;
}
function tidyLive(d, o, cnt, has, arr) {
  const L = Array.isArray(d.live) ? d.live : [], B = Array.isArray(d.bouq) ? d.bouq : [], ids = new Set(), once = i => !ids.has(i) && ids.add(i); o.stems = cnt(d.stems, has(FLO));
  o.live = L.slice(0, 20).filter(l => isObj(l) && /^l\d{1,3}$/.test(l.id) && (l.t === 'plant' ? has(PLN)(l.k) : has(KINDS)(l.t) && has(KINDS[l.t])(l.k)) && once(l.id)).map(l => { const b = { id: l.id, t: l.t, k: l.k, n: String(l.n || '').slice(0, 24) || 'Соседи', at: num0(l.at, Date.now(), 0, Date.now()) }; if (l.t === 'plant') return { ...b, p: has(FCOL)(l.p) ? l.p : 'pink', g: num0(l.g, 10, 0, 100), w: num0(l.w, 50, 0, 100) }; const seed = Math.floor(num0(l.seed, 1, 1, 1e7)), a = l.t === 'ant', N = a ? antPlan(seed) : null; return { ...b, fr: has(FRM)(l.fr) ? l.fr : 'oak', seed, food: num0(l.food, 50, 0, 100), num: Math.floor(num0(l.num, 2, 1, a ? AMAX : 4)), eggs: Math.floor(num0(l.eggs, 0, 0, 8)), hill: num0(l.hill, 0, 0, 300), dug: a ? Math.floor(num0(l.dug, N.start, N.start, N.N.length)) : 0, pg: num0(l.pg, 0, 0, 1), gr: num0(l.gr, 0, 0, 1) }; });
  o.bouq = B.slice(0, 24).filter(b => isObj(b) && /^b\d{1,3}$/.test(b.id) && has(VAS)(b.v) && Array.isArray(b.f) && once(b.id)).map(b => ({ id: b.id, n: String(b.n || 'Букет').slice(0, 24), v: b.v, c: has(FCOL)(b.c) ? b.c : 'white', ...tidyVase(b), d: arr(b.d, has(BDEC)), f: b.f.slice(0, BMAX).filter(f => Array.isArray(f) && has(FLO)(f[0])).map(f => [f[0], has(FCOL)(f[1]) ? f[1] : '', num0(f[2], 29, 0, BW) | 0, num0(f[3], 20, 0, 44) | 0, 0, f[5]]).map(saveF) }));
}
function load(id) { try { return tidy(JSON.parse(ls.get(SKEY(id)))); } catch (e) { return null; } }
let noSave = false;
let savedAt = 0, saveBad = false, noteT = 0;
/* q: тихо, без дискеты на экране (сохранение по таймеру и при закрытии) */
function save(q) {
  if (!S || !S.pet || noSave || !Prof.cur) return; S.t = Date.now(); const ok = ls.set(SKEY(Prof.cur), JSON.stringify(S));
  if (ok) savedAt = S.t; if (ok === saveBad || !q && Date.now() - noteT > 12000) saveNote(ok); saveBad = !ok;
  if (!ok && !save.warned) { save.warned = 1; toast('Браузер не даёт сохранить игру: мало места или приватное окно'); } return ok;
}
function saveNote(ok) {
  let e = $('#saved'); if (!e) { e = document.createElement('div'); e.id = 'saved'; $('#screen').append(e); } noteT = Date.now(); clearTimeout(saveNote.t);
  e.className = ok ? '' : 'bad'; e.innerHTML = `<img src="${uiIcon('disk')}" alt="">${ok ? 'Сохранено' : 'Не сохраняется'}`; e.hidden = false; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; if (ok) saveNote.t = setTimeout(() => { e.hidden = true; }, 1900);
}
/* просим браузер не чистить сохранения. Firefox показал бы вопрос, его не трогаем */
function keepSave() { try { if (navigator.storage && navigator.storage.persist && !/Firefox/.test(navigator.userAgent)) navigator.storage.persist().catch(() => {}); } catch (e) { /* не умеет */ } }
/* игра открыта в двух вкладках: играет последняя, другая ждёт и ничего не затирает */
addEventListener('storage', e => {
  if (e.key === PKEY && e.newValue) { try { const p = JSON.parse(e.newValue); if (Array.isArray(p.list)) Prof.list = p.list.filter(i => /^\w{1,12}$/.test(i)); } catch (x) { /* не наш формат */ } }
  if (!S || noSave || !Prof.cur || e.key !== SKEY(Prof.cur)) return; noSave = true; Snd.mode = 0;
  modal(`<h2>Питомец в другой вкладке</h2><p>${esc(S.pet.name)} сейчас играет там, прогресс цел. Можно позвать его сюда.</p>`, [['Играть здесь', () => { location.reload(); return false; }, 'pink']]);
});
const enc = o => { const b = new TextEncoder().encode(JSON.stringify(o)); let s = ''; for (const c of b) s += String.fromCharCode(c); return 'PIXIES1.' + btoa(s); };
const dec = t => { const m = /PIXIES1\.([A-Za-z0-9+/=]+)/.exec(t.replace(/\s+/g, '')); if (!m) return null; try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)))); } catch (e) { return null; } };

/* ---------- холсты ---------- */
const view = $('#scene'), vx = view.getContext('2d');
const buf = newCanvas(W, H), cx = buf.getContext('2d');
/* крупный холст для карт и подземелий: вдвое подробнее */
const hbuf = newCanvas(W * 2, H * 2), hx = hbuf.getContext('2d');
const isHi = () => scene === 'game' && game && game.hi || !!worldNow() || House.on;
const dark = newCanvas(W, H), dx = dark.getContext('2d');
cx.imageSmoothingEnabled = false;
let T = 0, scene = 'home', shopK = null, edit = null, game = null, shake = 0, flash = 0;
const tod = () => skyPal(new Date().getHours())[2];

/* ---------- питомец-актёр ---------- */
const P = { x: 96, y: 146, z: 0, vz: 0, tx: null, ty: null, k: 0, o: {}, ox: 0, oy: 0, sx: 1, sy: 1, rot: 0, flip: 1, busy: false, lock: false, grab: false, hide: false, idle: 3, gagT: 16, speed: 30, giant: 1, fxT: 0, form: null };
let props = [], parts = [], tweens = [], tok = 0;
const pet = () => S.pet;
const spec = () => SPEC[P.form || pet().sp];
const petH = () => { const s = spec(); if (!s) return 32; return (s.body ? s.body[1] * 2 : 2) + s.head[1] * 2; };

function fx(kind, x, y, n = 1, o = {}) {
  for (let i = 0; i < n; i++) parts.push({ k: kind, x: x + rnd(-(o.w ?? 6), o.w ?? 6), y: y + rnd(-(o.h ?? 4), o.h ?? 4), vx: rnd(-1, 1) * (o.vx ?? 14), vy: (o.vy ?? -22) * rnd(.6, 1.2), g: o.g ?? 0, life: (o.life ?? 1.1) * rnd(.8, 1.2), t: -i * (o.gap ?? .04), sway: o.sway ?? 0 });
}
const head = () => P.y - P.z - petH() * P.giant + 6;
const fxh = (k, n = 1, o) => fx(k, P.x, head(), n, o);

/* сценарии анимаций: отменяются, когда начинается новый */
function tween(sec, fn, my) { return new Promise((res, rej) => tweens.push({ t: 0, d: Math.max(sec, .001), fn, res, rej, my })); }
function resetPose() { Object.assign(P, { o: {}, ox: 0, oy: 0, sx: 1, sy: 1, rot: 0, flip: 1, hide: false, tx: null, ty: null, speed: P.turbo ? 110 : 30, inBed: null }); }
const EASE = f => f < .5 ? 2 * f * f : 1 - (2 - 2 * f) ** 2 / 2;
function run(fn, opt = {}) {
  if (P.lock || !S.pet) return Promise.resolve(false);
  const my = ++tok;
  resetPose(); hideSay();
  props = props.filter(p => !p.tok);
  P.busy = true; P.lock = !!opt.lock;
  const a = {
    w: s => tween(s, null, my), t: (s, f) => tween(s, f, my),
    o: o => { P.o = o; }, say: (t, s) => say(t, s),
    prop: p => { p.tok = my; props.push(p); return p; }, rm: p => { props = props.filter(q => q !== p); },
    async go(x, y, sp) { P.speed = sp || (P.turbo ? 110 : 34); P.tx = clamp(x, 14, W - 14); P.ty = y ?? P.y; const fast = P.speed; await tween(20, () => { P.speed = fast; return P.tx === null; }, my); },
    async hop(n = 1, h = 9) { for (let i = 0; i < n; i++) { Snd.play('hop'); await tween(.28, f => { P.oy = -Math.sin(f * Math.PI) * h; P.sy = f > .85 ? .92 : 1; }, my); P.oy = 0; P.sy = 1; } },
    async spin(sec = .5, turns = 1) { await tween(sec, f => { const c = Math.cos(f * turns * Math.PI * 2); P.flip = Math.abs(c) < .15 ? .15 : c; }, my); P.flip = 1; },
    async eat(id, bites = 3) {
      const own = eatPic, sp = own || foodSprite(id), dx = Math.round(sp.width / 2) - 1; eatPic = null; const pr = a.prop({ y: 999, b: 0, draw(c) { const w = Math.round(sp.width * (1 - this.b / bites)); if (w > 0) c.drawImage(sp, 0, 0, w, sp.height, Math.round(P.x) - dx, Math.round(P.y - P.z) - sp.height - 2, w, sp.height); } });
      a.o({ e: 'star', m: 'open', a: 'hold' }); await a.w(.5);
      for (let i = 0; i < bites; i++) {
        a.o({ e: 'open', m: 'big', a: 'hold' }); await a.w(.16);
        pr.b = i + 1; Snd.play('eat'); fx('tiny', P.x, P.y - 14, 4, { vy: -18, g: 120, vx: 24, life: .5 });
        for (let j = 0; j < 3; j++) { a.o({ e: 'happy', m: 'chew', a: 'hold', s: 1 }); await a.w(.1); a.o({ e: 'happy', m: 'chew2', a: 'hold' }); await a.w(.1); }
      }
      a.rm(pr);
    }
  };
  return fn(a).then(() => true, e => { if (e !== 'cancel') console.error(e); return false; }).then(ok => {
    if (my === tok) { resetPose(); P.busy = false; P.lock = false; P.idle = rnd(1, 3); props = props.filter(p => p.tok !== my); }
    return ok;
  });
}
function stopActs() { tok++; P.busy = false; P.lock = false; resetPose(); props = props.filter(p => !p.tok); }

/* ---------- реплики ---------- */
let sayT = 0;
function say(t, s = 2.4) { const e = $('#say'); e.textContent = t; e.hidden = false; sayT = s; placeSay(); }
function hideSay() { sayT = 0; $('#say').hidden = true; }
let sayAt = null;
function placeSay() {
  const e = $('#say'); if (e.hidden) return;
  const k = view.clientWidth / W, wl = worldNow(), m = wl && wl.me(), px = wl ? ((sayAt ? sayAt[0] : m.x) - Cam.x) / 2 : sayAt ? sayAt[0] : P.x, py = wl ? ((sayAt ? sayAt[1] : m.y - petH() - 6) - Cam.y) / 2 - 3 : sayAt ? sayAt[1] : head() + P.oy - 12;
  const w = e.offsetWidth, h = e.offsetHeight;
  e.style.transform = `translate(${Math.round(clamp(px * k - w / 2, 6, view.clientWidth - w - 6))}px,${Math.round(clamp(py * k - h, 38, view.clientHeight - h - 6))}px)`;
}
function toast(t, img) {
  const p = document.createElement('p');
  if (img) { const i = new Image(); i.src = img; i.alt = ''; p.append(i); }
  p.append(t); $('#toast').append(p);
  while ($('#toast').children.length > 3) $('#toast').firstChild.remove();
  setTimeout(() => p.remove(), 3200);
}

/* ---------- экономика, задания, достижения ---------- */
/* что питомец делал на текущей стадии: от этого зависит следующая форма */
const ACTS = ['bath', 'cook', 'town', 'craft', 'deco', 'wish', 'fit', 'pet', 'toy', 'battle'];
const QUESTS = [
  { k: 'feed', n: 3, r: 40, t: 'Покормить питомца 3 раза' }, { k: 'game', n: 2, r: 70, t: 'Сыграть в 2 мини-игры' },
  { k: 'pet', n: 15, r: 35, t: 'Погладить 15 раз' }, { k: 'bath', n: 1, r: 35, t: 'Устроить купание' },
  { k: 'toy', n: 3, r: 45, t: 'Поиграть с игрушками 3 раза' }, { k: 'furn', n: 1, r: 60, t: 'Купить что-нибудь для дома' },
  { k: 'move', n: 3, r: 40, t: 'Переставить 3 предмета в доме' }, { k: 'dress', n: 2, r: 45, t: 'Сменить наряд 2 раза' },
  { k: 'gag', n: 3, r: 50, t: 'Увидеть 3 прикола' }, { k: 'magic', n: 1, r: 60, t: 'Угостить чем-то из «Чудес»' },
  { k: 'use', n: 4, r: 45, t: 'Нажать на 4 предмета мебели, чтобы питомец ими занялся' }, { k: 'wish', n: 1, r: 40, t: 'Загадать желание у фонтана' },
  { k: 'friend', n: 2, r: 50, t: 'Поздороваться с 2 прохожими в парке' }, { k: 'cook', n: 1, r: 60, t: 'Приготовить блюдо по книге рецептов' }, { k: 'paint', n: 1, r: 45, t: 'Перекрасить любой предмет' },
  { k: 'craft', n: 1, r: 80, t: 'Собрать мебель в мастерской' }, { k: 'battle', n: 2, r: 70, t: 'Очистить 2 комнаты в пикси-квесте' },
  { k: 'throw', n: 2, r: 40, t: 'Поднять питомца и уронить на пол 2 раза' },
  { k: 'ball', n: 12, r: 45, t: 'Поиграть в мяч: 12 касаний' }, { k: 'bouq', n: 1, r: 60, t: 'Собрать букет в «Лепестке»' }, { k: 'zoo', n: 2, r: 50, t: 'Покормить маленьких соседей 2 раза', ok: () => S.live.some(l => l.t !== 'plant') }, { k: 'mow', n: 1, r: 60, t: 'Подстричь газон на заднем дворе' }, { k: 'pick', n: 2, r: 60, t: 'Срезать 2 цветка со своей грядки' }, { k: 'water', n: 2, r: 40, t: 'Полить растения 2 раза', ok: () => S.live.filter(l => l.t === 'plant').length > 1 }
];
const ACH = [
  ['feed', 25, 'Личный повар', 'Накормить 25 раз', 100], ['pet', 200, 'Заглаженный', 'Погладить 200 раз', 120], ['game', 15, 'Киберспортсмен', 'Сыграть 15 раз', 150],
  ['gagkind', 10, 'Любитель цирка', 'Открыть 10 разных приколов', 200], ['form', 8, 'Биолог', 'Открыть 8 форм питомцев', 250], ['form', 20, 'Профессор пиксиков', 'Открыть 20 форм питомцев', 600], ['furn', 15, 'Хомяк-дизайнер', 'Купить 15 предметов для дома', 200],
  ['wearbuy', 10, 'Икона стиля', 'Купить 10 вещей или красок', 200], ['poop', 20, 'Говорящий с кучками', 'Убрать 20 кучек', 100], ['evo', 4, 'Дедушка Дарвин', 'Пройти 4 эволюции', 150],
  ['throw', 20, 'Космическая программа', 'Уронить питомца 20 раз (он не против)', 80], ['spent', 3000, 'Кошелёк худеет', 'Потратить 3000 монет', 200], ['cook', 10, 'Шеф-повар', 'Приготовить 10 блюд', 200], ['stick', 25, 'Липкие пальцы', 'Собрать 25 разных наклеек', 250], ['boss', 3, 'Гроза Большого Аппетита', 'Победить 3 боссов пикси-квеста', 400],
  ['ball', 100, 'Вечный двигатель', 'Набрать 100 касаний мяча', 150], ['bouq', 5, 'Повелитель пионов', 'Собрать 5 букетов', 150], ['water', 15, 'Зелёная лапка', 'Полить растения 15 раз', 150], ['mow', 5, 'Повелитель газона', 'Подстричь весь двор 5 раз', 200], ['grow', 15, 'Садовник года', 'Вырастить 15 цветов на грядках', 250], ['zoo', 15, 'Лучший сосед', 'Покормить маленьких соседей 15 раз', 200],
  ['figs', 8, 'Коллекционер', 'Собрать 8 разных фигурок', 150], ['figs', 32, 'Хранитель витрины', 'Собрать все 32 фигурки', 800], ['gen', 3, 'Династия', 'Вырастить 3 поколения', 300]
];
function ev(k, n = 1) {
  if (S.pet && ACTS.includes(k)) { const a = S.pet.act || (S.pet.act = {}); a[k] = (a[k] || 0) + n; }
  S.c[k] = (S.c[k] || 0) + n;
  for (const a of ACH) if (a[0] === k && S.c[k] >= a[1] && !S.ach.includes(a[2])) { S.ach.push(a[2]); coins(a[4]); toast(`Достижение «${a[2]}»: +${a[4]}`, uiIcon('star')); Snd.play('win'); }
  if (S.quests.some(q => qDone(q) && !q.said && (q.said = 1))) { toast('Задание выполнено! Заберите награду', uiIcon('tasks')); Snd.play('ok'); }
  dots();
}
const qDone = q => (S.c[q.k] || 0) - q.base >= q.n;
function fillQuests() {
  while (S.quests.length < 3) { const f = QUESTS.filter(q => !S.quests.some(s => s.k === q.k) && q.k !== S.lastQ && (!q.ok || q.ok())); const e = !S.c.feed && f.find(q => ['feed', 'pet', 'bath'].includes(q.k)), q = e || pick(f); S.quests.push({ k: q.k, n: q.n, base: S.c[q.k] || 0 }); }
}
function coins(n) { S.coins = Math.max(0, S.coins + n); if (n < 0) ev('spent', -n); const c = $('#coins'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); $('#coinn').textContent = S.coins; }
const stat = (k, n) => { S.pet[k] = clamp(S.pet[k] + n, 0, 100); };
const grow = n => { if (S.pet.st < 4) S.pet.gp += n; };

/* ---------- жизнь ---------- */
const lowT = { hunger: 0, happy: 0, clean: 0, energy: 0, poop: 0, sick: 0 };
let poopT = 70, callT = 0, saveT = 0;
function live(dt) {
  const p = S.pet;
  if (p.st === 0) { p.gp += dt; return; }
  const m = dt / 60, k = p.st === 4 ? .5 : p.st === 1 ? 1.3 : 1;
  if (p.sleep) {
    stat('energy', 60 * m); stat('hunger', -2 * m * k);
    if (p.energy >= 100) wake(true);
  } else {
    stat('hunger', -8 * m * k); stat('happy', -6 * m * k); stat('clean', -(4 + S.poops.length * 3) * m * k); stat('energy', -4 * m * k);
  }
  if (p.st < 4) p.gp += dt;
  /* промахи ухода */
  const bad = { hunger: p.hunger < 12, happy: p.happy < 12, clean: p.clean < 12, energy: p.energy < 8 && !p.sleep, poop: S.poops.length > 2, sick: p.sick };
  for (const b in bad) {
    lowT[b] = bad[b] ? lowT[b] + dt : 0;
    if (lowT[b] > 45) { lowT[b] = -60; p.mist++; p.tot++; stat('happy', -8); toast('Ошибка ухода: питомец вас не дождался'); Snd.play('sad'); fxh('broken', 2); }
  }
  callT -= dt;
  const need = p.sick ? 'Мне плохо…' : p.hunger < 20 ? pick(['Животик поёт…', 'Кушать!', 'Я бы съел диван']) : p.clean < 20 ? pick(['Я липкий', 'Пахнет… мной']) : p.energy < 15 && !p.sleep ? pick(['Глазки закрываются', 'Выключи свет…']) : p.happy < 20 ? pick(['Мне скучно', 'Поиграй со мной']) : null;
  if (need && callT < 0 && !P.busy && scene === 'home' && !p.sleep) { callT = 14; say(need, 3); Snd.play('call'); fxh('bang', 1, { w: 1, vx: 0 }); }
  if (!p.sleep && !p.sick && scene === 'home') { const risk = (p.clean < 15 ? 1 : 0) + (p.hunger < 6 ? 1 : 0) + (S.poops.length > 2 ? 1 : 0); if (Math.random() < risk * dt / 70) { p.sick = 2; toast('Питомец приболел. Нужна пилюля'); Snd.play('sad'); } }
  if (!p.sleep && scene === 'home') poopT -= dt;
  if (poopT < 0 && !P.busy && !edit && S.poops.length < 5) { poopT = rnd(80, 140); doPoop(); }
}
function offline() {
  const p = S.pet, h = clamp((Date.now() - S.t) / 36e5, 0, 48);
  if (h < .02 || p.st === 0) return 0;
  const d = (k, r) => { p[k] = Math.max(Math.min(p[k], 18), p[k] - r * h); };
  d('hunger', 9); d('happy', 6); d('clean', 5); p.energy = Math.min(100, p.energy + 25 * h);
  if (p.st < 4) p.gp += Math.min(60, h * 20);
  if (h > 3 && S.poops.length < 2) S.poops.push({ r: 'living', x: ri(40, 150), y: ri(136, 158) });
  return h;
}
function sleepNow() {
  const p = S.pet; S.light = 0; Snd.play('sleep');
  if (p.st === 0) return;
  p.sleep = 1; stopActs(); Snd.setSong('night');
  const b = scene === 'home' && S.rooms[S.room].items.find(i => FURN[i.id].use === 'bed');
  run(async a => {
    if (b) { await a.go(b.x, b.y + 4); await a.hop(1, 16); P.inBed = b; P.x = b.x - Math.round(12 * itS(b)) * (b.f ? -1 : 1); P.y = b.y; }
    else { a.o({ e: 'sleep', m: 'big', a: 'up' }); Snd.play('sleep'); await a.w(.8); }
    while (S.pet.sleep) {
      a.o({ e: 'sleep', m: 'flat', l: b ? 0 : 3, s: 1 }); await a.w(1.1); fx('z', P.x + 12, head() + (b ? -2 : 4), 1, { vy: -9, vx: 5, life: 2.2, w: 2 });
      a.o({ e: 'sleep', m: 'o', l: b ? 0 : 3 }); await a.w(1.1);
      if (Math.random() < .06) { a.say(pick(['хррр… котлета…', 'не я съел… это тумбочка', 'ещё пять минуточек', 'мням… облако…']), 2.4); }
    }
  });
}
function wake(full) {
  const p = S.pet; S.light = 1; Snd.setSong(scene === 'town' ? 'town' : 'home');
  if (!p.sleep) return;
  p.sleep = 0; stopActs(); if (scene === 'home') P.y = clamp(P.y, 128, 160);
  run(async a => {
    if (full || p.energy > 65) { a.o({ e: 'happy', m: 'big', a: 'up' }); a.say(pick(['Доброе утро!', 'Выспался!', 'Мне снился пирожок!'])); await a.hop(2); stat('happy', 6); }
    else { a.o({ e: 'smug', m: 'wavy' }); a.say(pick(['Я только лёг…', 'Кто включил солнце?!'])); fxh('anger', 2); stat('happy', -5); await a.w(1.4); }
  });
}
function doPoop() {
  const t = S.rooms[S.room].items.find(i => FURN[i.id].use === 'toilet');
  if (t) return useItem(t);
  run(async a => {
    a.o({ e: 'dizzy', m: 'wavy', red: 1, s: 1 }); a.say(pick(['Ой…', 'Не смотри!', 'Минуточку…']), 1.6);
    await a.t(1.4, () => { P.ox = Math.round(Math.sin(T * 50)); }); P.ox = 0;
    S.poops.push({ r: S.room, x: Math.round(P.x), y: Math.round(P.y) }); Snd.play('poop'); stat('clean', -8);
    await a.hop(1, 6); P.o = { e: 'happy', m: 'open' }; await a.go(P.x + (P.x > 96 ? -30 : 30), P.y); a.o({ e: 'smug', m: 'cat' }); a.say(pick(['Это не я.', 'Уже стало легче', 'Современное искусство'])); await a.w(1.4);
  });
}
function cleanPoop(p) {
  S.poops = S.poops.filter(q => q !== p); fx('spark', p.x, p.y - 6, 5); fx('bubs', p.x, p.y - 6, 6); Snd.play('flush'); coins(2); ev('poop'); stat('clean', 4); stat('happy', 2);
}

/* ---------- уход ---------- */
const LOVE = ['meal', 'sweet', 'drink'];
function feed(id) {
  const f = FOOD[id], p = S.pet;
  if (!S.food[id] || P.lock) return;
  if (p.st === 0) return toast('Яйцо пока питается теплом. Постучите по нему');
  if (p.sleep) return toast('Тсс, питомец спит');
  if (p.hunger > 96 && f.t === 'meal') { run(async a => { a.o({ e: 'smug', m: 'flat', a: 'out' }); a.say(pick(['Я сейчас лопну', 'Во мне уже нет места', 'Только если сладкое…'])); await a.t(.9, f => { P.k = Math.sin(f * 20); }); P.k = 0; }); return; }
  S.food[id]--; if (!S.food[id]) delete S.food[id];
  if (!p.love) p.love = pick(Object.keys(FOOD).filter(k => FOOD[k].t !== 'magic'));
  const love = p.love === id;
  ev('feed'); if (f.fit) ev('fit'); if (SWEETISH.includes(f.t)) p.sweets++; if (f.t === 'magic') ev('magic');
  if (scene === 'home' && P.y < 134) P.y = 140;
  run(async a => {
    if (scene === 'home') await a.go(clamp(P.x, 50, 142), 148, 60);
    await a.eat(id);
    const q = S.stars[id] || 0; stat('hunger', f.h); stat('happy', f.j + (love ? 15 : 0) + q * 3); stat('clean', -2); p.kg = Math.max(1, p.kg + (f.fit ? -.1 : f.h / 60)); grow(love ? 16 : 10); refresh();
    if (f.fx) { await FXFOOD[f.fx](a); return; }
    if (love) { Snd.play('yum'); a.say('Моё самое любимое!!!'); a.o({ e: 'heart', m: 'big', a: 'up' }); fxh('heart', 9, { w: 16 }); await a.hop(4, 12); }
    else if (Math.random() < .12) { Snd.play('burp'); a.o({ e: 'wow', m: 'o', a: 'face', red: 1 }); a.say('Ик! Ой'); await a.t(.6, () => { P.sy = 1.05; }); P.sy = 1; await a.w(.8); }
    else { Snd.play('yum'); a.say(pick(['Ням!', 'Вкуснотища', 'Ещё бы!', 'Мур-р', 'Объедение'])); a.o({ e: 'happy', m: 'open', a: 'up' }); fxh('heart', 3); await a.hop(2); }
  });
}
let bath = null;
function startBath() {
  const p = S.pet;
  if (p.st === 0) return toast('Яйцо и так блестит');
  if (p.sleep) return toast('Тсс, питомец спит');
  if (P.lock) return;
  const mess = S.poops.length; S.poops.slice().forEach(cleanPoop);
  if (mess) toast('Кучки смыты');
  goHome('bath');
  const tub = S.rooms.bath.items.find(i => FURN[i.id].use === 'tub');
  bath = { f: 0, foam: [], done: false };
  run(async a => {
    if (tub) { await a.go(tub.x, tub.y + 4, 70); await a.hop(1, 18); P.x = tub.x; P.y = tub.y; P.inTub = tub; P.oy = -Math.round(9 * itS(tub)); }
    else { P.x = 96; P.y = 146; }
    Snd.play('splash'); fx('drop', P.x, P.y - 16, 14, { vy: -50, g: 160, vx: 40 });
    a.say('Три меня мочалкой!', 3); toast('Водите пальцем или мышкой по питомцу');
    let left = 14;
    await a.t(15, f => { left = 15 - f * 15; a.o({ e: bath.rub > 0 ? 'happy' : 'open', m: bath.rub > 0 ? 'open' : 'cat', a: bath.rub > 0 ? 'up' : 'down' }); bath.rub -= .03; if (tub) P.oy = -Math.round(9 * itS(tub)); if (left < 11 && Math.random() < .1) addFoam(P.x + rnd(-14, 14), P.y - rnd(10, 38), .6); return bath.f >= 100; });
    bath.done = true; a.o({ e: 'sleep', m: 'cat' });
    const sh = a.prop({ y: 999, draw(c) { c.fillStyle = '#c4c9e4'; c.fillRect(P.x - 9, 34, 18, 4); c.fillStyle = INK; c.fillRect(P.x - 10, 33, 20, 1); c.fillRect(P.x - 1, 0, 3, 33); } });
    for (let i = 0; i < 12; i++) { fx('drop', P.x, 42, 4, { w: 10, vy: 90, vx: 2, life: .9, g: 60 }); if (i % 3 === 0) Snd.play('splash'); bath.foam.splice(0, 4); await a.w(.11); }
    a.rm(sh); bath = null; P.inTub = null;
    stat('clean', 100); stat('happy', 10); grow(15); ev('bath'); refresh(); Snd.play('magic'); fx('spark', P.x, P.y - 22, 12, { w: 20, h: 16 });
    if (tub) { P.y = tub.y + 8; P.oy = 0; await a.hop(1, 16); }
    a.o({ e: 'wow', m: 'o' }); await a.t(.7, () => { P.ox = Math.round(Math.sin(T * 60) * 2); if (Math.random() < .5) fx('drop', P.x, P.y - 20, 1, { vx: 60, g: 100, w: 14 }); }); P.ox = 0;
    a.o({ e: 'happy', m: 'open', a: 'up' }); a.say(pick(['Скриплю от чистоты!', 'Я сияю!', 'Пахну как печенька'])); await a.hop(2);
  }).then(ok => { bath = null; P.inTub = null; });
}
function addFoam(x, y, n) { if (!bath || bath.done) return; bath.foam.push([Math.round(x - P.x), Math.round(y - P.y), ri(2, 4)]); if (bath.foam.length > 60) bath.foam.shift(); bath.f += n; bath.rub = .5; }
function heal() {
  const p = S.pet;
  if (p.st === 0) return toast('Яйцо здорово. Тук-тук!');
  if (p.sleep) return toast('Тсс, питомец спит');
  run(async a => {
    if (!p.sick) { a.o({ e: 'smug', m: 'flat' }); a.say(pick(['Я здоров как огурец', 'Пилюли только по рецепту', 'Померь температуру плите'])); await a.t(.9, f => { P.k = Math.sin(f * 20); }); P.k = 0; return; }
    const pill = a.prop({ y: 999, x: P.x + 40, z: 50, draw(c) { c.drawImage(uiCv('pill'), Math.round(this.x) - 8, Math.round(P.y - this.z)); } });
    a.o({ e: 'wow', m: 'sad' }); a.say('Оно горькое?..'); await a.t(.9, f => { pill.x = P.x + 40 * (1 - f); pill.z = 50 - 32 * f + Math.sin(f * 3) * 10; });
    a.rm(pill); Snd.play('eat'); a.o({ e: 'dizzy', m: 'wavy', red: 1 }); await a.t(.8, () => { P.ox = Math.round(Math.sin(T * 60)); }); P.ox = 0;
    p.sick--; if (!p.sick) { Snd.play('magic'); fxh('spark', 10, { w: 16 }); fxh('heart', 4); a.say('Я снова в строю!'); a.o({ e: 'star', m: 'big', a: 'up' }); stat('happy', 10); await a.hop(3); }
    else { a.say('Фу. Ещё одну, наверное'); a.o({ e: 'sad', m: 'tongue' }); await a.w(1.2); }
  });
}
let pokes = 0, pokeT = 0;
function poke() {
  const p = S.pet;
  if (p.st === 0) { p.gp += 1.2; Snd.play('knock'); P.wob = .5; fx('spark', P.x, P.y - 20, 2); return; }
  if (P.lock) return;
  if (p.sleep) { fxh('bang'); say(pick(['ммм…', 'щекотно, сплю', 'хр?']), 1.2); return; }
  pokes = T - pokeT < 1.2 ? pokes + 1 : 1; pokeT = T; ev('pet');
  if (pokes === 7) { S.c.gag = S.c.gag || 0; return run(async a => { a.o({ e: 'spiral', m: 'wavy' }); a.say('Всё кр-р-ружится'); Snd.play('fall'); for (let i = 0; i < 4; i++) await a.spin(.35); await a.t(1.2, f => { P.rot = Math.sin(f * 12) * .25 * (1 - f); if (Math.random() < .12) fxh('dizzy', 1, { w: 14, vy: -6 }); }); P.rot = 0; }); }
  if (pokes > 11) { pokes = 0; return run(async a => { a.o({ e: 'angry', m: 'teeth', red: 1 }); a.say('Я вам не кнопка!'); fxh('anger', 4); fxh('smoke', 4); Snd.play('bonk'); await a.t(1, () => { P.ox = Math.round(Math.sin(T * 50) * 2); }); P.ox = 0; }); }
  if (P.busy && pokes > 1) return;
  if (P.busy) return;
  stat('happy', 1.5); grow(1.5);
  Snd.play('pet');
  run(async a => {
    const r = pick([['happy', 'open', 'up'], ['wink', 'tongue', 'wave'], ['heart', 'cat', 'hold'], ['star', 'big', 'out'], ['happy', 'cat', 'face']]);
    a.o({ e: r[0], m: r[1], a: r[2] }); fxh('mini', 3); if (Math.random() < .3) a.say(pick(['Хи-хи!', 'Пик!', 'Щекотно!', 'Ещё!', 'Бип-буп', 'Мяу? Нет. Пук!', 'Ты лучший человек']), 1.3);
    await a.t(.18, f => { P.sx = 1 + .12 * Math.sin(f * 3.14); P.sy = 1 - .12 * Math.sin(f * 3.14); }); P.sx = P.sy = 1; await a.hop(1, 6); await a.w(.3);
  });
}
let strokeAcc = 0;
function stroke(d) {
  if (bath) return;
  if (S.pet.st === 0 || S.pet.sleep || P.lock) return;
  strokeAcc += d;
  if (!P.busy || P.stroking) {
    if (!P.stroking) { P.stroking = true; run(async a => { let last = T; await a.t(8, () => { if (strokeAcc > 0) last = T; a.o({ e: 'happy', m: 'cat', s: 1, k: Math.sin(T * 6) }); return T - last > .5; }); a.o({ e: 'heart', m: 'open', a: 'up' }); await a.hop(1); }).then(() => { P.stroking = false; }); }
    if (strokeAcc > 22) { strokeAcc = 0; stat('happy', 1.2); grow(1); ev('pet'); fxh('heart', 1); Snd.play('pet'); }
  }
}
/* питомца можно поднять и уронить */
function grabPet() { stopActs(); P.grab = true; P.busy = true; Snd.play('boing'); view.style.cursor = 'grabbing'; say(pick(['Уиии!', 'Высоковато…', 'Поставь где взял!']), 1.5); }
function dropPet() { P.grab = false; view.style.cursor = ''; P.fallFrom = P.z; P.falling = true; if (P.z > 40) Snd.play('fall'); }
function landPet() {
  P.falling = false; const h = P.fallFrom; P.z = 0; P.vz = 0; P.busy = false; ev('throw'); Snd.play('land'); fx('dust', P.x, P.y, 6, { vy: -8, vx: 34, life: .5 });
  if (h > 60) { shake = .25; Snd.play('bonk'); gag('pancake'); run(async a => { a.o({ e: 'dizzy', m: 'wavy' }); await a.t(.3, () => { P.sy = .3; P.sx = 1.6; }); await a.w(.5); Snd.play('boing'); await a.t(.5, f => { P.sy = .3 + .7 * f + Math.sin(f * 9) * .2 * (1 - f); P.sx = 1.6 - .6 * f; }); P.sx = P.sy = 1; a.say(pick(['Ещё раз!!!', 'Я блинчик', 'Мягкая посадка'])); a.o({ e: 'star', m: 'big', a: 'up' }); stat('happy', 3); await a.hop(2); }); }
  else run(async a => { a.o({ e: 'happy', m: 'open', a: 'out' }); await a.t(.3, f => { P.sy = 1 - .2 * Math.sin(f * 3.14); P.sx = 1 + .2 * Math.sin(f * 3.14); }); await a.w(.3); });
}
/* засчитать прикол в коллекцию */
function gag(id) { ev('gag'); if (!S.gags[id]) { ev('gagkind'); toast(`Новый прикол: «${GAGN[id]}»`, uiIcon('mask')); coins(10); } if (!S.gags[id] || Math.random() < .08) giveSticker(); S.gags[id] = (S.gags[id] || 0) + 1; grow(5); }

/* ---------- эволюция ---------- */
function nextForm() {
  const p = S.pet, w = p.wear, worn = ['hat', 'eyes', 'neck', 'back'].filter(k => w[k]).length + w.make.length;
  const n = k => (p.act && p.act[k]) || 0;
  if (p.st === 0) return pick(TREE.baby);
  if (p.st === 1) return p.sweets > 2 ? 'barash' : n('bath') > 1 ? 'plyuh' : p.mist < 2 ? 'myakish' : 'kolyuch';
  if (p.st === 2) return n('cook') > 1 ? 'bambusha' : n('town') > 3 ? 'ryzhik' : p.games > 1 ? 'zhuzha' : p.mist < 2 ? 'kotosha' : 'luzhik';
  if (p.ufo) return 'kosmik'; if (n('craft')) return 'bipbop'; if (n('deco') > 1) return 'tortusha'; if (n('wish') > 2) return 'meduzik'; if (n('fit') > 7) return 'arbuzavr';
  if (worn > 2 && w.make.length) return 'edinorog';
  if (p.tot > 5) return 'prizrak';
  return { kotosha: n('pet') > 59 ? 'sovunya' : p.mist < 2 ? 'zvezdokot' : 'zefirka', zhuzha: p.games > 2 ? 'drakosha' : n('toy') > 4 ? 'porhunya' : 'medunya', luzhik: n('bath') > 2 ? 'aksolik' : p.sweets > 3 ? 'gribusha' : 'kvakich', ryzhik: n('battle') > 3 ? 'ognehvost' : 'lunolis', bambusha: n('cook') > 2 ? 'dimsam' : 'oblakun' }[p.sp] || 'kvakich';
}
function evolve() {
  const p = S.pet, to = nextForm(), from = p.sp, egg = p.st === 0;
  P.x = clamp(P.x, 50, 142); P.y = 146; Snd.setSong('');
  return run(async a => {
    const ray = a.prop({ y: P.y - .5, a: 0, draw(c) { if (!this.a) return; c.globalAlpha = this.a; c.fillStyle = '#4a3f96'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffe98a'; for (let i = 0; i < 10; i++) { const t = T * .8 + i * Math.PI / 5; c.beginPath(); c.moveTo(P.x, P.y - 20); c.lineTo(P.x + Math.cos(t) * 260, P.y - 20 + Math.sin(t) * 260); c.lineTo(P.x + Math.cos(t + .3) * 260, P.y - 20 + Math.sin(t + .3) * 260); c.fill(); } c.globalAlpha = 1; } });
    if (egg) { for (let i = 1; i < 4; i++) { P.crack = i; Snd.play('knock'); await a.t(.5, f => { P.rot = Math.sin(f * 25) * .2; }); await a.w(.25); } P.rot = 0; }
    else { a.o({ e: 'wow', m: 'o' }); a.say('Ой, что-то происходит…', 2); await a.t(1.2, () => { P.ox = Math.round(Math.sin(T * 60)); }); P.ox = 0; hideSay(); }
    Snd.play('evo'); await a.t(.6, f => { ray.a = f * .85; });
    const seq = 14; for (let i = 0; i < seq; i++) { P.sil = '#ffffff'; P.form = i % 2 || i === seq - 1 ? to : (from || null); P.eggSil = egg && !(i % 2) && i < seq - 1; fx('spark', P.x, P.y - 20, 2, { w: 28, h: 24 }); await a.w(.34 - i * .02); }
    flash = 1; Snd.play('magic'); P.sil = null; P.eggSil = false; P.form = null; P.crack = 0;
    p.sp = to; p.st = SPEC[to].st; p.gp = 0; p.mist = p.games = p.sweets = 0; p.act = {}; p.kg = Math.max(p.kg, p.st * 2); p.hunger = Math.max(p.hunger, 45); p.happy = Math.max(p.happy, 60);
    const isNew = !S.seen[to]; S.seen[to] = 1; ev('evo'); if (isNew) ev('form'); if (egg && !p.born0) p.born0 = Date.now();
    a.o({ e: 'star', m: 'big', a: 'up' }); fx('spark', P.x, P.y - 20, 16, { w: 30, h: 30 }); fx('heart', P.x, P.y - 30, 8, { w: 26 });
    await a.hop(3, 12); await a.t(.5, f => { ray.a = .85 * (1 - f); });
    P.lock = false; save(); refresh(); evoCard(to, isNew);
  }, { lock: true }).then(() => { P.form = null; P.sil = null; P.eggSil = false; P.crack = 0; Snd.setSong('home'); });
}

/* ---------- перемещения ---------- */
function goHome(room) {
  if (scene === 'home' && S.room === room) return;
  if (P.lock) return;
  if (!S.pet.sleep) stopActs();
  if (House.on) House.off(); scene = 'home'; if (room) S.room = room; edit = edit && { sel: null }; parts = []; P.falling = P.grab = false; P.z = 0; friends = [];
  P.x = clamp(P.x, 30, 160); if (P.x > W) P.x = 96; P.y = clamp(P.y, 136, 158); Snd.setSong(S.pet.sleep ? 'night' : 'home'); syncUI(); if (!sheet) renderSheet(true);
  if (S.pet.sleep) { P.inBed = null; sleepNow(); }
}
function nextRoom(d) { if (P.lock || bath || House.on) return; Snd.play('tap'); Swipe.go(d); }
let friends = [];
function goTown() {
  if (P.lock) return;
  if (S.pet.st === 0) return toast('Сначала вылупиться, потом гулять');
  if (S.pet.sleep) return toast('Тсс, питомец спит');
  stopActs(); scene = 'town'; edit = null; parts = []; P.z = 0; P.busy = true; Town.arrive(); banner('Пиксибург'); Snd.setSong('town');
  friends = spawnFriends(); guest = null; S.guest = null;
  syncUI(); if (!sheet) renderSheet(true); ev('town'); say(pick(['Гуляем!', 'Город! Запахи! Витрины!', 'Купишь что-нибудь? Мне. Всё.']));
}
function enterShop(k) {
  stopActs(); scene = 'shop'; shopK = k; P.x = 40; P.y = 150; P.busy = true; parts = []; Snd.play('open'); syncUI();
  Shop.enter(k); say(k === 'market' ? 'Сколько вкусного! К какой полке идём?' : pick(SHOPS[k].hi), 3.5); if (k === 'market') Market.side(); else openSheet(k === 'arcade' ? 'arcade' : 'shop:' + k);
}
function leaveShop() { if (Shop.lock) return; stopActs(); Shop.leave(); sayAt = null; hideSay(); scene = 'town'; P.busy = true; Town.arrive(shopK); P.o = {}; Snd.play('close'); trying = null; closeSheet(true); Snd.setSong('town'); syncUI(); }

/* ---------- обновление ---------- */
function update(dt) {
  if (S && S.pet) wishTick(dt);
  T += dt; irisTick(dt);
  for (const w of tweens.slice()) {
    if (w.my !== undefined && w.my !== tok) { tweens.splice(tweens.indexOf(w), 1); w.rej('cancel'); continue; }
    w.t += dt; const f = Math.min(1, w.t / w.d); let stop = false;
    try { stop = w.fn && w.fn(f) === true; } catch (e) { console.error(e); }
    if (f >= 1 || stop) { tweens.splice(tweens.indexOf(w), 1); w.res(); }
  }
  if (!S || !S.pet) return;
  live(scene === 'game' ? dt * .3 : dt);
  if (sayT > 0 && (sayT -= dt) <= 0) hideSay();
  if (shake > 0) shake -= dt; if (flash > 0) flash -= dt * 1.6; if (P.wob > 0) P.wob -= dt;
  if (P.fxT > 0 && (P.fxT -= dt) <= 0) endFx();
  parts = parts.filter(p => { p.t += dt; if (p.t < 0) return true; p.x += (p.vx + (p.sway ? Math.sin(p.t * 5) * p.sway : 0)) * dt; p.y += p.vy * dt; p.vy += p.g * dt; return p.t < p.life; });
  /* ходьба */
  P.walk = false;
  if (P.tx !== null && !P.grab) {
    const ddx = P.tx - P.x, ddy = P.ty - P.y, d = Math.hypot(ddx, ddy), st = P.speed * dt;
    if (d <= st) { P.x = P.tx; P.y = P.ty; P.tx = P.ty = null; } else { P.x += ddx / d * st; P.y += ddy / d * st; P.walk = true; P.k = Math.sign(Math.round(ddx)); }
  } else if (!P.busy) P.k = 0;
  if (P.falling) { P.vz += 420 * dt; P.z -= P.vz * dt; if (P.z <= 0) landPet(); }
  if (Bal && scene !== 'home') ballAway();
  if (scene === 'game') game && game.update(dt);
  else if (scene === 'town') Town.update(dt);
  else if (scene === 'home') updHome(dt);
  else if (scene === 'shop') Shop.update(dt);
  if (S.pet.st < 4 && S.pet.gp >= NEED[S.pet.st] && scene === 'home' && !P.busy && !edit && !S.pet.sleep && $('#modal').hidden) evolve();
  if ((saveT += dt) > 4) { saveT = 0; liveTick(); Yard.grow(); save(1); Cloud.tick(4); refresh(); }
}
function updHome(dt) {
  const p = S.pet; if (House.on) return House.tick(dt); updGuest(dt); bagTick(); const play = ballTick(dt); if (S.room === 'yard' && !edit && Yard.tick(dt)) return;
  if (isOut(S.room) && Math.random() < dt * 5) {
    if (S.rooms[S.room].wall === 'winter') fx('flake', rnd(0, W), -4, 1, { vy: 18, vx: 4, life: 9, sway: 14 });
    const s = S.rooms[S.room].items.find(i => FURN[i.id].petals); if (s && Math.random() < .25) fx('petal', s.x + rnd(-20, 20), s.y - 44, 1, { vy: 14, vx: 10, life: 4, sway: 18 });
  }
  if ((keys.x || keys.y) && !(Bal && Bal.carry)) { if (!P.busy && p.st > 0 && !edit) { P.tx = null; const sp = P.turbo ? 110 : 52; P.x = clamp(P.x + keys.x * sp * dt, 14, W - 14); P.y = clamp(P.y + keys.y * sp * .7 * dt, 124, 164); P.walk = true; P.k = keys.x; P.idle = 3; } return; }
  if (play || P.busy || p.st === 0 || edit) return;
  P.gagT -= dt; P.idle -= dt;
  if (P.gagT < 0 && $('#modal').hidden && p.st > 0) { P.gagT = rnd(20, 38); if (!p.sick && p.hunger > 15) return randomGag(); }
  if (P.idle < 0 && P.tx === null) {
    P.idle = rnd(1.5, 4.5); const r = Math.random();
    if (r < .2 && !p.sick && !document.body.classList.contains('open')) { const u = S.rooms[S.room].items.filter(i => FURN[i.id].use && !['bed', 'toilet', 'tub'].includes(FURN[i.id].use)); if (u.length) return useItem(pick(u), true); }
    if (r < .75) { P.speed = P.turbo ? 110 : p.sick ? 14 : 28; P.tx = rnd(22, W - 22); P.ty = rnd(134, 160); }
    else if (p.happy > 40 && !p.sick) run(async a => { const m = ri(0, 3); if (m === 0) { a.o({ e: 'happy', m: 'open', a: 'up' }); await a.hop(2, 7); } else if (m === 1) { for (const k of [-1, 0, 1, 0]) { P.k = k; await a.w(.4); } } else if (m === 2) { a.o({ l: 3, e: 'open', m: 'cat' }); await a.w(2.4); } else { a.o({ e: 'wink', a: 'wave', m: 'tongue' }); await a.w(1); } });
  }
}
/* ---------- рисование ---------- */
const shadowCv = {};
function shadow(c, x, y, r) {
  r = Math.max(3, Math.round(r)); const k = shadowCv[r] || (shadowCv[r] = (() => { const q = new G(r * 2 + 2, 9); q.e(r + 1, 4, r, 3.4, '#3a2a6a'); return q.cv(); })());
  c.globalAlpha = .28; c.drawImage(k, Math.round(x - r - 1), Math.round(y - 5)); c.globalAlpha = 1;
}
function mood() {
  const p = S.pet;
  if (p.sleep) return { e: 'sleep', m: 'flat' };
  if (p.sick) return { e: 'dizzy', m: 'wavy' };
  if (p.hunger < 15 || p.happy < 15) return { e: 'sad', m: 'sad' };
  if (p.energy < 15) return { e: 'smug', m: 'flat' };
  if (p.clean < 15) return { e: 'smug', m: 'wavy' };
  return {};
}
let trying = null; // примерка в магазине
function curWear() { const w = S.pet.wear; if (!trying || trying.dye) return w; const o = WEAR[trying.id]; return o.c === 'make' ? { ...w, make: [...new Set([...w.make, trying.id])] } : { ...w, [o.c]: trying.id }; }
function petFrame() {
  const o = P.o, md = mood(), bl = (T % 3.7) < .13;
  const fr = { e: o.e || (bl ? 'blink' : md.e), m: o.m || md.m, a: o.a, l: o.l ?? (P.walk ? 1 + (Math.floor(T * (P.speed > 60 ? 14 : 7)) % 2) : 0), s: o.s ?? (P.walk ? 0 : Math.floor(T * 1.7) % 2), k: o.k ?? P.k, b: P.back && scene === 'town' && !o.e ? 1 : 0, w: Math.floor(T * 2.2) % 4 === 0 ? 1 : 0, red: o.red, rb: Math.floor(T * 5) % 6 };
  if (P.grab || P.falling) Object.assign(fr, { e: 'wow', m: 'o', a: 'up', l: 1 + Math.floor(T * 10) % 2 });
  const dye = trying && trying.dye ? trying.dye : P.rain ? 'rainbow' : S.pet.dye;
  return petSprite(P.form || S.pet.sp, fr, curWear(), dye);
}
function drawPetAt(c) {
  if (P.hide) return;
  const x = Math.round(P.x + P.ox), y = Math.round(P.y - P.z + P.oy), egg = S.pet.st === 0 && !P.form || P.eggSil;
  if (!P.inBed && !P.inTub) shadow(c, P.x + P.ox, P.y, (egg ? 11 : 13) * P.giant * Math.max(.4, 1 - (P.z - P.oy) / 160));
  c.save(); c.imageSmoothingEnabled = false; if (edit) c.globalAlpha = .4; c.translate(x, y);
  const wob = P.wob > 0 ? Math.sin(T * 40) * .14 : 0, r = P.rot + wob;
  if (r) { const m = egg ? 0 : -16; c.translate(0, m); c.rotate(r); c.translate(0, -m); }
  const float = !egg && spec() && spec().float ? Math.round(Math.sin(T * 2.4) * 2) - 3 : 0;
  c.scale(P.sx * P.flip * P.giant, P.sy * P.giant);
  let s;
  if (egg) { const q = Math.floor(T * 1.5) % 2; s = eggSprite(S.pet.egg, P.crack || (S.pet.gp > 9 ? 2 : S.pet.gp > 5 ? 1 : 0)); if (P.sil) s = solid(s, P.sil); c.drawImage(s, -14, -33 + q, 28, 34 - q); }
  else { const hopY = P.walk && P.oy === 0 ? -Math.abs(Math.round(Math.sin(T * (P.speed > 60 ? 22 : 11)) * 2)) : 0; s = petFrame(); if (P.sil) s = solid(s, P.sil); c.drawImage(s, -PCX, -PBY + hopY + float); }
  c.restore();
  if (bath && bath.foam) bath.foam.forEach(([a, b, r]) => { c.fillStyle = '#ffffff'; c.fillRect(x + a - r, y + b - P.oy - r + 1, r * 2, r * 2 - 2); c.fillRect(x + a - r + 1, y + b - P.oy - r, r * 2 - 2, r * 2); c.fillStyle = '#c4ecff'; c.fillRect(x + a, y + b - P.oy + r - 2, r - 1, 1); });
}
const POOP = make(16, 14, g => { g.p(q => { q.e(8, 11, 8, 3.6, '#b07848'); q.e(8, 7.5, 5.6, 3, '#b07848'); q.e(8.5, 4, 3.2, 2.4, '#b07848'); q.r(9, 0, 2, 3, '#b07848'); }); g.r(5, 7, 2, 2, '#ffffff').r(10, 7, 2, 2, '#ffffff'); g.r(6, 8, 1, 1, INK).r(10, 8, 1, 1, INK); g.r(7, 11, 3, 1, INK); });
function itemRect(it) { const o = FURN[it.id]; if (it.s || it.r) { const b = itBox(it); return { x: Math.round(b.x - b.w / 2) - 1, y: Math.round(b.y - b.h / 2) - 1, w: Math.round(b.w) + 2, h: Math.round(b.h) + 2 }; } return { x: Math.round(it.x - o.w / 2) - 1, y: Math.round(it.y - o.h) - 1, w: o.w + 2, h: o.h + 2 }; }
function drawItem(c, it) {
  const o = FURN[it.id], live = o.live, f = Math.floor(T * (o.disco ? 5 : 2.6)), s = furnSprite(it.id, it.off ? 0 : f, it.c), r = itemRect(it), fit = it.s || it.r; let jx = 0, jy = 0;
  if (it.wob) { const w = T - it.wob; if (w > .5 || w < 0) delete it.wob; else jx = Math.round(Math.sin(w * 40) * 2.4 * (1 - w * 2)); } r.x += jx;
  if (it.hopT) { const w = (T - it.hopT) * 3; if (w > 1 || w < 0) delete it.hopT; else jy = -Math.round(Math.sin(w * 3.14) * 7); r.y += jy; }
  /* вещь другого размера или повёрнутая: рисунок пересобран точка в точку */
  if (fit && !live && !o.plot) return drawFit(c, it, o, s, jx, 0, jy);
  if (o.sky) {
    const sk = skySprite(tod(), isWinter()), [a, b, w, h] = o.sky; c.save(); c.beginPath();
    if (it.id === 'window2') c.arc(r.x + 1 + 17, r.y + 1 + 17, 14, 0, 7); else c.rect(r.x + 1 + a, r.y + 1 + b, w, h);
    c.clip(); c.drawImage(sk, 140, 6, w, h, r.x + 1 + a, r.y + 1 + b, w, h);
    if (isWinter()) { c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) c.fillRect(r.x + a + (i * 13 + Math.sin(T + i) * 3) % w, r.y + b + (T * 7 + i * 9) % h, 1, 1); }
    c.restore();
  }
  if (['floor', 'small'].includes(o.c) && !it.onTop && it.y > FY) shadow(c, it.x, it.y, r.w / 2 - 2);
  if (live && fit) { if (live.t === 'plant') return drawFit(c, it, o, plantCv(live, Math.floor(T * 1.6) % 2), jx, 1); const k = itS(it); c.save(); c.translate(r.x, r.y); c.scale(k, k); drawLive(c, live, 0, 0); c.restore(); return; }
  if (live) return drawLive(c, live, r.x, r.y); if (o.plot) return drawPlot(c, o.plot, r.x, r.y);
  if (it.f) { c.save(); c.translate(r.x + s.width, r.y); c.scale(-1, 1); c.drawImage(s, 0, 0); c.restore(); } else c.drawImage(s, r.x, r.y);
  if (it.off) { c.globalAlpha = .34; const k = solid(s, INK); if (it.f) { c.save(); c.translate(r.x + s.width, r.y); c.scale(-1, 1); c.drawImage(k, 0, 0); c.restore(); } else c.drawImage(k, r.x, r.y); c.globalAlpha = 1; }
  if (clAt(o)) { const d = new Date(), h = (d.getHours() % 12 + d.getMinutes() / 60) / 12, m = d.getMinutes() / 60, [u, v] = clAt(o), X = r.x + 1 + (it.f ? o.w - u : u), Y = r.y + 1 + v; [[h, 4, INK], [m, 6, '#ff4f86']].forEach(([a, l, k]) => { c.fillStyle = k; for (let i = 0; i <= l; i++) c.fillRect(Math.round(X + Math.sin(a * 6.283) * i) - 1, Math.round(Y - Math.cos(a * 6.283) * i), 1, 1); }); }
}
/* где у часов серединка, в точках рисунка */
const clAt = o => o.clock ? [o.w / 2, o.h - 11] : Array.isArray(o.cl) ? o.cl : null;
function drawFit(c, it, o, s, jx, sh, jy = 0) {
  const b = itBox(it), q = itSpr(it, s), X = Math.round(b.x - q.width / 2) + jx, Y = Math.round(b.y - q.height / 2) + jy, k = itS(it);
  if (!sh && ['floor', 'small'].includes(o.c) && !it.onTop && it.y > FY) shadow(c, it.x, it.y, b.w / 2 - 1);
  if (o.sky) { const sk = skySprite(tod(), isWinter()), [a, d, w, h] = o.sky; c.save(); c.translate(b.x + jx, b.y); c.rotate(itR(it) * Math.PI / 180); c.scale(it.f ? -k : k, k); c.translate(-o.w / 2, -o.h / 2); c.beginPath(); if (it.id === 'window2') c.arc(17, 17, 14, 0, 7); else c.rect(a, d, w, h); c.clip(); c.drawImage(sk, 140, 6, w, h, a, d, w, h); if (isWinter()) { c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) c.fillRect(a + (i * 13 + Math.sin(T + i) * 3) % w, d + (T * 7 + i * 9) % h, 1, 1); } c.restore(); }
  c.drawImage(q, X, Y); if (it.off) { c.globalAlpha = .34; c.drawImage(solid(q, INK), X, Y); c.globalAlpha = 1; }
  if (clAt(o)) { const d = new Date(), h = (d.getHours() % 12 + d.getMinutes() / 60) / 12, m = d.getMinutes() / 60, p = itPt(it, ...clAt(o)), n = Math.max(1, Math.round(k)); [[h, 4, INK], [m, 6, '#ff4f86']].forEach(([a, l, e]) => { c.fillStyle = e; const t = a * 6.283 + itR(it) * Math.PI / 180; for (let i = 0; i <= l * k; i++) c.fillRect(Math.round(p[0] + jx + Math.sin(t) * i) - 1, Math.round(p[1] - Math.cos(t) * i), n, n); }); }
}
/* где светится лампа и насколько далеко */
const glowAt = i => { const o = FURN[i.id].glow; if (i.s || i.r) return [...itPt(i, o[0] - 1, o[1] - 1), o[2] * itS(i)]; const r = itemRect(i); return [r.x + (i.f ? FURN[i.id].w - o[0] : o[0]), r.y + o[1], o[2]]; };
function sortKey(it, all) {
  const o = FURN[it.id]; it.onTop = false;
  if (o.c === 'small') for (const b of all) if (FURN[b.id].c === 'floor' && b.y > it.y) { const r = itemRect(b); if (it.x > r.x && it.x < r.x + r.w && it.y >= r.y - 2) { it.onTop = true; return b.y + .3; } }
  return it.y;
}
function drawHome(c) {
  const R = S.rooms[S.room], g = outOf(S.room), yd = g === 2;
  c.drawImage(roomBg(R.wall, R.floor, g, g ? tod() : ''), 0, 0); if (yd) Yard.ground(c);
  const of = t => R.items.filter(i => FURN[i.id].c === t);
  of('wall').forEach(i => drawItem(c, i)); of('rug').sort((a, b) => a.y - b.y).forEach(i => drawItem(c, i));
  if (R.items.some(i => FURN[i.id].disco) && P.dance) discoLights(c);
  const z = []; if (yd) Yard.zs(z, c);
  R.items.forEach(i => { const t = FURN[i.id].c; if (!i.hide && (t === 'floor' || t === 'small')) z.push([sortKey(i, R.items), () => drawItem(c, i)]); });
  S.poops.filter(p => p.r === S.room).forEach(p => z.push([p.y, () => { shadow(c, p.x, p.y, 7); c.drawImage(POOP, p.x - 9, p.y - 15 + (Math.floor(T * 2 + p.x) % 2)); if (Math.random() < .01) fx('stink', p.x, p.y - 14, 1, { vy: -10, vx: 3, life: 1.4 }); }]));
  const py = P.inBed ? P.inBed.y - .1 : P.inTub ? P.inTub.y - .1 : P.y + (P.zadd || 0);
  z.push([py, () => {
    if (P.inBed) { const b = P.inBed, r = itemRect(b); drawItem(c, b); const s = P.oy; P.oy = -Math.round(8 * itS(b)); c.save(); c.beginPath(); c.rect(r.x - 6, 0, r.w + 12, b.r ? H : Math.round(b.y - (FURN[b.id].h - 26) * itS(b))); c.clip(); drawPetAt(c); c.restore(); P.oy = s; const sp = furnSprite(b.id), q = b.f ? 7 : 20; c.save(); if (b.r) { /* на боку одеяло не натянешь */ } else if (b.s) { const k = itS(b), X = b.x - FURN[b.id].w / 2 * k, Y = b.y - FURN[b.id].h * k, q = itSpr(b, sp), x0 = Math.round((b.f ? FURN[b.id].w + 2 - 54 : 20) * k), y0 = Math.round(11 * k), w = Math.round(34 * k), h = Math.round(18 * k), ox = Math.round(b.x - q.width / 2), oy = Math.round(itBox(b).y - q.height / 2), sx = Math.round(X) - ox + x0, sy = Math.round(Y) - oy + y0; c.drawImage(q, sx, sy, w, h, ox + sx, oy + sy, w, h); } else if (b.f) { c.translate(r.x + r.w, r.y); c.scale(-1, 1); c.drawImage(sp, 20, 11, 34, 18, 20, 11, 34, 18); } else c.drawImage(sp, 20, 11, 34, 18, r.x + 20, r.y + 11, 34, 18); c.restore(); }
    else drawPetAt(c);
  }]);
  if (Bal) z.push([Bal.held || Bal.carry ? 999 : Bal.y, () => ballDraw(c)]);
  if (guest) z.push([guest.y, () => drawGuest(c)]);
  props.forEach(p => z.push([p.y, () => p.draw(c)]));
  z.sort((a, b) => a[0] - b[0]);
  if (P.inBed) { const i = z.findIndex(q => q[0] === P.inBed.y); if (i >= 0) z.splice(i, 1); }
  z.forEach(q => q[1]());
  if (S.light) R.items.forEach(i => { const o = FURN[i.id].glow; if (!o || i.off) return; const [gx, gy, gr] = glowAt(i); c.fillStyle = '#ffe98a'; [[1, .1], [.6, .12]].forEach(([k, a]) => { c.globalAlpha = a; c.beginPath(); c.arc(gx, gy, gr * k, 0, 7); c.fill(); }); c.globalAlpha = 1; });
  if (edit) drawEdit(c, R);
  drawParts(c); if (S.light) liveMarks(c); if (yd) Yard.over(c);
  if (!S.light) {
    dx.globalCompositeOperation = 'source-over'; dx.clearRect(0, 0, W, H); dx.fillStyle = 'rgba(28,18,82,.66)'; dx.fillRect(0, 0, W, H); dx.globalCompositeOperation = 'destination-out';
    R.items.forEach(i => { const o = FURN[i.id].glow; if (!o || i.off) return; const [gx, gy, gr] = glowAt(i); [[1.5, .28], [1.1, .3], [.7, .4]].forEach(([k, a]) => { dx.globalAlpha = a; dx.beginPath(); dx.arc(gx, gy, gr * k + Math.sin(T * 3) * .6, 0, 7); dx.fill(); }); dx.globalAlpha = 1; });
    c.drawImage(dark, 0, 0); liveMarks(c); parts.filter(p => p.k === 'z').forEach(p => drawPart(c, p));
  }
}
function discoLights(c) { const cs = ['#ff5cb0', '#ffe05c', '#6cc4ff', '#7fe04e', '#b18cff']; c.globalAlpha = .32; for (let i = 0; i < 9; i++) { c.fillStyle = cs[(i + Math.floor(T * 4)) % 5]; const a = T * 1.4 + i * .7; c.beginPath(); c.ellipse(96 + Math.cos(a) * 84, 100 + Math.sin(a * 1.3) * 56, 10, 6, 0, 0, 7); c.fill(); } c.globalAlpha = 1; }
function drawPart(c, p) { if (p.t < 0) return; const s = FX[p.k]; if (p.t > p.life - .3 && Math.floor(p.t * 20) % 2) return; c.drawImage(s, Math.round(p.x - s.width / 2), Math.round(p.y - s.height / 2)); }
function drawParts(c) { parts.forEach(p => drawPart(c, p)); }
function drawEdit(c, R) {
  c.fillStyle = 'rgba(43,29,82,.16)'; for (let x = 8; x < W; x += 16) for (let y = 16; y < H; y += 16) c.fillRect(x, y, 2, 2);
  const it = edit.sel; if (!it || !R.items.includes(it)) return;
  /* выбрали из списка: вещь на миг видна поверх остальных */
  if (edit.hl && T - edit.hl < .9 && Math.floor((T - edit.hl) * 9) % 3 < 2) drawItem(c, it);
  const g = gripsOf(it); if (g) Grip.draw(c, g); else { const r = itemRect(it); c.fillStyle = '#ffffff'; for (let i = -2; i < r.w + 2; i += 4) { c.fillRect(r.x + i, r.y - 2, 2, 1); c.fillRect(r.x + i, r.y + r.h + 1, 2, 1); } for (let i = -2; i < r.h + 2; i += 4) { c.fillRect(r.x - 2, r.y + i, 1, 2); c.fillRect(r.x + r.w + 1, r.y + i, 1, 2); } }
}
const gripsOf = it => it && !FURN[it.id].plot ? Grip.pts(itBox(it), !rough(FURN[it.id])) : null;
let draw = function () {
  const c = cx; c.imageSmoothingEnabled = false;
  const hi = S && S.pet && isHi(); if (hi) { hx.imageSmoothingEnabled = false; const w = worldNow(); if (House.on) House.draw(hx); else if (w) w.draw(hx); else game.draw(hx); irisDraw(hx, VW, VH); }
  else if (S && S.pet) {
    if (scene === 'home') { drawHome(c); if (Swipe.on) Swipe.draw(c); } else if (scene === 'shop') Shop.draw(c); else if (scene === 'game' && game) game.draw(c);
    irisDraw(c, W, H); if (P.glass) P.glass(c);
    if (flash > 0) { c.globalAlpha = Math.min(1, flash); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
  } else c.drawImage(roomBg('meadow', '', true, tod()), 0, 0);
  vx.imageSmoothingEnabled = false;
  const k = view.width / W, s = shake > 0 ? Math.round(rnd(-2, 2)) * k : 0;
  const m = hi ? 2 : 1, [lx, ly, lw, lh] = lensRect(); vx.drawImage(hi ? hbuf : buf, lx * m, ly * m, lw * m, lh * m, s, 0, view.width, view.height);
  placeSay();
};
const keys = { x: 0, y: 0 };
