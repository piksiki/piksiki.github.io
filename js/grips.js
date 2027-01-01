'use strict';
/* ---------- рамка с ручками и список вещей: общие для ремонта и стола флориста ---------- */
/* Увеличение без каши: снимаем контур, трижды увеличиваем вдвое со сглаживанием углов, а потом берём точки нужного размера и обводим заново */
const _up8 = new Map(), INK32 = 0xff521d2b;
function up8(cv, soft) {
  let u = _up8.get(cv); if (u && u.soft === !!soft) { _up8.delete(cv); _up8.set(cv, u); return u; }
  let w = cv.width, h = cv.height; const W0 = w, H0 = h, im = cvD(cv), d = im.data; let p = new Uint32Array(im.data.buffer.slice(0)); for (let i = 0; i < p.length; i++) if (!d[i * 4 + 3]) p[i] = 0;
  /* m: где у рисунка был внешний контур, там его и вернём. Тонкие линии из одних чернил не трогаем */
  const m = new Uint8Array(w * h);
  if (!soft) {
    const q = p.slice(), at = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? 0 : q[y * w + x];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (at(x, y) !== INK32) continue; const N = [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)]; if (!N.includes(0) || !N.some(v => v && v !== INK32)) continue; p[y * w + x] = 0; for (let b = Math.max(0, y - 2); b <= Math.min(h - 1, y + 2); b++) for (let a = Math.max(0, x - 2); a <= Math.min(w - 1, x + 2); a++) m[b * w + a] = 1; }
  }
  for (let n = 0; n < 3; n++) { const o = new Uint32Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, v = p[i], a = y ? p[i - w] : v, b = x < w - 1 ? p[i + 1] : v, c = x ? p[i - 1] : v, e = y < h - 1 ? p[i + w] : v, j = y * 2 * w * 2 + x * 2; o[j] = c === a && c !== e && a !== b ? a : v; o[j + 1] = a === b && a !== c && b !== e ? b : v; o[j + w * 2] = e === c && e !== b && c !== a ? c : v; o[j + w * 2 + 1] = b === e && b !== a && e !== c ? e : v; } p = o; w *= 2; h *= 2; }
  u = { p, w, h, W0, H0, m, soft: !!soft, fit: new Map() }; _up8.set(cv, u); if (_up8.size > 40) _up8.delete(_up8.keys().next().value); return u;
}
/* deg: поворот, k: размер, soft: контура чернилами нет, f: зеркально */
function fitCv(cv, deg, k, soft, f) {
  const U = up8(cv, soft), key = `${deg},${k},${f ? 1 : 0}`; let o = U.fit.get(key); if (o) return o; const { p, w, h, W0, H0, m } = U, a = -deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  const A = Math.ceil((Math.abs(ca) * W0 + Math.abs(sa) * H0) * k) + 3, B = Math.ceil((Math.abs(sa) * W0 + Math.abs(ca) * H0) * k) + 3; o = newCanvas(A, B); const x = o.getContext('2d'), out = x.createImageData(A, B), q = new Uint32Array(out.data.buffer), n = new Uint8Array(A * B);
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const X = (i + .5 - A / 2) / k, Y = (j + .5 - B / 2) / k, s = X * ca - Y * sa, u = Math.floor(((f ? -s : s) + W0 / 2) * 8), v = Math.floor((X * sa + Y * ca + H0 / 2) * 8); if (u >= 0 && v >= 0 && u < w && v < h) q[j * A + i] = p[v * w + u]; if (!soft) n[j * A + i] = m[clamp(v >> 3, 0, H0 - 1) * W0 + clamp(u >> 3, 0, W0 - 1)]; }
  if (!soft) { const s = q.slice(), c = z => s[z] && s[z] !== INK32; for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const z = j * A + i; if (!s[z] && n[z] && (i && c(z - 1) || i < A - 1 && c(z + 1) || j && c(z - A) || j < B - 1 && c(z + A))) q[z] = INK32; } }
  x.putImageData(out, 0, 0); if (U.fit.size > 16) U.fit.clear(); U.fit.set(key, o); return o;
}

/* ---- размер и поворот вещей в доме ---- */
const itS = it => (it.s || 100) / 100, itR = it => it.r || 0, rough = o => o.live && o.live.t !== 'plant';
/* какие размеры подходят вещи: [меньше нельзя, больше нельзя, шаг] */
const itLim = o => o.plot ? null : rough(o) ? [100, 200, 50] : [Math.min(100, Math.max(40, Math.ceil(160 / Math.min(o.w, o.h)) * 5)), clamp(Math.floor(Math.min(186 / o.w, (o.c === 'wall' ? 104 : 132) / o.h) * 20) * 5, 100, 250), 5];
/* середина и размах вещи с учётом размера и поворота. На полу держим нижний край, на стене и коврах середину */
function itBox(it) { if (FURN[it.id].tex) return rugBox(it); const o = FURN[it.id], k = itS(it), a = itR(it) * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), w = (c * o.w + s * o.h) * k, h = (s * o.w + c * o.h) * k; return { x: it.x, y: it.y - (o.c === 'wall' || o.c === 'rug' ? o.h : h) / 2, w, h }; }
/* точка рисунка вещи (в её точках, от левого верхнего угла) на экране */
function itPt(it, x, y) { const o = FURN[it.id], b = itBox(it), k = itS(it), a = itR(it) * Math.PI / 180, u = (x - o.w / 2) * k * (it.f ? -1 : 1), v = (y - o.h / 2) * k; return [b.x + u * Math.cos(a) - v * Math.sin(a), b.y + u * Math.sin(a) + v * Math.cos(a)]; }
const itSpr = (it, s) => fitCv(s, itR(it), itS(it), FURN[it.id].c === 'rug' || FURN[it.id].soft, it.f);
/* не даём вещи уехать с её места */
function itFix(it) {
  if (FURN[it.id].tex) { it.x = Math.round(clamp(it.x, 6, W - 6)); it.y = Math.round(clamp(it.y, FY + 3, H - 3)); return; }
  const o = FURN[it.id], b = itBox(it), q = b.h / 2, d = it.y - b.y, lim = (v, a, e) => a > e ? (a + e) / 2 : clamp(v, a, e); it.x = Math.round(clamp(it.x, 6, W - 6));
  it.y = Math.round(o.c === 'wall' ? lim(b.y, 6 + q, FY + 6 - q) + d : o.c === 'rug' ? clamp(b.y, FY + 14 - q, H - 1 - Math.min(q, 10)) + d : clamp(it.y, o.c === 'floor' ? FY + 4 : 46, H - 1));
}
function itSet(it, s, r) { const L = itLim(FURN[it.id]); if (!L) return; s = clamp(Math.round(s / L[2]) * L[2], L[0], L[1]); if (s === 100) delete it.s; else it.s = s; if (rough(FURN[it.id])) r = 0; r = Math.round(r); if (r) it.r = r; else delete it.r; itFix(it); }
/* из сохранения: чужие числа приводим к допустимым */
function itTidy(i, q) { const o = FURN[i.id], L = itLim(o), r = {}; if (!L) return r; const s = clamp(Math.round(num0(q.s, 100, 40, 250) / L[2]) * L[2], L[0], L[1]), a = rough(o) ? 0 : Math.round(num0(q.r, 0, -180, 180)); if (s !== 100) r.s = s; if (a) r.r = a; return r; }

/* ---- рамка: четыре уголка меняют размер, кружок поворачивает ---- */
const CORN = make(7, 7, g => { g.p(q => q.r(0, 0, 7, 7, '#ffffff'), { sh: 0 }); g.r(2, 2, 3, 3, '#ff4f86'); });
const HNDL = make(13, 13, g => { g.p(q => q.e(6.5, 6.5, 6, 6, '#ffd23f')); g.a(3, 3, ['.XXX.X.', 'X...XX.', 'X..XXX.', 'X......', 'X.....X', '.XXXXX.'], { X: INK }); });
const Grip = {
  g: null,
  /* b: {x, y} середина и {w, h} размах; turn: можно ли вертеть */
  pts(b, turn) {
    const w = Math.max(28, b.w + 8), h = Math.max(28, b.h + 8), x = b.x - w / 2, y = b.y - h / 2, X = v => clamp(v, 5, W - 6), Y = v => clamp(v, 6, H - 6), c = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, d]) => [X(a), Y(d)]);
    let t = null; if (turn) { const u = y - 11, d = y + h + 11; t = u > 20 ? [X(b.x), u] : d < H - 7 ? [X(b.x), d] : x + w + 12 < W - 7 ? [x + w + 12, clamp(b.y, 22, H - 22)] : [Math.max(8, x - 12), clamp(b.y, 22, H - 22)]; }
    return { f: [x, y, w, h], c, t, b };
  },
  inside(p, x, y) { return Math.abs(x - p.b.x) <= Math.max(5, p.b.w / 2) && Math.abs(y - p.b.y) <= Math.max(5, p.b.h / 2); },
  hit(p, x, y, type) {
    const k = view.clientWidth / W || 2, R = Math.max(5, (type === 'touch' ? 24 : 13) / k), L = p.c.map((q, i) => [Math.hypot(x - q[0], y - q[1]), i]); if (p.t) L.push([Math.hypot(x - p.t[0], y - p.t[1]), 4]); L.sort((a, b) => a[0] - b[0]); const [d, i] = L[0];
    return d < (this.inside(p, x, y) ? Math.min(R, 6) : R) ? i : -1;
  },
  start(p, i, x, y, s, r) { const { x: X, y: Y } = p.b; this.g = { i, X, Y, a: Math.atan2(y - Y, x - X), d: Math.max(5, Math.hypot(x - X, y - Y)), s, r }; Snd.play('tap'); },
  /* новые размер и поворот, пока тянут */
  pull(x, y) {
    const g = this.g; if (g.i < 4) return [g.s * Math.hypot(x - g.X, y - g.Y) / g.d, g.r];
    let r = g.r + (Math.atan2(y - g.Y, x - g.X) - g.a) * 180 / Math.PI; r = Math.round(((r + 540) % 360 - 180) / 5) * 5; for (const v of [0, 90, -90, 180, -180]) if (Math.abs(r - v) < 8) r = v; return [g.s, r];
  },
  cur(p, x, y) { const i = this.hit(p, x, y); return i < 0 ? '' : i === 4 ? 'grab' : i === 0 || i === 3 ? 'nwse-resize' : 'nesw-resize'; },
  draw(c, p) {
    const [x, y, w, h] = p.f.map(Math.round), d = Math.floor(T * 6) % 4; for (let i = 0; i <= w; i++) { c.fillStyle = (i + d) % 4 < 2 ? '#ffffff' : '#ff4f86'; c.fillRect(x + i, y, 1, 1); c.fillRect(x + w - i, y + h, 1, 1); } for (let i = 0; i <= h; i++) { c.fillStyle = (i + d) % 4 < 2 ? '#ffffff' : '#ff4f86'; c.fillRect(x, y + h - i, 1, 1); c.fillRect(x + w, y + i, 1, 1); }
    p.c.forEach(([a, b], i) => { const on = this.g && this.g.i === i; c.drawImage(CORN, Math.round(a) - 4, Math.round(b) - 4 - (on ? 1 : 0)); }); if (p.t) { c.fillStyle = INK; const [a, b] = p.t; for (let i = 0; i < 5; i++) c.fillRect(Math.round(a), Math.round(b + (b < p.b.y ? 6 + i : -6 - i)), 1, 1); c.drawImage(HNDL, Math.round(a) - 7, Math.round(b) - 7); }
  }
};
/* ползунок в панели едет вместе с ручкой */
function slSet(k, v) { const i = document.querySelector(`#sbody input[data-sl="${k}"]`); if (i) { i.value = v; i.nextElementSibling.textContent = SLF[k](v); } }

/* ---- список всего, что лежит на сцене: выбрать или убрать, даже если не видно ---- */
/* L: [картинка, название, выбрано ли] */
let layY = 0, layX = 0;
const layers = (a, x, t, L) => `<div class="lays"><b>${t}</b><div class="layl" id="layl">${L.map(([cv, n, on], i) => `<span class="lay${on ? ' on' : ''}"><button type="button" class="lyb" data-a="${a}:${i}" title="${esc(n)}" aria-label="${esc(n)}" aria-pressed="${!!on}">${zimg(cv, 34, 38)}</button><button type="button" class="lyx" data-a="${x}:${i}" title="Убрать" aria-label="Убрать: ${esc(n)}">×</button></span>`).join('')}</div></div>`;
/* после перерисовки панели возвращаем прокрутку списка и показываем выбранное */
function layFix() { const l = $('#layl'); if (!l) return; const row = l.scrollWidth > l.clientWidth + 2; l.scrollTop = layY; l.scrollLeft = layX; const s = l.querySelector('.on'); if (s && row) { const a = s.offsetLeft - 6, b = s.offsetLeft + s.offsetWidth + 10; if (a < l.scrollLeft) l.scrollLeft = a; else if (b > l.scrollLeft + l.clientWidth) l.scrollLeft = b - l.clientWidth; } else if (s) { const a = s.offsetTop - 6, b = a + s.offsetHeight; if (a < l.scrollTop) l.scrollTop = a; else if (b > l.scrollTop + l.clientHeight) l.scrollTop = b - l.clientHeight + 4; } l.onscroll = () => { layY = l.scrollTop; layX = l.scrollLeft; }; }
