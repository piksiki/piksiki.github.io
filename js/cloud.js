'use strict';
/* ---------- облако: один питомец на всех устройствах ---------- */
/* адрес проекта Supabase и его публичный ключ (sb_publishable_…, не секретный). Пусто: облако выключено, игра хранится только в браузере */
const CLOUD = { url: 'https://vmjlevadchmhxcquojxj.supabase.co', key: 'sb_publishable_LfaXBJYBYFETC-3_N01F6w_slKQi6iW' };
/* 256 слов: код питомца из четырёх байт превращается в четыре слова. Порядок не менять! */
const CWORD = `котик пончик радуга облако ежик карамель звезда кнопка пирожок лисенок ракета варенье бантик сырник панда мармелад
хомяк ватрушка комета зефир пингвин блинчик фонарик малина утенок вафля снежок леденец зайка кексик луна ириска
бублик тигренок солнце шоколад совенок печенье зонтик вишня щенок пряник капелька клубника мышонок тортик варежка банан
жираф кисель искорка персик слоненок плюшка колокол груша енот пастила свисток ананас белка крендель гирлянда арбуз
коала рогалик ромашка дыня черепаха желе тюльпан лимон дельфин мороженое одуванчик апельсин осьминог халва василек мандарин
медуза сухарик подсолнух киви креветка баранка ландыш манго улитка коврижка пион абрикос бабочка компот кактус ежевика
стрекоза какао листик черника светлячок молоко желудь голубика кузнечик сметана шишка брусника пчелка творожок грибочек крыжовник
муравей сыр клевер смородина кенгуру булочка травинка облепиха фламинго оладушек веточка финик попугай вареник росинка инжир
синичка пельмень сугроб кокос воробей омлет сосулька орешек снегирь котлета льдинка миндаль дятел картошка метель фисташка
ласточка морковка ветерок арахис лебедь огурчик туманчик каштан журавль помидор дождик тыква пеликан горошек лужица редиска
тюлень кукуруза ручеек капуста морж салатик озеро укроп кит супчик волна перчик краб макарон ракушка чеснок
гусенок лапша песчинка имбирь дракон кашка островок корица единорог мюсли кораблик ваниль гномик сэндвич парусник мята
робот пицца якорь фиалка волшебник чипсы маяк сахар принцесса попкорн компас мед рыцарь тефтель карта сироп
пират йогурт сундук глазурь фея суфле монетка крем самокат безе мячик эклер велосипед трюфель кубик нуга
паровоз козинак матрешка щербет вагончик драже юла цукат трактор тянучка гармошка лукум автобус бисквит барабан тирамису
подушка шарик тапочек воланчик одеялко ведерко пижама лопатка носочек панамка шапка качели шарфик карусель валенок горка`.split(/\s+/);

/* QR-код: байтовый режим, уровень L, версии 1–5 (до 106 знаков) */
function qrCode(text) {
  const by = [...new TextEncoder().encode(text)], CAP = [19, 34, 55, 80, 108], EC = [7, 10, 15, 20, 26], v = CAP.findIndex(c => by.length + 2 <= c); if (v < 0) return null;
  const n = 21 + v * 4, D = [], bits = []; const put = (x, k) => { for (let i = k - 1; i >= 0; i--) bits.push(x >> i & 1); }; put(4, 4); put(by.length, 8); by.forEach(b => put(b, 8)); put(0, 4);
  for (let i = 0; i < bits.length; i += 8) D.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let p = 0xec; D.length < CAP[v]; p ^= 0xec ^ 0x11) D.push(p);
  const all = [...D, ...qrEcc(D, EC[v])], M = Array.from({ length: n }, () => Array(n).fill(0)), F = M.map(r => r.slice()), set = (x, y, b) => { if (x < 0 || y < 0 || x >= n || y >= n) return; M[y][x] = b ? 1 : 0; F[y][x] = 1; };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  [[3, 3], [n - 4, 3], [3, n - 4]].forEach(([a, b]) => { for (let y = -4; y < 5; y++) for (let x = -4; x < 5; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); set(a + x, b + y, d !== 2 && d !== 4); } });
  if (v) for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) set(n - 7 + x, n - 7 + y, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  const fmt = m => { const d = 8 | m; let r = d; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; const b = (d << 10 | r) ^ 0x5412, g = i => b >> i & 1; for (let i = 0; i < 6; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) set(n - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, n - 15 + i, g(i)); set(8, n - 8, 1); };
  fmt(0); let i = 0; for (let r = n - 1; r > 0; r -= 2) { if (r === 6) r = 5; for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) { const x = r - j, y = (r + 1 & 2) ? k : n - 1 - k; if (!F[y][x]) { M[y][x] = i < all.length * 8 ? all[i >> 3] >> 7 - (i & 7) & 1 : 0; i++; } } }
  const MK = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
  const flip = m => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!F[y][x] && !MK[m](x, y)) M[y][x] ^= 1; };
  const bad = () => { let s = 0, dk = 0; for (let a = 0; a < n; a++) for (const at of [b => M[a][b], b => M[b][a]]) { let run = 1; for (let b = 1; b <= n; b++) { if (b < n && at(b) === at(b - 1)) run++; else { if (run > 4) s += run - 2; run = 1; } } } for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { dk += M[y][x]; if (x && y && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) s += 3; } return s + Math.floor(Math.abs(dk * 20 - n * n * 10) / (n * n)) * 10; };
  let best = 0, bs = 1e9; for (let m = 0; m < 8; m++) { flip(m); fmt(m); const s = bad(); if (s < bs) { bs = s; best = m; } flip(m); } flip(best); fmt(best); return M;
}
function qrEcc(D, k) {
  const mul = (a, b) => { let r = 0; for (let i = 7; i >= 0; i--) { r = r << 1 ^ (r >> 7) * 0x11d; r ^= (b >> i & 1) * a; } return r; }, g = Array(k).fill(0); g[k - 1] = 1; let root = 1;
  for (let i = 0; i < k; i++) { for (let j = 0; j < k; j++) { g[j] = mul(g[j], root); if (j + 1 < k) g[j] ^= g[j + 1]; } root = mul(root, 2); }
  const r = Array(k).fill(0); for (const b of D) { const f = b ^ r.shift(); r.push(0); g.forEach((c, i) => { r[i] ^= mul(c, f); }); } return r;
}
const qrPic = t => { const M = qrCode(t); if (!M) return ''; const n = M.length, c = newCanvas((n + 8) * 4, (n + 8) * 4), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = INK; M.forEach((r, j) => r.forEach((b, i) => { if (b) x.fillRect((i + 4) * 4, (j + 4) * 4, 4, 4); })); return c.toDataURL(); };

/*
  Питомец лежит в Supabase одной строкой (см. supabase.sql): s сохранение, d какое устройство писало, h последние отметки записей.
  У каждого игрока в браузере есть записка: w код, k имя строки, rev какую версию видели последней,
  ps сколько секунд наиграно с последней удачной отправки. Запись проходит, только если версия в облаке та же.
*/
const Cloud = {
  api: CLOUD.url, pub: CLOUD.key, st: '', at: 0, wait: 0, fly: null, last: 0, used: Date.now(), byeT: 0,
  get on() { return !!this.api && !!(window.crypto && crypto.subtle); },
  get dev() { let d = ls.get('pixies-dev'); if (!d) { d = Math.random().toString(36).slice(2, 10); ls.set('pixies-dev', d); } return d; },
  meta(id = Prof.cur) { try { const m = JSON.parse(ls.get('pixies-cloud-' + id)); return m && /^[0-9a-f]{8}$/.test(m.w) ? m : null; } catch (e) { return null; } },
  put(m, id = Prof.cur) { ls.set('pixies-cloud-' + id, JSON.stringify(m)); }, drop(id = Prof.cur) { ls.del('pixies-cloud-' + id); },
  words: w => w.match(/../g).map(h => CWORD[parseInt(h, 16)]), link: w => `${location.origin}${location.pathname}#p${w}`,
  async key(w) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('pixies:' + w)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 40); },
  async rpc(fn, args, bye) { const r = await fetch(`${this.api}/rest/v1/rpc/${fn}`, { method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json', apikey: this.pub }, body: JSON.stringify(args), ...(bye ? { keepalive: true } : {}) }); if (!r.ok) throw new Error('облако ' + r.status); const t = await r.text(); return t ? JSON.parse(t) : null; },
  /* bye: страницу закрывают, браузер дошлёт сам, но не больше 64 КБ */
  async send(k, o, rev, bye) { const n = await this.rpc('pet_put', { k, ...o, r: rev || null }, bye && new Blob([JSON.stringify(o)]).size < 60000); if (n) return n; const e = new Error('в облаке другая версия'); e.old = true; throw e; },
  /* rev: что мы уже видели. Если в облаке то же самое, само сохранение не скачиваем */
  async get(k, rev) { const j = await this.rpc('pet_new', { k, r: rev || null }); return j ? j.s === undefined ? { rev: j.rev, same: true } : { rev: j.rev, s: j.s, d: j.d, h: j.h.split(',').filter(Boolean) } : null; },
  read(r) { try { const d = tidy(JSON.parse(r.s)); return d; } catch (e) { return null; } finally { if (S) regMine(S); } },
  state(s) { if (this.st === s) return; this.st = s; if (sheet === 'tasks' && tab.tasks === 'prof') renderSheet(); },
  push(bye) {
    const id = Prof.cur, m = this.on && this.meta(); if (!m || noSave || !S || !S.pet) return Promise.resolve(); save(1);
    const sid = this.dev + Date.now().toString(36), h = [...(m.h || []), sid].slice(-30), sp = m.ps || 0; Object.assign(m, { sent: sid, sp }); this.put(m); this.wait = 0;
    return this.fly = this.send(m.k, { s: JSON.stringify(S), d: this.dev, h: h.join() }, m.rev, bye).then(rev => { const q = this.meta(id); if (q && q.w === m.w) { Object.assign(q, { rev, h, ps: Math.max(0, (q.ps || 0) - sp), sp: 0 }); this.put(q, id); } this.at = Date.now(); this.state('ok'); return true; }, e => { if (e.old && id === Prof.cur) return this.check(true); this.state('off'); });
  },
  /* live: узнали о чужой записи, пока играли здесь */
  async check(live) {
    const id = Prof.cur, m = this.on && this.meta(); if (!m || noSave) return; let r; this.last = Date.now(); try { r = await this.get(m.k, m.rev); } catch (e) { return this.state('off'); } if (id !== Prof.cur || noSave) return; const q = this.meta(); if (!q || q.w !== m.w) return;
    if (!r) { this.drop(); this.state(''); toast('Из облака питомца убрали. Здесь он остался'); return; }
    if (r.same) { this.state('ok'); this.at = Date.now(); return; }
    const mine = q.sent && r.h.includes(q.sent), un = Math.max(0, (q.ps || 0) - (mine ? q.sp || 0 : 0)); this.state('ok'); this.at = Date.now();
    if (r.rev === q.rev) return; if (r.d === this.dev) { Object.assign(q, { rev: r.rev, h: r.h, ps: un, sp: 0 }); this.put(q); return un ? this.push() : undefined; }
    if (un > 150) return this.choose(r); if (!live && scene === 'home' && !edit && !bath && $('#modal').hidden) return this.adopt(r); this.away();
  },
  adopt(r) {
    const d = this.read(r), id = Prof.cur, m = this.meta(); if (!d || !m) { this.state('off'); return toast('Игра из облака не прочиталась. Здесь всё цело'); } if (!ls.set(SKEY(id), JSON.stringify(d))) return toast('Браузеру не хватает места');
    Object.assign(m, { rev: r.rev, h: r.h, ps: 0, sp: 0, sent: '' }); this.put(m); this.last = Date.now(); boot(id); this.push(); toast('Питомец пришёл с другого устройства');
  },
  away() {
    noSave = true; Snd.mode = 0; modal(`<h2>Питомец на другом устройстве</h2><p>${esc(S.pet.name)} сейчас играет там. Позовите, и он прибежит сюда вместе со всеми вещами.</p><p id="codeerr" role="alert"></p>`, [['Позвать сюда', () => { const m = this.meta(); this.get(m.k).then(r => { if (!r) { noSave = false; boot(Prof.cur); return; } this.adopt(r); }, () => { const e = $('#codeerr'); if (e) e.textContent = 'Нет связи с облаком. Попробуйте ещё раз'; }); return false; }, 'pink']]);
  },
  face(d) { const p = d.pet; return `${img(p.sp && SPEC[p.sp] ? trim(petSprite(p.sp, { e: 'happy', m: 'open' }, p.wear, p.dye)) : eggSprite(p.egg | 0, 0), 'style="height:84px;width:auto"')}<b>${esc(String(p.name).slice(0, 14))}</b><span>${STAGE[p.st]}, ${Math.floor(d.coins)} монет</span>`; },
  when: t => new Date(t).toLocaleString('ru', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }),
  choose(r) {
    const d = this.read(r); if (!d) return this.state('off'); save(1); noSave = true; Snd.mode = 0;
    modal(`<h2>С каким играем дальше?</h2><p>На двух устройствах играли порознь. Останется одна игра, её и увидят все устройства.</p><div class="two"><button type="button" id="chh">${this.face(S)}<span>Здесь, ${this.when(S.t)}</span></button><button type="button" id="cht">${this.face(d)}<span>Там, ${this.when(d.t)}</span></button></div>`, []);
    $('#chh').onclick = () => { const m = this.meta(); noSave = false; Snd.mode = S.sound; Object.assign(m, { rev: r.rev, h: r.h }); this.put(m); hideModal(); this.push(); }; $('#cht').onclick = () => this.adopt(r);
  },
  /* считаем только живую игру: забытая открытой вкладка ничего не отправляет */
  tick(dt) { const m = this.api && !noSave && Date.now() - this.used < 60000 && this.meta(); if (!m) return; m.ps = (m.ps || 0) + dt; this.put(m); if ((this.wait += dt) >= 75) this.push(); },
  touch() { const n = Date.now(), idle = n - this.used > 60000; this.used = n; if (idle && this.api && S) this.back(); },
  hide() { const m = this.api && this.meta(); if (m && m.ps > 0 && Date.now() - this.byeT > 1500) { this.byeT = Date.now(); this.push(true); } }, back() { if (Date.now() - this.last > 4000) this.check(); },
  /* окна */
  show() {
    const m = this.meta(); if (!m) return modal(`<h2>Один питомец везде</h2><div class="big">${img(uiCv('cloud'), 'style="height:84px;width:auto"')}</div><p>Играйте на телефоне и на компьютере с одним и тем же питомцем. Игра будет храниться в облаке.</p><p class="note">Открыть её сможет каждый, у кого есть код или слова.</p><p id="codeerr" role="alert"></p>`, [['Включить', () => { this.enable(); return false; }, 'pink'], ['У меня есть слова', () => { setTimeout(() => this.ask(), 0); }, 'mint'], ['Закрыть', () => {}, 'white']]);
    const u = this.link(m.w), q = qrPic(u); modal(`<h2>Наведите камеру</h2>${q ? `<img class="qr" src="${q}" alt="QR-код питомца">` : ''}<p>Или откройте игру на другом устройстве и введите слова:</p><p class="mgw">${this.words(m.w).join(' ')}</p>`, [['Отправить ссылку', () => { this.share(u); return false; }, 'pink'], ['Закрыть', () => {}, 'white'], ['Убрать из облака', () => { setTimeout(() => this.forget(), 0); }, 'white']]);
  },
  share(u) { const ok = () => toast('Ссылка скопирована'), no = () => toast('Не скопировалось. Введите слова'); if (matchMedia('(pointer:coarse)').matches && navigator.share) navigator.share({ title: 'Пиксики', url: u }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(u).then(ok, no); else no(); },
  async enable() {
    const w = [...crypto.getRandomValues(new Uint8Array(4))].map(b => b.toString(16).padStart(2, '0')).join(''), id = Prof.cur, err = m => { const e = $('#codeerr'); if (e) e.textContent = m; }; if (this.busy) return; this.busy = 1; err('Отправляю…');
    try { const k = await this.key(w), sid = this.dev + Date.now().toString(36); save(1); const rev = await this.send(k, { s: JSON.stringify(S), d: this.dev, h: sid }); this.put({ w, k, rev, h: [sid], ps: 0 }, id); this.at = Date.now(); this.state('ok'); Snd.play('win'); if (id === Prof.cur) this.show(); } catch (e) { err('Облако не отвечает. Игра цела, попробуйте позже'); } this.busy = 0;
  },
  forget() { modal(`<h2>Убрать из облака?</h2><p>Код и слова перестанут работать. Питомец останется на тех устройствах, где он уже живёт, но дальше у каждого будет своя игра.</p><p id="codeerr" role="alert"></p>`, [['Оставить', () => {}, 'mint'], ['Убрать', () => { const m = this.meta(); this.rpc('pet_del', { k: m.k }).then(() => { this.drop(); this.state(''); hideModal(); toast('Питомец живёт только здесь'); renderSheet(); }, () => { const e = $('#codeerr'); if (e) e.textContent = 'Нет связи с облаком. Попробуйте ещё раз'; }); return false; }, 'white']]); },
  parse(t) { const l = t.toLowerCase().replace(/ё/g, 'е').split(/[^а-я]+/).filter(Boolean); const x = l.find(a => !CWORD.includes(a)); if (x) return { e: `Не знаю слова «${esc(x)}»` }; if (l.length !== 4) return { e: 'Нужно четыре слова' }; return { w: l.map(a => CWORD.indexOf(a).toString(16).padStart(2, '0')).join('') }; },
  ask() {
    modal(`<h2>Позвать питомца</h2><label for="cwords">Четыре слова с другого устройства</label><input id="cwords" class="inp" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="котик пончик радуга облако"><p id="codeerr" role="alert"></p>`, [['Позвать', () => { const p = this.parse($('#cwords').value); if (p.e) $('#codeerr').innerHTML = p.e; else this.join(p.w); return false; }, 'pink'], ['Из файла', () => { setTimeout(() => pload0(), 0); }, 'white'], ['Отмена', () => { if (!S) setTimeout(() => startScreen(), 0); }, 'white']]);
    $('#cwords').onkeydown = e => { if (e.key === 'Enter') $('#mbox .acts:last-child .btn').click(); };
  },
  async join(w) {
    const own = Prof.list.find(i => { const m = this.meta(i); return m && m.w === w; }), no = t => { const e = $('#codeerr'); if (e && !$('#modal').hidden) e.textContent = t; else modal(`<h2>Не получилось</h2><p>${t}</p>`, [['Понятно', () => { if (!S) setTimeout(() => startScreen(), 0); }]]); };
    if (own && load0(own)) { if (own !== Prof.cur) { ACT.psel(own); } else { hideModal(); this.check(); } return; } let r, k; try { k = await this.key(w); r = await this.get(k); } catch (e) { return no('Нет связи с облаком. Попробуйте ещё раз'); }
    if (!r) return no('Питомца с такими словами нет. Проверьте слова'); const d = this.read(r); if (!d) return no('Питомец в облаке не прочитался');
    modal(`<h2>Это ваш питомец?</h2><div class="cface">${this.face(d)}</div><p>Он поселится и на этом устройстве.${S ? ' Нынешний питомец останется в «Профилях».' : ''}</p>`, [['Впустить', () => {
      if (Prof.list.length > 5) { toast('Места на 6 игроков, все заняты'); return; } if (S && !noSave) { save(1); this.push(); } const id = newId(); if (!ls.set(SKEY(id), JSON.stringify(d))) { toast('Браузеру не хватает места'); return; } this.put({ w, k, rev: r.rev, h: r.h, ps: 0 }, id); this.last = Date.now(); boot(id); this.push(); toast('Питомец дома!'); Snd.play('win');
    }, 'pink'], ['Не сейчас', () => { if (!S) setTimeout(() => startScreen(), 0); }, 'white']]);
  },
  hash() { const m = /^#p([0-9a-f]{8})$/.exec(location.hash); if (!m) return; history.replaceState(null, '', location.pathname + location.search); if (this.on) this.join(m[1]); },
  ago() { const s = (Date.now() - this.at) / 1000; return !this.at ? 'Проверяю облако' : s < 90 ? 'Обновлено только что' : `Обновлено ${Math.floor(s / 60)} мин назад`; },
  card() { const m = this.meta(); return `<div class="row svd${this.st === 'off' && m ? ' bad' : ''}"><span class="pic">${img(uiCv('cloud'))}</span><div class="t"><b>${!m ? 'Играть и на телефоне' : this.st === 'off' ? 'Нет связи с облаком' : 'Живёт на всех устройствах'}</b><p>${!m ? 'Один питомец на всех устройствах' : this.st === 'off' ? 'Сохраняю здесь, отправлю позже' : this.ago()}</p></div>${btn('pmove', m ? 'Код' : 'Включить', m ? 'white' : 'pink')}</div>`; }
};
const pmove0 = ACT.pmove, pload0 = ACT.pload; ACT.pmove = () => Cloud.on ? Cloud.show() : pmove0(); ACT.pload = () => Cloud.on ? Cloud.ask() : pload0();
['pointerdown', 'keydown'].forEach(n => addEventListener(n, () => Cloud.touch(), true));
