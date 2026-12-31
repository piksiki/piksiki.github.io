'use strict';
/* Оболочка в духе меню карманных игр нулевых: кружево, вкладки-папки, глянцевые таблетки.
   Рамки рисуются пикселями и растягиваются девятью частями через border-image. */
const Skin = (() => {
  const mix = (a, b, t) => { const [p, q] = [a, b].map(rgb); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const paint = (w, h, at) => { const c = newCanvas(w, h), g = c.getContext('2d'); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = at(x, y); if (k) { g.fillStyle = k; g.fillRect(x, y, 1, 1); } } return `url(${c.toDataURL()})`; };
  /* глубина пикселя внутри скруглённого прямоугольника; r = [верх, низ] */
  const depth = (x, y, w, h, rt, rb) => { x += .5; y += .5; const r = y < h / 2 ? rt : rb, cx = Math.min(x, w - x), cy = Math.min(y, h - y); return cx < r && cy < r ? r - Math.hypot(r - cx, r - cy) : Math.min(cx, cy); };
  /* глянцевая кнопка: обводка, светлый ободок, блик сверху и отсвет снизу */
  const gloss = (o, a, b, { s = 24, rt = 8, rb = 8, foot = 1, flat = 0 } = {}) => paint(s, s, (x, y) => {
    const h = s - foot, d = depth(x, y, s, h, rt, rb); if (d <= 0) return foot && depth(x, y - foot, s, h, rt, rb) > 0 ? mix(o, '#101850', .35) : null; if (d < 1.1) return o;
    const t = y / h, base = mix(a, b, Math.round(t * 6) / 6); if (d < 2.2) return mix(base, '#ffffff', t < .5 ? .75 : .3); if (flat) return base; if (t < .42 && d > 2.6) return mix(base, '#ffffff', .42); if (t > .8) return mix(base, '#ffffff', .22); return base;
  });
  /* кружевная рамка: фестоны с дырочками, внутри тонкая линия */
  const lace = (o, l, hole, inn) => { const inside = (x, y) => { const q = v => 4 + 8 * Math.round((v - 4) / 8), cl = v => Math.max(4, Math.min(44, v)); if (x >= 4 && y >= 4 && x < 44 && y < 44) return 1; const X = x + .5, Y = y + .5; return [[cl(q(X)), 4.2], [cl(q(X)), 43.8], [4.2, cl(q(Y))], [43.8, cl(q(Y))]].some(([a, b]) => Math.hypot(X - a, Y - b) < 4.1); };
    return paint(48, 48, (x, y) => { if (!inside(x, y)) return null; if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => x + a < 0 || y + b < 0 || x + a > 47 || y + b > 47 || !inside(x + a, y + b))) return o; const e = Math.min(x, y, 47 - x, 47 - y); if (e < 7) { const m = v => (v % 8 === 3 || v % 8 === 4); return (e === 3 || e === 4) && m(x) && m(y) ? hole : l; } if (e === 7) return inn; return null; }); };
  const V = {
    lace: lace('#6f86d6', '#ffffff', '#a9d8f4', '#8fb4ec'), panel: gloss('#4a57b4', '#9aa6ee', '#8490e2', { s: 32, rt: 10, rb: 10, foot: 0, flat: 1 }),
    tile: gloss('#3f4fae', '#e2f1ff', '#b4d2f7', { s: 20, rt: 5, rb: 5 }), tileon: gloss('#c2631a', '#fff3b0', '#ffc93f', { s: 20, rt: 5, rb: 5 }), card: gloss('#8fa6e4', '#ffffff', '#e6f3ff', { s: 20, rt: 5, rb: 5, foot: 0, flat: 1 }),
    orange: gloss('#a8520c', '#ffc04a', '#f08a14'), blue: gloss('#1e5fa8', '#5cc0f4', '#2288d8'), pink: gloss('#a82a70', '#ff9ccc', '#ee5a9c'), white: gloss('#4c78c8', '#ffffff', '#c4e2fa'), red: gloss('#9c1c34', '#ff7a88', '#d82a48'),
    pill: gloss('#4c8cd4', '#ffffff', '#cde9fc', { s: 24, rt: 9, rb: 9, foot: 0 }), pillon: gloss('#1c4c94', '#3f8ce0', '#1f62bc', { s: 24, rt: 9, rb: 9, foot: 0, flat: 1 }), dark: gloss('#ffffff', '#5a68c8', '#3f4ca6', { s: 24, rt: 8, rb: 8, foot: 0, flat: 1 }), bubble: gloss('#4a57b4', '#ffffff', '#f0f8ff', { s: 20, rt: 6, rb: 6, foot: 1, flat: 1 }),
    argyle: paint(24, 24, (x, y) => { const d = Math.abs(x - 11.5) + Math.abs(y - 11.5), e = Math.min(x, 23 - x) + Math.min(y, 23 - y); return Math.abs(d - 11.5) < .8 ? '#ffffff' : d < 2 ? '#ffffff' : e < 2 ? '#a4dcf6' : d < 11 ? '#c6ebfb' : '#b6e3f8'; }),
    soft: paint(16, 16, (x, y) => (x + y) % 16 < 1 || (x - y + 16) % 16 < 1 ? '#f4fbff' : '#e2f4fd'),
    track: gloss('#4a57b4', '#dcecfb', '#ffffff', { s: 10, rt: 4, rb: 4, foot: 0, flat: 1 })
  };
  const T5 = { pink: ['#c04890', '#ff9ed6', '#f070b4'], yellow: ['#b88410', '#ffe88c', '#f6c83c'], teal: ['#208c88', '#8cecd8', '#48c8b4'], green: ['#4c9028', '#c0f08c', '#88d048'], violet: ['#6a50b8', '#ccb8ff', '#9c84ec'], sel: ['#4a78c8', '#ffffff', '#d4ecfc'] };
  for (const k in T5) { V['t-' + k] = gloss(...T5[k], { s: 24, rt: 8, rb: 0, foot: 0 }); V['b-' + k] = gloss(...T5[k], { s: 24, rt: 0, rb: 8, foot: 0 }); }
  /* рука-указатель */
  const H = ['...XX...........', '..XWWX..........', '..XWWX..........', '..XWWX..........', '..XWWXXX........', '..XWWXWWXXX.....', '..XWWXWWXWWXX...', '.XXWWWWWXWWXWX..', 'XWXWWWWWWWWXWX..', 'XWWWWWWWWWWWWX..', 'XWWWWWWWWWWWWX..', '.XWWWWWWWWWWWX..', '..XWWWWWWWWWX...', '..XXXXXXXXXXX...', '..XPPPPPPPPPX...', '..XXXXXXXXXXX...'];
  const col = { X: '#3f4fae', W: '#ffffff', P: '#ff9ed6' }, hand = paint(16, 16, (x, y) => col[H[y][x]]), hand2 = paint(32, 32, (x, y) => col[H[y >> 1][x >> 1]]), side = paint(16, 16, (x, y) => col[H[15 - x][y]]);
  const st = document.documentElement.style; for (const k in V) st.setProperty('--s-' + k, V[k]); st.setProperty('--hand', side); st.setProperty('--cur', `${hand2} 7 1,pointer`);
  return V;
})();
