'use strict';
/* ---------- кукольный домик: весь дом в разрезе; и листание комнат пальцем ---------- */
/* снимок комнаты без питомца */
function still(r) {
  const o = newCanvas(W, H), c = o.getContext('2d'), R = S.rooms[r], of = t => R.items.filter(i => FURN[i.id].c === t && !i.hide), z = [];
  c.drawImage(roomBg(R.wall, R.floor, outOf(r), isOut(r) ? tod() : ''), 0, 0); if (r === 'yard') Yard.ground(c);
  of('wall').forEach(i => drawItem(c, i)); of('rug').sort((a, b) => a.y - b.y).forEach(i => drawItem(c, i));
  [...of('floor'), ...of('small')].forEach(i => z.push([sortKey(i, R.items), () => drawItem(c, i)])); S.poops.filter(p => p.r === r).forEach(p => z.push([p.y, () => c.drawImage(POOP, p.x - 9, p.y - 15)])); if (r === 'yard') Yard.blades(z, c);
  z.sort((a, b) => a[0] - b[0]).forEach(q => q[1]()); return o;
}
/* комнаты на рисунке 384×336, каждая ровно вдвое меньше настоящей; у дворов обрезаны края */
const HPL = { bed: [95, 124, 96], bath: [193, 124, 96], living: [95, 212, 96], kitchen: [193, 212, 96], garden: [3, 212, 86], yard: [295, 212, 86] };
const HNB = { bed: { right: 'bath', downk: 'living' }, bath: { left: 'bed', downk: 'kitchen' }, living: { left: 'garden', right: 'kitchen', upk: 'bed' }, kitchen: { left: 'living', right: 'yard', upk: 'bath' }, garden: { right: 'living', upk: 'bed' }, yard: { left: 'kitchen', upk: 'bath' } };
const House = {
  on: false, pic: {}, hov: null, hop: null, go: false,
  open() {
    if (scene !== 'home' || this.on || P.lock || bath || Swipe.on || iris || !$('#modal').hidden) return; if (sheet) closeSheet(true); Yard.set(''); if (!S.pet.sleep) stopActs(); hideSay(); parts = []; this.pic = {}; ROOMS.forEach(r => { this.pic[r] = still(r); }); this.bg = null; this.on = true; this.go = true; this.hov = S.room; P.busy = true; Snd.play('open'); syncUI();
    const l = lens = this.eye(S.room); tween(.55, f => { const e = EASE(f); l.k = 4 - 3 * e; }).then(() => { if (lens === l) lens = null; this.go = false; });
  },
  eye(r) { const [x, y, w] = HPL[r]; return { x: (x + w / 2) / 2, y: (y + 42) / 2, k: 4 }; },
  off() { if (!this.on) return; this.on = this.go = false; this.hop = null; lens = null; this.pic = {}; this.tags(); if (!S.pet.sleep) P.busy = false; syncUI(); },
  pickRoom(r) {
    if (this.go) return; this.go = true; this.hov = r; const a = HPL[S.room], b = HPL[r], same = r === S.room, from = [a[0] - (96 - a[2]) / 2 + P.x / 2, a[1] + P.y / 2], to = [b[0] + b[2] / 2, b[1] + 74]; Snd.play(same ? 'tap' : 'hop');
    const zoom = () => { Snd.play('open'); const l = lens = { ...this.eye(r), k: 1 }; tween(.5, f => { l.k = 1 + 3 * EASE(f); }).then(() => { const sl = S.pet.sleep; this.off(); if (!same) { goHome(r); if (!sl && S.pet.st) { P.x = 96; P.y = 148; P.idle = 1.2; } } }); };
    if (same || S.pet.sleep) return zoom(); tween(.55, f => { this.hop = [from[0] + (to[0] - from[0]) * f, from[1] + (to[1] - from[1]) * f - Math.sin(f * 3.14) * 46]; }).then(() => { Snd.play('land'); zoom(); });
  },
  at(x, y) { x *= 2; y *= 2; return ROOMS.find(r => { const [a, b, w] = HPL[r]; return x >= a && x < a + w && y >= b - 2 && y < b + 100 - (b < 200 ? 14 : 0); }); },
  tap(x, y) { const r = this.at(x, y); if (r) this.pickRoom(r); else if (!this.go) this.pickRoom(S.room); },
  hover(x, y) { const r = this.at(x, y); if (r && !this.go) this.hov = r; return r; },
  key(k) { if (k === 'ok') return this.pickRoom(this.hov || S.room); const n = HNB[this.hov || S.room][k]; if (n && !this.go) { this.hov = n; Snd.play('tap'); } },
  /* что в комнате требует внимания */
  mark(r) { if (S.poops.some(p => p.r === r)) return POOP; const l = S.rooms[r].items.map(i => FURN[i.id].live).find(l => l && needy(l)); if (l) return l.t === 'plant' ? DROPB : BANG; if (r === 'yard') return Yard.mark(); return null; },
  back() {
    const win = isWinter(), t = tod(), n = t === 'night', q = new G(384, 336), T1 = c => n ? mix(c, '#2a2570', .5) : t === 'dusk' ? mix(c, '#ff9a7a', .14) : c, [a, b] = skyPal(new Date().getHours());
    for (let y = 0; y < 300; y++) { q.r(0, y, 384, 1, mix(a, b, Math.floor(y / 300 * 9) / 9)); } if (n) for (let i = 0; i < 70; i++) q.r((i * 71) % 384, (i * 37) % 150, 1 + (i % 7 === 0), 1 + (i % 7 === 0), i % 3 ? '#ffffff' : '#ffe98a'); q.e(336, 40, 17, 17, n ? '#fff1b8' : '#fff1a8'); if (n) q.e(329, 35, 14, 14, mix(a, b, .1));
    const cl = (x, y) => { const c = T1('#ffffff'); q.e(x, y, 20, 8, c); q.e(x + 17, y - 6, 15, 11, c); q.e(x + 34, y + 1, 17, 7, c); }; cl(24, 58); cl(268, 84); cl(22, 130); const g1 = win ? '#e4f0fb' : '#9adf8a', g2 = win ? '#f6fbff' : '#86d674'; q.e(40, 240, 90, 60, T1(g1)); q.e(344, 240, 90, 66, T1(g1)); q.r(0, 298, 384, 38, T1(g2));
    for (let i = 0; i < 60; i++) { const x = i * 53 % 384, y = 304 + i * 17 % 30; q.r(x, y, 3, 1, T1(win ? '#d4e6f6' : '#66c058')); }
    /* тропинка, стены, крыша с чердаком */
    q.p(z => z.poly([[176, 300], [206, 300], [232, 336], [150, 336]], T1('#f6e0b0')), { o: T1('#c79a66') }); q.p(z => z.r(238, 40, 20, 50, '#e0907a')); q.p(z => z.r(234, 36, 28, 7, '#fff4e0'));
    q.p(z => z.r(90, 118, 204, 184, '#fff0dc')); const R0 = '#ff8fb4'; q.p(z => { z.poly([[192, 18], [306, 112], [306, 122], [78, 122], [78, 112]], R0); z.on(k => { for (let j = 0, y = 26; y < 122; j++, y += 9) { k.r(70, y, 240, 1, dk(R0, .28)); k.r(70, y + 1, 240, 2, lt(R0, .25)); for (let x = 70 + j % 2 * 7; x < 310; x += 14) k.r(x, y - 8, 1, 8, dk(R0, .2)); } }); });
    q.p(z => z.poly([[192, 52], [250, 104], [250, 116], [134, 116], [134, 104]], '#c98a52')); q.on(z => { for (let y = 58; y < 116; y += 8) z.r(134, y, 116, 1, '#a86a3a'); }); q.p(z => z.r(132, 113, 120, 5, '#e8b888')); q.p(z => z.e(192, 74, 9, 9, n ? '#fff1a8' : '#bfeaff')); q.r(191, 65, 2, 18, INK).r(183, 73, 18, 2, INK);
    [[146, 104, '#6fb8e8'], [162, 106, '#ffd23f']].forEach(([x, y, c]) => q.p(z => z.r(x, y, 13, 113 - y, c))); q.p(z => { z.e(228, 106, 7, 7, '#c98a4b'); z.e(223, 99, 2.6, 2.6, '#c98a4b'); z.e(233, 99, 2.6, 2.6, '#c98a4b'); }); q.r(225, 104, 2, 2, INK).r(230, 104, 2, 2, INK);
    if (win) q.p(z => { z.poly([[192, 14], [212, 31], [200, 37], [192, 30], [183, 38], [172, 31]], '#ffffff'); z.rr(76, 108, 26, 7, '#ffffff', 2); z.rr(282, 108, 26, 7, '#ffffff', 2); }, { sh: .08 });
    const o = newCanvas(384, 336), x = o.getContext('2d'); x.drawImage(q.cv(), 0, 0); x.drawImage(KITTY, 182, 100); return o;
  },
  /* названия комнат: настоящие кнопки поверх рисунка, чтобы читались и на телефоне */
  tags() {
    let e = $('#htags'); if (!e) { if (!this.on) return; e = document.createElement('div'); e.id = 'htags'; $('#screen').append(e); e.innerHTML = ROOMS.map(r => { const [x, y, w] = HPL[r]; return `<button type="button" data-r="${r}" style="left:${(x + w / 2) / 3.84}%;top:${(y < 200 ? y + 78 : y + 97) / 3.36}%">${RN[r]}</button>`; }).join(''); e.onclick = q => { const b = q.target.closest('button'); if (b) { Snd.init(); this.pickRoom(b.dataset.r); } }; }
    const on = this.on && !this.go; if (e.hidden === on) e.hidden = !on; if (on && this.tg !== this.hov) { this.tg = this.hov; [...e.children].forEach(b => b.classList.toggle('on', b.dataset.r === this.hov)); }
  },
  tick() { /* питомец ждёт, пока выбирают комнату */ },
  draw(c) {
    const bg = this.bg || (this.bg = this.back()); c.drawImage(bg, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    for (const r of ROOMS) { const [x, y, w] = HPL[r]; c.fillStyle = INK; c.fillRect(x - 1, y - 1, w + 2, 86); c.drawImage(this.pic[r], 96 - w, 0, w * 2, 168, x, y, w, 84); }
    const a = HPL[S.room], X = this.hop ? this.hop[0] : a[0] - (96 - a[2]) / 2 + P.x / 2, Y = this.hop ? this.hop[1] : a[1] + P.y / 2; if (!S.pet.st) c.drawImage(eggSprite(S.pet.egg, 0), X - 8, Y - 18, 16, 18); else { const s = petSprite(S.pet.sp, S.pet.sleep ? { e: 'sleep' } : { s: Math.floor(T * 1.7) % 2, e: this.hop ? 'star' : (T % 3.7) < .13 ? 'blink' : undefined, m: this.hop ? 'big' : undefined, a: this.hop ? 'up' : undefined }, S.pet.wear, S.pet.dye); c.drawImage(s, X - PCX * .6, Y - PBY * .6, s.width * .6, s.height * .6); } c.imageSmoothingEnabled = false;
    if (!this.hop) { const ay = Y - (S.pet.st ? petH() * .6 : 18) - 18 + Math.floor(T * 5) % 3 * 2; c.drawImage(ARROWD, Math.round(X) - 6, Math.round(ay)); }
    for (const r of ROOMS) { const [x, y, w] = HPL[r], on = this.hov === r; if (on) { c.fillStyle = Math.floor(T * 4) % 2 ? '#ffd23f' : '#ffffff'; c.fillRect(x - 1, y - 1, w + 2, 2); c.fillRect(x - 1, y + 83, w + 2, 2); c.fillRect(x - 1, y - 1, 2, 86); c.fillRect(x + w - 1, y - 1, 2, 86); } const m = this.mark(r); if (m) c.drawImage(m, x + w - m.width - 2, y + 2 + Math.round(Math.sin(T * 4) * 1.6)); }
    drawParts(c); this.tags();
  }
};

/* ---- листание: комната едет за пальцем, соседняя выглядывает сбоку ---- */
const Swipe = {
  on: false, dx: 0, L: null, n: 0, tmp: newCanvas(W, H),
  near(d) { return ROOMS[(ROOMS.indexOf(S.room) + d + ROOMS.length) % ROOMS.length]; },
  start() { if (P.lock || bath || edit || House.on || scene !== 'home') return false; if (!S.pet.sleep) stopActs(); hideSay(); this.on = true; this.dx = 0; this.L = {}; Yard.sync(); return true; },
  side(d) { return this.L[d] || (this.L[d] = still(this.near(d))); },
  move(dx) { this.dx = clamp(dx, -W, W); },
  end(v) { const d = this.dx < -44 || v < -260 && this.dx < 0 ? 1 : this.dx > 44 || v > 260 && this.dx > 0 ? -1 : 0; if (d) this.slide(d); else this.slide(0); },
  slide(d) { const a = this.dx, b = -d * W, n = ++this.n; this.d = d; if (d) Snd.play('rub'); tween(Math.max(.1, Math.abs(b - a) / W * .32), f => { if (n === this.n) this.dx = a + (b - a) * EASE(f); }).then(() => { if (n === this.n) this.done(); }); },
  done() { const d = this.d; this.n++; this.on = false; this.dx = 0; this.L = null; if (!d) return Yard.sync(); goHome(this.near(d)); if (!S.pet.sleep && S.pet.st) { P.x = d > 0 ? 16 : W - 16; P.tx = d > 0 ? 62 : 130; P.ty = P.y; P.speed = 62; P.idle = 3; } },
  go(d) { if (this.on) { if (!this.d) return; this.done(); } if (this.start()) this.slide(d); },
  draw(c) { const t = this.tmp.getContext('2d'), x = Math.round(this.dx); t.drawImage(buf, 0, 0); c.fillStyle = INK; c.fillRect(0, 0, W, H); c.drawImage(this.tmp, x, 0); if (x) c.drawImage(this.side(x < 0 ? 1 : -1), x < 0 ? x + W + 3 : x - W - 3, 0); }
};
