'use strict';
/* ---------- чек из супермаркета: печатается построчно, внизу чёрно-белый рисунок и три строчки стихов ---------- */
/* термопечать: из цветной картинки остаются только чёрные точки */
function thermal(cv) {
  const { width: w, height: h } = cv, o = newCanvas(w, h), x = o.getContext('2d'), a = cv.getContext('2d').getImageData(0, 0, w, h), d = a.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const p = (j * w + i) * 4, k = d[p + 3] / 255, l = ((d[p] * .3 + d[p + 1] * .59 + d[p + 2] * .11) * k + 255 * (1 - k)) / 255;
    const on = l < .36 || l < .56 && (i + j) % 2 === 0 || l < .7 && j % 2 === 0 && (i + j / 2) % 2 === 0 || l < .82 && j % 2 === 0 && (i + j) % 4 === 0; d[p] = 38; d[p + 1] = 36; d[p + 2] = 44; d[p + 3] = on ? 255 : 0;
  }
  x.putImageData(a, 0, 0); return o;
}
const AW = 132, AH = 82;
const aPet = (c, sp, x, y, o = {}, wear, dye) => c.drawImage(petSprite(sp, o, wear, dye), x - PCX, y - PBY);
const aMe = (c, x, y, o) => aPet(c, S.pet.sp, x, y, o, S.pet.wear, S.pet.dye);
const aGood = (c, id, x, y, k = 1) => { const s = trim(goodSprite(id)); c.drawImage(s, Math.round(x - s.width * k / 2), Math.round(y - s.height * k), s.width * k, s.height * k); };
const aFill = (c, col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const aSteam = (c, x, y) => { c.fillStyle = INK; for (let i = 0; i < 14; i++) c.fillRect(Math.round(x + Math.sin(i * .7) * 2.4), y - i, 2, 1); };
const aGround = (c, y = 72) => { c.fillStyle = INK; for (let x = 4; x < 128; x += 1) if (x % 9 < 7) c.fillRect(x, y, 1, 1); };
/* [три строчки, рисунок] */
const RART = [
  [['Тележка полна.', 'В списке был только хлеб.', 'Хлеб мы забыли.'], c => { aGround(c); aMe(c, 32, 72, { e: 'happy', m: 'open', a: 'right', l: 1, k: 1.5 }); c.drawImage(CARTB, 52, 28); ['cake', 'carrot', 'donut', 'milk', 'icecream'].forEach((g, i) => aGood(c, g, 72 + i % 3 * 14, 60 - (i / 3 | 0) * 13)); c.drawImage(CARTF, 52, 28); }],
  [['Рисовая гора.', 'Путник смотрит на вершину', 'и хочет кусать.'], c => { c.fillStyle = '#9a9a9a'; pix(c, 100, 22, 14); c.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; for (let r = 18; r < 23; r++) c.fillRect(Math.round(100 + Math.cos(a) * r), Math.round(22 + Math.sin(a) * r), 1, 1); } c.drawImage(make(88, 62, g => { g.p(q => { q.poly([[36, 2], [52, 2], [87, 52], [82, 61], [6, 61], [1, 52]], '#ffffff'); }, { sh: 0 }); g.p(q => q.r(27, 38, 34, 23, '#3a3a44'), { sh: 0 }); for (let i = 0; i < 26; i++) g.r(14 + i * 23 % 58, 14 + i * 17 % 40, 2, 1, i % 26 && Math.abs(14 + i * 23 % 58 - 44) < (14 + i * 17 % 40) * .55 ? '#a8a8a8' : null); }), 20, 10); aGround(c); aMe(c, 22, 78, { b: 1 }); }],
  [['Кот спит на булке.', 'Ценник на нём не найден.', 'Значит, бесплатный.'], c => { const b = trim(goodSprite('bread')); c.drawImage(b, 66 - b.width * 2, 74 - b.height * 2.6, b.width * 4, b.height * 2.6); c.drawImage(KITTY, 32, 8, KITTY.width * 2.6, KITTY.height * 2.6); [[100, 24, 3], [108, 16, 4], [117, 6, 5]].forEach(([x, y, s]) => { c.fillStyle = INK; c.fillRect(x, y, s, 1); c.fillRect(x, y + s, s, 1); for (let i = 0; i < s; i++) c.fillRect(x + s - 1 - i, y + i, 1, 1); }); aGround(c, 76); }],
  [['Луна, как сырник.', 'Кто-то её надкусил.', 'Я тут ни при чём.'], c => { aFill(c, INK, 3, 2, 126, 76); c.fillStyle = '#fff'; for (let i = 0; i < 34; i++) c.fillRect(6 + i * 37 % 120, 5 + i * 23 % 50, 1 + (i % 7 === 0), 1 + (i % 7 === 0)); pix(c, 88, 32, 25); c.fillStyle = '#c4c4c4'; pix(c, 80, 26, 5); pix(c, 94, 42, 6, 5); pix(c, 97, 22, 3); c.fillStyle = INK; pix(c, 113, 14, 9); pix(c, 104, 8, 7); c.fillStyle = '#fff'; pix(c, 40, 86, 62, 17); aMe(c, 38, 74, { e: 'wink', m: 'cat' }); }],
  [['Горячий рамен.', 'Заходишь просто поесть,', 'остаёшься жить.'], c => { aSteam(c, 22, 26); aSteam(c, 66, 18); aSteam(c, 110, 26); aMe(c, 48, 62, { e: 'happy', m: 'cat', a: 'up' }); aPet(c, 'medunya', 86, 62, { e: 'happy', m: 'open' }); c.drawImage(make(116, 44, g => { g.p(q => { q.poly([[2, 10], [114, 10], [98, 36], [18, 36]], '#ffffff'); q.r(36, 36, 44, 6, '#ffffff'); }, { sh: 0 }); g.p(q => q.rr(0, 5, 116, 7, '#5a5a64', 2), { sh: 0 }); for (let i = 0; i < 9; i++) { const x = 14 + i * 10; g.r(x, 18, 7, 1, INK).r(x, 18, 1, 6, INK).r(x + 6, 18, 1, 4, INK).r(x + 3, 21, 4, 1, INK); } }), 7, 37); }],
  [['Овощи ушли.', 'Сказали, что вернутся', 'в виде салата.'], c => { aGround(c, 74); ['corn', 'carrot', 'tomato', 'cucumb'].forEach((id, i) => { const x = 20 + i * 31, y = 64 - i % 2 * 3; aGood(c, id, x, y, 2); c.fillStyle = '#fff'; c.fillRect(x - 6, y - 20, 13, 8); c.fillStyle = INK; c.fillRect(x - 5, y - 19, 2, 4); c.fillRect(x + 4, y - 19, 2, 4); c.fillRect(x - 1, y - 15, 3, 1); c.fillRect(x - 6, y, 2, 9 - i % 2 * 3); c.fillRect(x - 6, y + 8 - i % 2 * 3, 5, 2); c.fillRect(x + 4, y, 2, 7 + i % 2 * 3); c.fillRect(x + 4, y + 6 + i % 2 * 3, 5, 2); }); }],
  [['Дождь по витрине.', 'Гриб оказался зонтом.', 'Вечером будет суп.'], c => { c.fillStyle = INK; for (let i = 0; i < 52; i++) { const x = i * 41 % 130, y = i * 29 % 66; for (let k = 0; k < 5; k++) c.fillRect(x - (k >> 1), y + k, 1, 1); } c.fillStyle = '#fff'; pix(c, 66, 50, 34, 28); c.drawImage(make(78, 34, g => { g.p(q => q.r(36, 22, 5, 12, '#ffffff'), { sh: 0 }); g.p(q => { for (let y = 0; y < 24; y++) { const w = Math.sqrt(1 - ((24 - y) / 25) ** 2) * 38; q.r(39 - w, y, w * 2, 1, '#6a6a72'); } }, { sh: 0 }); [[22, 12, 5], [40, 6, 5], [57, 14, 5], [38, 18, 4]].forEach(([x, y, r]) => g.e(x, y, r, r * .8, '#ffffff')); }), 27, 4); aMe(c, 66, 74, { e: 'happy', m: 'open', a: 'up' }); aGround(c, 75); }],
  [['Торт был для гостей.', 'Гости так и не узнали,', 'что он вообще был.'], c => { aGround(c, 76); aMe(c, 24, 75, { e: 'star', m: 'big', a: 'up' }); aPet(c, 'zefirka', 108, 75, { e: 'happy', m: 'open', k: -1 }, { hat: 'party' }); c.drawImage(make(50, 56, g => { g.p(q => q.r(23, 2, 4, 12, '#ffffff'), { sh: 0 }); g.r(24, -1, 2, 3, INK); [[13, 13, 24], [7, 27, 36], [1, 41, 48]].forEach(([x, y, w]) => { g.p(q => q.rr(x, y, w, 14, '#ffffff', 2), { sh: 0 }); g.r(x + 1, y + 1, w - 2, 4, '#6a6a72'); for (let i = 2; i < w - 4; i += 6) g.r(x + i, y + 5, 3, 3, '#6a6a72'); }); }), 41, 18); }]
];
const _rart = {}, artCv = i => { const k = i + S.pet.sp + JSON.stringify(S.pet.wear) + S.pet.dye; return _rart[k] || (_rart[k] = (() => { const o = newCanvas(AW, AH); RART[i][1](o.getContext('2d')); return thermal(o); })()); };
let _rlogo; const rcLogo = () => _rlogo || (_rlogo = (() => { const o = newCanvas(140, 48), c = o.getContext('2d'); c.drawImage(make(136, 34, g => { g.p(q => q.rr(0, 0, 136, 33, INK, 7), { sh: 0 }); ptxt(g, 'ВКУСНЯШКА', 53, 10, '#ffffff'); }), 1, 12); c.save(); c.beginPath(); c.rect(0, 0, 140, 44); c.clip(); c.fillStyle = '#fff'; pix(c, 29, 30, 23, 21); aPet(c, 'medunya', 29, 56, { e: 'happy', m: 'open' }, { hat: 'chef' }); c.restore(); return thermal(o); })());
function barcode(n) { const o = newCanvas(120, 20), c = o.getContext('2d'); c.fillStyle = '#26242c'; let x = 2, h = n * 7919 + 13; while (x < 117) { h = (h * 1103515245 + 12345) % 2147483648; const w = 1 + (h >> 8) % 3; c.fillRect(x, 0, w, x < 5 || x > 112 ? 20 : 17); x += w + 1 + (h >> 12) % 2; } return o; }

const Rcpt = {
  h: 0, an: null, sc: 0,
  start(p) { const d = new Date(), z = n => String(n).padStart(2, '0'); S.c.rcpt = (S.c.rcpt || 0) + 1; let a; do a = ri(0, RART.length - 1); while (a === this.lastArt); this.lastArt = a; Object.assign(p, { art: a, no: S.c.rcpt, log: [], when: `${z(d.getDate())}.${z(d.getMonth() + 1)}.${d.getFullYear()}  ${z(d.getHours())}:${z(d.getMinutes())}` }); this.h = 0; this.an = null; },
  im: (c, k = 2, alt = '') => `<img src="${src(c)}" alt="${alt}" style="aspect-ratio:${c.width}/${c.height};width:${c.width * k}px">`,
  ln: (a, b, c = '') => `<p class="${c}"><span>${a}</span><i></i><b>${b}</b></p>`,
  paper(p) {
    const L = this.ln, t = p.total; let h = `${this.im(rcLogo(), 1.6, 'Вкусняшка')}<div class="c">Пиксибург, Главная улица, 1<br>${p.when}</div>${L('Чек', '№ ' + String(p.no).padStart(5, '0'), 'nd')}${L('Кассир', SHOPS.market.boss, 'nd')}<hr>`;
    h += p.log.map(([n, pr]) => L(n, pr)).join('');
    if (p.done) h += `<hr>${L('Товаров', p.n)}${L('Налог на вкусность', Math.max(1, Math.floor(t * .08)))}${L('ИТОГО', t, 'tot')}`;
    if (p.done === 2) h += `${L('Монетами', p.given)}${L('Сдача', p.given - t)}<hr><div class="art">${this.im(artCv(p.art), 2, 'Рисунок на чеке')}</div><div class="c po">${RART[p.art][0].join('<br>')}</div><hr>${this.im(barcode(p.no), 2)}<div class="c">Спасибо! Приходите голодными!</div>`;
    return `<div class="paper${p.torn ? ' torn' : ''}">${h}</div>`;
  },
  view(p) {
    const lcd = p.done === 2 ? p.torn ? 'Пакет ждёт вас дома' : 'Оплачено! Оторвите чек' : p.done ? `К оплате: ${p.total}` : `Пробито ${p.n} из ${Market.cart.length}. Держите палец на ленте: поедет быстрее`;
    const b = p.done === 2 ? p.torn ? btn('rshow', 'Посмотреть чек', 'white') : btn('rtear', 'Оторвать чек', 'mint') : btn('mpaid', p.done ? `Оплатить ${p.total}` : 'Оплатить', 'pink', !p.done);
    return `<div class="rcpt"><div class="rwin" tabindex="0" aria-label="Чек"><div class="rclip">${this.paper(p)}</div></div><div class="prn"><div class="slot"></div><div class="lcd" role="status">${lcd}</div>${b}</div></div>`;
  },
  /* бумага выезжает из принтера ровно на столько, сколько напечатано */
  after() {
    const c = $('.rclip'); if (!c) { this.h = 0; this.an = null; return; } const p = c.firstElementChild, w = c.parentElement, h = p.offsetHeight, now = performance.now(), d = h - this.h; if (!h) return;
    if (d > 0) { const o = this.an, left = o ? Math.max(0, o.d * (1 - (now - o.t) / o.ms)) : 0, D = d + left, ms = clamp(D * 5, 180, 2300); this.an = { d: D, t: now, ms }; for (let i = 0; i < ms / 90; i++) Snd.noise(.045, .05, i * .09, 3400); this.sc = 1e6; } this.h = h;
    w.scrollTop = this.sc; this.sc = w.scrollTop; w.onscroll = () => { this.sc = w.scrollTop; };
    const a = this.an; if (a && now - a.t < a.ms && !matchMedia('(prefers-reduced-motion:reduce)').matches) p.animate([{ transform: `translateY(${a.d}px)` }, { transform: 'none' }], { duration: a.ms, easing: `steps(${Math.max(2, Math.round(a.d / 5))})` }).currentTime = now - a.t;
  },
  tear() { const p = Market.pay; if (!p || p.done !== 2 || p.torn) return; p.torn = 1; this.an = null; Snd.noise(.22, .3, 0, 2600); Snd.noise(.08, .2, .2, 5200); fx('spark', 134, 60, 6, { w: 14 }); renderSheet(); this.show(); },
  show() { const p = Market.pay; if (!p || p.done !== 2) return; modal(`<h2>Ваш чек</h2><div class="rshow">${this.paper({ ...p, torn: 1 })}</div>`, [['В карман', () => {}, 'pink']]); }
};
