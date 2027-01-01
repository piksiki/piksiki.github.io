#!/usr/bin/env python3
"""Офлайн-версия: вся игра одним файлом и три архива, для Windows, macOS и Linux.
   python3 tools/offline/build.py   →  offline/
Шрифты кладутся внутрь, если лежат в tools/offline/fonts (см. fonts.css там же)."""
import base64, hashlib, io, json, pathlib, plistlib, re, shutil, zipfile
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OUT = ROOT / 'offline'
VERSION = json.loads((ROOT / 'desktop/package.json').read_text('utf8'))['version']


def sub(text, a, b, n=1):
    """Замена, которая падает, если в игре что-то переименовали."""
    if text.count(a) != n:
        raise SystemExit(f'Не нашлось ({text.count(a)} вместо {n}): {a[:80]}')
    return text.replace(a, b)


def fonts():
    css = HERE / 'fonts' / 'fonts.css'
    if not css.exists():
        print('! шрифтов нет, в игре будет системный шрифт')
        return ''
    data = lambda m: 'url(data:font/woff2;base64,' + base64.b64encode((css.parent / m[1]).read_bytes()).decode() + ')'
    return re.sub(r'url\(([\w.-]+)\)', data, css.read_text('utf8'))


def page():
    h = (ROOT / 'index.html').read_text('utf8')
    h, n = re.subn(r'<link [^>]*fonts\.g[^>]*>\n?', '', h)
    assert n == 3, n
    h = sub(h, '<link rel="stylesheet" href="css/style.css">', '<style>\n' + fonts() + (ROOT / 'css/style.css').read_text('utf8') + '</style>')

    def script(m):
        name, js = m[1], (ROOT / m[1]).read_text('utf8')
        if name == 'js/cloud.js':  # облака нет: питомцы живут в этом компьютере, переезд файлом
            js, k = re.subn(r"const CLOUD = \{[^}]*\};", "const CLOUD = { url: '', key: '' };", js)
            assert k == 1
        if name == 'js/ui.js':
            js = sub(js, 'Можно просто закрыть вкладку, питомец дождётся вас здесь', 'Прямо в этот компьютер, интернет не нужен')
            js = sub(js, 'Браузеру не хватает места или это приватное окно', 'Не хватает места на диске или это приватное окно')
            js = sub(js, "'Играть на другом устройстве'", "'Копия и переезд'")
        if name == 'js/update.js':
            js = sub(js, "const GAMEV = '';", f"const GAMEV = '{VERSION}';")
        assert '</script' not in js.lower(), name
        return '<script>\n' + js + '\n</script>'
    h, n = re.subn(r'<script src="([^"]+)"></script>', script, h)
    assert n > 30 and 'supabase.co' not in h and 'googleapis' not in h
    return h


def icon(px):
    f = Image.open(HERE / 'face.png').convert('RGBA')
    k = max(1, px * 7 // 8 // max(f.size))
    f = f.resize((f.width * k, f.height * k), Image.NEAREST)
    o = Image.new('RGBA', (px, px), (0, 0, 0, 0))
    o.paste(f, ((px - f.width) // 2, (px - f.height) // 2), f)
    return o


README = '''ПИКСИКИ БЕЗ ИНТЕРНЕТА

{how}

Сохранения
Игра сохраняется сама, в этот компьютер:
{where}
Папку с игрой можно переносить и удалять, питомцы останутся.

Запасная копия и переезд
Дневник → Профили → «Копия и переезд». «Собрать чемодан» сохраняет
питомца в файл, «Заселить сюда» открывает такой файл. Так же можно
перевезти питомца с сайта или обратно.

Шрифты Handjet и Caveat: лицензия SIL Open Font License 1.1, https://openfontlicense.org
'''


def archive(name, files):
    """files: (путь, данные, можно ли запускать)"""
    p = OUT / name
    with zipfile.ZipFile(p, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for path, data, run in files:
            i = zipfile.ZipInfo('Пиксики/' + path, (2027, 1, 1, 12, 0, 0))
            i.create_system, i.compress_type = 3, zipfile.ZIP_DEFLATED
            i.external_attr = (0o100755 if run else 0o100644) << 16
            z.writestr(i, data)
    print(f'{p.relative_to(ROOT)}  {p.stat().st_size // 1024} КБ')


def latest(game):
    """Записка для установленной программы: какая версия сейчас на сайте и что в ней нового."""
    shell = re.search(r'const SHELL = (\d+)', (ROOT / 'desktop/updater.js').read_text('utf8'))
    news = re.search(r'\*\*Новое в [^\n]*\n((?:- [^\n]*\n)+)', (ROOT / 'desktop/release.md').read_text('utf8'))
    (OUT / 'latest.json').write_text(json.dumps({
        'v': VERSION, 'sha': hashlib.sha256(game).hexdigest(), 'size': len(game), 'shell': int(shell[1]),
        'news': [s[2:] for s in news[1].strip().split('\n')]}, ensure_ascii=False, indent=1) + '\n', 'utf8')
    print('offline/latest.json  версия', VERSION)


def main():
    shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir()
    game, sh = page().encode(), (HERE / 'play.sh').read_bytes()
    (OUT / 'pixies.html').write_bytes(game)
    print(f'offline/pixies.html  {len(game) // 1024} КБ')

    latest(game)

    readme = lambda how, where: README.format(how=how, where=where)
    cmd = (HERE / 'play.cmd').read_bytes().replace(b'\r\n', b'\n').replace(b'\n', b'\r\n')
    archive('Pixies-Windows.zip', [
        ('Играть.cmd', cmd, False), ('game/pixies.html', game, False),
        ('Прочти меня.txt', ('\ufeff' + readme(
            'Распакуйте архив целиком и дважды нажмите «Играть».\nЕсли Windows спросит про неизвестного издателя: «Подробнее», «Выполнить в любом случае».\nИгра откроется в своём окне через Edge или Chrome.',
            '%LOCALAPPDATA%\\Pixies')).replace('\n', '\r\n').encode(), False)])

    icns = io.BytesIO()
    icon(1024).save(icns, 'ICNS')
    plist = plistlib.dumps({
        'CFBundleName': 'Пиксики', 'CFBundleDisplayName': 'Пиксики', 'CFBundleIdentifier': 'io.github.piksiki.offline',
        'CFBundleExecutable': 'pixies', 'CFBundleIconFile': 'pixies', 'CFBundlePackageType': 'APPL',
        'CFBundleShortVersionString': VERSION, 'CFBundleVersion': VERSION, 'LSMinimumSystemVersion': '10.13',
        'NSHighResolutionCapable': True})
    app = 'Пиксики.app/Contents/'
    archive('Pixies-macOS.zip', [
        (app + 'Info.plist', plist, False), (app + 'PkgInfo', b'APPL????', False), (app + 'MacOS/pixies', sh, True),
        (app + 'Resources/pixies.html', game, False), (app + 'Resources/pixies.icns', icns.getvalue(), False),
        ('Прочти меня.txt', readme(
            'Откройте «Пиксики».\nУ приложения нет платной подписи Apple, поэтому в первый раз Mac его не пустит.\nРазрешите запуск: Системные настройки → Конфиденциальность и безопасность → «Всё равно открыть».\nЕсли есть Chrome, Edge или Brave, игра откроется в своём окне, иначе в Safari.',
            'Библиотека/Application Support/Pixies (в Safari: в самом Safari)').encode(), False)])

    png = io.BytesIO()
    icon(256).save(png, 'PNG')
    archive('Pixies-Linux.zip', [
        ('play.sh', sh, True), ('game/pixies.html', game, False), ('game/pixies.png', png.getvalue(), False),
        ('Прочти меня.txt', readme(
            'Распакуйте архив и запустите play.sh: правая кнопка → «Запустить как программу»,\nили в терминале: sh play.sh\nЕсли есть Chrome, Chromium, Edge или Brave, игра откроется в своём окне, иначе вкладкой в Firefox.',
            '~/.local/share/pixies\n(у браузеров из snap: ~/snap/<браузер>/common/pixies, у Firefox: в самом Firefox)').encode(), False)])


main()
