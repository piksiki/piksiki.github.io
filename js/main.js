'use strict';
/* ---------- запуск, ввод, раскладка ---------- */
function layout() {
  const wide = innerWidth >= 700, r = document.body.classList.contains('open') && !wide, dev = $('#dev'), fr = 14 * 2 + 6 * 2;
  const side = wide ? Math.min(420, Math.max(300, innerWidth * .38)) : 0, aw = innerWidth - side - (wide ? 14 + 24 : 16) - fr - 8;
  let used = dev.offsetHeight - $('#screen').offsetHeight + 24; if (r) used += Math.max(230, innerHeight * .34);
  const k = Math.max(1, Math.min(aw / W, (innerHeight - used) / H, 4.4)), d = devicePixelRatio || 1, z = Math.max(2, Math.ceil((k * d - .02) / 2) * 2);
  view.width = W * z; view.height = H * z; view.style.width = Math.floor(W * k) + 'px'; view.style.height = Math.floor(H * k) + 'px'; dev.style.width = Math.floor(W * k) + fr + 8 + 'px'; $('#screen').style.width = Math.floor(W * k) + 'px';
  document.documentElement.style.setProperty('--dh', dev.offsetHeight + 'px'); $('#side').style.maxWidth = wide ? '' : Math.max(330, Math.floor(W * k) + fr + 8) + 'px'; logoFit();
}
const posOf = e => { const r = view.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
let ptr = null, mouse = [-50, -50];
const onPet = (x, y, m = 4) => S.pet && !P.hide && Math.abs(x - P.x) < 17 * Math.max(1, P.giant) + m && y > P.y - P.z + Math.min(0, P.oy) - (S.pet.st ? petH() : 32) * P.giant - m && y < P.y - P.z + P.oy + m;
const itemsAt = (x, y, all) => { const R = S.rooms[S.room], ord = { rug: 0, wall: 1, floor: 2, small: 3 }; return R.items.slice().sort((a, b) => ord[FURN[b.id].c] - ord[FURN[a.id].c] || b.y - a.y).filter(i => { if (i.hide || !all && FURN[i.id].c === 'rug') return false; const r = itemRect(i); return x >= r.x - 1 && x <= r.x + r.w + 1 && y >= r.y - 1 && y <= r.y + r.h + 1; }); };
const itemAt = (x, y, all) => itemsAt(x, y, all)[0];
function touchItem(it) {
  const o = FURN[it.id], id = o.base || it.id; it.wob = T;
  if (o.live) return liveTouch(it); if (o.use === 'tv') return tvTouch(it); if (o.cab) return cabTouch(it);
  if (o.art) { Snd.play('tap'); return artView(o.art); }
  if (o.bouq) { fx('petal', it.x, it.y - o.h * .7, 9, { vy: 12, vx: 14, life: 2, sway: 14, w: o.w / 3 }); Snd.play('magic'); if (S.pet.st && !P.busy) say(pick(['Пахнет праздником!', 'Это мне? Мне!', 'Нюх-нюх. Апчхи!']), 2); return; }
  if (o.glow) { it.off = it.off ? 0 : 1; Snd.tone(it.off ? 420 : 760, .05, 'square', .14); if (!it.off) fx('spark', it.x, it.y - o.h + 8, 4); ev('lamp'); save(); if (!o.use && !o.say) return; }
  if (o.use && !S.pet.sleep) return useItem(it);
  if (touchDecor(it)) return;
  if (id === 'clock') { say(`Сейчас ${new Date().toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' })}`, 2); Snd.play('call'); }
  else if (['plant1', 'tree', 'flowers', 'flowerbed'].includes(id)) { fx('leaf', it.x, it.y - o.h * .6, 7, { vy: 10, g: 20, life: 1.6, sway: 14, w: o.w / 3 }); Snd.play('rub'); if (id === 'tree' && Math.random() < .35 && (!S.appT || Date.now() - S.appT > 6e4)) { S.appT = Date.now(); S.food.strawb = (S.food.strawb || 0) + 1; toast('С яблони упала… клубника?!', src(foodSprite('strawb'))); } }
  else if (id === 'sakura') { fx('petal', it.x, it.y - 44, 16, { vy: 12, vx: 20, life: 3, sway: 18, w: 22 }); Snd.play('magic'); }
  else if (id.startsWith('window')) { say(pick(['Там погода!', 'Вижу соседа. Он видит меня', { night: 'Звёздочки!', day: 'Солнышко!', dawn: 'Рассвет!', dusk: 'Закат!' }[tod()]]), 1.6); Snd.play('tap'); }
  else Snd.play('place');
}
view.addEventListener('pointerdown', e => {
  Snd.init(); if (!S || !S.pet || !$('#modal').hidden) return; const [x, y] = posOf(e); mouse = [x, y]; try { view.setPointerCapture(e.pointerId); } catch (_) { /* не критично */ } ptr = { x, y, x0: x, y0: y, t: T, mv: 0 };
  if (scene === 'game') return game && !game.ended && game.down(x, y, e.pointerId, e.pointerType);
  if (scene === 'shop') return Shop.tap(x, y);
  if (scene === 'town') { Town.held = { x, y, t: T }; return Town.tap(x * 2 + Cam.x, y * 2 + Cam.y); }
  if (edit) {
    const s = edit.sel, g = gripsOf(s), h = g ? Grip.hit(g, x, y, e.pointerType) : -1; if (h >= 0) { Grip.start(g, h, x, y, s.s || 100, s.r || 0); ptr.grip = 1; return; }
    /* нажали на выбранную ещё раз: если не потянут, возьмём ту, что под ней */
    const L = itemsAt(x, y, true), old = L.includes(s), it = old ? s : L[0]; if (old) ptr.next = L[(L.indexOf(s) + 1) % L.length]; if (it !== s) painting = false; edit.sel = it || null; if (it) { ptr.it = it; ptr.dx = it.x - x; ptr.dy = it.y - y; Snd.play('tap'); } if (it !== s) renderSheet(); return;
  }
  if (House.on) { ptr = null; return House.tap(x, y); } if (Swipe.on) { ptr = null; return; } if (bath) { ptr.b = 1; return; }
  if (Yard.down(x, y)) { ptr.yd = 1; return; }
  if (bagP && !bagP.op && Math.abs(x - bagP.x) < 22 && y > bagP.y - 58 && y < bagP.y + 4) return openBag();
  if (gift && gift.z <= 0 && Math.abs(x - gift.x) < 16 && y > 120 && y < 154) return openGift();
  const pp = S.poops.find(p => p.r === S.room && Math.abs(p.x - x) < 11 && y > p.y - 17 && y < p.y + 4); if (pp) return cleanPoop(pp);
  if (ballDown(x, y)) { ptr.ball = 1; return; }
  if (onPet(x, y)) { ptr.pet = 1; return; }
  if (guest && Math.abs(x - guest.x) < 17 && y < guest.y + 3 && y > guest.y - 50) return tapGuest();
  ptr.tap = 1;
});
view.addEventListener('pointermove', e => {
  if (!S || !S.pet) return; const [x, y] = posOf(e), px = mouse[0], py = mouse[1]; mouse = [x, y]; if (scene === 'game') return game && !game.ended && game.move(x, y, e.pointerId);
  if (scene === 'town') { if (Town.held) { Town.held.x = x; Town.held.y = y; } return; }
  if (scene === 'shop') { if (Shop.k === 'market') Market.move(x, y); return; }
  if (scene === 'home' && bath && !bath.done) { if (onPet(x, y, 10)) { const d = Math.hypot(x - px, y - py); if (d > .6 && d < 60) { addFoam(x + rnd(-4, 4), y + rnd(-4, 4), Math.min(2.4, d * .16)); if (Math.random() < .25) { Snd.play('rub'); fx('bubs', x, y, 1, { vy: -14 }); } } } return; }
  if (House.on) { view.style.cursor = House.hover(x, y) ? 'pointer' : 'default'; return; } if (ptr && ptr.yd) return Yard.move(x, y);
  if (ptr && ptr.sw) { const n = performance.now(); if (n - ptr.st > 16) { ptr.vx = (x - ptr.x) / (n - ptr.st) * 1000; ptr.st = n; ptr.x = x; } return Swipe.move(x - ptr.x0); }
  if (!ptr) { if (scene === 'home') view.style.cursor = Yard.mode === 'can' && S.room === 'yard' ? 'none' : bath ? 'none' : edit ? gripsOf(edit.sel) && Grip.cur(gripsOf(edit.sel), x, y) || (itemAt(x, y, true) ? 'move' : 'default') : onPet(x, y) ? 'grab' : itemAt(x, y) ? 'pointer' : 'default'; return; }
  if (ptr.ball) return ballMove(x, y);
  const d = Math.hypot(x - ptr.x, y - ptr.y); ptr.mv += d; ptr.x = x; ptr.y = y;
  /* повели пальцем вбок: листаем комнаты */
  if (ptr.tap && Math.abs(x - ptr.x0) > 12 && Math.abs(x - ptr.x0) > Math.abs(y - ptr.y0) * 1.7 && Swipe.start()) { ptr.sw = 1; ptr.st = performance.now(); ptr.vx = 0; return Swipe.move(x - ptr.x0); }
  if (edit && ptr.grip && edit.sel) { const i = edit.sel, [s, r] = Grip.pull(x, y); itSet(i, s, r); slSet('s', i.s || 100); slSet('r', i.r || 0); return; }
  if (edit && ptr.it) { const it = ptr.it; ptr.moved = ptr.mv > 3; if (!ptr.moved) return; it.x = Math.round(x + ptr.dx); it.y = Math.round(y + ptr.dy); itFix(it); return; }
  if (P.grab) { P.x = clamp(x, 14, W - 14); P.z = clamp(P.y - y - 8, 0, 130); return; }
  if (ptr.pet && S.pet.st > 0 && !S.pet.sleep && !P.lock) { if (ptr.y0 - y > 20 && y < P.y - petH() - 4) { P.stroking = false; grabPet(); return; } if (onPet(x, y, 10)) { ptr.str = 1; stroke(d); } }
});
const endPtr = e => {
  Town.held = null;
  if (scene === 'game' && game && game.multi) { ptr = null; return game.up(e.pointerId); }
  if (!ptr) return; const p = ptr; ptr = null; if (scene === 'game') return game && !game.ended && game.up(); if (scene === 'shop' && Shop.k === 'market') return Market.up(); if (p.ball) return ballUp(); if (p.yd) return Yard.up(); if (p.sw) return Swipe.end(performance.now() - p.st > 120 ? 0 : p.vx);
  if (P.grab) return dropPet(); if (edit) { if (p.grip) { Grip.g = null; if (edit.sel) edit.sel.wob = T; Snd.play('place'); ev('move'); save(); return; } if (p.next && p.next !== edit.sel && !p.moved) { painting = false; edit.sel = p.next; edit.hl = T; renderSheet(); return; } if (p.moved) { ev('move'); const on = snapShelf(p.it); if (on) { fx('mini', p.it.x, p.it.y, 3); } p.it.wob = T; Snd.play('place'); save(); } return; } if (scene !== 'home') return;
  if (p.pet && !p.str && p.mv < 10) return poke();
  if (p.tap && p.mv < 10 && !P.lock) { const it = itemAt(p.x, p.y); if (it) return FURN[it.id].plot ? Yard.tapBed(it, p.x) : touchItem(it); if (p.y > FY + 6 && !S.pet.sleep && S.pet.st > 0 && !bath) { stopActs(); P.speed = 60; P.tx = clamp(p.x, 14, W - 14); P.ty = clamp(p.y, 126, 164); P.idle = 4; fx('dust', p.x, p.y, 2, { vy: -4, life: .4 }); } }
};
view.addEventListener('pointerup', endPtr); view.addEventListener('pointercancel', endPtr);
/* клавиатура и три кнопки корпуса */
const KM = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'upk', ArrowDown: 'downk', KeyA: 'left', KeyD: 'right', KeyW: 'upk', KeyS: 'downk' }, held = new Set();
const axes = () => { keys.x = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0); keys.y = (held.has('downk') ? 1 : 0) - (held.has('upk') ? 1 : 0); };
addEventListener('keydown', e => {
  if (e.target.matches('input,textarea')) { if (e.key === 'Enter' && e.target.id === 'pname') $('#mbox .acts:last-child .btn').click(); return; } if (e.key === 'Escape') { if (!$('#modal').hidden) return; return House.on ? House.pickRoom(S.room) : Yard.mode ? Yard.set('') : sheet ? closeSheet() : scene !== 'home' && $('#exit').click(); } if (!$('#modal').hidden) return;
  const k = KM[e.code]; if (k) { if (e.target.closest('#sbody,#stabs')) return; e.preventDefault(); if (!held.has(k) && scene === 'game' && game && !game.ended) game.key(k); if (!held.has(k) && House.on) House.key(k); held.add(k); axes(); } else if ((e.code === 'Space' || e.key === 'Enter') && !e.target.closest('button')) { e.preventDefault(); if (e.repeat) return; Snd.init(); if (scene === 'game' && game && !game.ended) game.key('ok'); else if (worldNow()) worldNow().key(); else if (House.on) House.key('ok'); else if (scene === 'home') poke(); }
});
addEventListener('keyup', e => { const k = KM[e.code]; if (k) { held.delete(k); axes(); } }); addEventListener('blur', () => { held.clear(); axes(); });
const hold = (id, k, tap) => { const b = $(id); b.addEventListener('pointerdown', () => { Snd.init(); if (scene === 'game' || worldNow()) { held.add(k); axes(); if (scene === 'game' && game && !game.ended) game.key(k); } }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, () => { held.delete(k); axes(); })); b.addEventListener('click', () => { if ((scene === 'home' || scene === 'shop') && !worldNow()) { Snd.play('tap'); tap(); } }); };
hold('#ba', 'left', () => { selI = (selI + 1) % ICONS.length; syncUI(); }); hold('#bc', 'right', () => { if (sheet) closeSheet(); selI = -1; syncUI(); });
$('#bb').addEventListener('click', () => { Snd.init(); if (scene === 'game' && game && !game.ended) game.key('ok'); else if (worldNow()) worldNow().key(); else if (House.on) House.key('ok'); else if (scene === 'home') { if (selI >= 0) ICONS[selI][4](); else poke(); } });
$('#modal').addEventListener('pointerdown', () => Snd.init());

/* мочалка и ладошка в комнате */
const SPONGE = make(20, 14, g => { g.p(q => q.rr(0, 2, 20, 11, '#ffe05c', 3)); [[4, 5], [9, 8], [14, 5], [6, 10], [15, 10]].forEach(([x, y]) => g.r(x, y, 2, 2, '#e8b52e')); g.p(q => { q.e(5, 1, 3, 3, '#fff'); q.e(11, 0, 4, 3, '#fff'); }, { sh: .1 }); });
const HAND = make(16, 16, g => g.p(q => { q.rr(3, 6, 11, 9, '#ffe0c8', 3); [4, 7, 10].forEach((x, i) => q.rr(x, i === 1 ? 0 : 1, 3, 9, '#ffe0c8')); q.rr(0, 7, 5, 4, '#ffe0c8'); }));
const draw0 = draw;
draw = function () { const c = cx; draw0(); let s = null; if (scene === 'home' && S) { if (bath && !bath.done) s = SPONGE; else if (P.stroking && ptr) s = HAND; } if (s) { const z = view.width / W; vx.drawImage(s, Math.round(mouse[0] - s.width / 2) * z, Math.round(mouse[1] - s.height / 2) * z, s.width * z, s.height * z); if (bath) { const f = Math.min(1, bath.f / 100); vx.fillStyle = INK; vx.fillRect(56 * z, 36 * z, 80 * z, 9 * z); vx.fillStyle = '#fff'; vx.fillRect(57 * z, 37 * z, 78 * z, 7 * z); vx.fillStyle = '#6cc4ff'; vx.fillRect(57 * z, 37 * z, Math.round(78 * f) * z, 7 * z); } }
  const l = $('#labels'); if (l && !l.hidden) { const k = view.clientWidth / W, L = labelList(); [...l.children].forEach((b, i) => { const s = L[i]; if (!s) return; const x = s.x * k; b.style.left = x + 'px'; b.style.top = s.y * k + 'px'; b.style.visibility = x < 26 || x > view.clientWidth - 26 || s.y < 6 || s.y > H - 10 || iris ? 'hidden' : ''; }); }
};
/* сохранение можно просто бросить мышкой на игру */
addEventListener('dragover', e => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
addEventListener('drop', e => { const f = e.dataTransfer && e.dataTransfer.files[0]; if (!f) return; e.preventDefault(); if (!noSave) readSave(f).then(m => { if (m) toast(m); }); });

/* ---------- старт ---------- */
function begin() {
  parts = []; props = []; friends = []; guest = null; gift = null; bagP = null; bath = null; scene = 'home'; edit = null; sheet = null; trying = null; Object.assign(P, { x: 96, y: 148, z: 0, form: null, sil: null, gagT: 14, fxT: 0, giant: 1, turbo: 0, rain: 0, grab: false, falling: false, stroking: false }); document.body.classList.remove('open'); S.guest = null;
  fillQuests(); Snd.mode = S.sound; const h = offline(); resetPose(); P.busy = P.lock = false; refresh(); syncUI(); renderSheet(true); layout(); save(); keepSave();
  if (S.pet.sleep) { if (S.pet.energy >= 100) wake(true); else sleepNow(); } else Snd.setSong('home'); if (h > .5 && S.pet.st) setTimeout(() => say(h > 8 ? 'Ты вернулся!!! Я считал пылинки!' : 'О! Я скучал!', 3), 600); if (S.pet.st) setTimeout(dropGift, 2500);
}
function boot(id) { noSave = true; stopActs(); if (game) endGame('home'); const d = load(id); noSave = false; if (!d) { if (S) regMine(S); return toast('Это сохранение не открылось'); } S = d; Prof.cur = id; if (!Prof.list.includes(id)) Prof.list.push(id); saveProf(); hideModal(); begin(); Cloud.st = ''; Cloud.at = 0; Cloud.wait = 0; setTimeout(() => Cloud.back(), 0); }
buildUI(); logos(); layout(); window.pixiesReady = 1; addEventListener('resize', layout); if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
if (Prof.cur && ls.get(SKEY(Prof.cur))) boot(Prof.cur); if (!S) { const o = Prof.list.find(i => load0(i)); if (o) boot(o); } if (!S) startScreen();
addEventListener('visibilitychange', () => { if (document.hidden) { save(1); Cloud.hide(); } else Cloud.back(); }); addEventListener('pagehide', () => { save(1); Cloud.hide(); }); addEventListener('hashchange', () => { if (/^#m/.test(location.hash)) Move.start(); else Cloud.hash(); }); if (!Move.start()) Cloud.hash();
let last = performance.now(), acc = 0;
function frame(n) { requestAnimationFrame(frame); acc = Math.min(.1, (n - last) / 1000); last = n; if (banT > 0) { banT -= acc; if (banT <= 0) $('#ban').hidden = true; } update(acc); draw(); Snd.tick(); }
requestAnimationFrame(frame);
