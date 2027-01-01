/* Проверка уже установленной игры: node test.mjs <программа> <папка для снимков>
   Заводим питомца, закрываем игру, открываем снова: питомец должен быть на месте.
   Потом подсовываем обновления: хорошее, битое и такое, которое не запускается. */
import { _electron } from 'playwright-core';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const [exe, out = 'shots', ...args] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const tag = process.platform, ok = (v, t) => { if (!v) throw new Error('НЕ ТАК: ' + t); console.log('ок:', t); };
const wait = ms => new Promise(r => setTimeout(r, ms));
async function start(env = {}) {
  const app = await _electron.launch({ executablePath: exe, args, timeout: 60000, env: { ...process.env, ...env } }), page = await app.firstWindow();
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

/* ---- обновление без переустановки ---- */
const mine = fs.readFileSync(new URL('../offline/pixies.html', import.meta.url), 'utf8'), web = {};
const put = (v, html, more = {}) => { web['/pixies.html'] = Buffer.from(html); web['/latest.json'] = Buffer.from(JSON.stringify({ v, size: web['/pixies.html'].length, sha: createHash('sha256').update(web['/pixies.html']).digest('hex'), shell: 1, news: ['Проверка'], ...more })); };
const srv = http.createServer((q, r) => { const b = web[new URL(q.url, 'http://x').pathname]; r.writeHead(b ? 200 : 404).end(b); }); await new Promise(r => srv.listen(0, '127.0.0.1', r));
const env = { PIKSIKI_TEST_UPDATES: `http://127.0.0.1:${srv.address().port}/` }, chk = () => g.page.evaluate(() => piksikiApp.check()), grab = () => g.page.evaluate(() => piksikiApp.get());
const mark = () => g.page.evaluate(() => [window.NEWVER || 0, S && S.pet.name, S && S.coins]), until = async (f, t) => { for (let i = 0; i < 60; i++) { try { if (await f()) return ok(true, t); } catch (e) { /* страница меняется */ } await wait(500); } ok(false, t); };
const good = v => mine.replace('<head>', `<head><script>window.NEWVER = '${v}';</script>`);

g = await start(env); const v0 = (await chk()).v; ok((await chk()).err === 1, 'нет файла на сайте, игра не сломалась');
put(v0, mine); ok(!(await chk()).next, 'та же версия не предлагается'); put('0.9.0', mine); ok(!(await chk()).next, 'старая версия не предлагается');
put('99.0.0', good('99.0.0'), { shell: 99 }); ok((await chk()).setup === 1, 'если нужна новая программа, игра так и говорит');
put('99.0.0', good('99.0.0'), { sha: '0'.repeat(64) }); ok((await chk()).next === '99.0.0', 'новая версия нашлась'); ok((await grab()).err === 2 && (await mark())[0] === 0, 'испорченный файл не ставится');
put('99.0.0', good('99.0.0')); await chk(); await g.page.evaluate(() => { S.coins = 555; }); ok((await grab()).ok === 1, 'скачалось');
await until(async () => (await mark())[0] === '99.0.0', 'новая версия открылась сама'); await wait(1500); const m1 = await mark(); ok(m1[1] === 'Проверка', 'питомец на месте: ' + m1);
ok(await g.page.evaluate(() => fetch('https://piksiki.github.io/').then(() => false, () => true)), 'обновлённая игра тоже не ходит в сеть'); await g.page.screenshot({ path: path.join(out, tag + '-3.png') }); await g.app.close(); await wait(1500);
g = await start(env); ok((await mark())[0] === '99.0.0', 'и после перезапуска новая');
put('99.1.0', '<!doctype html><title>пусто</title>'); await chk(); ok((await grab()).ok === 1, 'скачали неработающую'); await until(async () => (await g.page.title()) === 'пусто', 'неработающая открылась'); await until(async () => (await g.page.evaluate(() => window.pixiesReady)) === 1, 'вернулась рабочая версия'); await wait(1500);
const m2 = await mark(); ok(m2[0] === '99.0.0' && m2[1] === 'Проверка', 'это прошлая рабочая, и питомец на месте: ' + m2); ok(!(await chk()).next, 'неработающую больше не предлагает'); await g.app.close(); srv.close();
