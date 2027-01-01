'use strict';
/* Пиксельный движок: рисуем спрайты кодом, сами делаем тени и контур */
const INK = '#2b1d52';
const $ = s => document.querySelector(s);
const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

const _rgb = {};
function rgb(c) {
  if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
  return _rgb[c] || (_rgb[c] = [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]);
}
function mix(a, b, t) {
  const p = rgb(a), q = rgb(b);
  return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const dk = (c, t = .24) => mix(c, '#4b2a90', t);
const lt = (c, t = .45) => mix(c, '#fffdf2', t);

function newCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

class G {
  constructor(w, h, ox = 0, oy = 0) {
    this.w = w; this.h = h; this.ox = ox; this.oy = oy;
    this.d = new Array(w * h).fill(null);
    this.clip = false;
  }
  s(x, y, c) {
    x = Math.floor(x) + this.ox; y = Math.floor(y) + this.oy;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return this;
    const i = y * this.w + x;
    if (!this.clip || this.d[i]) this.d[i] = c;
    return this;
  }
  r(x, y, w, h, c) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.s(x + i, y + j, c);
    return this;
  }
  /* прямоугольник со скруглёнными углами */
  rr(x, y, w, h, c, k = 1) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const a = Math.min(i, w - 1 - i), b = Math.min(j, h - 1 - j);
      if (a + b >= k) this.s(x + i, y + j, c);
    }
    return this;
  }
  e(cx, cy, rx, ry, c) {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
        const a = (x + .5 - cx) / rx, b = (y + .5 - cy) / ry;
        if (a * a + b * b <= 1) this.s(x, y, c);
      }
    return this;
  }
  l(x0, y0, x1, y1, c, w = 1) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) {
      const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n);
      this.r(x, y, w, w, c);
    }
    return this;
  }
  poly(pts, c) {
    const ys = pts.map(p => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      const xs = [];
      for (let i = 0; i < pts.length; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length], v = y + .5;
        if ((ay <= v && by > v) || (by <= v && ay > v)) xs.push(ax + (v - ay) / (by - ay) * (bx - ax));
      }
      xs.sort((a, b) => a - b);
      for (let i = 0; i + 1 < xs.length; i += 2)
        for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.s(x, y, c);
    }
    return this;
  }
  /* рисунок символами */
  a(x, y, rows, pal) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const c = pal[row[i]];
        if (c) this.s(x + i, y + j, c);
      }
    });
    return this;
  }
  on(fn) { this.clip = true; fn(this); this.clip = false; return this; }
  shade(dt = .2, lts = .4) {
    const { w, h, d } = this, o = d.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!o[i]) continue;
      const dn = y + 1 < h && o[i + w], rt = x + 1 < w && o[i + 1], up = y > 0 && o[i - w], lf = x > 0 && o[i - 1];
      if (!dn || !rt) d[i] = dk(o[i], dt);
      else if (!up || !lf) d[i] = lt(o[i], lts);
    }
    return this;
  }
  outline(c = INK) {
    const { w, h, d } = this, o = d.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (o[i]) continue;
      if ((x > 0 && o[i - 1]) || (x + 1 < w && o[i + 1]) || (y > 0 && o[i - w]) || (y + 1 < h && o[i + w])) d[i] = c;
    }
    return this;
  }
  /* отдельная деталь со своей тенью и контуром */
  p(fn, opt = {}) {
    const q = new G(this.w, this.h, this.ox, this.oy);
    fn(q);
    if (opt.sh !== 0) q.shade(opt.sh, opt.lt);
    if (opt.o !== 0) q.outline(opt.o || INK);
    for (let i = 0; i < q.d.length; i++) if (q.d[i]) this.d[i] = q.d[i];
    return this;
  }
  cv() {
    const c = newCanvas(this.w, this.h), x = c.getContext('2d'), im = x.createImageData(this.w, this.h);
    this.d.forEach((v, i) => {
      if (!v) return;
      const p = rgb(v);
      im.data[i * 4] = p[0]; im.data[i * 4 + 1] = p[1]; im.data[i * 4 + 2] = p[2]; im.data[i * 4 + 3] = 255;
    });
    x.putImageData(im, 0, 0);
    return c;
  }
}
/* спрайт w×h, с запасом 1px под контур */
function make(w, h, fn) {
  const g = new G(w + 2, h + 2, 1, 1);
  fn(g);
  return g.cv();
}
function trim(c) {
  const x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height).data;
  let a = c.width, b = c.height, e = -1, f = -1;
  for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) if (d[(j * c.width + i) * 4 + 3]) {
    if (i < a) a = i; if (i > e) e = i; if (j < b) b = j; if (j > f) f = j;
  }
  if (e < 0) return c;
  const o = newCanvas(e - a + 1, f - b + 1);
  o.getContext('2d').drawImage(c, -a, -b);
  return o;
}
const _tint = new Map();
/* силуэт одного цвета */
function solid(c, col) {
  const k = col; let m = _tint.get(c);
  if (!m) _tint.set(c, m = {});
  if (m[k]) return m[k];
  const o = newCanvas(c.width, c.height), x = o.getContext('2d');
  x.drawImage(c, 0, 0);
  x.globalCompositeOperation = 'source-in';
  x.fillStyle = col; x.fillRect(0, 0, o.width, o.height);
  return m[k] = o;
}

/* мелкие спрайты-частицы */
const FXP = { X: INK, R: '#ff4f86', r: '#ffb0cb', Y: '#ffd23f', y: '#fff1a8', W: '#ffffff', B: '#5cb8ff', b: '#c4ecff', G: '#6bd66b', g: '#c8f5b0', P: '#a97bff', K: '#8a8aa8', O: '#ff9a3d', M: '#8a5a3a', m: '#b98256' };
const FXA = {
  heart: ['.XX.XX.', 'XRRXRRX', 'XRrRRRX', 'XRRRRRX', '.XRRRX.', '..XRX..', '...X...'],
  mini: ['R.R', 'RRR', '.R.'],
  broken: ['.XX.XX.', 'XPPXPPX', 'XPPWPPX', 'XPWPPPX', '.XPWPX.', '..XPX..', '...X...'],
  star: ['...X...', '..XYX..', 'XXXYXXX', 'XYYyYYX', '.XYYYX.', 'XYYXYYX', 'XXX.XXX'],
  spark: ['..W..', '..W..', 'WWYWW', '..W..', '..W..'],
  tiny: ['.W.', 'WWW', '.W.'],
  note: ['..XXX', '..X.X', '..X..', 'XXX..', 'XXX..'],
  note2: ['.XXXXX', '.X...X', '.X...X', 'XX..XX', 'XX..XX'],
  z: ['XXXX', '..X.', '.X..', 'XXXX'],
  bub: ['.bbb.', 'bW..b', 'b...b', 'b...b', '.bbb.'],
  bubs: ['.b.', 'b.b', '.b.'],
  sweat: ['..B..', '.BbB.', '.BbB.', 'BbbBB', '.BBB.'],
  drop: ['.B.', 'BbB', '.B.'],
  dust: ['.WW.', 'WWWW', 'WWWW', '.WW.'],
  smoke: ['.KK.', 'KKKK', 'KKKK', '.KK.'],
  stink: ['.GG.', 'GgGG', 'GGGG', '.GG.'],
  fire: ['..R..', '.ROR.', 'ROYOR', 'ROYOR', '.ROR.'],
  bang: ['XXX', 'XRX', 'XRX', 'XRX', 'XXX', 'XRX', 'XXX'],
  q: ['.XXX.', 'XBBBX', 'XXXBX', '.XBX.', '.XXX.', '.XBX.', '.XXX.'],
  coin: ['.XXXX.', 'XYyYYX', 'XYyOYX', 'XYyOYX', 'XYYYYX', '.XXXX.'],
  flake: ['.W.', 'W.W', '.W.'],
  leaf: ['.GG', 'GgG', 'GG.'],
  petal: ['rr', 'rR'],
  feather: ['..W', '.Wb', 'Wb.', 'b..'],
  anger: ['R.R', '.R.', 'R.R'],
  dizzy: ['..Y..', 'YYYYY', '.YYY.', '.Y.Y.']
};
const FX = {};
for (const k in FXA) { const r = FXA[k]; const g = new G(Math.max(...r.map(s => s.length)), r.length); g.a(0, 0, r, FXP); FX[k] = g.cv(); }

/* ---------- звук: маленький чиптюн ---------- */
const Snd = {
  ac: null, mode: 2, // 2 — всё, 1 — только эффекты, 0 — тишина
  init() {
    if (this.ac) { if (this.ac.state === 'suspended') this.ac.resume().catch(() => {}); return; }
    try {
      this.ac = new (window.AudioContext || window.webkitAudioContext)();
      this.out = this.ac.createGain(); this.out.gain.value = .5; this.out.connect(this.ac.destination);
      this.next = this.ac.currentTime + .1; this.step = 0;
    } catch (e) { this.ac = null; }
  },
  tone(f, d = .1, type = 'square', v = .12, at = 0, to = 0) {
    if (!this.ac || !this.mode) return;
    const t = this.ac.currentTime + at, o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(this.out); o.start(t); o.stop(t + d + .02);
  },
  noise(d = .15, v = .12, at = 0, f = 1200) {
    if (!this.ac || !this.mode) return;
    const n = this.ac.sampleRate * d, b = this.ac.createBuffer(1, n, this.ac.sampleRate), a = b.getChannelData(0);
    for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = this.ac.createBufferSource(), g = this.ac.createGain(), q = this.ac.createBiquadFilter();
    q.type = 'lowpass'; q.frequency.value = f; s.buffer = b; g.gain.value = v;
    s.connect(q); q.connect(g); g.connect(this.out); s.start(this.ac.currentTime + at);
  },
  seq(ns, d = .08, type = 'square', v = .1) { ns.forEach((n, i) => n && this.tone(n, d * 1.4, type, v, i * d)); },
  play(k) {
    const S = this;
    ({
      tap: () => S.tone(880, .05), ok: () => S.seq([660, 880]), no: () => S.seq([240, 180], .1),
      open: () => S.seq([523, 784], .05), close: () => S.seq([784, 523], .05),
      buy: () => S.seq([988, 1319, 1568], .07), coin: () => S.seq([988, 1319], .06),
      eat: () => { S.noise(.08, .2, 0, 2500); S.tone(200, .06, 'square', .08, .03); },
      yum: () => S.seq([523, 659, 784, 1047], .07), yuck: () => S.seq([330, 262, 196], .12, 'sawtooth'),
      pet: () => S.tone(rnd(900, 1300), .09, 'sine', .16, 0, 1700),
      hop: () => S.tone(300, .12, 'square', .07, 0, 620), land: () => S.tone(160, .07, 'triangle', .2),
      fart: () => { S.tone(120, .35, 'sawtooth', .2, 0, 55); S.tone(90, .3, 'square', .1, .05, 50); },
      burp: () => S.tone(150, .4, 'sawtooth', .2, 0, 80),
      sneeze: () => { S.tone(500, .3, 'sine', .1, 0, 900); S.noise(.3, .4, .32, 5000); },
      boing: () => S.tone(180, .3, 'sine', .25, 0, 720), fall: () => S.tone(900, .6, 'square', .08, 0, 110),
      bonk: () => { S.tone(220, .1, 'square', .16, 0, 90); S.noise(.08, .25, 0, 900); },
      ufo: () => { for (let i = 0; i < 10; i++) S.tone(i % 2 ? 520 : 640, .14, 'sine', .09, i * .13); },
      magic: () => S.seq([784, 988, 1175, 1568, 1976, 2349], .06, 'triangle', .14),
      evo: () => S.seq([523, 523, 659, 784, 659, 784, 1047, 1319, 1568], .12, 'square', .1),
      poop: () => { S.tone(320, .16, 'sine', .2, 0, 120); }, flush: () => S.noise(.9, .22, 0, 900),
      splash: () => S.noise(.25, .2, 0, 3000), rub: () => S.noise(.06, .1, 0, 5000),
      sleep: () => S.seq([523, 440, 392, 330], .2, 'sine', .14), sad: () => S.seq([392, 370, 349], .16, 'triangle', .16),
      call: () => S.seq([1047, 0, 1047, 0, 1319], .09), boom: () => S.noise(.6, .5, 0, 600),
      knock: () => { S.tone(170, .06, 'square', .2); S.tone(170, .06, 'square', .2, .16); S.tone(170, .06, 'square', .2, .32); },
      win: () => S.seq([523, 659, 784, 1047, 784, 1047], .1), place: () => S.tone(260, .08, 'triangle', .25, 0, 180)
    }[k] || (() => {}))();
  },
  song: 'home',
  songs: {
    home: { b: .2, m: [72, 0, 76, 0, 79, 0, 76, 0, 77, 0, 81, 0, 79, 0, 0, 0, 74, 0, 77, 0, 81, 0, 77, 0, 76, 74, 72, 0, 74, 0, 0, 0], l: [48, 55, 53, 55, 50, 53, 48, 55] },
    town: { b: .155, m: [79, 0, 79, 81, 83, 0, 79, 0, 84, 0, 83, 81, 79, 0, 76, 0, 77, 0, 77, 79, 81, 0, 77, 0, 79, 0, 76, 74, 72, 0, 0, 0], l: [48, 52, 53, 55, 50, 53, 55, 48] },
    game: { b: .12, m: [76, 76, 0, 76, 0, 72, 76, 0, 79, 0, 0, 0, 74, 0, 77, 0, 81, 81, 0, 81, 0, 77, 81, 0, 83, 0, 79, 0, 76, 0, 72, 0], l: [48, 48, 55, 55, 53, 53, 55, 52] },
    quest: { b: .135, m: [69, 0, 72, 0, 76, 0, 72, 69, 67, 0, 71, 0, 74, 0, 71, 0, 65, 0, 69, 0, 72, 0, 76, 72, 74, 0, 71, 0, 68, 0, 71, 0], l: [45, 52, 43, 50, 41, 48, 40, 47] },
    night: { b: .34, m: [76, 0, 0, 79, 0, 0, 74, 0, 0, 0, 72, 0, 0, 0, 0, 0], l: [48, 53, 50, 55] }
  },
  setSong(n) { if (this.song !== n) { this.song = n; this.step = 0; } },
  tick() {
    if (!this.ac || this.mode < 2 || document.hidden) { if (this.ac) this.next = this.ac.currentTime + .1; return; }
    const s = this.songs[this.song];
    if (!s) return;
    if (this.next < this.ac.currentTime) this.next = this.ac.currentTime + .05;
    while (this.next < this.ac.currentTime + .15) {
      const at = this.next - this.ac.currentTime, n = s.m[this.step % s.m.length], hz = m => 440 * 2 ** ((m - 69) / 12);
      if (n) this.tone(hz(n), s.b * 1.5, 'square', .022, at);
      if (this.step % 4 === 0) this.tone(hz(s.l[(this.step / 4) % s.l.length]), s.b * 3, 'triangle', .07, at);
      if (this.step % 4 === 2) this.tone(hz(s.l[Math.floor(this.step / 4) % s.l.length] + 12), s.b * 1.5, 'triangle', .035, at);
      this.next += s.b; this.step++;
    }
  }
};
