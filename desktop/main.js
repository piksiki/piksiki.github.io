'use strict';
/* Пиксики как обычная программа: своё окно, без браузера и без интернета.
   Вся игра в одном файле pixies.html, его собирает tools/offline/build.py. */
const { app, BrowserWindow, Menu, protocol, screen, session, shell } = require('electron');
const fs = require('fs'), path = require('path');

const PAGE = path.join(__dirname, 'pixies.html'), HOME = 'piksiki://game/';
app.setName('Piksiki');
app.setPath('userData', path.join(app.getPath('appData'), 'Piksiki'));
/* свой постоянный адрес: сохранения привязаны к нему и не зависят от папки, куда поставили игру */
protocol.registerSchemesAsPrivileged([{ scheme: 'piksiki', privileges: { standard: true, secure: true } }]);

let win = null;
const SIZE = () => path.join(app.getPath('userData'), 'window.json');
const flush = () => { try { session.defaultSession.flushStorageData(); } catch (e) { /* уже закрываемся */ } };

/* окно открывается там же и такого же размера, как его оставили */
function place() {
  const min = { width: 420, height: 560 }; let s = {};
  try { s = JSON.parse(fs.readFileSync(SIZE(), 'utf8')); } catch (e) { /* первый запуск */ }
  const num = v => Number.isFinite(v), known = ['x', 'y', 'width', 'height'].every(k => num(s[k]));
  const area = (known ? screen.getDisplayMatching(s) : screen.getPrimaryDisplay()).workArea;
  const width = Math.min(known ? Math.max(s.width, min.width) : 1180, area.width), height = Math.min(known ? Math.max(s.height, min.height) : 880, area.height);
  const at = known && s.x < area.x + area.width - 80 && s.x + width > area.x + 80 && s.y >= area.y && s.y < area.y + area.height - 80;
  return { b: { width, height, minWidth: min.width, minHeight: min.height, ...(at ? { x: s.x, y: s.y } : { center: true }) }, max: !!s.max, full: !!s.full };
}
function remember() {
  try { fs.writeFileSync(SIZE(), JSON.stringify({ ...win.getNormalBounds(), max: win.isMaximized(), full: win.isFullScreen() })); } catch (e) { /* не страшно, откроется обычным */ }
}

function open() {
  const p = place();
  win = new BrowserWindow({
    ...p.b, show: false, title: 'Пиксики', backgroundColor: '#b6e3f8', autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon: path.join(__dirname, 'icon.png') } : {}),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false, devTools: !app.isPackaged, autoplayPolicy: 'no-user-gesture-required' }
  });
  if (p.max) win.maximize(); if (p.full) win.setFullScreen(true);
  win.once('ready-to-show', () => win.show());
  win.on('close', () => { remember(); flush(); });
  win.on('closed', () => { win = null; });
  const wc = win.webContents;
  /* F11 или Alt+Enter: на весь экран */
  wc.on('before-input-event', (e, i) => {
    if (i.type !== 'keyDown' || i.isAutoRepeat) return;
    if (i.key === 'F11' || i.key === 'Enter' && i.alt) { e.preventDefault(); win.setFullScreen(!win.isFullScreen()); }
  });
  wc.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://piksiki.github.io/')) shell.openExternal(url); return { action: 'deny' }; });
  wc.on('will-navigate', (e, url) => { if (!url.startsWith(HOME)) e.preventDefault(); });
  win.loadURL(HOME);
}

/* второе нажатие на значок показывает уже открытую игру */
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (!win) return; if (win.isMinimized()) win.restore(); win.show(); win.focus(); });
  app.whenReady().then(() => {
    Menu.setApplicationMenu(process.platform !== 'darwin' ? null : Menu.buildFromTemplate([
      { label: 'Пиксики', submenu: [{ role: 'hide', label: 'Скрыть' }, { type: 'separator' }, { role: 'quit', label: 'Выйти из игры' }] },
      { label: 'Правка', submenu: [{ role: 'cut', label: 'Вырезать' }, { role: 'copy', label: 'Копировать' }, { role: 'paste', label: 'Вставить' }, { role: 'selectAll', label: 'Выбрать всё' }] },
      { label: 'Окно', submenu: [{ role: 'minimize', label: 'Свернуть' }, { role: 'togglefullscreen', label: 'На весь экран' }, { role: 'close', label: 'Закрыть' }] }
    ]));
    const ses = session.defaultSession;
    protocol.handle('piksiki', r => new URL(r.url).pathname === '/' ? new Response(fs.readFileSync(PAGE), { headers: { 'content-type': 'text/html; charset=utf-8' } }) : new Response('', { status: 404 }));
    /* игре не нужны ни сеть, ни камера, ни что-либо ещё */
    ses.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] }, (d, cb) => cb({ cancel: true }));
    ses.setPermissionRequestHandler((wc, what, cb) => cb(what === 'fullscreen' || what === 'clipboard-sanitized-write'));
    setInterval(flush, 30000);
    open();
    app.on('activate', () => { if (!win) open(); });
  });
  app.on('window-all-closed', () => app.quit());
}
