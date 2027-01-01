/* Проверка уже установленной игры: node test.mjs <программа> <папка для снимков>
   Заводим питомца, закрываем игру, открываем снова: питомец должен быть на месте. */
import { _electron } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const [exe, out = 'shots', ...args] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const tag = process.platform, ok = (v, t) => { if (!v) throw new Error('НЕ ТАК: ' + t); console.log('ок:', t); };
const wait = ms => new Promise(r => setTimeout(r, ms));
async function start() {
  const app = await _electron.launch({ executablePath: exe, args, timeout: 60000 }), page = await app.firstWindow();
  const errs = []; page.on('pageerror', e => errs.push(e.message)); await page.waitForLoadState('load'); await wait(2000);
  return { app, page, errs };
}

let g = await start();
ok(await g.page.evaluate(() => location.protocol) === 'piksiki:', 'игра открылась в своём окне');
ok(!await g.page.evaluate(() => Cloud.on), 'облако выключено');
ok(await g.page.evaluate(() => document.fonts.load('20px Handjet', 'Пиксики').then(f => f.length > 0)), 'пиксельный шрифт на месте');
ok(await g.page.evaluate(() => fetch('https://piksiki.github.io/').then(() => false, () => true)), 'в сеть игра не ходит');
await g.page.fill('#pname', 'Проверка'); await g.page.click('#modal .btn.pink'); await wait(1500);
await g.page.evaluate(() => { S.coins = 777; save(1); }); await g.page.screenshot({ path: path.join(out, tag + '-1.png') });
const box = path.resolve(out, tag + '-copy.json');
await g.app.evaluate(({ session }, p) => session.defaultSession.on('will-download', (e, i) => i.setSavePath(p)), box);
await g.page.evaluate(() => ACT.psave()); for (let i = 0; i < 20 && !fs.existsSync(box); i++) await wait(300);
ok(fs.existsSync(box) && fs.statSync(box).size > 500, 'чемодан сохраняется в файл'); fs.rmSync(box);
ok(!g.errs.length, 'ошибок нет ' + g.errs.join('; ')); await g.app.close(); await wait(1500);

g = await start();
const s = await g.page.evaluate(() => S && [S.pet.name, S.coins]);
ok(s && s[0] === 'Проверка' && s[1] === 777, 'питомец дождался после перезапуска: ' + s);
await g.page.evaluate(() => { S.pet = Object.assign(newPet('Проверка', 1), { st: 0 }); goHome('yard'); }); await wait(1500);
await g.page.screenshot({ path: path.join(out, tag + '-2.png') });
console.log('папка сохранений:', await g.app.evaluate(({ app }) => app.getPath('userData')));
ok(!g.errs.length, 'ошибок нет ' + g.errs.join('; ')); await g.app.close();
