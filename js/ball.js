'use strict';
/* ---------- мяч в комнате: бросок, прыжки по мебели, питомец бегает следом ---------- */
const JUMPER = make(12, 12, g => { g.p(q => { q.e(6, 6, 6, 6, '#7fe04e'); q.on(z => { z.e(3, 9, 4, 3, '#ffe05c'); z.e(10, 4, 3, 3, '#ff7eb0'); }); }); g.r(3, 2, 2, 2, '#ffffff'); });
const BEACHB = make(22, 22, g => { g.p(q => { q.e(11, 11, 11, 11, '#ffffff'); q.on(z => { z.poly([[11, 11], [11, -2], [25, 2]], '#ff5c93'); z.poly([[11, 11], [25, 9], [22, 24]], '#ffd23f'); z.poly([[11, 11], [10, 25], [-3, 20]], '#5cb8ff'); z.poly([[11, 11], [-3, 12], [1, -2]], '#7fe04e'); }); }); g.e(11, 11, 2, 2, '#ffffff'); g.r(5, 4, 3, 2, '#ffffff'); });
const BALLS = { ball: { r: 8, e: .74, g: 430, d: 1 }, jumper: { r: 6, e: .9, g: 470, d: 1, cv: JUMPER }, beach: { r: 11, e: .66, g: 170, d: .55, cv: BEACHB } };
TOY.ball.bl = 'ball'; TOY.ball.d = 'Кидайте по комнате';
Object.assign(TOY, {
  jumper: { n: 'Прыгун', d: 'Скачет и не хочет останавливаться', pr: 50, bl: 'jumper', ic: () => JUMPER },
  beach: { n: 'Надувной мяч', d: 'Большой и летает медленно', pr: 45, bl: 'beach', ic: () => BEACHB }
});
let Bal = null;
const newBall = (k, x, y, z, it) => ({ k, o: BALLS[k], x, y, z, vx: 0, vy: 0, vz: 0, a: 0, sq: 0, it, room: S.room, cv: BALLS[k].cv || furnSprite('ball', 0, it && it.c), touch: 0, goal: ri(4, 7), cd: 0, idle: 0, tr: [] });
function ballOut(k) {
  if (S.pet.st === 0) return toast('Сначала дождитесь, пока вылупится');
  if (S.pet.sleep) return toast('Тсс, питомец спит');
  if (scene !== 'home' || P.lock) return; if (S.pet.energy < 8) return toast('Сил нет совсем. Пора спать');
  ballAway(); stopActs(); if (innerWidth < 700) { closeSheet(true); syncUI(); }
  const it = k === 'ball' && S.rooms[S.room].items.find(i => i.id === 'ball'); if (it) it.hide = 1; Bal = newBall(k, it ? it.x : clamp(P.x + 40, 30, 162), it ? clamp(it.y, 130, 160) : 150, it ? 0 : 90, it || null); Bal.vz = it ? 170 : 0;
  Snd.play('boing'); toast('Схватите мяч и бросьте'); ev('toy'); grow(9); P.idle = 3;
}
function ballAway() {
  const b = Bal; if (!b) return; Bal = null; if (b.it) { delete b.it.hide; if (b.room === S.room) { b.it.x = Math.round(clamp(b.x, 10, W - 10)); b.it.y = Math.round(clamp(b.y, 128, 164)); b.it.wob = T; } }
  if (!P.busy) { P.o = {}; P.oy = 0; P.tx = P.ty = null; P.speed = P.turbo ? 110 : 30; } if (ptr) ptr.ball = 0;
}
/* палец или мышь: взять, вести, отпустить с размаху */
function ballDown(x, y) {
  let b = Bal; if (P.lock) return false;
  if (!b) { const it = itemAt(x, y); if (!it || it.id !== 'ball') return false; it.hide = 1; b = Bal = newBall('ball', it.x, clamp(it.y, 128, 164), Math.max(0, clamp(it.y, 128, 164) - it.y), it); ev('toy'); } else if (Math.hypot(x - b.x, y - (b.y - b.z - b.o.r)) > b.o.r + 8) return false;
  b.held = 1; b.carry = 0; b.idle = 0; b.rest = 0; b.wait = 0; b.hx = x; b.hy = y; b.sm = [[performance.now(), x, y]]; b.x = x; Snd.play('pet'); return true;
}
function ballMove(x, y) { const b = Bal; if (!b || !b.held) return; b.hx = x; b.hy = y; const n = performance.now(); b.sm.push([n, x, y]); while (b.sm.length > 2 && n - b.sm[0][0] > 110) b.sm.shift(); }
function ballUp() {
  const b = Bal; if (!b || !b.held) return; b.held = 0; const n = performance.now(), s = b.sm[0], e = b.sm[b.sm.length - 1], dt = Math.max(.03, (e[0] - s[0]) / 1000), old = n - e[0] > 120; let vx = old ? 0 : (e[1] - s[1]) / dt, vy = old ? 0 : (e[2] - s[2]) / dt; const m = Math.hypot(vx, vy), k = m > 420 ? 420 / m : 1; vx *= k; vy *= k;
  if (m < 14 && !old) { vx = rnd(-60, 60); vy = -230; } b.vx = vx * .8; b.vz = -vy * .85; b.vy = vy < 0 ? vy * .12 : vy * .16; b.thrown = (b.thrown || 0) + 1; b.goal = b.touch + ri(4, 7); if (m > 130) Snd.play('hop');
}
function ballHit(b, v, y) { if (v < 45) return; Snd.tone(150 + b.o.r * 4 + v * .2, .12, 'sine', Math.min(.26, v / 900), 0, 420 + v * .5); b.sq = Math.min(1, v / 260); if (v > 170) fx('dust', b.x, y, 3, { vy: -8, vx: 26, life: .35 }); }
function ballPhys(b, h) {
  const o = b.o, r = o.r, z0 = b.z; b.vz -= o.g * h; const dr = 1 - (1 - o.d) * h; b.vx *= dr; b.vy *= dr; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h; b.a += b.vx * h / r;
  if (b.x < r + 1) { b.x = r + 1; if (b.vx < 0) { ballHit(b, -b.vx, b.y - b.z); b.vx *= -.85; } } if (b.x > W - r - 1) { b.x = W - r - 1; if (b.vx > 0) { ballHit(b, b.vx, b.y - b.z); b.vx *= -.85; } }
  if (b.y < 126) { b.y = 126; const v = Math.abs(b.vy); b.vy = v * .6 + 12; ballHit(b, v * 2, b.y - b.z); if (!isOut(S.room)) { const sy = b.y - b.z - r, w = S.rooms[S.room].items.find(i => { if (FURN[i.id].c !== 'wall') return false; const q = itemRect(i); return b.x > q.x && b.x < q.x + q.w && sy > q.y && sy < q.y + q.h; }); if (w && v > 8) { w.wob = T; Snd.play('knock'); } } }
  if (b.y > 165) { b.y = 165; b.vy = -Math.abs(b.vy) * .6; }
  if (b.y - b.z < r * 2 + 5 && !isOut(S.room)) { b.z = b.y - r * 2 - 5; if (b.vz > 0) { ballHit(b, b.vz, b.y - b.z); b.vz *= -.6; } }
  if (b.vz < 0) for (const i of S.rooms[S.room].items) { const q = FURN[i.id]; if (q.c !== 'floor' || i.hide || Math.abs(b.y - i.y) > 11 || Math.abs(b.x - i.x) > itBox(i).w / 2 + 2) continue; const top = itBox(i).h - (b.y - i.y) * .3 - 2; if (z0 >= top - 1 && b.z < top) { b.z = top; ballHit(b, -b.vz, b.y - top); if (b.vz < -90) { i.wob = T; if (q.glow && !b.lamp) { b.lamp = 1; i.off = i.off ? 0 : 1; Snd.tone(i.off ? 420 : 760, .05, 'square', .14); } } b.vz = Math.max(38, -b.vz * o.e); if (Math.abs(b.vx) < 24) b.vx = (b.x < i.x ? -1 : 1) * 26; } }
  if (b.z <= 0) { b.z = 0; if (b.vz < -34) { ballHit(b, -b.vz, b.y); b.vz *= -o.e; b.vx *= .95; b.vy *= .9; } else { b.vz = 0; const f = Math.max(0, 1 - 1.3 * h); b.vx *= f; b.vy *= f; if (b.y < 138) b.vy += 34 * h; if (Math.abs(b.vx) + Math.abs(b.vy) < 5) b.vx = b.vy = 0; } }
}
function ballSay(L, s = 1.4) { if (T - (Bal.sayT || -9) < 3.5) return; Bal.sayT = T; say(pick(L), s); }
/* возвращает true, когда питомец занят игрой с мячом */
function ballTick(dt) {
  const b = Bal; if (!b) return false; if (edit || bath || S.room !== b.room) { ballAway(); return false; }
  const p = S.pet, on = p.st > 0 && !p.sleep && !P.busy && !P.grab && !P.falling, H = petH(); b.cd -= dt; b.sq = Math.max(0, b.sq - dt * 6); b.idle += dt; if (b.lamp) b.lamp = Math.max(0, b.lamp - dt * 2);
  if (b.held) { const ty = clamp(b.y, 134, 160); b.y = b.hy > ty - b.o.r ? clamp(b.hy + b.o.r, 128, 165) : ty; const tz = Math.max(0, b.y - b.hy - b.o.r); b.a += (b.hx - b.x) * .04; b.x += (clamp(b.hx, b.o.r, W - b.o.r) - b.x) * Math.min(1, dt * 30); b.z += (tz - b.z) * Math.min(1, dt * 30); b.vx = b.vy = b.vz = 0; }
  else if (!b.carry) { const n = Math.max(1, Math.ceil(dt * 120)); for (let i = 0; i < n; i++) ballPhys(b, dt / n); }
  const near = Math.abs(b.x - P.x) < 10 + b.o.r * .6 && Math.abs(b.y - P.y) < 11;
  if (guest && !b.held && !b.carry && b.cd <= 0 && Math.abs(b.x - guest.x) < 14 && Math.abs(b.y - guest.y) < 12 && b.z < 34) { b.cd = .5; b.vx = Math.sign(P.x - guest.x || 1) * rnd(70, 130); b.vz = rnd(150, 210); guest.hi = T + 1.2; Snd.play('boing'); }
  if (!on) {
    if (!b.held && !b.carry && near && b.cd <= 0 && b.z < H && !P.busy && Math.abs(b.vx) + Math.abs(b.vz) > 60) { b.cd = .5; b.vx = -b.vx * .6 || 40; b.vz = 130; P.wob = .3; Snd.play('bonk'); if (p.sleep) fxh('z', 1); }
    if (P.busy) b.idle = Math.min(b.idle, 20); if (b.idle > 45) ballAway(); return false;
  }
  if (p.energy < 8) { P.o = { l: 3, e: 'smug', m: 'flat', k: Math.sign(b.x - P.x) }; P.tx = null; ballSay(['Я судья. Сижу и сужу', 'Ноги кончились'], 2); if (b.idle > 12) ballAway(); return true; }
  if (b.daze > 0) { b.daze -= dt; P.tx = null; P.o = { e: 'dizzy', m: 'wavy' }; P.ox = Math.round(Math.sin(T * 30)); if (b.daze <= 0) P.ox = 0; return true; }
  if (b.pose > 0) b.pose -= dt; P.oy = b.jmp > 0 ? -Math.sin((b.jmp -= dt) / .36 * 3.14) * 13 : 0; if (b.jmp <= 0) P.oy = 0;
  if (b.held) { P.tx = null; const j = Math.abs(b.x - P.x) < 46; P.oy = j ? -Math.abs(Math.sin(T * 7)) * 9 : -Math.abs(Math.sin(T * 5)) * 2; P.o = { e: 'star', m: 'open', a: 'up', k: Math.abs(b.x - P.x) > 8 ? Math.sign(b.x - P.x) : 0, l: j ? 1 + Math.floor(T * 9) % 2 : 0 }; ballSay(['Кидай! Кидай!', 'Мне! Мне!', 'Я готов!'], 1.2); return true; }
  if (b.carry) {
    b.x = P.x + (P.k || 0) * 2; b.y = P.y + .3; b.z = Math.max(5, H * .3 - b.o.r * .5); P.o = { e: 'happy', m: 'cat', a: 'hold' };
    if (b.carry === 1) { P.speed = 62; P.tx = 96; P.ty = 157; b.carry = 2; } else if (b.carry === 2 && P.tx === null) { b.carry = 3; b.wt = 1.5; say(pick(['Ещё! Ещё!', 'Принёс! Кидай!', 'Он мой. Но тебе дам', 'А ты так умеешь?']), 1.8); fxh('heart', 3); } else if (b.carry === 3 && (b.wt -= dt) < 0) { if (b.idle > 38) { say('Фух! Перерыв', 2); ballAway(); return false; } b.carry = 0; b.z = H + 2; b.vz = 190; b.vx = rnd(-24, 24); b.vy = 6; b.cd = .6; b.wait = 1.6; Snd.play('hop'); P.o = {}; }
    return true;
  }
  if (b.wait > 0) { b.wait -= dt; P.o = { e: 'star', m: 'open', k: Math.sign(Math.round((b.x - P.x) / 9)) }; if (!near) return true; }
  if (near && b.cd <= 0 && b.z < H + 5) return ballTouch(b, H);
  if ((b.plan = (b.plan || 0) - dt) <= 0) { b.plan = .16; let q = b; if (b.z > 16) { q = { ...b, tr: null }; for (let i = 0; i < 60 && !(q.vz < 0 && q.z < H); i++) { q.vz -= b.o.g / 40; q.x += q.vx / 40; q.y += q.vy / 40; q.z += q.vz / 40; if (q.x < 10 || q.x > W - 10) q.vx *= -.85; } } P.tx = clamp(q.x - Math.sign(q.x - P.x) * 4, 14, W - 14); P.ty = clamp(q.y + 1, 126, 164); }
  P.speed = P.turbo ? 120 : 74; const d = Math.abs(b.x - P.x); P.o = b.pose > 0 ? b.po : { e: d < 40 ? 'star' : 'open', m: d < 60 ? 'big' : 'open', a: b.z > 24 ? 'up' : undefined, k: P.walk ? P.k : Math.sign(Math.round((b.x - P.x) / 7)) }; if (d > 90) ballSay(['Стой, мячик!', 'Догоню-у-у!', 'Бегу!'], 1.2); return true;
}
function ballTouch(b, H) {
  b.touch++; b.cd = .42; b.pose = .4; P.tx = null; ev('ball'); stat('happy', .8); stat('energy', -.3); const best = b.touch > (S.best.ball || 0); if (best) S.best.ball = b.touch;
  if (b.touch % 10 === 0) { coins(3); toast(`${b.touch} касаний подряд: +3`, src(FX.coin)); fx('star', P.x, head(), 8, { vx: 40 }); Snd.play('ok'); }
  if (b.vz < -270 && b.z > H * .4) { b.daze = .8; Snd.play('bonk'); fx('dizzy', P.x, head() - 6, 4, { vx: 24, vy: -14 }); b.vz = 150; b.vx = pick([-1, 1]) * rnd(50, 90); ballSay(['Ой! Лбом поймал', 'Звёздочки…', 'Так и задумано!']); return true; }
  if (b.touch >= b.goal) { b.carry = 1; b.goal = b.touch + ri(4, 7); Snd.play('yum'); fxh('heart', 3); return true; }
  Snd.play('boing'); fx('star', b.x, b.y - b.z, 3, { vx: 30 });
  if (b.z > H * .45 && Math.random() < .3) { const s = P.x < 96 ? 1 : -1; b.jmp = .36; b.po = { e: 'angry', m: 'teeth', a: 'out', k: s }; b.vx = s * rnd(150, 230); b.vz = rnd(20, 90); b.vy = rnd(-60, 0); b.wait = .35; Snd.play('bonk'); }
  else if (b.z > H * .45) { b.jmp = .36; b.po = { e: 'happy', m: 'big', a: 'out' }; b.vz = b.o.g * rnd(.48, .6); b.vx = clamp((96 - P.x) * .5, -40, 40) + rnd(-46, 46); b.vy = rnd(-16, 16); }
  else { const s = P.x < 60 ? 1 : P.x > 132 ? -1 : pick([-1, 1]); b.po = { e: 'smug', m: 'teeth', a: 'out', l: 1, k: s }; b.vx = s * rnd(90, 190); b.vz = b.o.g * rnd(.34, .52); b.vy = rnd(-34, 10); }
  return true;
}
function ballDraw(c) {
  const b = Bal, r = b.o.r, s = b.cv, x = Math.round(b.x), y = b.y - b.z - r, q = b.held || b.carry ? 0 : b.sq; shadow(c, b.x, b.y, Math.max(3, r * (1 - b.z / 220)));
  const f = Math.abs(b.vx) + Math.abs(b.vz); if (f > 230 && !b.held) { b.tr.push([x, y]); if (b.tr.length > 4) b.tr.shift(); } else b.tr.shift(); b.tr.forEach(([a, d], i) => { c.globalAlpha = .1 + i * .07; c.fillStyle = '#ffffff'; pix(c, a, d, r * (.5 + i * .12)); }); c.globalAlpha = 1;
  c.save(); c.translate(x, Math.round(y + q * r * .3)); c.scale(1 + q * .22, 1 - q * .26); c.rotate(Math.round(b.a / .3927) * .3927); c.drawImage(s, -s.width / 2, -s.height / 2); c.restore();
}
