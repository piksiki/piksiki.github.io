'use strict';
/* ---------- иконки на всех кнопках и маячки: куда нажать прямо сейчас ---------- */
const ic = (rows, map) => g => g.a(0, 0, rows, map);
const BIC = {
  ok: g => { g.l(2, 9, 7, 14, '#2e8a3c', 5).l(7, 14, 16, 3, '#2e8a3c', 5); g.l(2, 9, 7, 14, '#8cf07a', 3).l(7, 14, 16, 3, '#8cf07a', 3); },
  no: g => { g.l(3, 3, 14, 14, '#9c1c34', 5).l(14, 3, 3, 14, '#9c1c34', 5); g.l(3, 3, 14, 14, '#ff7a88', 3).l(14, 3, 3, 14, '#ff7a88', 3); },
  back: g => { g.p(q => { q.poly([[0, 7], [8, 0], [8, 14]], '#ffc04a'); q.poly([[7, 4], [13, 4], [17, 8], [17, 17], [12, 17], [12, 10], [7, 10]], '#ffc04a'); }); },
  go: g => g.p(q => { q.poly([[17, 9], [9, 1], [9, 17]], '#8cf07a'); q.r(0, 6, 10, 6, '#8cf07a'); }),
  left: g => g.p(q => { q.poly([[0, 9], [9, 1], [9, 17]], '#ffffff'); q.r(8, 6, 9, 6, '#ffffff'); }), right: g => g.p(q => { q.poly([[17, 9], [9, 1], [9, 17]], '#ffffff'); q.r(0, 6, 10, 6, '#ffffff'); }),
  play: g => g.p(q => q.poly([[3, 0], [3, 18], [17, 9]], '#8cf07a')), plus: g => g.p(q => { q.r(6, 1, 6, 16, '#8cf07a'); q.r(1, 6, 16, 6, '#8cf07a'); }),
  bag: g => { g.l(6, 7, 6, 2, INK).l(12, 7, 12, 2, INK).l(6, 1, 12, 1, INK); g.p(q => q.poly([[2, 6], [16, 6], [18, 18], [0, 18]], '#ffe05c')); g.a(6, 9, ['.R.R.', 'RRRRR', '.RRR.', '..R..'], { R: '#ff4f86' }); },
  cart: g => { g.l(0, 2, 4, 2, INK, 2); g.p(q => q.poly([[3, 4], [17, 4], [15, 11], [5, 11]], '#8fd8ff')); g.l(8, 5, 8, 10, '#3f8cc0').l(12, 5, 12, 10, '#3f8cc0'); g.p(q => { q.e(6, 15, 1.8, 1.8, '#ffe05c'); q.e(14, 15, 1.8, 1.8, '#ffe05c'); }); },
  bin: g => { g.p(q => q.poly([[3, 6], [15, 6], [14, 18], [4, 18]], '#b8c4e8')); g.p(q => q.rr(1, 3, 16, 3, '#dce4fa', 1)); g.p(q => q.r(7, 0, 4, 3, '#dce4fa')); [6, 9, 12].forEach(x => g.r(x, 8, 1, 8, '#6a78b0')); },
  dice: g => { g.p(q => q.rr(1, 1, 16, 16, '#ffffff', 3)); [[4, 4], [11, 4], [8, 8], [4, 11], [11, 11]].forEach(([x, y]) => g.r(x, y, 3, 3, '#ff4f86')); },
  door: g => { g.p(q => q.rr(2, 0, 14, 18, '#c98a52', 2)); g.p(q => q.rr(5, 3, 8, 6, '#bfeaff', 1)); g.r(12, 11, 2, 2, '#ffe05c'); }, key: g => { g.p(q => { q.e(5, 9, 5, 5, '#ffd23f'); q.r(9, 7, 9, 4, '#ffd23f'); q.r(14, 10, 3, 4, '#ffd23f'); }); g.e(5, 9, 1.6, 1.6, INK); },
  phone: g => { g.p(q => q.rr(4, 0, 10, 18, '#6c9cf4', 2)); g.r(6, 3, 6, 10, '#e4f4ff'); g.r(8, 15, 2, 1, '#ffffff'); g.a(6, 6, ['.R.R.', 'RRRRR', '.RRR.', '..R..'], { R: '#ff4f86' }); },
  truck: g => { g.p(q => { q.r(0, 3, 11, 10, '#ff9ec7'); q.poly([[11, 6], [15, 6], [18, 10], [18, 13], [11, 13]], '#8fd8ff'); }); g.p(q => { q.e(4, 15, 2.4, 2.4, '#6a6490'); q.e(14, 15, 2.4, 2.4, '#6a6490'); }); },
  cut: g => { g.l(5, 0, 12, 12, '#7a86b8', 3).l(13, 0, 6, 12, '#dce4fa', 3); g.p(q => { q.e(4, 14, 3, 3, '#ff6f9f'); q.e(14, 14, 3, 3, '#ff6f9f'); }); g.r(4, 14, 1, 1, INK).r(14, 14, 1, 1, INK); },
  drop: g => { g.p(q => { q.e(9, 11, 6, 6, '#5cc0f4'); q.poly([[9, -1], [14, 8], [4, 8]], '#5cc0f4'); }); g.r(6, 10, 2, 4, '#ffffff'); }, dig: g => { g.l(15, 1, 8, 9, '#c98a52', 3); g.p(q => q.poly([[6, 6], [12, 11], [5, 18], [0, 17], [0, 12]], '#c4cce4')); },
  magic: g => { g.l(2, 16, 11, 7, '#8a5ad0', 3); g.p(q => q.poly([[13, 0], [14, 4], [18, 5], [14, 7], [13, 11], [11, 7], [7, 5], [11, 4]], '#ffe05c')); g.r(3, 5, 2, 2, '#ff9ec7').r(14, 13, 2, 2, '#8fe4ff'); },
  gift: g => { g.p(q => q.r(1, 7, 16, 11, '#ff7eb0')); g.p(q => q.r(0, 4, 18, 4, '#ff9ec7')); g.r(7, 4, 4, 14, '#ffe05c'); g.p(q => { q.e(6, 2, 3, 2, '#ffe05c'); q.e(12, 2, 3, 2, '#ffe05c'); }); },
  chat: g => { g.p(q => { q.rr(0, 1, 18, 12, '#ffffff', 4); q.poly([[4, 12], [10, 12], [4, 17]], '#ffffff'); }); [4, 8, 12].forEach(x => g.r(x, 6, 2, 2, '#4a78c8')); },
  mail: g => { g.p(q => q.r(0, 3, 18, 12, '#fff8ec')); g.l(1, 4, 9, 10, INK).l(17, 4, 9, 10, INK); g.a(7, 9, ['R.R', 'RRR', '.R.'], { R: '#ff4f86' }); }, pen: g => { g.p(q => { q.poly([[12, 0], [17, 5], [6, 16], [1, 11]], '#ffd23f'); q.poly([[1, 11], [6, 16], [-1, 18]], '#ffe8c8'); q.poly([[12, 0], [17, 5], [15, 7], [10, 2]], '#ff7eb0'); }); g.r(0, 16, 2, 2, INK); },
  rub: g => g.p(q => { q.poly([[6, 1], [17, 8], [11, 17], [0, 10]], '#ff9ec7'); q.poly([[6, 1], [11, 4], [5, 13], [0, 10]], '#8fc8ff'); }), eye: g => { g.p(q => q.e(9, 9, 9, 6, '#ffffff')); g.e(9, 9, 4, 4, '#4cb4f0'); g.e(9, 9, 2, 2, INK); g.r(7, 6, 2, 2, '#ffffff'); },
  hand: g => { g.p(q => { q.rr(6, 0, 4, 12, '#ffe8d4', 2); q.rr(4, 7, 13, 11, '#ffe8d4', 4); q.rr(0, 8, 5, 6, '#ffe8d4', 2); }); g.r(10, 7, 1, 4, '#e0a890').r(13, 8, 1, 3, '#e0a890'); }, sword: g => { g.l(16, 1, 6, 11, INK, 5).l(16, 1, 6, 11, '#dff0ff', 3); g.p(q => q.poly([[2, 8], [10, 15], [8, 17], [0, 10]], '#ffd23f')); g.l(4, 14, 1, 17, '#c98a52', 3); },
  map: g => { g.p(q => { q.poly([[0, 3], [6, 0], [12, 3], [18, 0], [18, 15], [12, 18], [6, 15], [0, 18]], '#ffe8b0'); q.on(z => { z.poly([[6, 0], [12, 3], [12, 18], [6, 15]], '#a4e08a'); z.r(13, 8, 5, 4, '#8fd8ff'); }); }); g.l(2, 12, 5, 9, '#ff4f6d').l(8, 8, 11, 11, '#ff4f6d'); }, turn: g => g.a(1, 1, ['....XXXXXX.XXX..', '..XXBBBBBBXBBX..', '.XBBbbbbbBBBBX..', '.XBbXXXXXbBBBX..', 'XBbX....XBBBBX..', 'XBbX....XXXXXX..', 'XBbX............', 'XXXX.......XXXX.', '...........XbBX.', 'XXXXXX....XbBBX.', 'XBBBBX....XbBX..', 'XBBBbXXXXXbBBX..', 'XBBBBbbbbbBBX...', 'XBBXBBBBBBXX....', '.XX.XXXXXX......'], { X: '#1c5a98', B: '#8fe4ff', b: '#4cb4f0' }),
  rcpt: g => { g.p(q => q.poly([[3, 0], [15, 0], [15, 17], [13, 15], [11, 18], [9, 15], [7, 18], [5, 15], [3, 17]], '#ffffff')); [3, 6, 9].forEach((y, i) => g.r(5, y, 8 - i % 2 * 3, 1, '#7a86b8')); g.r(5, 12, 8, 1, '#ff4f86'); }, save: g => { g.p(q => { q.r(6, 0, 6, 7, '#8cf07a'); q.poly([[2, 6], [16, 6], [9, 13]], '#8cf07a'); }); g.p(q => q.rr(0, 14, 18, 4, '#dce4fa', 1)); },
  roll: g => { g.p(q => q.rr(1, 0, 14, 7, '#ff7eb0', 2)); g.l(15, 3, 17, 3, INK).l(17, 3, 17, 9, INK).l(17, 9, 9, 9, INK); g.p(q => q.r(7, 11, 4, 7, '#c98a52')); }, leaf: g => { g.p(q => { q.e(5, 7, 5, 4, '#8ee04e'); q.e(13, 5, 5, 4, '#6cd05a'); }); g.l(9, 17, 9, 8, '#3f8a4a', 2); }, moon: g => g.a(1, 1, ['.....XXXXX......', '...XXYYYX.......', '..XYYYYX........', '.XYYYYX.........', '.XYYYYX.........', 'XYYYYYX.........', 'XYYYYYX.........', 'XYYYYYYX......X.', 'XYYYYYYYXX..XXX.', '.XYYYYYYYYXXYYX.', '.XYYYYYYYYYYYX..', '..XYYYYYYYYYX...', '...XXYYYYYXX....', '.....XXXXX......'], { X: INK, Y: '#ffe05c' }),
  heart: g => g.a(1, 2, ['..XXXX...XXXX..', '.XRRRRX.XRRRRX.', 'XRRRRRRXRRRRRRX', 'XRrrRRRRRRRRRRX', 'XRrRRRRRRRRRRRX', 'XRRRRRRRRRRRRRX', '.XRRRRRRRRRRRX.', '..XRRRRRRRRRX..', '...XRRRRRRRX...', '....XRRRRRX....', '.....XRRRX.....', '......XRX......', '.......X.......'], { X: INK, R: '#ff4f86', r: '#ffc4d8' }),
  up: g => g.p(q => { q.poly([[9, 0], [18, 9], [0, 9]], '#8fe4ff'); q.r(6, 8, 6, 10, '#8fe4ff'); }), hammer: g => { g.l(8, 7, 3, 17, '#c98a52', 4); g.p(q => q.rr(3, 1, 14, 7, '#b8c4e8', 2)); }, two: g => { g.p(q => q.rr(0, 0, 12, 12, '#8fe4ff', 2)); g.p(q => q.rr(6, 6, 12, 12, '#ffe05c', 2)); }, lock: g => { g.p(q => q.rr(2, 8, 14, 10, '#ffd23f', 2)); g.l(5, 8, 5, 4, INK, 2).l(12, 8, 12, 4, INK, 2).l(6, 2, 12, 2, INK, 2); g.r(8, 11, 2, 4, INK); },
  cup: g => { g.p(q => { q.poly([[3, 0], [15, 0], [13, 10], [5, 10]], '#ffd23f'); q.r(8, 9, 2, 5, '#ffd23f'); q.rr(4, 14, 10, 4, '#c98a52', 1); }); g.r(5, 2, 2, 5, '#fff6b8'); }, zzz: g => { [[0, 9, 7], [8, 1, 9]].forEach(([x, y, s]) => { g.r(x, y, s, 2, '#ffffff').r(x, y + s - 1, s, 2, '#ffffff').l(x + s - 1, y + 1, x, y + s - 1, '#ffffff', 2); }); }
};
const _bi = {}, biCv = k => _bi[k] || (_bi[k] = BIC[k] ? make(19, 19, BIC[k]) : uiCv(k));
/* настоящая вещь из игры, уменьшенная до значка */
const mini = (cv, m = 22) => memo(_mini, cv, () => { const t = trim(cv), z = Math.min(1, m / Math.max(t.width, t.height)); if (z === 1) return t; const o = newCanvas(Math.max(1, Math.round(t.width * z * 2)), Math.max(1, Math.round(t.height * z * 2))), c = o.getContext('2d'); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(t, 0, 0, o.width, o.height); return o; }), _mini = new Map();
/* что на кнопке написано, то на ней и нарисовано. Первое совпадение побеждает */
const BRULE = [[/^Копия/, 'save'], [/^(Канал )?−/, 'left'], [/^(Канал )?\+$/, 'right'], [/^Программа/, 'album'], [/^Крутить|^Ещё одну/, () => GACH], [/^Забрать/, 'gift'], [/^Поставить$/, 'home'],
  [/^Купить|^Ещё за|^Пакетик за|Подселить/, 'bag'], [/^Оплатить|^\+\d/, () => FX.coin], [/^Грузовик/, 'truck'], [/^На кассу|супермаркет|продуктами/i, 'cart'], [/магазин|мебельный|Лопух|обновками/i, 'bag'],
  [/Посмотреть чек|Оторвать чек/, 'rcpt'], [/В карман/, 'rcpt'], [/^Готовить|рецепт/i, 'book'], [/Пикси-квест|поход|^В поход|^Войти/i, 'sword'], [/^Рисовать|Дорисовать|^Изменить|рисунку|Переименовать/, 'pen'], [/мастерскую|^Собрать за/i, 'hammer'],
  [/Ластик/, 'rub'], [/^Отменить|^Как было|Вернуть всё|^Назад|^Сбросить/, 'back'], [/^Удиви|^Другая/, 'dice'], [/^Ещё так/, 'two'], [/Настроить/, 'magic'], [/листочк/, 'leaf'], [/капля/i, 'magic'], [/^Полить|воды|полить цвет|Поливать/, 'drop'], [/^Срезать|Срезать$/, 'cut'], [/^Выкопать/, 'dig'], [/газон/i, () => MOWERS[S.yard.mw].cv()], [/снег/, () => MOWERS[S.yard.mw].cv()],
  [/^Собрать букет/, () => floSpr('tulip', 'pink')], [/^Собрать чемодан|^Убрать вет|^Убрать|^Выбросить|^Удалить|^Разобрать$|деталь|^Без глаз|^Снять|^Смыть|Стереть/, 'bin'], [/^Разобрать пакет|пакетом/, () => BAGC], [/^Открыть подарок|^Подарить|^Отдать/, 'gift'], [/^Открыть/, 'door'], [/наград/i, 'cup'],
  [/^Поболтать/, 'chat'], [/гости|^Позвать|^Впустить|^Привет|^Останься|добрые руки|Пойти к ним/, 'heart'], [/^Отправить|ссылку/, 'mail'], [/устройстве|^Включить/, 'phone'], [/слова|^Код|^Ввести/, 'key'], [/^Сохранить|^Загрузить|файла/, 'save'], [/^Новый игрок|уже есть питомец|^Постучать|^Сменить/, () => eggSprite(S && S.pet ? S.pet.egg : 0, 0)], [/Обменять|^Ещё раз|^Перевезти|ещё раз$/i, 'turn'],
  [/^Домой|новый дом|^Переехать|^Ура, домой|^Поставить дома|^Во двор|^Заселить/, 'home'], [/^На карту|^К карте|карте магазина/, 'map'], [/^На улицу|^Выйти|^Проводить/, 'door'], [/Выспаться|Уложить|носом/, 'moon'], [/^Вперёд|^Сверху/, 'up'], [/серединки/, 'eye'], [/^В альбом/, 'album'],
  [/^Приболел/, 'pill'], [/кучку/, () => POOP], [/Проголодал|проголодались|^Съесть/, 'food'], [/Чумазый/, 'bath'], [/Скучает/, 'play'], [/Выспался/, 'bulb'], [/^Играть|^Продолжить|^Дальше|^Идти|погулять|посмотрю|^Собрать ещё/, 'go'], [/^Готово|^Понятно|^Ура|^Выбрать|^Любуюсь|^Оставить|^Остаться|^Постоять/, 'ok'], [/^Закрыть|^Не |^Отмена|^Хватит/, 'no'],
  [/^Сплошная/, 'ok'], [/^Удар/, 'hand'], [/^Прыжок|^Прыг/, 'up']
];
/* разделы панелей: [слово, картинка] */
const TRULE = [
  [/^Блюда/, () => foodSprite('pasta')], [/^Мои блюда/, () => foodSprite('hotdog')], [/^Сладк|^Сладости/, () => foodSprite('lolli')], [/^Напитки/, () => foodSprite('juice')], [/^Чудеса/, () => foodSprite('starcandy')], [/^Свежее/, () => foodSprite('apple')], [/^Выпечка/, () => foodSprite(ONE('bake'))], [/^Десерты/, () => foodSprite(ONE('chill'))], [/^Мороженое/, () => foodSprite(ONE('ice'))], [/^Шапки/, () => wicon('tophat')], [/^Очки/, () => wicon('hearts')], [/^На шею/, () => wicon('bowtie')], [/^На спину/, () => wicon('butterfly')], [/^Макияж/, 'mask'], [/^Окрас|^Краска|^Цвет$/, 'roll'],
  [/^Рисовалка/, 'pen'], [/^Мебель/, () => furnSprite('sofa1', 0)], [/^На стену/, () => furnSprite('clock', 0)], [/^Мелочи/, k => sheet === 'florist' ? floSpr('berr') : sheet === 'shop:yard' ? furnSprite('frogs', 0) : furnSprite('letters', 0)], [/^Фигурки/, () => furnSprite('fgFox', 0)], [/^Коврики/, () => furnSprite(Object.keys(FURN).find(i => FURN[i].c === 'rug' && !FURN[i].yd), 0)], [/^Обои/, 'roll'], [/^Пол$/, () => swTile()], [/^Пейзаж/, () => furnSprite('tree', 0)],
  [/^Игрушки/, () => Object.values(TOY)[0].ic()], [/^Мини-игры/, 'play_'], [/^Пикси-квест/, 'sword'], [/^Наклейки/, 'star'], [/страничка/, 'album'], [/^Эволюция/, () => eggSprite(0, 0)], [/^Приколы/, 'magic'], [/^Жители/, 'chat'], [/^Задания/, 'tasks'], [/^Паспорт/, 'book'], [/^Достижения/, 'cup'], [/^Профили/, 'heart'],
  [/^Хлеб/, () => ingOr('bread')], [/^Мясо/, () => ingOr('ham')], [/^Сыр/, () => ingOr('cheese')], [/^Овощи/, () => ingOr('tomato')], [/^Соус|^Глазурь/, 'drop'], [/^Озорное/, 'dice'], [/^Ярусы/, () => foodSprite('cake')], [/^Крем/, 'heart'], [/^Ягоды/, () => foodSprite('strawb')], [/^Праздник/, 'gift'], [/^Детали/, 'hammer'], [/^Чертежи/, 'map'], [/^Готово/, 'ok'],
  [/^Муравьи/, () => antPic()], [/^Птички/, () => birdSpr('volna', crit({ t: 'bird', k: 'volna', seed: 3 }, 0))], [/^Мышки/, () => mouseSpr('snow', crit({ t: 'mouse', k: 'snow', seed: 3 }, 0), 'sit')], [/^Букеты|^Цветы/, () => floSpr('tulip', 'pink')], [/^Растения/, 'leaf'], [/^Зелень/, () => floSpr('leaf')], [/^Веточка/, 'turn'], [/^Ваза/, () => vasSpr('jar', 'blue')], [/^Сюрпризы/, 'gift'], [/^Украшения/, () => wicon('bow')],
  [/^Постройки/, () => furnSprite('gazebo', 0)], [/^Дорожки/, () => furnSprite('stones', 0)], [/^На забор/, () => furnSprite('birdh', 0)], [/^Семена/, () => seedCv('tulip')], [/^Грядки/, () => bedIc('wood')], [/^Косилки/, () => MOWCV.hand]
];
const ONE = t => Object.keys(FOOD).find(k => FOOD[k].t === t);
const swTile = () => memo(_mini, 'tile', () => make(20, 16, g => g.p(q => { q.poly([[4, 0], [16, 0], [20, 16], [0, 16]], '#a4ecd4'); q.on(z => { z.poly([[10, 0], [16, 0], [18, 8], [10, 8]], '#ffffff'); z.poly([[2, 8], [10, 8], [10, 16], [0, 16]], '#ffffff'); }); })));
const ingOr = k => { try { return ingSprite(k); } catch (_) { return foodSprite('sandwich'); } };
const antPic = () => memo(_mini, 'ant', () => make(20, 14, g => { g.p(q => { q.e(4, 8, 4, 3.4, '#a85a3a'); q.e(10, 8, 2.6, 2.4, '#a85a3a'); q.e(16, 6, 3.4, 3.4, '#a85a3a'); }); [6, 10, 13].forEach(x => g.l(x, 10, x - 1, 13, INK)); g.l(17, 3, 19, 0, INK); g.r(17, 5, 2, 2, INK); }));
function findIc(rules, t) { const r = rules.find(q => q[0].test(t)); if (!r) return null; try { return typeof r[1] === 'function' ? mini(r[1](t)) : r[1] === 'play_' ? uiCv('play') : biCv(r[1]); } catch (_) { return null; } }
/* картинка ставится один раз на новую кнопку; свои картинки не трогаем */
function dress(b) {
  if (b.querySelector('img,canvas,svg')) return; const t = b.textContent.trim(); if (!t) return; const c = findIc(b.closest('#stabs') ? TRULE : b.closest('#studio') ? SRULE : BRULE, t); if (!c) return;
  const i = document.createElement('img'); i.src = src(c); i.alt = ''; i.className = 'bi' + (c.height > 30 || c.width > 30 ? ' sm' : ''); b.prepend(i);
}
/* рисовалка */
const SRULE = [[/^Кисти/, () => STIC.brush], [/^Фигуры|^Ровные/, () => STIC.shape], [/^Узоры|узором|^Сетка/, () => swTile()], [/^Эффекты|^Фаска|^Вдавить|^На весь/, 'magic'], [/^Цвет$|^Цветной/, 'roll'], [/^Отменить/, 'back'], [/^Вернуть|^Поменять/, 'turn'], [/^Зеркало/, 'flip'], [/^Залить всё|^Заливка/, () => STIC.fill], [/^Контур/, 'pen'], [/^Всё вместе/, 'two'], [/^Без фона/, 'rub'], [/^Шум/, 'dice'], [/^Скачать/, 'save'], [/^Готово/, 'ok']];
const DRESS = '.btn,#stabs button,#exit,#wish,.tg';
new MutationObserver(list => { for (const m of list) { const t = m.target; if (t.matches && t.matches(DRESS)) dress(t); for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches(DRESS)) dress(n); else if (n.firstElementChild) n.querySelectorAll(DRESS).forEach(dress); } } }).observe(document.body, { childList: true, subtree: true });

/* ---------- маячки ---------- */
const Beacon = {
  t: 0, n: 0, gt: 0, it: null, ring: new WeakMap(),
  /* чего хочет питомец: первый в списке самый важный */
  needs() {
    const p = S.pet, L = []; if (!p.st) return L; if (p.sick) L.push('pill'); if (p.sleep) { if (p.energy > 90) L.push('bulb'); } else { if (p.hunger < 38) L.push('food'); if (p.energy < 18) L.push('bulb'); if (p.clean < 32) L.push('bath'); if (p.happy < 40) L.push('play'); }
    if (S.quests.some(qDone)) L.push('tasks'); return L;
  },
  busy: () => edit || bath || P.lock || House.on || Swipe.on || Yard.mode || Studio.on || !$('#modal').hidden,
  need(r) { const m = House.mark(r); return m && m !== GRASSIGN ? m : null; },
  tick(dt) {
    if ((this.t -= dt) > 0) return; this.t = .5; const L = this.needs(), quiet = scene === 'game' || scene === 'shop';
    ICONS.forEach(o => { const b = $('#i-' + o[0]), on = !quiet && L.includes(o[0]); b.classList.toggle('dot', on); b.classList.toggle('hot', on && L[0] === o[0] && sheet !== o[0] && !P.lock && !bath && scene === 'home'); });
    /* в соседних комнатах кто-то ждёт: стрелка ведёт туда короткой дорогой */
    const i = ROOMS.indexOf(S.room), N = ROOMS.length; let l = null, r = null, any = null; if (scene === 'home') ROOMS.forEach((q, j) => { if (j === i) return; const m = this.need(q); if (!m) return; any = m; const d = (j - i + N) % N; if (d <= N / 2) r = r || m; else l = l || m; });
    [['#rl', l], ['#rr', r]].forEach(([q, m]) => this.badge($(q), m)); this.badge($('#rn'), House.on ? null : any && !l && !r ? any : null);
    /* кнопки корпуса показывают, что сделают прямо сейчас */
    const g = scene === 'game' || !!worldNow() || House.on, K = g ? ['left', 'hand', 'right', 'Влево', 'Действие', 'Вправо'] : ['right', selI >= 0 ? 'ok' : 'hand', 'no', 'Следующая кнопка', selI >= 0 ? 'Нажать выбранную' : 'Погладить питомца', 'Закрыть панель'], key = K.join(); if (this.ak !== key) { this.ak = key; ['#ba', '#bb', '#bc'].forEach((q, j) => { const b = $(q); b.innerHTML = img(biCv(K[j])); b.title = K[j + 3]; b.setAttribute('aria-label', K[j + 3]); }); }
  },
  badge(b, m) { let e = b.querySelector('.bdg'); if (!m) { if (e) e.remove(); b.classList.remove('call'); return; } if (!e) { e = document.createElement('i'); e.className = 'bdg'; b.append(e); } b.classList.add('call'); const s = src(mini(m, 18)); if (e.dataset.s !== s) { e.dataset.s = s; e.style.backgroundImage = `url(${s})`; } },
  /* белый контур по форме вещи */
  outline(s) { let o = this.ring.get(s); if (o) return o; const w = s.width, h = s.height; o = newCanvas(w + 4, h + 4); const x = o.getContext('2d'); [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1], [2, 0], [-2, 0], [0, 2], [0, -2]].forEach(([a, b]) => x.drawImage(s, 2 + a, 2 + b)); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fffbe0'; x.fillRect(0, 0, w + 4, h + 4); x.globalCompositeOperation = 'destination-out'; x.drawImage(s, 2, 2); this.ring.set(s, o); return o; },
  live: i => { const o = FURN[i.id]; return !i.hide && (o.use || o.glow || o.live || o.art || o.bouq || o.plot || ['clock', 'tree', 'sakura'].includes(i.id) || i.id.startsWith('window')); },
  al: new Map(),
  show(c, it, a) { const o = FURN[it.id], r = itemRect(it); if (!o.live && !o.plot) { let s = furnSprite(it.id, it.off ? 0 : Math.floor(T * (o.disco ? 5 : 2.6)), it.c); if (it.s || it.r) { s = itSpr(it, s); const b = itBox(it); c.globalAlpha = a; c.drawImage(this.outline(s), Math.round(b.x - s.width / 2) - 2, Math.round(b.y - s.height / 2) - 2); c.globalAlpha = 1; return r; } const q = this.outline(s); c.globalAlpha = a; if (it.f) { c.save(); c.translate(r.x + s.width, r.y); c.scale(-1, 1); c.drawImage(q, -2, -2); c.restore(); } else c.drawImage(q, r.x - 2, r.y - 2); c.globalAlpha = 1; } return r; },
  star(c, x, y, f) { const n = Math.round(Math.sin(f * 3.14) * 4); if (n < 1) return; x = Math.round(x); y = Math.round(y); c.fillStyle = '#ffffff'; c.fillRect(x - n, y, n * 2 + 1, 1); c.fillRect(x, y - n, 1, n * 2 + 1); if (n > 2) c.fillRect(x - 1, y - 1, 3, 3); c.fillStyle = '#ffe05c'; c.fillRect(x, y, 1, 1); },
  arrow(c, x, y) { c.drawImage(ARROWD, Math.round(x) - 6, Math.max(38, Math.round(y)) - 14 + [0, 1, 3, 1][Math.floor(T * 7) % 4]); },
  home(c, dt) {
    if (this.busy()) { this.it = null; this.al.clear(); return; } const R = S.rooms[S.room];
    /* под мышкой вещь подсвечивается сразу */
    this.al.clear(); if (!ptr && mouse[0] > 0 && mouse[1] > 0 && mouse[0] < W && mouse[1] < H && !onPet(...mouse) && HOVER.matches) { const h = itemAt(...mouse); if (h && this.live(h)) { this.al.set(h, .95); this.it = null; this.gt = 1; } }
    /* остальные по очереди подмигивают: «меня можно нажать» */
    if (this.it) { const f = (T - this.it.t) / 1.1, i = this.it.i; if (f >= 1 || f < 0 || !R.items.includes(i)) { this.it = null; this.gt = 1.5; } else { const r = itemRect(i); this.al.set(i, Math.sin(f * 3.14) * .95); this.star(c, r.x + r.w - 4, r.y + 4, f); this.star(c, r.x + 4, r.y + r.h * .5, Math.max(0, f * 1.4 - .4)); } } else if ((this.gt -= dt) <= 0) { const L = R.items.filter(this.live); if (L.length) this.it = { i: L[this.n++ % L.length], t: T }; else this.gt = 3; }
    /* стрелки над тем, что ждёт нажатия */
    if (!S.pet.st) return this.arrow(c, P.x, P.y - 40); if (gift && gift.z <= 0) this.arrow(c, gift.x, 122); if (bagP && !bagP.op) this.arrow(c, bagP.x, bagP.y - 52); S.poops.filter(p => p.r === S.room).slice(0, 2).forEach(p => this.arrow(c, p.x, p.y - 20));
    if (S.room === 'yard') R.items.forEach(i => { const b = FURN[i.id].plot; if (b) b.s.forEach((s, j) => { if (s && s[2] >= 100) this.arrow(c, i.x - 19 + j * 20, i.y - 42); else if (!s && Object.keys(S.yard.sd).length && Math.floor(T * 1.5) % 2) { const x = i.x - 19 + j * 20, y = i.y - 12; c.fillStyle = INK; c.fillRect(x - 3, y - 1, 7, 3); c.fillRect(x - 1, y - 3, 3, 7); c.fillStyle = '#8cf07a'; c.fillRect(x - 2, y, 5, 1); c.fillRect(x, y - 2, 1, 5); } }); });
  },
  /* в городе и супермаркете стрелки прыгают у входов */
  town(c) { const w = worldNow(); if (!w || P.lock || iris || !w.spots) return; w.spots.forEach((s, i) => { if (w === Mart ? !(DEPT[s.k] || s.k === 'pay' && Market.cart.length) : !s.door && !['portal', 'pier', 'fountain', 'news'].includes(s.k)) return; const me = w.me(), d = Math.hypot(me.x - s.x, me.y - s.y); if (d < 26 || s.x < Cam.x - 10 || s.x > Cam.x + 394 || s.y < Cam.y || s.y > Cam.y + 356) return; const y = s.y - (s.door ? 2 : s.k === 'pier' ? 4 : 0) + [0, 1, 3, 1][Math.floor(T * 6 + i) % 4]; c.drawImage(ARROWU, Math.round(s.x - Cam.x) - 7, Math.round(y - Cam.y)); }); }
};
const ARROWU = make(13, 13, g => g.p(q => { q.poly([[6.5, 0], [13, 7], [0, 7]], '#ff4f86'); q.r(4, 6, 5, 6, '#ff4f86'); q.r(5, 3, 2, 3, '#ffc4d8'); }));
const HOVER = matchMedia('(hover:hover)'), drawItemB = drawItem; drawItem = function (c, it) { const a = Beacon.al.get(it); if (a) Beacon.show(c, it, a); drawItemB(c, it); };
const wishTickB = wishTick; wishTick = function (dt) { wishTickB(dt); Beacon.tick(dt); };
const drawHomeB = drawHome; let bcT = 0; drawHome = function (c) { drawHomeB(c); const d = Math.min(.1, Math.max(0, T - bcT)); bcT = T; if (!Swipe.on) Beacon.home(c, d); };
const townDraw = Town.draw; Town.draw = function (c) { townDraw.call(this, c); Beacon.town(c); };
const martDraw = Mart.draw; Mart.draw = function (c) { martDraw.call(this, c); if (!Market.pay) Beacon.town(c); };
dots = function () { if (S && S.pet) { Beacon.t = 0; Beacon.tick(0); } };
