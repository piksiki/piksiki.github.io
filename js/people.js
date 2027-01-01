'use strict';
/* ---------- жители города: характеры, дружба, просьбы ---------- */
const RES = [
  { id: 'tosha', n: 'Тоша', sp: 'kotosha', cls: 'knight', wear: { neck: 'scarf' }, tr: 'Храбрый паникёр', love: 'burger', l: ['Я никого не боюсь! Что это было?!', 'Поднял штангу. Она была из зефира.', 'Если что, прячься за меня. А я за тебя.', 'Сегодня победил дверь. Она была на себя.'] },
  { id: 'fifi', n: 'Фифи', sp: 'zefirka', cls: 'mage', wear: { hat: 'bow', neck: 'pearls' }, tr: 'Модница и драма', love: 'cotton', l: ['Я не опоздала, это красивая пауза.', 'Мой бант весит больше моих проблем.', 'Ты видел закат? Он украл мой цвет!', 'Плакала над супом. Лук ни при чём.'] },
  { id: 'gosha', n: 'Гоша', sp: 'kvakich', cls: 'cook', wear: { neck: 'bowtie' }, tr: 'Философ из лужи', love: 'soda', l: ['Лужа — это озеро, которое не зазнаётся.', 'Ква. В смысле, доброе утро.', 'Думаю о том, что я думаю.', 'Время — это комар: жужжит, а не поймать.'] },
  { id: 'zuzu', n: 'Зузу', sp: 'zhuzha', cls: 'dj', wear: { eyes: 'hearts' }, tr: 'Не умеет шёпотом', love: 'coffee', l: ['ПРИВЕТ! Я СЕГОДНЯ ТИХАЯ!', 'Записала песню. Там одно слово: ЖУ.', 'Спала три минуты. ВЫСПАЛАСЬ!', 'Давай соберём группу! Ты барабан!'] },
  { id: 'arkasha', n: 'Аркаша', sp: 'prizrak', cls: 'mage', wear: { hat: 'tophat' }, tr: 'Стеснительный призрак', love: 'milk', l: ['Бу… ой, извините, не хотел.', 'Прохожу сквозь стены, но всегда стучусь.', 'Живу в шкафу. Аренда невысокая.', 'Меня никто не видит. А, ты видишь!'] },
  { id: 'baton', n: 'Батон', sp: 'medunya', cls: 'cook', wear: { hat: 'chef' }, tr: 'Обнимает без спроса', love: 'blini', l: ['Обнимашки по расписанию: всегда.', 'Я не толстый, я тёплый.', 'Испёк хлеб. Назвал его сыном.', 'Садись, накормлю. Не садись, всё равно накормлю.'] },
  { id: 'luna', n: 'Луна', sp: 'kosmik', cls: 'dj', wear: { neck: 'bell' }, tr: 'Не местная, скрывает', love: 'melon', l: ['Я обычный землянин. Как и ты, землянин.', 'У вас тут вкусный воздух.', 'На моей пла… улице так не принято.', 'Скажи, а зачем вам локти?'] },
  { id: 'drago', n: 'Огонёк', sp: 'drakosha', cls: 'knight', wear: { eyes: 'round' }, tr: 'Библиотекарь-пожарный', love: 'chili', l: ['Чихнул в библиотеке. Теперь она новая.', 'Читаю про холод. Согревает.', 'Просрочил книгу на сто лет. Стыдно.', 'Тише. Книги спят.'] }
];
const resOf = id => RES.find(r => r.id === id);
const frLv = id => Math.min(5, Math.floor((S.fr[id] || 0) / 12));
const FRN = ['Незнакомцы', 'Знакомые', 'Приятели', 'Друзья', 'Лучшие друзья', 'Почти семья'];
function addFr(id, n) { const a = frLv(id); S.fr[id] = (S.fr[id] || 0) + n; const b = frLv(id); if (b > a) { toast(`${resOf(id).n}: теперь вы «${FRN[b]}»`, src(stickerSprite('p_' + resOf(id).sp))); Snd.play('win'); giveSticker('p_' + resOf(id).sp); if (b === 3) learn(); if (b === 5) coins(200); } }
function learn() { const un = Object.keys(REC).filter(r => !S.rec.includes(r)); if (!un.length) return coins(40); const r = pick(un); S.rec.push(r); toast(`Новый рецепт в книге: ${FOOD[r].n}`, src(foodSprite(r))); }
function spawnFriends() {
  Town.build(); const at = [[20, 30], [33, 26], [23, 22], [40, 20], [28, 41], [36, 15], [14, 36], [44, 44], [20, 46], [48, 30]].sort(() => Math.random() - .5);
  return RES.map(r => r.id).sort(() => Math.random() - .5).slice(0, 6).map((id, i) => { const x = at[i][0] * TL + 8, y = at[i][1] * TL + 11; return { id, sp: resOf(id).sp, wear: resOf(id).wear, x, y, hx: x, hy: y, k: 0, t: rnd(1, 4), hi: 0 }; });
}
/* просьбы: житель хочет конкретную вещь из кладовки */
function askOf(id) { if (!S.ask[id]) { const f = pick(Object.keys(FOOD).filter(k => FOOD[k].t !== 'magic')); S.ask[id] = { f, r: 10 + Math.round(FOOD[f].pr * 1.6) }; } return S.ask[id]; }
function talkAnim(f, txt, me, heart) {
  return run(async a => {
    P.k = Math.sign(f.x - P.x) || 1; f.path = null; f.back = P.back = false; f.t = 9; f.k = -P.k; f.hi = T + 2.6; a.o({ e: 'happy', m: 'open', a: 'wave', k: P.k });
    if (me) { sayAt = null; a.say(me, 1.3); Snd.play('pet'); await a.w(1.3); }
    sayAt = [f.x, f.y - 50]; a.say(txt, 3); for (let i = 0; i < 6; i++) { Snd.tone(300 + resOf(f.id).sp.length * 40 + rnd(-80, 120), .05, 'square', .06); f.m = i % 2; await a.w(.13); } if (heart) fx('heart', (P.x + f.x) / 2, P.y - 36, heart, { w: 14 }); await a.w(2.1); sayAt = null;
  }).then(() => { sayAt = null; if (scene === 'town') P.busy = true; });
}
let talkTo = null;
function greet(f) { talkTo = f; ev('friend'); addFr(f.id, 1); talkAnim(f, pick([`Привет, ${S.pet.name}!`, 'О, это ты! Я тебя узнал по походке.', 'Стой! Проверка на милоту. Прошёл.', 'Как жизнь, пушистый?']), pick(['Привет-привет!', 'Йо!', 'Пик!'])); openSheet('friend:' + f.id); }
const Friend = {
  chat(id) { const f = talkTo, r = resOf(id); if (!f) return; const other = pick(RES.filter(x => x.id !== id)); const t = Math.random() < .35 ? pick([`${other.n} вчера приходил ко мне есть. Молча.`, `Как думаешь, ${other.n} любит меня или мои пироги?`, `${other.n} должен мне один носок.`, `Мы с ${other.n} не разговариваем. Уже час! Скучаю.`]) : pick(r.l); const c = S.chat[id] || 0, d = Date.now(); if (d - c > 2e4) { S.chat[id] = d; addFr(id, 3); stat('happy', 5); grow(5); } talkAnim(f, t, pick(['Как дела?', 'Чего нового?', 'Расскажи секрет!']), 2); renderSheet(); },
  gift(id, food) { if (!S.food[food]) return; S.food[food]--; if (!S.food[food]) delete S.food[food]; const r = resOf(id), l = r.love === food, f = talkTo; addFr(id, l ? 12 : 5); talkAnim(f, l ? 'Моё любимое!!! Откуда ты знаешь?!' : pick(['Это мне? Правда мне?', 'Съем прямо в упаковке!', 'Ты настоящий друг']), 'Это тебе!', l ? 10 : 4); if (Math.random() < (l ? .8 : .35)) { const n = ri(8, 25); coins(n); toast(`${r.n} дарит в ответ ${n} монет`); } Snd.play('yum'); openSheet('friend:' + id); },
  help(id) { const q = askOf(id), r = resOf(id); if (!S.food[q.f]) return toast(`Нужно: ${FOOD[q.f].n}. Есть в магазине или на своей кухне`); S.food[q.f]--; if (!S.food[q.f]) delete S.food[q.f]; coins(q.r); addFr(id, 9); delete S.ask[id]; ev('help'); talkAnim(talkTo, `Ты меня спас! ${r.n} этого не забудет!`, 'Доставка!', 8); if (Math.random() < .4) giveSticker(); Snd.play('win'); renderSheet(); },
  invite(id) { if (frLv(id) < 1) return toast('Сначала познакомьтесь поближе: нужен уровень «Знакомые»'); S.guest = id; closeSheet(true); scene = ''; stopActs(); S.room = 'living'; P.x = 60; goHome('living'); Snd.play('open'); guestVisit(id); }
};
let guest = null;
function guestVisit(id) {
  const r = resOf(id); guest = { id, x: 150, y: 148, t: 1, tx: 120, k: -1, until: T + 75, hi: 0 }; say(`Ура, ${r.n} в гостях!`, 2); addFr(id, 6); toast('Нажимайте на гостя, чтобы пообщаться');
}
function updGuest(dt) {
  if (!guest) return; const g = guest; g.t -= dt; g.walk = false; if (scene !== 'home') return;
  if (g.tx != null) { const d = g.tx - g.x; if (Math.abs(d) < 1) g.tx = null; else { g.x += Math.sign(d) * 24 * dt; g.k = Math.sign(d); g.walk = true; } } else if (g.t < 0) { g.t = rnd(3, 7); if (Math.random() < .5) g.tx = rnd(30, 160); else { g.hi = T + 2; const l = [g.x, g.y - 50]; if (!P.busy) { sayAt = l; say(pick(['Уютненько!', 'А чем это пахнет?', 'Можно я тут поживу?', ...resOf(g.id).l]), 2.6); setTimeout(() => { sayAt = null; }, 2600); } } }
  if (T > g.until) { toast(`${resOf(g.id).n} ушёл домой счастливым`); fx('spark', g.x, g.y - 20, 8); guest = null; S.guest = null; }
}
function drawGuest(c) { const g = guest, r = resOf(g.id); shadow(c, g.x, g.y, 12); c.drawImage(petSprite(r.sp, { l: g.walk ? 1 + Math.floor(T * 7) % 2 : 0, s: Math.floor(T * 1.6 + 1) % 2, k: g.k, e: g.hi > T ? 'happy' : undefined, m: g.hi > T ? 'open' : undefined, a: g.hi > T ? 'up' : undefined }, r.wear), Math.round(g.x) - PCX, Math.round(g.y) - PBY); }
function tapGuest() { const g = guest; g.hi = T + 2.4; g.tx = null; addFr(g.id, 1); run(async a => { const d = g.x > P.x ? -26 : 26; await a.go(clamp(g.x + d, 16, 176), g.y, 80); P.k = -Math.sign(d); g.k = Math.sign(d); const m = ri(0, 2); if (m === 0) { a.o({ e: 'heart', m: 'open', a: 'out', k: P.k }); fx('heart', (P.x + g.x) / 2, P.y - 36, 9, { w: 16 }); Snd.play('yum'); a.say('Обнимашки!'); await a.hop(2, 6); } else if (m === 1) { for (let i = 0; i < 8; i++) { g.hi = T + 1; a.o({ e: 'happy', m: 'big', a: i % 2 ? 'left' : 'right', l: 1 + i % 2 }); Snd.tone([523, 659, 784, 659][i % 4], .12, 'square', .08); fx('note', (P.x + g.x) / 2, P.y - 40, 1, { w: 20 }); await a.w(.22); } } else { a.o({ e: 'smug', m: 'cat', k: P.k }); a.say(pick(['Кто последний, тот тапок!', 'Бой подушками!'])); await a.w(.8); fx('feather', (P.x + g.x) / 2, P.y - 26, 16, { w: 20, vy: -20, g: 30, vx: 40, life: 1.6 }); Snd.play('bonk'); a.o({ e: 'happy', m: 'big', a: 'up' }); await a.hop(2); } stat('happy', 6); }); }
/* газета дня: одна и та же весь день */
function news() {
  let s = [...new Date().toLocaleDateString('sv')].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7); const r = n => (s = s * 1103515245 + 12345 >>> 0) % n, A = RES[r(8)], B = RES[(RES.indexOf(A) + 1 + r(7)) % 8], F = FOOD[Object.keys(FOOD)[r(26)]].n.toLowerCase();
  return [`${A.n} и ${B.n} открыли кружок «Кто дольше молчит». Проиграли оба.`, `${A.n} утверждает, что видел, как шевельнулся садовый гном. Гном отрицает.`, `Блюдо дня: ${F}. ${B.n} съел всё и просит писать «было».`, `${B.n} ищет пару левому носку. Предлагать кандидатуры у фонтана.`].slice(r(2), 2 + r(3) + 1);
}
